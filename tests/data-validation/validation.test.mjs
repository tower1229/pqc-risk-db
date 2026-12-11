import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { deriveViews } from '../../scripts/release-model.mjs';
import { methodology, parseYaml, readRepository, validateDocuments } from '../../scripts/validate-data.mjs';
import { bits, docs, entity, scope, source, strength, weak } from './fixtures.mjs';

function errors(...records) {
  return validateDocuments(docs(...records), { allowFixtures: true }).errors.join('\n');
}

test('reviewed fact-based decision and identity-only candidate validate', () => {
  assert.equal(errors(source, entity, { ...entity, id: 'fixture-candidate', review_status: 'candidate', review: undefined, facts: [], decisions: [] }), '');
});

test('unknown fields, old versions, missing review and duplicate IDs fail', () => {
  assert.match(errors(source, { ...entity, claims: [] }), /additional properties/);
  assert.match(errors(source, { ...entity, schema_version: '0.4.0' }), /schema_version.*allowed values/);
  assert.match(errors({ ...source, schema_version: '0.4.0' }, entity), /schema_version.*allowed values/);
  assert.match(errors(source, { ...entity, review: undefined }), /required property 'review'/);
  assert.match(errors(source, source, entity), /duplicate record/);
  assert.match(errors(source, { ...entity, facts: [strength, { ...strength, statement: 'Second row' }] }), /duplicate fact/);
});

test('dangling, unreviewed, self-justifying and incompatible bases fail', () => {
  assert.match(errors(entity), /missing evidence reference/);
  assert.match(errors({ ...source, review_status: 'candidate' }, entity), /depends on unreviewed/);
  assert.match(errors(source, { ...entity, decisions: [{ ...weak, scope, basis: [weak.id] }] }), /unknown basis fact/);
  assert.match(errors(source, { ...entity, decisions: [{ ...weak, scope: { ...scope, use: 'key-agreement' }, basis: [strength.id] }] }), /outside the decision scope/);
  assert.match(errors(source, { ...entity, decisions: [{ ...weak, scope: { from: strength.id, narrow: { property: 'collision-resistance' } } }] }), /nonempty case/);
});

test('exactly 112 bits, wrong unit and a policy-only citation cannot justify R16-A', () => {
  for (const value of [bits('eq', 112), { le: 80, unit: 'bytes' }]) {
    assert.match(errors(source, { ...entity, facts: [{ ...strength, values: { classical_strength: value } }] }), /lacks a supporting fact/);
  }
  assert.match(errors(source, { ...entity, facts: [{ ...strength, kind: 'policy', values: undefined, statement: 'Deprecated' }] }), /lacks a supporting fact/);
});

test('invalid intervals and incomplete To confirm decisions fail', () => {
  assert.match(errors(source, { ...entity, facts: [{ ...strength, values: { classical_strength: { ge: 112, lt: 112, unit: 'bits' } } }] }), /invalid value/);
  const unresolved = { ...weak, status: 'to-confirm', criteria: undefined,
    reason: 'The reviewed strength estimate applies to the specified use and property.' };
  assert.match(errors(source, { ...entity, decisions: [unresolved] }), /required property 'question'/);
  assert.equal(errors(source, { ...entity, decisions: [{ ...unresolved, question: 'What is the measured strength?', resolution_needed: 'An applicable bound.' }] }), '');
});

test('a numeric quantum category also derives its reason and rejects an authored override', () => {
  const assessed = { ...strength, values: { nist_security_category: { eq: 0, unit: 'category' } } };
  const decision = { ...weak, status: 'quantum-vulnerable', criteria: ['M-QV-002'] };
  const record = { ...entity, facts: [assessed], decisions: [decision] };
  assert.equal(errors(source, record), '');
  const [published] = deriveViews({ entities: [record], evidence: [source], criteria: methodology.criteria }).decisions;
  assert.equal(published.reason, 'The reviewed estimate applies to the stated use and property. The reviewed nist security category bound (0 category) meets M-QV-002 (< 1 category).');
  assert.equal(Object.hasOwn(published, 'evidence_rationale'), false);
  const overridden = { ...decision, reason: 'The reviewed category was outside the criterion.' };
  assert.match(errors(source, { ...record, decisions: [overridden] }), /reason must contain {{comparison}} once/);
});

