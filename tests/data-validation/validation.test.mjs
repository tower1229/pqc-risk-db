import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { assessments } from '../../scripts/export-data.mjs';
import { stringify } from 'yaml';
import { parseYaml, validateDocuments, validateRepository } from '../../scripts/validate-data.mjs';
import { evidence, entity, classifiedEntity, doc } from './fixtures.mjs';

const check = (...records) => validateDocuments(records.map((record) => doc(record)), { allowFixtures: true });
const rejects = (records, pattern) => assert.match(check(...records).errors.join('\n'), pattern);

test('reviewed identity with unknown assessment is valid; draft maturity is independent', () => {
  const result = check(evidence(), entity());
  assert.deepEqual(result.errors, []);
  assert.equal(result.claimCount, 1);
});

test('candidate can explicitly retain missing evidence without assigning risk', () => {
  const record = entity();
  record.review_status = 'candidate';
  record.reviewed_at = null;
  record.identifiers = [];
  record.claims = [];
  record.gaps = ['Need the original source.'];
  assert.deepEqual(check(record).errors, []);
});

test('source links must exist and reviewed data cannot depend on candidates', () => {
  rejects([entity()], /missing evidence reference/);
  const source = evidence();
  source.review_status = 'candidate';
  source.reviewed_at = null;
  rejects([source, entity()], /depends on unreviewed record/);
});

test('duplicate document and global claim identifiers are rejected', () => {
  rejects([evidence(), evidence()], /duplicate id/);
  const other = entity();
  other.id = 'fixture-other';
  rejects([evidence(), entity(), other], /duplicate claim_id/);
});

test('unknown fields and unreviewed claims in reviewed entities are rejected', () => {
  const unknown = entity();
  unknown.risk_ceiling = 'quantum-safe';
  rejects([evidence(), unknown], /additional properties/);
  const pending = entity();
  pending.claims[0].review_status = 'candidate';
  rejects([evidence(), pending], /constant/);
  for (const record_type of ['toString', '__proto__', null]) {
    const result = validateDocuments([{ path: 'invalid.yaml', collection: 'candidates', record: { record_type } }]);
    assert.match(result.errors.join('\n'), /record_type must be entity or evidence/);
  }
});

test('reviewed records require a review date and reject embedded audit details', () => {
  for (const record of [evidence(), entity()]) {
    const missingDate = { ...record, reviewed_at: null };
    rejects([missingDate], /must be string/);
    const embeddedAudit = { ...record, review: { reviewed_by: 'FIXTURE reviewer' } };
    rejects([embeddedAudit], /additional properties/);
  }
  const record = entity();
  record.claims[0].reviewed_at = null;
  rejects([evidence(), record], /must be string/);
  record.claims[0].reviewed_at = record.reviewed_at;
  record.claims[0].review = { reviewed_by: 'FIXTURE reviewer' };
  rejects([evidence(), record], /additional properties/);
});

test('gaps need an explanation and cannot carry an authored risk label', () => {
  const record = entity();
  record.assessment_gaps = [{ scope: {}, assessment_status: 'needs_context', claim_ids: [], missing_information: [] }];
  rejects([evidence(), record], /fewer than 1 items/);
  record.assessment_gaps[0].missing_information.push('Missing usage.');
  record.assessment_gaps[0].risk_level = 'quantum-safe';
  rejects([evidence(), record], /additional properties/);
});

test('the assessed view inherits the label and entire scope of a reviewed mapping', () => {
  const record = classifiedEntity();
  assert.deepEqual(check(evidence(), record).errors, []);
  assert.deepEqual(assessments(record), [{ scope: record.claims[1].scope, assessment_status: 'assessed',
    risk_level: 'quantum-vulnerable', claim_ids: ['fixture-classification'], missing_information: [] }]);
  record.claims[1].evidence_ids = [];
  rejects([evidence(), record], /fewer than 1 items/);
  record.claims[1].evidence_ids = ['fixture-evidence'];
  record.claims[1].rule_id = 'M-QS-001';
  rejects([evidence(), record], /rule does not match/);
  record.claims[1].review_status = 'candidate';
  assert.equal(assessments(record)[0].risk_level, 'unknown');
});

