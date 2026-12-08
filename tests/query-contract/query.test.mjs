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
