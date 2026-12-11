import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { buildDataset } from './export-data.mjs';
import { assertPublicSnapshot, publicDataset } from './export-public.mjs';
import { displayBound, explainBoundResult } from './release-model.mjs';
import { intersectScopes, scopeMatch } from './scope.mjs';

const views = ['full', 'risk', 'policy'];

export function casesFor(release, entity, observations = {}) {
  const paths = new Map(release.bindings.map((path) => [path.id, path]));
  return [...release.decisions, ...release.projections]
    .filter((decision) => decision.scope.entity === entity)
    .flatMap((decision) => {
      const path = decision.path && paths.get(decision.path);
      const observed = intersectScopes({ ...observations, entity }, path?.scope ?? {});
      if (!observed) return [];
      const applicability = scopeMatch(decision.scope, observed);
      return applicability === 'excluded' ? [] : [{ ...decision, applicability }];
    });
}

function explainCriterionCheck({ criterion, strength, result, test }) {
  const testText = `${criterion} tests ${test.quantity.replaceAll('_', ' ')} ${displayBound(test.predicate)}.`;
  if (result === 'not-applicable') return `${testText} The criterion does not apply to this use or property.`;
  if (!strength) return `${testText} The reviewed fact lacks a numeric bound for comparison.`;
  return `${testText} ${explainBoundResult(strength, result)}`;
}

function explainDecision({ status, criteria, applicability }) {
  const scope = applicability === 'conditional' ? ' when the stated conditions hold' : '';
  const rules = criteria ? ` under ${criteria.join(' and ')}` : '';
  return `The reviewed status is ${status}${rules}${scope}.`;
}

function criterionChecksFor(release, entity, paths, observations) {
  const test = new Map(release.criteria.map((criterion) => [criterion.id, criterion.test]));
  return release.criterion_checks.flatMap((check) => {
    const { entity: owner, ...restricted } = check.scope;
    const tests = owner === entity ? [check] : paths.flatMap((path) => {
      if (!path.reuse || path.target !== owner || ![restricted.use].flat().includes(path.scope.use) ||
          ![restricted.property].flat().includes(path.scope.property)) return [];
      const scope = intersectScopes(path.scope, restricted);
      return scope ? [{ ...check, scope, path: path.id }] : [];
    });
    return tests.filter((item) => scopeMatch(item.scope, { entity, ...observations }) !== 'excluded')
      .map((item) => {
        const check = { ...item, test: test.get(item.criterion) };
        return { ...check, explanation: explainCriterionCheck(check) };
      });
  });
}

export function lookup(release, value, namespace, view = 'full', observations = {}) {
  if (!views.includes(view)) throw new Error('view must be full, risk, or policy');
  const matches = release.entities.filter((entity) => {
    if (entity.identifiers.some((id) => id.value === value && (!namespace || id.namespace === namespace))) return true;
    if (namespace) return false;
    return [entity.id, entity.name, ...(entity.synonyms ?? [])].some((name) => name.toLowerCase() === value.toLowerCase());
  });
  const facts = new Map();
  const entities = matches.map((entity) => {
    const { id, name, kind, identifiers } = entity;
    const ids = new Set();
    const select = (refs) => refs.forEach((ref) => ids.add(ref));
    identifiers.forEach((entry) => select(entry.facts));
    const result = { id, name, kind, identifiers };
    if (view !== 'risk') {
      result.institutional_stances = entity.institutional_stances ?? [];
      result.institutional_stances.forEach((entry) => select(entry.facts));
    }
    if (view !== 'policy') {
      result.decisions = casesFor(release, id, observations).map((decision) => ({
        ...decision,
        summary: explainDecision(decision),
      }));
      result.decisions.forEach((entry) => select([...entry.basis, ...(entry.binding_basis ?? [])]));
      result.bindings = release.bindings.filter((path) => path.scope.entity === id &&
        intersectScopes(path.scope, observations));
      result.bindings.forEach((path) => select([...path.binding_facts, ...Object.values(path.parameters).map((p) => p.fact)]));
      result.criterion_checks = criterionChecksFor(release, id, result.bindings, observations);
      result.criterion_checks.forEach((check) => ids.add(check.fact));
      result.parameters = release.parameters.filter((p) => p.scope.entity === id);
      result.parameters.forEach((p) => ids.add(p.fact));
      result.notes = entity.notes ?? [];
      result.notes.forEach((note) => select(note.facts ?? []));
      for (const fact of entity.facts) {
        if (view === 'full' || fact.kind === 'strength' || fact.values?.nist_security_category) ids.add(fact.id);
      }
    }
    if (view === 'full' && entity.operational_assumptions) {
      result.operational_assumptions = entity.operational_assumptions;
      entity.operational_assumptions.forEach((entry) => select(entry.facts));
    }
    for (const fact of release.entities.flatMap((e) => e.facts)) {
      if (ids.has(fact.id)) facts.set(fact.id, fact);
    }
    return result;
  });
  const sources = new Set([...facts.values()].flatMap((fact) => fact.evidence));
  const evidence = release.evidence.filter((source) => sources.has(source.id));
  const status = matches.length === 1 ? 'matched' : matches.length ? 'ambiguous' : 'unrecognized';
  return { status, release: release.release, entities, facts: [...facts.values()], evidence };
}

function runLookup() {
  const args = parseArgs({ options: {
    snapshot: { type: 'string' },
    view: { type: 'string', default: 'full' },
    use: { type: 'string' }, property: { type: 'string' }, protocol: { type: 'string' },
    threat: { type: 'string' }, modulus: { type: 'string' },
  }, allowPositionals: true });
  const [value, namespace, ...extra] = args.positionals;
  if (!value || extra.length) throw new Error('Usage: npm run --silent lookup -- [--snapshot public.json] [--view full|risk|policy] [--modulus bits] <name-or-identifier> [namespace]');
  const { view, modulus, snapshot, ...observations } = args.values;
  if (modulus !== undefined) {
    const number = Number(modulus);
    if (!Number.isSafeInteger(number) || number <= 0) throw new Error('modulus must be a positive integer in bits');
    observations.when = { observed_modulus_length: { eq: number, unit: 'bits' } };
  }
  const release = snapshot ? JSON.parse(readFileSync(snapshot, 'utf8')) : publicDataset(buildDataset());
  if (snapshot) assertPublicSnapshot(release);
  process.stdout.write(JSON.stringify(lookup(release, value, namespace, view, observations), null, 2) + '\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { runLookup(); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