test('fixed parameter sets do not supply an assessment; parameter type and unit are checked', () => {
  const record = entity();
  record.parameter_set_fixed = true;
  assert.deepEqual(check(evidence(), record).errors, []);
  assert.equal(assessments(record)[0].risk_level, 'unknown');
  record.parameter_requirements = [{ name: 'size', type: 'integer', unit: 'bits', required: true, claim_ids: ['fixture-identity'] }];
  record.parameters = { size: { value: '42', unit: 'bytes' } };
  rejects([evidence(), record], /wrong parameter type/);
  rejects([evidence(), record], /wrong parameter unit/);
});

test('source-defined parameter names are not mistaken for repository metadata', () => {
  const record = entity();
  for (const name of ['claim_ids', 'evidence_ids', 'source_claim_ids', 'entity_ref', 'review_status']) {
    record.parameters = { [name]: { value: 'FIXTURE source-defined value' } };
    record.parameter_claim_ids = ['fixture-identity'];
    record.claims[0].scope.parameters = structuredClone(record.parameters);
    assert.deepEqual(check(evidence(), record).errors, []);
  }
});

test('mappings explicitly depend on local source statements and cannot self-justify', () => {
  const missing = classifiedEntity();
  delete missing.claims[1].source_claim_ids;
  rejects([evidence(), missing], /required property 'source_claim_ids'/);
  const noStatement = classifiedEntity();
  noStatement.claims.shift();
  noStatement.identifiers = [];
  rejects([evidence(), noStatement], /missing claim reference/);
  const selfReference = classifiedEntity();
  selfReference.claims[1].source_claim_ids = ['fixture-classification'];
  rejects([evidence(), selfReference], /must be a source_statement/);
  const unreviewed = classifiedEntity();
  unreviewed.review_status = 'candidate';
  unreviewed.claims[0].review_status = 'candidate';
  rejects([evidence(), unreviewed], /reviewed mapping depends on unreviewed source claim/);
});

test('classification scope cannot contradict its fixed entity parameters', () => {
  const record = classifiedEntity();
  record.parameter_set_fixed = true;
  record.parameters = { size: { value: 256, unit: 'bits' } };
  record.claims[1].scope.parameters = { size: { value: 128, unit: 'bits' } };
  record.parameter_claim_ids = ['fixture-identity'];
  record.claims[0].scope.parameters = structuredClone(record.parameters);
  rejects([evidence(), record], /classification conflicts with fixed entity parameter/);
  record.claims[1].scope.parameters = structuredClone(record.parameters);
  assert.deepEqual(check(evidence(), record).errors, []);
});

test('published parameter values require an explicit local source with matching value and unit', () => {
  const record = classifiedEntity();
  record.parameter_set_fixed = true;
  record.parameters = { size: { value: 256, unit: 'bits' } };
  rejects([evidence(), record], /no reviewed source statement/);
  record.parameter_claim_ids = ['fixture-classification'];
  rejects([evidence(), record], /must be a source_statement/);
  record.parameter_claim_ids = ['fixture-identity'];
  record.claims[0].scope.parameters = { size: { value: 256, unit: 'bytes' } };
  rejects([evidence(), record], /no reviewed source statement/);
  record.claims[0].scope.parameters.size.unit = 'bits';
  assert.deepEqual(check(evidence(), record).errors, []);
});

