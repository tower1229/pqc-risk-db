import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { readRepository, validateDocuments } from './validate-data.mjs';

// Scope arrays contain unordered sets of strings. Free text is compared verbatim.
function scopeKey(value) {
  if (Array.isArray(value)) return value.toSorted();
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, scopeKey(value[key])]));
  }
  return value;
}

function matchingParameterRuleIds(entity, claims) {
  const rules = entity.parameter_rules ?? [];
  if (!rules.length) return [];
  const relatedClaimIds = new Set();
  for (const claim of claims) {
    relatedClaimIds.add(claim.claim_id);
    for (const sourceId of claim.source_claim_ids ?? []) relatedClaimIds.add(sourceId);
  }
  return rules
    .filter((rule) => rule.claim_ids.some((id) => relatedClaimIds.has(id)))
    .map((rule) => rule.rule_id)
    .toSorted();
}

export function assessments(entity) {
  const gaps = (entity.assessment_gaps ?? []).map((gap) =>
    gap.assessment_status === 'not_applicable' ? { ...gap } : { ...gap, risk_level: 'unknown' });
  const byScope = new Map();
  for (const claim of entity.claims) {
    if (claim.basis !== 'classification_mapping' || claim.review_status !== 'reviewed') continue;
    const key = JSON.stringify(scopeKey(claim.scope));
    if (!byScope.has(key)) byScope.set(key, []);
    byScope.get(key).push(claim);
  }
  const results = [...gaps];
  for (const [key, claims] of byScope) {
    const labels = Map.groupBy(claims, (claim) => claim.risk_level);
    const scope = JSON.parse(key);
    const scopedGaps = gaps.filter((gap) => JSON.stringify(scopeKey(gap.scope)) === key);
    if (scopedGaps.length) {
      for (const gap of scopedGaps) {
        gap.claim_ids = [...new Set([...gap.claim_ids, ...claims.map((claim) => claim.claim_id)])];
      }
      continue;
    }
    const pushAssessed = (risk_level, matches) => {
      const parameter_rule_ids = matchingParameterRuleIds(entity, matches);
      results.push({
        scope, assessment_status: 'assessed', risk_level,
        claim_ids: matches.map((claim) => claim.claim_id), missing_information: [],
        ...(parameter_rule_ids.length ? { parameter_rule_ids } : {}),
      });
    };
    if (labels.has('weak')) {
      pushAssessed('weak', labels.get('weak'));
      labels.delete('weak');
    }
    if (labels.has('quantum-safe') && labels.has('quantum-vulnerable')) {
      const opposed = [...labels.get('quantum-safe'), ...labels.get('quantum-vulnerable')];
      const parameter_rule_ids = matchingParameterRuleIds(entity, opposed);
      results.push({
        scope, assessment_status: 'disputed', risk_level: 'unknown',
        claim_ids: opposed.map((claim) => claim.claim_id),
        missing_information: ['Conflicting quantum assessments for this scope require review.'],
        ...(parameter_rule_ids.length ? { parameter_rule_ids } : {}),
      });
      labels.delete('quantum-safe');
      labels.delete('quantum-vulnerable');
    }
    for (const [risk_level, matches] of labels) {
      pushAssessed(risk_level, matches);
    }
  }
  if (!results.length) {
    const registry = entity.entity_type === 'registry_mapping';
    results.push({
      scope: {}, assessment_status: registry ? 'not_applicable' : 'unassessed',
      claim_ids: [], missing_information: registry ? [] : ['No reviewed classification applies to this scope.'],
      ...(!registry && { risk_level: 'unknown' }),
    });
  }
  return results;
}

export function buildDataset(root) {
  const { documents, parseErrors } = readRepository(root);
  const { errors } = validateDocuments(documents);
  const problems = [...parseErrors, ...errors];
  if (problems.length) throw new Error(problems.join('\n'));
  const reviewed = documents.filter((doc) => doc.collection === 'reviewed').map((doc) => doc.record)
    .sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  const entities = reviewed.filter((record) => record.record_type === 'entity')
    .map((entity) => ({ ...entity, assessments: assessments(entity) }));
  const evidence = reviewed.filter((record) => record.record_type === 'evidence');
  const evidence_usage = Object.fromEntries(evidence.map((source) => [source.id, []]));
  for (const entity of entities) {
    const byId = new Map(entity.claims.map((claim) => [claim.claim_id, claim]));
    for (const claim of entity.claims) {
      const sources = new Set(claim.evidence_ids);
      for (const id of claim.source_claim_ids ?? []) {
        for (const source of byId.get(id).evidence_ids) sources.add(source);
      }
      for (const source of sources) evidence_usage[source].push({ entity_id: entity.id, claim_id: claim.claim_id });
    }
  }
  return { schema_version: '0.4.0', methodology_version: '0.2.0', entities, evidence, evidence_usage };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { process.stdout.write(JSON.stringify(buildDataset(), null, 2) + '\n'); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
