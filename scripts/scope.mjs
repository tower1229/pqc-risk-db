// Scope predicates are open-world. Missing observations leave a case conditional.
export function interval(predicate) {
  const lower = predicate.eq ?? predicate.gt ?? predicate.ge ?? -Infinity;
  const upper = predicate.eq ?? predicate.lt ?? predicate.le ?? Infinity;
  return { lower, upper, lowerOpen: 'gt' in predicate, upperOpen: 'lt' in predicate, unit: predicate.unit };
}

function numeric(value) {
  return value && typeof value === 'object';
}

function valid({ lower, upper, lowerOpen, upperOpen }) {
  return lower < upper || (lower === upper && !lowerOpen && !upperOpen);
}

function intersectInterval(a, b) {
  if (a.unit !== b.unit) return null;
  const lower = Math.max(a.lower, b.lower);
  const upper = Math.min(a.upper, b.upper);
  const result = { lower, upper, unit: a.unit,
    lowerOpen: (lower === a.lower && a.lowerOpen) || (lower === b.lower && b.lowerOpen),
    upperOpen: (upper === a.upper && a.upperOpen) || (upper === b.upper && b.upperOpen) };
  return valid(result) ? result : null;
}

export function compareBound(value, test) {
  if (!numeric(value) || value.unit !== test.unit) return 'indeterminate';
  const a = interval(value);
  const intersection = intersectInterval(a, interval(test));
  if (!intersection) return 'excluded';
  return boundsEqual(a, intersection) ? 'matched' : 'indeterminate';
}

function boundsEqual(a, b) {
  return ['lower', 'upper', 'lowerOpen', 'upperOpen', 'unit'].every((key) => a[key] === b[key]);
}

function predicate(range) {
  const { lower, upper, lowerOpen, upperOpen, unit } = range;
  if (lower === upper) return { eq: lower, unit };
  return {
    ...(lower !== -Infinity && { [lowerOpen ? 'gt' : 'ge']: lower }),
    ...(upper !== Infinity && { [upperOpen ? 'lt' : 'le']: upper }),
    unit,
  };
}

function items(value) {
  return Array.isArray(value) ? value : [value];
}

function intersect(a, b) {
  if (numeric(a) && !Array.isArray(a) && numeric(b) && !Array.isArray(b)) {
    if (a.in || b.in) {
      if (a.unit !== b.unit) return null;
      const [choices, other] = a.in ? [a, b] : [b, a];
      const values = choices.in.filter((n) => other.in ? other.in.includes(n) :
        compareBound({ eq: n, unit: choices.unit }, other) === 'matched');
      return values.length === 0 ? null : values.length === 1 ?
        { eq: values[0], unit: choices.unit } : { in: values, unit: choices.unit };
    }
    const joined = intersectInterval(interval(a), interval(b));
    return joined ? predicate(joined) : null;
  }
  const joined = items(a).filter((item) => items(b).includes(item));
  return joined.length === 0 ? null : joined.length === 1 ? joined[0] : joined;
}

export function intersectScopes(a, b) {
  const { when: aWhen = {}, conditions: aConditions = [], except: aExcept = [], ...result } = a;
  const { when: bWhen = {}, conditions: bConditions = [], except: bExcept = [], ...dimensions } = b;
  const when = { ...aWhen };
  for (const [key, value] of Object.entries(dimensions)) {
    result[key] = Object.hasOwn(result, key) ? intersect(result[key], value) : value;
    if (result[key] === null) return null;
  }
  for (const [key, value] of Object.entries(bWhen)) {
    when[key] = Object.hasOwn(when, key) ? intersect(when[key], value) : value;
    if (when[key] === null) return null;
  }
  if (Object.keys(when).length) result.when = when;
  if (aConditions.length || bConditions.length) result.conditions = [...new Set([...aConditions, ...bConditions])].sort();
  if (aExcept.length || bExcept.length) result.except = [...aExcept, ...bExcept];
  return result;
}