test('opposing quantum mappings stay disputed across set order; classical weak does not hide quantum outcomes', () => {
  const record = classifiedEntity();
  record.claims[1].scope.usages = ['a', 'b'];
  const opposed = structuredClone(record.claims[1]);
  opposed.scope.usages.reverse();
  opposed.claim_id = 'fixture-opposed';
  opposed.rule_id = 'M-QS-001';
  opposed.risk_level = 'quantum-safe';
  record.claims.push(opposed);
  const weak = structuredClone(opposed);
  weak.claim_id = 'fixture-classical';
  weak.rule_id = 'R16-B';
  weak.risk_level = 'weak';
  const conflict = assessments(record)[0];
  assert.equal(conflict.risk_level, 'unknown');
  assert.equal(conflict.assessment_status, 'disputed');
  assert.deepEqual(conflict.claim_ids.sort(), ['fixture-classification', 'fixture-opposed']);
  record.claims.push(weak);
  assert.deepEqual(check(evidence(), record).errors, []);
  const views = assessments(record);
  assert.deepEqual(views.map((v) => v.risk_level), ['weak', 'unknown']);
  assert.equal(views[1].assessment_status, 'disputed');
  assert.deepEqual(views[1].claim_ids.sort(), ['fixture-classification', 'fixture-opposed']);
  opposed.scope.usages = ['c'];
  const split = assessments(record);
  assert.equal(split.length, 3);
  assert.deepEqual(split.filter((v) => v.scope.usages.includes('a')).map((v) => v.risk_level), ['weak', 'quantum-vulnerable']);
  // Also verify weak + quantum-safe in the same scope both survive independently.
  const weakAndSafe = structuredClone(opposed);
  weakAndSafe.claim_id = 'fixture-classical-on-c';
  weakAndSafe.rule_id = 'R16-B';
  weakAndSafe.risk_level = 'weak';
  record.claims.push(weakAndSafe);
  assert.deepEqual(assessments(record).filter((v) => v.scope.usages.includes('c')).map((v) => v.risk_level), ['weak', 'quantum-safe']);
  record.assessment_gaps = [{ scope: { ...opposed.scope }, assessment_status: 'needs_context',
    missing_information: ['Need deployment context.'], claim_ids: [] }];
  assert.equal(assessments(record).find((v) => v.scope.usages.includes('c')).risk_level, 'unknown');
});

