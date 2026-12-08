import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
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

test('JOSE PS identifiers expose independent scheme risk and keep observed RSA size unknown', () => {
  const data = buildDataset(repo);
  const namespace = 'iana.jose.alg';
  for (const [name, hash, saltBytes] of [
    ['PS256', 'SHA-256', 32], ['PS384', 'SHA-384', 48], ['PS512', 'SHA-512', 64],
  ]) {
    const full = lookup(data, name, namespace);
    const risk = lookup(data, name, namespace, 'risk');
    assert.equal(full.status, 'matched');
    assert.equal(full.entities.length, 1);
    const [entry] = full.entities;
    assert.equal(entry.parameters.signature_hash.value, hash);
    assert.equal(entry.parameters.mask_generation_function.value, 'MGF1');
    assert.equal(entry.parameters.mask_generation_hash.value, hash);
    assert.deepEqual(entry.parameters.salt_length, { value: saltBytes, unit: 'bytes' });
    assert.deepEqual(entry.parameters.minimum_rsa_modulus_length, { value: 2048, unit: 'bits' });
    assert.ok(!Object.hasOwn(entry.parameters, 'rsa_modulus_length'));

    for (const result of [full, risk]) {
      const [match] = result.entities;
      assert.deepEqual(match.targets.map((item) => item.entity_ref), ['rsassa-pss']);
      assert.ok(match.assessments.some((item) => item.assessment_status === 'needs_parameters'));
      assert.ok(match.assessments.every((item) => item.risk_level === null));
      assert.deepEqual(result.linked_entities.map((item) => item.id), ['rsassa-pss']);
      const [scheme] = result.linked_entities;
      assert.ok(scheme.assessments.some((item) => item.risk_level === 'quantum-vulnerable'
        && item.scope.attack_model && item.scope.security_properties.includes('signature-authenticity')));
      assert.ok(match.targets[0].claim_ids.every((id) => match.claims.some((claim) => claim.claim_id === id)));
      const used = [...match.claims, ...scheme.claims].flatMap((claim) => claim.evidence_ids);
      assert.deepEqual(new Set(result.evidence.map((source) => source.id)), new Set(used));
    }
    const policy = lookup(data, name, namespace, 'policy');
    assert.deepEqual(policy.entities[0].institutional_stances, []);
    assert.ok(!Object.hasOwn(policy, 'linked_entities'));
    assert.deepEqual(policy.evidence, []);
  }
  assert.equal(lookup(data, 'ps256', namespace).status, 'unrecognized');
  assert.equal(lookup(data, 'PS256', 'iana.tls-cipher-suites').status, 'unrecognized');
});

test('a revision to RFC 9864 section 6.1 reaches the JOSE RSA key-size claims', () => {
  const dataset = buildDataset(repo);
  const sourceId = 'rfc9864-rsa-signing';
  const uses = dataset.evidence_usage[sourceId];
  for (const name of ['PS256', 'PS384', 'PS512', 'RS256', 'RS384', 'RS512']) {
    const entry = lookup(dataset, name, 'iana.jose.alg').entities[0];
    const gaps = entry.assessment_gaps.filter((gap) => gap.assessment_status === 'needs_parameters');
    const cited = entry.claims.filter((claim) => claim.evidence_ids.includes(sourceId));
    assert.ok(cited.some((claim) => gaps.some((gap) => gap.claim_ids.includes(claim.claim_id))
      && uses.some((use) => use.entity_id === entry.id && use.claim_id === claim.claim_id)), name);
  }
});

test('JOSE RS source changes identify the affected fact and keep the scheme separate', () => {
  const dataset = buildDataset(repo);
  for (const [name, hash, requirement] of [
    ['RS256', 'SHA-256', 'Recommended'],
    ['RS384', 'SHA-384', 'Optional'],
    ['RS512', 'SHA-512', 'Optional'],
  ]) {
    const full = lookup(dataset, name, 'iana.jose.alg');
    assert.equal(full.status, 'matched');
    assert.equal(full.entities.length, 1);
    const [entry] = full.entities;
    assert.equal(entry.parameters.signature_hash.value, hash);
    assert.deepEqual(entry.parameters.minimum_rsa_modulus_length, { value: 2048, unit: 'bits' });
    assert.equal(entry.registry.original_status, 'JOSE Implementation Requirements: ' + requirement);
    const gap = entry.assessment_gaps.find((item) => item.assessment_status === 'needs_parameters');
    const gapClaims = entry.claims.filter((claim) => gap.claim_ids.includes(claim.claim_id));
    for (const source of ['rfc7518-jose-rs', 'rfc9864-rsa-signing', 'rfc7518-jose-ps']) {
      const supported = gapClaims.filter((claim) => claim.evidence_ids.includes(source));
      assert.equal(supported.length, 1, source);
      assert.deepEqual(supported[0].evidence_ids, [source]);
      assert.ok(dataset.evidence_usage[source].some((use) => use.claim_id === supported[0].claim_id));
      if (source === 'rfc7518-jose-rs') {
        assert.ok(entry.parameter_claim_ids.includes(supported[0].claim_id));
      }
    }
    const identifier = entry.identifiers.find((item) => item.namespace === 'iana.jose.alg');
    assert.ok(identifier.claim_ids.every((id) => !entry.registry.claim_ids.includes(id)));
    const risk = lookup(dataset, name, 'iana.jose.alg', 'risk');
    const bindingIds = risk.entities[0].targets[0].claim_ids;
    assert.ok(risk.entities[0].claims.some((claim) => bindingIds.includes(claim.claim_id)
      && claim.scope.parameters?.signature_hash?.value === hash));
    assert.ok(risk.entities[0].assessments.every((item) => item.risk_level === null));
    assert.deepEqual(risk.linked_entities.map((item) => item.id), ['rsassa-pkcs1-v1-5']);
    assert.ok(risk.linked_entities[0].assessments.some((item) =>
      item.risk_level === 'quantum-vulnerable' && item.scope.attack_model));
    const policy = lookup(dataset, name, 'iana.jose.alg', 'policy');
    assert.deepEqual(policy.entities[0].institutional_stances, []);
  }
});

