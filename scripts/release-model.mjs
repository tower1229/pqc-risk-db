import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { compareBound, covers, intersectScopes, overlaps } from './scope.mjs';

export function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, canonical(value[key])]));
  }
  return value;
}

export function revision(value) {
  return 'sha256:' + createHash('sha256').update(JSON.stringify(canonical(value))).digest('hex');
}

export function criterionApplies(criterion, scope) {
  const { uses, properties, excluded_uses = [] } = criterion.applies_to;
  const any = (allowed, actual) => !allowed || actual === undefined || [actual].flat().some((value) => allowed.includes(value));
  return any(uses, scope.use) && any(properties, scope.property) &&
    (scope.use === undefined || [scope.use].flat().some((use) => !excluded_uses.includes(use)));
}

export function criterionScope(fact, criterion) {
  if (!fact || !criterion || !criterionApplies(criterion, fact.scope)) return null;
  const { uses, properties, excluded_uses = [] } = criterion.applies_to;
  const allowedUses = (uses ?? (fact.scope.use !== undefined ? [fact.scope.use].flat() : undefined))
    ?.filter((use) => !excluded_uses.includes(use));
  if (allowedUses?.length === 0) return null;
  return intersectScopes(effectiveFactScope(fact), {
    ...(allowedUses && { use: allowedUses.length === 1 ? allowedUses[0] : allowedUses }),
    ...(properties && { property: properties }),
    ...(!allowedUses && excluded_uses.length && { except: [{ use: excluded_uses }] }),
  });
}

function index(records) {
  return new Map(records.map((record) => [record.id, record]));
}

export function indexes(release) {
  return {
    entities: index(release.entities),
    facts: index(release.entities.flatMap((e) => e.facts)),
    evidence: index(release.evidence),
    criteria: index(release.criteria),
    methodologyRevision: release.release?.methodology_revision,
  };
}

function publicCitations(factIds, facts) {
  const citations = factIds.flatMap((id) => {
    const { evidence, passage } = facts.get(id);
    return evidence.map((source) => ({ source, fact: id, ...(passage && { passage }) }));
  });
  return citations;
}

export function effectiveFactScope(fact) {
  const values = Object.fromEntries(Object.entries(fact.values ?? {}).filter(([name, value]) =>
    !['classical_strength', 'quantum_strength', 'nist_security_category'].includes(name) &&
    !name.startsWith('required_') && !name.startsWith('approved_') &&
    (!value || typeof value !== 'object' || Object.hasOwn(value, 'eq'))));
  return intersectScopes(fact.scope, { when: values });
}

function scopedSupport(fact, scope) {
  if (fact.scope.entity !== scope.entity) return false;
  const effective = effectiveFactScope(fact);
  if (!effective) return false;
  return covers(effective, scope);
}

const comparisonSlot = '{{comparison}}';

export function displayBound({ unit, ...bound }) {
  const symbols = { eq: '', lt: '< ', le: '≤ ', ge: '≥ ', gt: '> ' };
  if (bound.in) return `${bound.in.join(', ')} ${unit}`;
  return Object.entries(symbols).filter(([op]) => Object.hasOwn(bound, op))
    .map(([op, symbol]) => `${symbol}${bound[op]} ${unit}`).join(' and ');
}

const boundOutcomes = {
  matched: 'meets the criterion',
  excluded: 'falls outside the criterion',
  indeterminate: 'does not settle the comparison',
};

export function explainBoundResult(bound, result) {
  return `The reviewed bound (${displayBound(bound)}) ${boundOutcomes[result]}.`;
}

function numericReason({ id, test: { quantity, predicate } }, fact, methodologyRevision) {
  const bound = fact.values[quantity];
  if (quantity === 'classical_strength' && predicate.lt !== undefined && Object.keys(predicate).length === 2 &&
      bound.eq !== undefined && bound.unit === 'bits' && fact.rating_label) {
    const trial = methodologyRevision?.includes('-rehearsal-') ? 'trial ' : '';
    return `The ${bound.eq}-bit ${fact.rating_label} falls below the ${trial}${predicate.lt}-bit ${id} floor.`;
  }
  return `The reviewed ${quantity.replaceAll('_', ' ')} bound (${displayBound(bound)}) meets ${id} (${displayBound(predicate)}).`;
}