test('classification mappings reject inapplicable source_claim_ids (PQC-05)', () => {
  // 1. Counterexample: historical signature verification policy cannot justify digital-signature weakness.
  const wrongUsageAndStage = classifiedEntity();
  wrongUsageAndStage.claims.push({
    claim_id: 'fixture-legacy-verify',
    statement: 'FIXTURE legacy verification policy.',
    basis: 'source_statement',
    evidence_ids: ['fixture-evidence'],
    scope: {
      usages: ['historical-signature-verification'],
      lifecycle_stages: ['processing-protected-information'],
    },
    review_status: 'reviewed',
    reviewed_at: '2026-12-07T02:00:00Z',
  });
  wrongUsageAndStage.claims[1].scope = {
    usages: ['digital-signature'],
    security_properties: ['signature-authenticity'],
  };
  wrongUsageAndStage.claims[1].source_claim_ids = ['fixture-legacy-verify'];
  rejects([evidence(), wrongUsageAndStage], /inapplicable lifecycle_stages|lack a compatible source_statement/);

  // 2. Multi-reference bypass: mixing an inapplicable legacy policy alongside a valid source must still be rejected.
  const mixedBypass = classifiedEntity();
  mixedBypass.claims[0].scope = { usages: ['digital-signature'], security_properties: ['signature-authenticity'] };
  mixedBypass.claims.push({
    claim_id: 'fixture-legacy-verify',
    statement: 'FIXTURE legacy verification policy.',
    basis: 'source_statement',
    evidence_ids: ['fixture-evidence'],
    scope: {
      usages: ['historical-signature-verification'],
      lifecycle_stages: ['processing-protected-information'],
    },
    review_status: 'reviewed',
    reviewed_at: '2026-12-07T02:00:00Z',
  });
  mixedBypass.claims[1].scope = {
    usages: ['digital-signature'],
    security_properties: ['signature-authenticity'],
  };
  mixedBypass.claims[1].source_claim_ids = ['fixture-identity', 'fixture-legacy-verify'];
  rejects([evidence(), mixedBypass], /inapplicable lifecycle_stages/);

  // 3. Independent usage mismatch (same security_properties, no lifecycle_stages).
  const wrongUsageOnly = classifiedEntity();
  wrongUsageOnly.claims[0].scope = { usages: ['historical-signature-verification'], security_properties: ['FIXTURE property'] };
  rejects([evidence(), wrongUsageOnly], /lack a compatible source_statement covering security_property FIXTURE property/);

  // 4. Independent lifecycle_stages mismatch (same usages and security_properties).
  const wrongStageOnly = classifiedEntity();
  wrongStageOnly.claims[0].scope = {
    usages: ['FIXTURE usage'],
    security_properties: ['FIXTURE property'],
    lifecycle_stages: ['processing-protected-information'],
  };
  wrongStageOnly.claims[1].scope.lifecycle_stages = ['applying-protection'];
  rejects([evidence(), wrongStageOnly], /incompatible lifecycle_stages/);

  // 5. Incompatible security_properties.
  const wrongProperty = classifiedEntity();
  wrongProperty.claims[0].scope = { usages: ['FIXTURE usage'], security_properties: ['confidentiality'] };
  rejects([evidence(), wrongProperty], /incompatible security_properties/);

  // 6. Partial security_properties coverage when mapping claims multiple properties.
  const partialProperty = classifiedEntity();
  partialProperty.claims[0].scope = { usages: ['FIXTURE usage'], security_properties: ['confidentiality'] };
  partialProperty.claims[1].scope.security_properties = ['confidentiality', 'integrity'];
  rejects([evidence(), partialProperty], /covering security_property integrity/);

  // 7. Conflicting scoped parameter value/unit.
  const wrongParam = classifiedEntity();
  wrongParam.claims[0].scope = {
    usages: ['FIXTURE usage'],
    security_properties: ['FIXTURE property'],
    parameters: { modulus_length: { value: 2048, unit: 'bits' } },
  };
  wrongParam.claims[1].scope.parameters = { modulus_length: { value: 1024, unit: 'bits' } };
  rejects([evidence(), wrongParam], /conflicts on parameter modulus_length/);

  // 8. Positive control: a general algorithm definition + a compatible security-property statement passes.
  const definitionPlusAnalysis = classifiedEntity();
  definitionPlusAnalysis.claims[0].scope = { usages: ['symmetric-encryption'] };
  definitionPlusAnalysis.claims.push({
    claim_id: 'fixture-security-analysis',
    statement: 'FIXTURE security analysis.',
    basis: 'source_statement',
    evidence_ids: ['fixture-evidence'],
    scope: { usages: ['FIXTURE usage'], security_properties: ['FIXTURE property'] },
    review_status: 'reviewed',
    reviewed_at: '2026-12-07T02:00:00Z',
  });
  definitionPlusAnalysis.claims[1].source_claim_ids = ['fixture-identity', 'fixture-security-analysis'];
  assert.deepEqual(check(evidence(), definitionPlusAnalysis).errors, []);
});

test('configurations cannot contradict fixed scheme parameters', () => {
  const scheme = entity();
  scheme.parameter_set_fixed = true;
  scheme.parameters = { size: { value: 42, unit: 'bits' } };
  const config = entity();
  config.id = 'fixture-configuration';
  config.entity_type = 'configuration';
  config.parameter_set_fixed = true;
  config.scheme_ref = scheme.id;
  config.parameters = { size: { value: 43, unit: 'bits' } };
  config.identifiers = [];
  config.claims[0].claim_id = 'fixture-configuration-identity';
  rejects([evidence(), scheme, config], /conflicts with fixed scheme parameter/);
});

test('composite and registry identities are supported without inheriting component classifications', () => {
  const scheme = entity();
  const profile = entity();
  profile.id = 'fixture-profile';
  profile.entity_type = 'composite_profile';
  delete profile.parameter_set_fixed;
  profile.identifiers = [];
  profile.claims[0].claim_id = 'fixture-profile-identity';
  profile.components = [{ role: 'FIXTURE role', entity_ref: scheme.id, conditions: [], claim_ids: ['fixture-profile-identity'] }];
  profile.profile_constraints = [];
  const registry = entity();
  registry.id = 'fixture-registry';
  registry.entity_type = 'registry_mapping';
  delete registry.parameter_set_fixed;
  registry.claims[0].claim_id = 'fixture-registry-identity';
  registry.identifiers[0].claim_ids = ['fixture-registry-identity'];
  registry.registry = { name: 'FIXTURE registry', original_status: 'FIXTURE status', claim_ids: ['fixture-registry-identity'] };
  registry.targets = [{ entity_ref: scheme.id, claim_ids: ['fixture-registry-identity'] }];
  assert.deepEqual(check(evidence(), scheme, profile, registry).errors, []);
  registry.targets = [];
  rejects([evidence(), scheme, registry], /required property 'gaps'/);
  registry.gaps = ['Fixture target identity pending.'];
  assert.deepEqual(check(evidence(), scheme, registry).errors, []);
  registry.claims.push(classifiedEntity().claims[1]);
  rejects([evidence(), scheme, registry], /constant/);
});

