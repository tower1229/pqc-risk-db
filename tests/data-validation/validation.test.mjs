import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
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
  delete record.review;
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
  delete source.review;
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

test('reviewed records need audit metadata and cannot mislabel the same actor as independent', () => {
  const missing = evidence();
  delete missing.review;
  rejects([missing], /required property 'review'/);
  const dishonest = evidence();
  dishonest.review.reviewed_by = dishonest.review.collected_by;
  rejects([dishonest], /independent reviewer must differ/);
  dishonest.review.independence = 'same_actor_second_pass';
  assert.deepEqual(check(dishonest).errors, []);
});

test('nonassessed states cannot carry a risk label and missing-context states must explain gaps', () => {
  const record = entity();
  record.dataset_classification.risk_level = 'quantum-safe';
  rejects([evidence(), record], /must be null/);
  record.dataset_classification.risk_level = null;
  record.dataset_classification.assessment_status = 'needs_context';
  record.dataset_classification.missing_information = [];
  rejects([evidence(), record], /fewer than 1 items/);
});

test('classification requires a sourced mapping with matching rule, label and explicit scope', () => {
  assert.deepEqual(check(evidence(), classifiedEntity()).errors, []);
  const noSource = classifiedEntity();
  noSource.claims[1].evidence_ids = [];
  rejects([evidence(), noSource], /fewer than 1 items/);
  const wrongClaim = classifiedEntity();
  wrongClaim.dataset_classification.claim_ids = ['fixture-identity'];
  rejects([evidence(), wrongClaim], /requires classification_mapping/);
  const wrongRule = classifiedEntity();
  wrongRule.claims[1].rule_id = 'M-QS-001';
  rejects([evidence(), wrongRule], /rule does not match/);
  const broad = classifiedEntity();
  broad.dataset_classification.scope.usages = ['ALL USES'];
  rejects([evidence(), broad], /scope differs/);
});

test('fixed parameter sets do not supply an assessment; parameter type and unit are checked', () => {
  const record = entity();
  record.parameter_set_fixed = true;
  assert.deepEqual(check(evidence(), record).errors, []);
  assert.equal(record.dataset_classification.risk_level, null);
  record.parameter_requirements = [{ name: 'size', type: 'integer', unit: 'bits', required: true, claim_ids: ['fixture-identity'] }];
  record.parameters = { size: { value: '42', unit: 'bytes' } };
  rejects([evidence(), record], /wrong parameter type/);
  rejects([evidence(), record], /wrong parameter unit/);
});

test('source-defined parameter names are not mistaken for repository metadata', () => {
  const record = entity();
  for (const name of ['claim_ids', 'evidence_ids', 'source_claim_ids', 'entity_ref', 'review_status']) {
    record.parameters = { [name]: { value: 'FIXTURE source-defined value' } };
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
  record.dataset_classification.scope = structuredClone(record.claims[1].scope);
  rejects([evidence(), record], /classification conflicts with fixed entity parameter/);
  record.claims[1].scope.parameters = structuredClone(record.parameters);
  record.dataset_classification.scope = structuredClone(record.claims[1].scope);
  assert.deepEqual(check(evidence(), record).errors, []);
});

test('opposing reviewed quantum mappings with identical scopes remain disputed', () => {
  const record = classifiedEntity();
  const opposed = structuredClone(record.claims[1]);
  opposed.claim_id = 'fixture-opposed';
  opposed.rule_id = 'M-QS-001';
  opposed.risk_level = 'quantum-safe';
  record.claims.push(opposed);
  rejects([evidence(), record], /opposing reviewed quantum mappings/);
  record.dataset_classification.assessment_status = 'disputed';
  record.dataset_classification.risk_level = null;
  record.dataset_classification.claim_ids.push('fixture-opposed');
  record.dataset_classification.missing_information = ['FIXTURE disagreement requires review.'];
  assert.deepEqual(check(evidence(), record).errors, []);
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
  registry.dataset_classification.assessment_status = 'not_applicable';
  assert.deepEqual(check(evidence(), scheme, profile, registry).errors, []);
  registry.dataset_classification = classifiedEntity().dataset_classification;
  rejects([evidence(), scheme, registry], /constant|must be null/);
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
