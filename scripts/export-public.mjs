// The public repository consumes this snapshot, never the development tree or its history.
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { buildDataset } from './export-data.mjs';

function pick(record, fields) {
  return Object.fromEntries(fields.filter((key) => Object.hasOwn(record, key)).map((key) => [key, record[key]]));
}

export function publicDataset(dataset) {
  const { schema_version, methodology_version, entities, evidence } = dataset;
  return {
    schema_version, methodology_version,
    entities: entities.map((entity) => ({
      ...pick(entity, ['id', 'name', 'entity_type', 'identifiers', 'synonyms', 'parameters',
        'parameter_claim_ids', 'scheme_ref', 'components', 'targets', 'assessments',
        'cryptographic_analysis', 'institutional_stances', 'operational_assumptions']),
      claims: entity.claims.map((claim) => pick(claim, ['claim_id', 'basis', 'statement', 'scope',
        'evidence_ids', 'source_claim_ids', 'rule_id', 'methodology_version', 'risk_level', 'rationale'])),
    })),
    evidence: evidence.map((source) => pick(source, ['id', 'publisher', 'title', 'url', 'document_id',
      'document_version', 'locator', 'source_published_at', 'source_updated_at', 'specification_status',
      'reviewed_at', 'license_note'])),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { process.stdout.write(JSON.stringify(publicDataset(buildDataset()), null, 2) + '\n'); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