test('JOSE EdDSA preserves historical evidence and conditional replacements without selecting a curve', () => {
  const data = buildDataset(repo);
  const namespace = 'iana.jose.alg';
  const family = 'eddsa-signature-fips186';
  const bare = lookup(data, 'EdDSA');
  assert.equal(bare.status, 'ambiguous');
  assert.deepEqual(new Set(bare.entities.map((entity) => entity.id)), new Set([family, 'jose-eddsa']));
  const specific = lookup(data, 'EdDSA', namespace);
  assert.equal(specific.status, 'matched');
  const [legacy] = specific.entities;
  assert.equal(legacy.id, 'jose-eddsa');
  assert.equal(legacy.parameters?.edwards_parameter_set, undefined);
  assert.ok(legacy.assessments.some((a) => a.assessment_status === 'needs_parameters' && a.risk_level === null));
  const [previous] = legacy.registry.previous_statuses;
  assert.match(previous.original_status, /Optional$/);
  assert.match(legacy.registry.original_status, /Deprecated$/);

  function supportingDocs(status) {
    const evidenceIds = legacy.claims.filter((claim) => status.claim_ids.includes(claim.claim_id))
      .flatMap((claim) => claim.evidence_ids);
    return specific.evidence.filter((evidence) => evidenceIds.includes(evidence.id)).map((evidence) => evidence.document_id);
  }
  assert.ok(supportingDocs(previous).includes('RFC 8037'));
  assert.ok(supportingDocs(legacy.registry).includes('RFC 9864'));
  assert.deepEqual(specific.linked_entities.map((entity) => entity.id), [family]);
  assert.deepEqual(lookup(data, 'EdDSA', namespace, 'policy').entities[0].institutional_stances, []);
  assert.ok(specific.linked_entities[0].assessments.some((a) => a.risk_level === 'quantum-vulnerable' && a.scope.attack_model));

  const replacements = legacy.migration_candidates;
  assert.equal(replacements.length, 2);
  for (const value of ['Ed25519', 'Ed448']) {
    const [replacement] = lookup(data, value, namespace).entities;
    assert.equal(replacement.parameters.edwards_parameter_set.value, value);
    assert.match(replacement.registry.original_status, /Optional$/);
    const choice = replacements.find((item) => item.target_ref === replacement.id);
    assert.ok(choice.limitations.some((condition) => condition.includes(value)));
    assert.ok(choice.claim_ids.every((id) => legacy.claims.some((claim) => claim.claim_id === id)));
  }
  const impacted = data.evidence_usage['rfc9864-jose-eddsa-deprecation'];
  assert.ok(impacted.some((use) => use.entity_id === legacy.id && legacy.registry.claim_ids.includes(use.claim_id)));
  assert.ok(impacted.every((use) => use.entity_id !== family && !previous.claim_ids.includes(use.claim_id)));
});

test('replaying the JOSE registration update preserves the linked family and unrelated output', () => {
  const root = mkdtempSync(join(tmpdir(), 'pqc-registration-update-'));
  try {
    cpSync(join(repo, 'data'), join(root, 'data'), { recursive: true });
    const path = join(root, 'data/reviewed/entity/jose-eddsa.yaml');
    const currentYaml = readFileSync(path, 'utf8');
    const current = lookup(buildDataset(root), 'EdDSA', 'iana.jose.alg').entities[0];
    // Reconstruct just the old registration from a reviewed historical assertion.
    // The control records are fixed to today's snapshot for this software replay.
    const historical = current.registry.previous_statuses[0];
    const old = {
      ...current,
      registry: { name: current.registry.name, ...historical },
      identifiers: current.identifiers.map(id => ({ ...id, claim_ids: historical.claim_ids })),
      claims: current.claims.filter(claim => historical.claim_ids.includes(claim.claim_id)),
      targets: [],
      gaps: ['This replay isolates the RFC 8037 registration.'],
    };
    delete old.assessments;
    delete old.assessment_gaps;
    delete old.migration_candidates;
    writeFileSync(path, JSON.stringify(old));
    const before = buildDataset(root);
    const original = lookup(before, 'EdDSA', 'iana.jose.alg').entities[0];
    assert.match(original.registry.original_status, /Optional$/);
    assert.deepEqual(before.evidence_usage['rfc8037-jose-eddsa-registration'],
      [{ entity_id: old.id, claim_id: historical.claim_ids[0] }]);

    writeFileSync(path, currentYaml);
    const after = buildDataset(root);
    const updated = lookup(after, 'EdDSA', 'iana.jose.alg').entities[0];
    assert.match(updated.registry.original_status, /Deprecated$/);
    assert.deepEqual(updated.registry.previous_statuses[0].claim_ids, original.registry.claim_ids);
    assert.deepEqual(after.evidence_usage['rfc9864-jose-eddsa-deprecation'],
      [{ entity_id: old.id, claim_id: 'jose-eddsa-registration' }]);
    assert.deepEqual(after.entities.filter(record => record.id !== old.id),
      before.entities.filter(record => record.id !== old.id));
    for (const view of ['risk', 'policy']) {
      assert.deepEqual(lookup(after, 'eddsa-signature-fips186', undefined, view),
        lookup(before, 'eddsa-signature-fips186', undefined, view));
    }
  } finally { rmSync(root, { recursive: true, force: true }); }
});
