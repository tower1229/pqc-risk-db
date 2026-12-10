import { readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, relative, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { parseDocument } from 'yaml';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ajv = new Ajv2020({ allErrors: true, strict: true, strictRequired: false, allowUnionTypes: true });
addFormats(ajv);
for (const name of ['common', 'entity', 'evidence']) {
  ajv.addSchema(JSON.parse(readFileSync(resolve(projectRoot, 'schemas', `${name}.schema.json`), 'utf8')));
}
const validators = Object.fromEntries(['entity', 'evidence'].map((type) => [
  type, ajv.getSchema(`urn:pqc-risk-db:schema:${type}:0.4.0`),
]));
const riskForRule = {
  'R16-A': 'weak', 'R16-B': 'weak', 'R16-C': 'weak', 'M-QV-001': 'quantum-vulnerable', 'M-QS-001': 'quantum-safe',
};

const sameParameter = (a, b) => a?.value === b?.value && (a?.unit ?? null) === (b?.unit ?? null);

export function parseYaml(text, file = '<input>') {
  const document = parseDocument(text, { uniqueKeys: true, schema: 'core', merge: false });
  if (document.errors.length) throw new Error(`${file}: ${document.errors.map((error) => error.message).join('; ')}`);
  if (document.warnings.length) throw new Error(`${file}: unsupported YAML: ${document.warnings.map((warning) => warning.message).join('; ')}`);
  return document.toJS({ maxAliasCount: 20 });
}

/** Validate structure and references only. This does not establish source support. */
export function validateDocuments(documents, { allowFixtures = false } = {}) {
  const errors = [];
  const records = new Map();
  const claims = new Map();
  const valid = [];
  const fail = (doc, message) => errors.push(`${doc.path}: ${message}`);

  for (const doc of documents) {
    const record = doc.record;
    const validator = Object.hasOwn(validators, record?.record_type) ? validators[record.record_type] : null;
    if (!validator) {
      fail(doc, 'record_type must be entity or evidence');
      continue;
    }
    if (!validator(record)) {
      for (const error of validator.errors) fail(doc, `${error.instancePath || '/'} ${error.message}`);
      continue;
    }
    valid.push(doc);
    if (records.has(record.id)) fail(doc, `duplicate id: ${record.id}`);
    else records.set(record.id, doc);
    if (!['candidates', 'reviewed'].includes(doc.collection)) fail(doc, 'collection must be candidates or reviewed');
    if (doc.collection === 'reviewed' && record.review_status !== 'reviewed') fail(doc, 'reviewed collection requires review_status reviewed');
    if (doc.collection === 'candidates' && record.review_status === 'reviewed') fail(doc, 'reviewed records must be moved to the reviewed collection');
    if (!allowFixtures && (record.id.startsWith('fixture-') || /\bFIXTURE\b/.test(record.name ?? record.title ?? ''))) {
      fail(doc, 'synthetic fixtures must not be stored in data/');
    }
    if (!allowFixtures && record.record_type === 'evidence') {
      const host = new URL(record.url).hostname;
      if (host.endsWith('.invalid') || ['example.com', 'example.org', 'example.net'].includes(host)) {
        fail(doc, 'placeholder evidence URLs must not be stored in data/');
      }
    }
    for (const claim of record.claims ?? []) {
      if (claims.has(claim.claim_id)) fail(doc, `duplicate claim_id: ${claim.claim_id}`);
      else claims.set(claim.claim_id, { claim, doc });
    }
  }

  function reference(doc, id, kind, context, requireReviewed = doc.collection === 'reviewed') {
    const target = records.get(id);
    if (!target) {
      fail(doc, `${context}: missing ${kind} reference ${id}`);
      return;
    }
    if (target.record.record_type !== kind) fail(doc, `${context}: ${id} is not ${kind}`);
    if (requireReviewed && (target.collection !== 'reviewed' || target.record.review_status !== 'reviewed')) {
      fail(doc, `${context}: reviewed content depends on unreviewed record ${id}`);
    }
    return target;
  }

  function walk(doc, value, path = '') {
    if (!value || typeof value !== 'object') return;
    if (Array.isArray(value)) {
      value.forEach((item, index) => walk(doc, item, `${path}/${index}`));
      return;
    }
    for (const [key, item] of Object.entries(value)) {
      // Parameter names are source-defined data, not repository reference fields.
      // Their values are already restricted to scalar value/unit pairs by Schema.
      if (key === 'parameters') continue;
      if (key === 'evidence_ids') {
        for (const id of item) reference(doc, id, 'evidence', `${path}/${key}`, doc.collection === 'reviewed' || value.review_status === 'reviewed');
      } else if (key === 'claim_ids' || key === 'source_claim_ids' || key === 'parameter_claim_ids') {
        for (const id of item) {
          const entry = claims.get(id);
          if (!entry) fail(doc, `${path}/${key}: missing claim reference ${id}`);
          else if (entry.doc.record.id !== doc.record.id) fail(doc, `${path}/${key}: claim ${id} belongs to another entity`);
          else if (key === 'source_claim_ids' || key === 'parameter_claim_ids') {
            if (entry.claim.basis !== 'source_statement') fail(doc, `${path}/${key}: ${id} must be a source_statement`);
            if (value.review_status === 'reviewed' && entry.claim.review_status !== 'reviewed') {
              fail(doc, `${path}/${key}: reviewed mapping depends on unreviewed source claim ${id}`);
            }
          }
        }
      } else if (['scheme_ref', 'entity_ref', 'target_ref'].includes(key)) {
        reference(doc, item, 'entity', `${path}/${key}`);
      } else if (['source_published_at', 'source_updated_at', 'stance_date', 'applies_from', 'applies_until', 'deadline'].includes(key)) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(item)) {
          const date = new Date(`${item}T00:00:00Z`);
          if (!Number.isFinite(date.valueOf()) || date.toISOString().slice(0, 10) !== item) fail(doc, `${path}/${key}: invalid calendar date`);
        }
      }
      walk(doc, item, `${path}/${key}`);
    }
  }

  for (const doc of valid) {
    const record = doc.record;
    walk(doc, record);
    if (record.record_type !== 'entity') continue;
    for (const claim of record.claims) {
      if (claim.basis === 'classification_mapping' && riskForRule[claim.rule_id] !== claim.risk_level) {
        fail(doc, `${claim.claim_id}: mapping rule does not match risk_level`);
      }
      if (claim.basis === 'classification_mapping' && record.parameter_set_fixed) {
        for (const [name, parameter] of Object.entries(record.parameters ?? {})) {
          const scoped = claim.scope.parameters?.[name];
          if (scoped && !sameParameter(parameter, scoped)) {
            fail(doc, `${claim.claim_id}: classification conflicts with fixed entity parameter: ${name}`);
          }
        }
      }
      if (claim.basis === 'classification_mapping') {
        const sources = (claim.source_claim_ids ?? [])
          .map((id) => claims.get(id))
          .filter((entry) => entry && entry.doc.record.id === record.id && entry.claim.basis === 'source_statement')
          .map((entry) => entry.claim);
        if (sources.length) {
          const mappingUsages = claim.scope.usages ?? [];
          const mappingProperties = claim.scope.security_properties ?? [];
          const mappingStages = claim.scope.lifecycle_stages ?? [];
          const coveredProperties = new Set();
          for (const source of sources) {
            const sourceUsages = source.scope.usages ?? [];
            const sourceProperties = source.scope.security_properties ?? [];
            const sourceStages = source.scope.lifecycle_stages ?? [];
            if (sourceProperties.length && !mappingProperties.some((prop) => sourceProperties.includes(prop))) {
              fail(doc, `${claim.claim_id}: source_statement ${source.claim_id} has incompatible security_properties`);
            }
            if (sourceStages.length && mappingStages.length && !mappingStages.some((stage) => sourceStages.includes(stage))) {
              fail(doc, `${claim.claim_id}: source_statement ${source.claim_id} has incompatible lifecycle_stages`);
            }
            if (sourceStages.length && !mappingStages.length && (!sourceUsages.length || (mappingUsages.length && !mappingUsages.some((usage) => sourceUsages.includes(usage))))) {
              fail(doc, `${claim.claim_id}: source_statement ${source.claim_id} has inapplicable lifecycle_stages for this mapping scope`);
            }
            for (const [name, parameter] of Object.entries(claim.scope.parameters ?? {})) {
              const sourceParameter = source.scope.parameters?.[name];
              if (sourceParameter && !sameParameter(parameter, sourceParameter)) {
                fail(doc, `${claim.claim_id}: source_statement ${source.claim_id} conflicts on parameter ${name}`);
              }
            }
            const usageOk = !mappingUsages.length || !sourceUsages.length || mappingUsages.some((usage) => sourceUsages.includes(usage));
            const stageOk = !sourceStages.length || (mappingStages.length > 0 && mappingStages.some((stage) => sourceStages.includes(stage)));
            if (usageOk && stageOk && sourceProperties.length) {
              for (const prop of sourceProperties) {
                if (mappingProperties.includes(prop)) coveredProperties.add(prop);
              }
            }
          }
          for (const prop of mappingProperties) {
            if (!coveredProperties.has(prop)) {
              fail(doc, `${claim.claim_id}: source_claim_ids lack a compatible source_statement covering security_property ${prop}`);
            }
          }
        }
      }
    }
    for (const stance of record.institutional_stances ?? []) {
      for (const id of stance.claim_ids) {
        const entry = claims.get(id);
        if (entry && entry.claim.basis !== 'source_statement') {
          fail(doc, `institutional stance ${id} must cite a source_statement`);
        }
      }
    }
    if (doc.collection === 'reviewed') {
      const definitions = (record.parameter_claim_ids ?? []).map((id) => claims.get(id)?.claim).filter(Boolean);
      for (const [name, parameter] of Object.entries(record.parameters ?? {})) {
        if (!definitions.some((claim) => sameParameter(claim.scope.parameters?.[name], parameter))) {
          fail(doc, `parameter ${name} has no reviewed source statement with matching value and unit`);
        }
      }
    }
    if (record.entity_type === 'configuration') {
      const scheme = records.get(record.scheme_ref)?.record;
      if (scheme && scheme.entity_type !== 'scheme') fail(doc, 'configuration.scheme_ref must reference a scheme');
      for (const [parameter, value] of Object.entries(scheme?.parameters ?? {})) {
        if (scheme.parameter_set_fixed && (!record.parameters[parameter] || !sameParameter(value, record.parameters[parameter]))) {
          fail(doc, `configuration conflicts with fixed scheme parameter: ${parameter}`);
        }
      }
    }
    const requirements = new Map();
    for (const requirement of record.parameter_requirements ?? []) {
      if (requirements.has(requirement.name)) fail(doc, `duplicate parameter requirement: ${requirement.name}`);
      requirements.set(requirement.name, requirement);
      const parameter = record.parameters?.[requirement.name];
      if (!parameter) continue; // Missing parameters are not invented; query semantics are not implemented here.
      const typeOK = requirement.type === 'integer' ? Number.isInteger(parameter.value) : typeof parameter.value === requirement.type;
      if (!typeOK) fail(doc, `wrong parameter type: ${requirement.name}`);
      if ((parameter.unit ?? null) !== requirement.unit) fail(doc, `wrong parameter unit: ${requirement.name}`);
    }
    const ruleIds = new Set();
    for (const rule of record.parameter_rules ?? []) {
      if (ruleIds.has(rule.rule_id)) fail(doc, `duplicate parameter rule_id: ${rule.rule_id}`);
      ruleIds.add(rule.rule_id);
      for (const condition of rule.all_of) {
        const requirement = requirements.get(condition.parameter);
        if (!requirement) fail(doc, `parameter rule uses undeclared parameter: ${condition.parameter}`);
        else {
          if ((condition.unit ?? null) !== requirement.unit) fail(doc, `parameter rule has wrong unit: ${condition.parameter}`);
          const values = Array.isArray(condition.value) ? condition.value : [condition.value];
          for (const value of values) {
            const typeOK = requirement.type === 'integer' ? Number.isInteger(value) : typeof value === requirement.type;
            if (!typeOK) fail(doc, `parameter rule has wrong value type: ${condition.parameter}`);
          }
        }
      }
    }
  }
  return { errors, recordCount: valid.length, claimCount: claims.size };
}

