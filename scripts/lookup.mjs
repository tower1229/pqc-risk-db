import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { buildDataset } from './export-data.mjs';

const views = ['full', 'risk', 'policy'];

function projectEntity(entity, view) {
  if (view === 'full') return entity;
  const fields = view === 'policy'
    ? { institutional_stances: entity.institutional_stances ?? [] }
    : {
        assessments: entity.assessments,
        cryptographic_analysis: entity.cryptographic_analysis ?? [],
      };
  if (view === 'risk' && entity.targets?.length) fields.targets = entity.targets;
  const ids = new Set(Object.values(fields).flat().flatMap((entry) => entry.claim_ids));
  if (view === 'risk' && entity.parameters) {
    fields.parameters = entity.parameters;
    fields.parameter_claim_ids = entity.parameter_claim_ids;
    for (const id of entity.parameter_claim_ids ?? []) ids.add(id);
  }
  if (view === 'risk' && entity.parameter_requirements?.length) {
    fields.parameter_requirements = entity.parameter_requirements;
    for (const requirement of entity.parameter_requirements) {
      for (const id of requirement.claim_ids ?? []) ids.add(id);
    }
  }
  if (view === 'risk' && entity.parameter_rules?.length) {
    const usedRuleIds = new Set((entity.assessments ?? []).flatMap((assessment) => assessment.parameter_rule_ids ?? []));
    const riskRules = entity.parameter_rules.filter((rule) => usedRuleIds.has(rule.rule_id));
    if (riskRules.length) {
      fields.parameter_rules = riskRules;
      for (const rule of riskRules) {
        for (const id of rule.claim_ids ?? []) ids.add(id);
      }
    }
  }
  // A mapping can only reference local source statements, so one expansion suffices.
  for (const claim of entity.claims) {
    if (ids.has(claim.claim_id)) {
      for (const id of claim.source_claim_ids ?? []) ids.add(id);
    }
  }
  const claims = entity.claims.filter((claim) => ids.has(claim.claim_id));
  return { id: entity.id, name: entity.name, ...fields, claims };
}

export function lookup(dataset, value, namespace, view = 'full') {
  if (!views.includes(view)) throw new Error('view must be full, risk, or policy');
  const matches = dataset.entities.filter((entity) => {
    if (entity.identifiers.some((id) => id.value === value && (!namespace || id.namespace === namespace))) return true;
    if (namespace) return false;
    return [entity.id, entity.name, ...(entity.synonyms ?? [])].some((name) => name.toLowerCase() === value.toLowerCase());
  });
  const entities = matches.map((entity) => projectEntity(entity, view));
  // Return directly linked schemes separately; they do not contribute assessments to the match.
  const targetIds = new Set(entities.flatMap((entity) => (entity.targets ?? []).map((target) => target.entity_ref)));
  for (const entity of entities) targetIds.delete(entity.id);
  const linked = targetIds.size
    ? dataset.entities.filter((entity) => targetIds.has(entity.id)).map((entity) => projectEntity(entity, view))
    : [];
  const evidenceIds = new Set([...entities, ...linked].flatMap((entity) =>
    entity.claims.flatMap((claim) => claim.evidence_ids)));
  const evidence = dataset.evidence.filter((source) => evidenceIds.has(source.id));
  let status = 'matched';
  if (!entities.length) status = 'unrecognized';
  if (entities.length > 1) status = 'ambiguous';
  const result = { status, entities, evidence };
  if (linked.length) result.linked_entities = linked;
  return result;
}

function runLookup() {
  let args;
  try {
    args = parseArgs({ options: { view: { type: 'string', default: 'full' } }, allowPositionals: true });
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
    return;
  }
  const [value, namespace, ...extra] = args.positionals;
  if (!value || extra.length || !views.includes(args.values.view)) {
    console.error('Usage: npm run --silent lookup -- [--view full|risk|policy] <name-or-identifier> [namespace]');
    process.exitCode = 2;
    return;
  }
  const result = lookup(buildDataset(), value, namespace, args.values.view);
  console.log(JSON.stringify(result, null, 2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { runLookup(); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