test('incompatible estimates retain both sources and require explicit adjudication', () => {
  const secondSource = { ...source, id: 'fixture-second-source' };
  const second = { ...strength, id: 'fixture-second-strength', evidence: [secondSource.id], values: { classical_strength: bits('ge', 130) } };
  const record = { ...entity, facts: [strength, second] };
  assert.match(errors(source, secondSource, record), /conflicting reviewed facts fixture-strength and fixture-second-strength require adjudication/);
  const confirm = { ...weak, status: 'to-confirm', criteria: undefined, basis: [second.id], reason: 'Sources disagree.',
    question: 'Which bound applies under the reviewed scope?', resolution_needed: 'Resolve the source assumptions.',
    adjudication: 'The sources give incompatible bounds and applicability is unresolved.' };
  assert.equal(errors(source, secondSource, { ...record, decisions: [confirm] }), '');
});

test('overlap survives prose and criterion differences, and partitions can make cases exclusive', () => {
  const first = { ...weak, scope: { ...scope, conditions: ['First wording'] }, basis: [strength.id] };
  const other = { ...first, id: 'fixture-other', scope: { ...scope, conditions: ['Different wording'] } };
  assert.match(errors(source, { ...entity, decisions: [first, other] }), /overlapping decisions/);
  const overlap = { ...other, scope: { ...scope, except: [{ conditions: ['First wording'] }] } };
  assert.equal(errors(source, { ...entity, decisions: [first, overlap] }), '');
});

test('bindings require a reviewed fixed-value owner and an explicit transfer scope', () => {
  const configuration = { ...entity, id: 'fixture-configuration', decisions: [] };
  const edge = { id: 'fixture-edge', scope: { ...scope, entity: configuration.id }, evidence: [source.id],
    relation: { kind: 'binding', target: entity.id, role: 'configuration', reuse: true } };
  assert.match(errors(source, entity, { ...configuration, facts: [{ ...edge, relation: { ...edge.relation, fixed: { observed_modulus_length: strength.id } } }] }), /missing fixed value provenance/);
  assert.match(errors(source, entity, { ...configuration, facts: [{ ...edge, scope: { entity: configuration.id } }] }), /requires explicit use and property/);
  assert.equal(errors(source, entity, { ...configuration, facts: [edge] }), '');
});

test('source date precision is retained and impossible dates fail', () => {
  for (const date of ['2030', '2024-02', '2024-02-29']) assert.equal(errors({ ...source, source_published_at: date }), '');
  assert.match(errors({ ...source, source_published_at: '2025-02-29' }), /invalid calendar date/);
});

test('YAML duplicate keys, multiple documents and unknown tags are rejected', () => {
  for (const input of ['a: 1\na: 2', 'a: 1\n---\na: 2', 'a: !custom x']) assert.throws(() => parseYaml(input));
});

test('production validation rejects fixtures and ingestion rejects unsupported files', () => {
  assert.match(validateDocuments(docs(source, entity)).errors.join('\n'), /synthetic fixture/);
  const dir = mkdtempSync(join(tmpdir(), 'pqc-source-validation-'));
  try {
    mkdirSync(join(dir, 'data', 'reviewed'), { recursive: true });
    mkdirSync(join(dir, 'data', 'candidates'));
    writeFileSync(join(dir, 'data', 'reviewed', 'bypass.json'), '{}');
    assert.match(readRepository(dir).parseErrors.join('\n'), /expected a YAML record/);
  } finally { rmSync(dir, { recursive: true }); }
});
