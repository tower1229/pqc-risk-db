import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDataset } from '../../scripts/export-data.mjs';
import { lookup } from '../../scripts/lookup.mjs';

const repo = fileURLToPath(new URL('../../', import.meta.url));
test('reviewed snapshot is deterministic and candidate-only records are excluded', () => {
  const root = mkdtempSync(join(tmpdir(), 'pqc-export-'));
  try {
    mkdirSync(join(root, 'data', 'candidates'), { recursive: true });
    cpSync(join(repo, 'data', 'reviewed'), join(root, 'data', 'reviewed'), { recursive: true });
    const first = buildDataset(root);
    const source = { ...first.evidence[0], id: 'candidate-source-for-export-test', review_status: 'candidate', reviewed_at: null };
    delete source.review;
    writeFileSync(join(root, 'data', 'candidates', 'extra.yaml'), JSON.stringify(source));
    assert.deepEqual(buildDataset(root), first);
    for (const entity of first.entities) {
      for (const claim of entity.claims) {
        for (const id of claim.evidence_ids) {
          assert.ok(first.evidence.some((evidence) => evidence.id === id));
          assert.ok(first.evidence_usage[id].some((use) => use.claim_id === claim.claim_id && use.entity_id === entity.id));
        }
      }
    }
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('TLS identifier resolves with sources and leaves the handshake assessment open', () => {
  const dataset = buildDataset(repo);
  const result = lookup(dataset, '0x13,0x01', 'iana.tls-cipher-suites');
  assert.equal(result.status, 'matched');
  const [entity] = result.entities;
  assert.equal(entity.name, 'TLS_AES_128_GCM_SHA256');
  assert.ok(entity.assessments.some((view) => view.risk_level === null && view.assessment_status === 'needs_context'));
  assert.ok(result.evidence.length >= 2);
  assert.deepEqual(lookup(dataset, '0x13,0x01', 'unknown'), { status: 'unrecognized', entities: [], evidence: [] });
  const duplicate = { ...entity, id: 'fixture-alternative', name: 'other' };
  assert.equal(lookup({ ...dataset, entities: [entity, duplicate] }, '0x13,0x01').status, 'ambiguous');
});

test('risk and policy views return separate claim and evidence chains for the same signature', () => {
  const dataset = buildDataset(repo);
  const id = 'rsa-signature-fips186';
  const full = lookup(dataset, id);
  const risk = lookup(dataset, id, undefined, 'risk');
  const policy = lookup(dataset, id, undefined, 'policy');
  assert.equal(full.status, 'matched');
  const [entity] = full.entities;
  assert.deepEqual(risk.entities[0].assessments, entity.assessments);
  assert.ok(risk.entities[0].assessments.some((assessment) => assessment.risk_level === 'quantum-vulnerable'));
  assert.deepEqual(policy.entities[0].institutional_stances, entity.institutional_stances);
  const stances = entity.institutional_stances;
  assert.ok(stances.some((stance) => stance.original_status === 'Deprecated after 2030' && stance.applies_from === '2031'));
  assert.ok(stances.some((stance) => stance.original_status === 'Disallowed after 2035' && stance.applies_from === '2036'));
  assert.ok(stances.some((stance) => stance.deadline === '2031-12-31'));
  assert.ok(!Object.hasOwn(policy.entities[0], 'assessments'));
  assert.ok(!Object.hasOwn(risk.entities[0], 'institutional_stances'));
  for (const result of [risk, policy]) {
    const claims = result.entities[0].claims;
    assert.deepEqual(new Set(result.evidence.map((source) => source.id)),
      new Set(claims.flatMap((claim) => claim.evidence_ids)));
    for (const claim of claims) {
      for (const id of claim.source_claim_ids ?? []) assert.ok(claims.some((source) => source.claim_id === id));
    }
  }
  assert.ok(policy.entities[0].claims.every((claim) => claim.basis === 'source_statement'));
  assert.ok(policy.entities[0].institutional_stances.every((stance) =>
    stance.claim_ids.every((id) => policy.entities[0].claims.some((claim) => claim.claim_id === id))));
  const empty = lookup(dataset, '0x13,0x01', 'iana.tls-cipher-suites', 'policy');
  assert.equal(empty.status, 'matched');
  assert.deepEqual(empty.entities[0].institutional_stances, []);
  assert.deepEqual(empty.evidence, []);
});

test('ML-DSA-44 keeps both conditional categories visible in the risk view', () => {
  const result = lookup(buildDataset(repo), 'ML-DSA-44', undefined, 'risk');
  const [entity] = result.entities;
  assert.ok(entity.assessments.some((row) => row.risk_level === 'quantum-safe'));
  assert.ok(entity.assessments.some((row) => row.assessment_status === 'needs_context'
    && row.risk_level === null && row.scope.usages.includes('pre-hash-signature')));
  const branches = entity.cryptographic_analysis;
  assert.deepEqual(branches.map((row) => row.nist_security_category).sort(), [1, 2]);
  assert.notDeepEqual(branches[0].conditions, branches[1].conditions);
  for (const row of branches) {
    assert.ok(row.claim_ids.every((id) => entity.claims.some((claim) => claim.claim_id === id)));
  }
});