export function readRepository(root = projectRoot) {
  const documents = [];
  const parseErrors = [];
  for (const collection of ['reviewed', 'candidates']) {
    const directory = resolve(root, 'data', collection);
    function visit(current) {
      for (const entry of readdirSync(current, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
        const file = resolve(current, entry.name);
        if (entry.isSymbolicLink()) throw new Error(`${relative(root, file)}: symlinks are not supported in data/`);
        if (entry.isDirectory()) visit(file);
        else if (/\.ya?ml$/.test(entry.name)) {
          try {
            if (statSync(file).size > 2 * 1024 * 1024) throw new Error('YAML record exceeds 2 MiB; split records');
            documents.push({ path: relative(root, file), collection, record: parseYaml(readFileSync(file, 'utf8'), relative(root, file)) });
          } catch (error) { parseErrors.push(`${relative(root, file)}: ${error.message}`); }
        } else if (!['README.md', 'AGENTS.md', '.gitkeep'].includes(entry.name)) {
          parseErrors.push(`${relative(root, file)}: expected a YAML record; unvalidated data formats are not allowed`);
        }
      }
    }
    visit(directory);
  }
  return { documents, parseErrors };
}

export function validateRepository(root = projectRoot) {
  const { documents, parseErrors } = readRepository(root);
  const result = validateDocuments(documents);
  result.errors.unshift(...parseErrors);
  return result;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const result = validateRepository();
    if (result.errors.length) {
      console.error(result.errors.join('\n'));
      process.exitCode = 1;
    } else {
      console.log(`Data validation passed: ${result.recordCount} records, ${result.claimCount} claims.`);
      if (!result.recordCount) console.log('Bootstrap only: no curated data; this does not satisfy the M0 gate.');
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
