import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { buildDataset } from './export-data.mjs';

export function lookup(dataset, value, namespace) {
  const entities = dataset.entities.filter((entity) => {
    if (entity.identifiers.some((id) => id.value === value && (!namespace || id.namespace === namespace))) return true;
    if (namespace) return false;
    return [entity.id, entity.name, ...(entity.synonyms ?? [])].some((name) => name.toLowerCase() === value.toLowerCase());
  });
  const ids = new Set(entities.map((entity) => entity.id));
  const evidence = dataset.evidence.filter((source) =>
    dataset.evidence_usage[source.id].some((use) => ids.has(use.entity_id)));
  let status = 'matched';
  if (!entities.length) status = 'unrecognized';
  if (entities.length > 1) status = 'ambiguous';
  return { status, entities, evidence };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [value, namespace, ...extra] = process.argv.slice(2);
  if (!value || extra.length) {
    console.error('Usage: npm run --silent lookup -- <name-or-identifier> [namespace]');
    process.exitCode = 2;
  } else {
    try { console.log(JSON.stringify(lookup(buildDataset(), value, namespace), null, 2)); }
    catch (error) { console.error(error.message); process.exitCode = 1; }
  }
}