function supportingFact(rule, basis) {
  const { quantity, predicate, fact_kind } = rule.test;
  return basis.find((fact) => quantity
    ? compareBound(fact.values?.[quantity], predicate) === 'matched'
    : fact.kind === fact_kind);
}

function applicableCriterion(id, status, scope, criteria) {
  const rule = criteria.get(id);
  if (!rule || rule.outcome !== status || !criterionApplies(rule, scope)) {
    throw new Error(`criterion ${id} is inapplicable or does not yield ${status}`);
  }
  return rule;
}

function comparisonReason(decision, { criteria, facts, methodologyRevision }) {
  const basis = decision.basis.map((id) => facts.get(id)).filter(Boolean);
  const parts = [];
  for (const id of decision.criteria ?? []) {
    const rule = criteria.get(id);
    if (!rule?.test.quantity) continue;
    const fact = supportingFact(rule, basis);
    if (fact) parts.push(numericReason(rule, fact, methodologyRevision));
  }
  if (parts.length) return parts.join(' ');

  const floor = criteria.get('R16-A');
  if (floor && decision.status === 'quantum-vulnerable' && criterionApplies(floor, decision.scope)) {
    const { quantity, predicate } = floor.test;
    const bound = basis.map((fact) => fact.values?.[quantity]).find((value) => compareBound(value, predicate) === 'excluded');
    if (bound) return `The reviewed ${quantity.replaceAll('_', ' ')} bound (${displayBound(bound)}) does not meet ${floor.id} (${displayBound(predicate)}).`;
  }
}

export function restoreReason(decision, reason, maps) {
  for (const id of decision.criteria ?? []) applicableCriterion(id, decision.status, decision.scope, maps.criteria);
  const comparison = comparisonReason(decision, maps);
  if (!comparison) return reason;
  if (typeof reason !== 'string' || reason.split(comparison).length !== 2 || reason.includes(comparisonSlot)) {
    throw new Error(`published decisions differ from reviewed source records: ${decision.id} must contain its generated comparison once`);
  }
  return reason === comparison ? undefined : reason.replace(comparison, comparisonSlot);
}