test('partial dates retain precision while invalid calendar dates are rejected', () => {
  const source = evidence();
  source.source_published_at = '2026-Q2';
  source.source_updated_at = '2026';
  assert.deepEqual(check(source).errors, []);
  source.source_published_at = '2026-02-30';
  rejects([source], /invalid calendar date/);
});

test('YAML duplicate keys, multiple documents and unknown tags are rejected', () => {
  assert.throws(() => parseYaml('id: first\nid: second\n'), /unique/);
  assert.throws(() => parseYaml('id: first\n---\nid: second\n'), /multiple documents/);
  assert.throws(() => parseYaml('id: !custom first\n'), /unsupported YAML/);
});

test('repository validation rejects synthetic data and bypass formats', () => {
  const root = mkdtempSync(join(tmpdir(), 'pqc-risk-db-contract-'));
  try {
    mkdirSync(join(root, 'data', 'reviewed'), { recursive: true });
    mkdirSync(join(root, 'data', 'candidates'), { recursive: true });
    writeFileSync(join(root, 'data', 'reviewed', 'source.yaml'), stringify(evidence()));
    writeFileSync(join(root, 'data', 'candidates', 'bypass.json'), '{}');
    const errors = validateRepository(root).errors.join('\n');
    assert.match(errors, /synthetic fixtures/);
    assert.match(errors, /placeholder evidence URLs/);
    assert.match(errors, /unvalidated data formats/);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('institutional stances reference the original source statement', () => {
  const record = classifiedEntity();
  const stance = { institution: 'FIXTURE authority', document_version: 'v1',
    original_status: 'Deprecated', scope: {}, claim_ids: ['fixture-identity'] };
  record.institutional_stances = [stance];
  assert.deepEqual(check(evidence(), record).errors, []);
  stance.claim_ids = ['fixture-classification'];
  rejects([evidence(), record], /institutional stance .* must cite a source_statement/);
});

test('a migration deadline is validated separately from its policy interval', () => {
  const record = entity();
  record.institutional_stances = [{ institution: 'FIXTURE authority', document_version: 'v1',
    original_status: 'Migration deadline', scope: {}, claim_ids: ['fixture-identity'], deadline: '2031-12-31' }];
  assert.deepEqual(check(evidence(), record).errors, []);
  record.institutional_stances[0].deadline = '2031-02-29';
  rejects([evidence(), record], /invalid calendar date/);
});

test('historical registry status requires a local source claim', () => {
  const record = entity();
  record.entity_type = 'registry_mapping';
  delete record.parameter_set_fixed;
  record.targets = [];
  record.gaps = ['Fixture has no target.'];
  const previous = { original_status: 'Fixture previous', claim_ids: ['fixture-identity'] };
  record.registry = { name: 'Fixture registry', original_status: 'Fixture current',
    claim_ids: ['fixture-identity'], previous_statuses: [previous] };
  assert.deepEqual(check(evidence(), record).errors, []);
  previous.claim_ids = [];
  rejects([evidence(), record], /previous_statuses.*claim_ids/);
  previous.claim_ids = ['fixture-missing-history'];
  rejects([evidence(), record], /missing claim reference fixture-missing-history/);
});

test('only the current contract is accepted for both record types', () => {
  for (const oldVersion of ['0.2.0', '0.2.1', '0.2.2', '0.3.0']) {
    rejects([{ ...evidence(), schema_version: oldVersion }, entity()], /schema_version/);
    rejects([evidence(), { ...entity(), schema_version: oldVersion }], /schema_version/);
  }
});