// Each dimension is a set of possible values. Boolean atoms represent qualitative
// premises, so different wording alone never proves disjointness.
function terms(scope) {
  const { when = {}, conditions = [], except, ...dimensions } = scope;
  return Object.fromEntries([
    ...Object.entries(dimensions).map(([k, v]) => [`dimension:${k}`, v]),
    ...Object.entries(when).map(([k, v]) => [`parameter:${k}`, v]),
    ...conditions.map((c) => [`premise:${c}`, true]),
  ]);
}

function set(value) {
  return Array.isArray(value) || !numeric(value) ? { items: items(value), negated: false } : interval(value);
}

function andSet(a, b) {
  if (!a) return b;
  if ('lower' in a && 'lower' in b) return intersectInterval(a, b);
  if (!('items' in a) || !('items' in b)) return null;
  if (a.negated && b.negated) return { negated: true, items: [...new Set([...a.items, ...b.items])] };
  const [positive, other] = a.negated ? [b, a] : [a, b];
  const matched = positive.items.filter((item) => other.items.includes(item) !== other.negated);
  return matched.length ? { negated: false, items: matched } : null;
}

function complement(domain) {
  if ('items' in domain) return [{ ...domain, negated: !domain.negated }];
  const { lower, upper, lowerOpen, upperOpen, unit } = domain;
  return [
    { lower: -Infinity, upper: lower, lowerOpen: false, upperOpen: !lowerOpen, unit },
    { lower: upper, upper: Infinity, lowerOpen: !upperOpen, upperOpen: false, unit },
  ].filter(valid);
}

function subtract(box, cut) {
  const residual = [];
  let common = { ...box };
  for (const [key, domain] of Object.entries(cut)) {
    const shared = andSet(common[key], domain);
    if (!shared) return [box];
    for (const side of complement(domain)) {
      const rest = andSet(common[key], side);
      if (rest) residual.push({ ...common, [key]: rest });
    }
    common = { ...common, [key]: shared };
  }
  return residual;
}

function boxes(scope) {
  let base = [{}];
  for (const [key, value] of Object.entries(terms(scope))) {
    const domains = value?.in ? value.in.map((n) => interval({ eq: n, unit: value.unit })) : [set(value)];
    base = base.flatMap((box) => domains.map((domain) => ({ ...box, [key]: domain })));
  }
  return (scope.except ?? []).flatMap(boxes)
    .reduce((remaining, cut) => remaining.flatMap((box) => subtract(box, cut)), base);
}

export function covers(outer, inner) {
  return boxes(outer).reduce((rest, cut) => rest.flatMap((box) => subtract(box, cut)), boxes(inner)).length === 0;
}

export function overlaps(a, b) {
  const joined = intersectScopes(a, b);
  return joined !== null && boxes(joined).length > 0;
}

export function scopeMatch(scope, observations) {
  if (!overlaps(scope, observations)) return 'excluded';
  return covers(scope, observations) ? 'matched' : 'conditional';
}

export function explainScopeMatch(scope, observations) {
  const applicability = scopeMatch(scope, observations);
  if (applicability !== 'conditional') return { applicability };

  const { entity, when = {}, conditions = [], except = [], ...dimensions } = scope;
  const requirements = [
    ...Object.entries(dimensions).map(([field, predicate]) => ({ field, predicate, scope: { [field]: predicate } })),
    ...Object.entries(when).map(([parameter, predicate]) => ({
      field: 'when', parameter, predicate, scope: { when: { [parameter]: predicate } },
    })),
    ...conditions.map((predicate) => ({ field: 'conditions', predicate, scope: { conditions: [predicate] } })),
  ].filter((term) => !covers(term.scope, observations)).map(({ scope, ...term }) => term);

  const within = intersectScopes(observations, { ...scope, except: [] });
  const exclusions = except.map((restriction) => ({
    scope: restriction, ...explainScopeMatch(restriction, within),
  }));
  return { applicability, requirements, ...(exclusions.length && { except: exclusions }) };
}

export function validPredicate(value) {
  return !numeric(value) || Array.isArray(value) || Boolean(value.in) || valid(interval(value));
}

export function coveredBy(scopes, target) {
  return scopes.flatMap(boxes).reduce(
    (rest, cut) => rest.flatMap((box) => subtract(box, cut)), boxes(target),
  ).length === 0;
}

export function equivalentScope(a, b) {
  return covers(a, b) && covers(b, a);
}