export function resolveDecision(decision, entity, maps) {
  const { facts, criteria } = maps;
  const source = decision.scope.from && facts.get(decision.scope.from);
  if (decision.scope.from && !source) throw new Error(`unknown scope fact ${decision.scope.from}`);
  const premise = decision.scope.from ? effectiveFactScope(source) : decision.scope;
  const scope = premise && (source ? intersectScopes(premise, decision.scope.narrow ?? {}) : premise);
  if (!scope || scope.entity !== entity.id || typeof scope.use !== 'string' || typeof scope.property !== 'string' ||
      !overlaps(scope, scope)) throw new Error('scope must be a nonempty case for this entity, one use and one property');
  const basis = [...new Set([...(source ? [source.id] : []), ...(decision.basis ?? [])])];
  if (!basis.length) throw new Error('missing basis');
  for (const id of basis) {
    if (!facts.has(id)) throw new Error(`unknown basis fact ${id}`);
    if (facts.get(id).scope.entity !== entity.id) throw new Error(`foreign direct basis fact ${id}`);
    const fact = facts.get(id);
    if (!overlaps(fact.scope, scope)) throw new Error(`basis fact ${id} is outside the decision scope`);
    if (!scopedSupport(fact, scope)) throw new Error(`basis fact ${id} does not cover the entire decision scope`);
  }

  for (const id of decision.criteria ?? []) {
    const criterion = applicableCriterion(id, decision.status, scope, criteria);
    if (!supportingFact(criterion, basis.map((id) => facts.get(id)))) {
      throw new Error(`criterion ${id} lacks a supporting fact covering the scope`);
    }
  }
  const floor = criteria.get('R16-A');
  if (floor && ['quantum-vulnerable', 'quantum-safe'].includes(decision.status) && criterionApplies(floor, scope)) {
    for (const fact of entity.facts) {
      if (compareBound(fact.values?.[floor.test.quantity], floor.test.predicate) !== 'matched') continue;
      const strengthScope = effectiveFactScope(fact);
      if (strengthScope && criterionApplies(floor, strengthScope) && overlaps(strengthScope, scope)) {
        throw new Error(`reviewed matching weak criterion preempts the quantum decision in ${fact.id}`);
      }
    }
  }
  const resolved = { ...decision, scope, basis };
  const comparison = comparisonReason(resolved, maps);
  const template = decision.reason ?? (comparison && comparisonSlot);
  if (!template) throw new Error('missing reason for this decision');
  const slots = template.split(comparisonSlot).length - 1;
  if (slots !== Number(Boolean(comparison))) {
    throw new Error(comparison ? 'reason must contain {{comparison}} once for the generated comparison'
      : 'reason uses {{comparison}} without an applicable comparison');
  }
  if (comparison) {
    const quantities = [...new Set([...criteria.values()].map((rule) => rule.test.quantity).filter(Boolean))];
    for (const id of basis) for (const quantity of quantities) {
      const bound = facts.get(id).values?.[quantity];
      if (bound && Object.keys(boundOutcomes).some((result) => template.includes(explainBoundResult(bound, result)))) {
        throw new Error('reason must use {{comparison}} for the generated bound result');
      }
    }
  }
  const reason = comparison ? template.replace(comparisonSlot, comparison) : template;
  return { ...resolved, reason, citations: publicCitations(basis, facts) };
}

function fixedValues(edge, facts) {
  return Object.fromEntries(Object.entries(edge.relation.fixed ?? {}).map(([key, id]) => [key, facts.get(id).values[key]]));
}

function pathFrom(edges, facts) {
  let scope = { entity: edges[0].scope.entity };
  const parameters = {};
  for (const edge of edges) {
    const { entity, ...restricted } = edge.scope;
    const fixed = fixedValues(edge, facts);
    const fixedScope = intersectScopes(restricted, { when: fixed });
    if (!fixedScope) return null;
    scope = intersectScopes(scope, fixedScope);
    if (!scope || !overlaps(scope, scope)) return null;
    for (const [name, value] of Object.entries(fixed)) {
      parameters[name] = { value, fact: edge.relation.fixed[name] };
    }
  }
  return {
    id: edges.map((edge) => edge.id).join('/'),
    scope, target: edges.at(-1).relation.target,
    binding_facts: edges.map((edge) => edge.id),
    parameters,
  };
}

export function traceBindings(release) {
  const { facts } = indexes(release);
  const outgoing = Map.groupBy([...facts.values()].filter((f) => f.relation), (f) => f.scope.entity);
  const paths = [];
  function visit(edge, leading, visited) {
    if (visited.has(edge.relation.target)) throw new Error(`cyclic reusable binding at ${edge.id}`);
    const edges = [...leading, edge];
    const path = pathFrom(edges, facts);
    if (!path) return;
    paths.push({ ...path, reuse: edge.relation.reuse });
    if (!edge.relation.reuse) return;
    const nextVisited = new Set([...visited, edge.relation.target]);
    for (const next of outgoing.get(edge.relation.target) ?? []) {
      if (next.relation.reuse) visit(next, edges, nextVisited);
    }
  }
  for (const edges of outgoing.values()) for (const edge of edges) visit(edge, [], new Set([edge.scope.entity]));
  return paths;
}

const parameterValue = (name) => !['classical_strength', 'quantum_strength', 'nist_security_category'].includes(name);

export function deriveViews(release) {
  const maps = indexes(release);
  const paths = traceBindings(release);
  const direct = release.entities.flatMap((entity) => entity.decisions.map((decision) => resolveDecision(decision, entity, maps)));
  const decisionsByEntity = Map.groupBy(direct, (decision) => decision.scope.entity);
  const projections = [];
  for (const path of paths.filter((path) => path.reuse)) {
    for (const decision of decisionsByEntity.get(path.target) ?? []) {
      const { entity, ...remote } = decision.scope;
      if (remote.use !== path.scope.use || remote.property !== path.scope.property) continue;
      const scope = intersectScopes(path.scope, remote);
      if (!scope || !overlaps(scope, scope)) continue;
      const parameters = { ...path.parameters };
      for (const id of path.binding_facts.toReversed()) {
        for (const [name, value] of Object.entries(maps.facts.get(id).values ?? {})) {
          if (parameterValue(name)) parameters[name] = { value, fact: id };
        }
      }
      const bindingBasis = [...new Set([...path.binding_facts, ...Object.values(parameters).map((p) => p.fact)])];
      projections.push({
        ...decision, id: `${decision.id}@${path.id}`, decision: decision.id, scope,
        path: path.id, binding_basis: bindingBasis, parameters,
        citations: [...decision.citations, ...publicCitations(bindingBasis, maps.facts)],
      });
    }
  }

  const cases = [...direct, ...projections];
  const overlapsByCase = Map.groupBy(cases, ({ scope: s }) => JSON.stringify([s.entity, s.use, s.property]));
  for (const rows of overlapsByCase.values()) {
    for (const [i, a] of rows.entries()) {
      for (const b of rows.slice(i + 1)) {
        if (overlaps(a.scope, b.scope)) throw new Error(`overlapping decisions ${a.id} and ${b.id}; partition the cases or adjudicate`);
      }
    }
  }
  const parameters = [...maps.facts.values()].flatMap((fact) =>
    Object.entries(fact.values ?? {}).filter(([name]) => parameterValue(name))
      .map(([name, value]) => ({ name, value, scope: fact.scope, fact: fact.id })));
  const criterion_checks = release.criteria.flatMap((criterion) => {
    const { quantity, predicate } = criterion.test;
    if (!quantity) return [];
    return [...maps.facts.values()].flatMap((fact) => {
      const strength = fact.values?.[quantity];
      if (!strength && !fact.manual_review?.includes(quantity)) return [];
      const applicable = criterionScope(fact, criterion);
      return [{
        id: `${criterion.id}/${fact.id}`, criterion: criterion.id, fact: fact.id,
        scope: applicable ?? effectiveFactScope(fact),
        ...(strength && { strength }),
        result: applicable ? compareBound(strength, predicate) : 'not-applicable',
      }];
    });
  });
  return { decisions: direct, bindings: paths, projections, parameters, criterion_checks };

}

function reverseIndex(release, views) {
  const evidence_usage = Object.fromEntries(release.evidence.map(({ id }) => [id, { facts: [], decisions: [], projections: [] }]));
  for (const entity of release.entities) {
    for (const fact of entity.facts) {
      for (const id of fact.evidence) evidence_usage[id].facts.push(fact.id);
    }
  }
  for (const kind of ['decisions', 'projections']) {
    for (const item of views[kind]) {
      for (const id of new Set(item.citations.map((c) => c.source))) evidence_usage[id][kind].push(item.id);
    }
  }
  return evidence_usage;
}

export function publish(release) {
  const views = deriveViews(release);
  return { ...release, ...views, evidence_usage: reverseIndex(release, views) };
}

export function assertPublishedViews(snapshot) {
  const { decisions, bindings, projections, parameters, criterion_checks, evidence_usage, ...source } = snapshot;
  const rebuilt = publish(source);
  for (const key of ['decisions', 'bindings', 'projections', 'parameters', 'criterion_checks', 'evidence_usage']) {
    if (!isDeepStrictEqual(rebuilt[key], snapshot[key])) throw new Error(`published ${key} differ from reviewed source records`);
  }
}
