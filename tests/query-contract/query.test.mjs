import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocument } from 'yaml';
import { buildDataset } from '../../scripts/export-data.mjs';
import { lookup } from '../../scripts/lookup.mjs';

import { publicDataset } from '../../scripts/export-public.mjs';

const repo = fileURLToPath(new URL('../../', import.meta.url));
test('reviewed snapshot is deterministic and candidate-only records are excluded', () => {
  const root = mkdtempSync(join(tmpdir(), 'pqc-export-'));
  try {
    mkdirSync(join(root, 'data', 'candidates'), { recursive: true });
    cpSync(join(repo, 'data', 'reviewed'), join(root, 'data', 'reviewed'), { recursive: true });
    const first = buildDataset(root);
    const source = { ...first.evidence[0], id: 'candidate-source-for-export-test', review_status: 'candidate', reviewed_at: null };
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
  assert.ok(entity.assessments.some((view) => view.risk_level === 'unknown' && view.assessment_status === 'needs_context'));
  assert.ok(result.evidence.length >= 2);
  const iana = result.evidence.find((source) => source.id === 'iana-tls-cipher-suites-1301');
  assert.equal(iana.source_published_at, '2018-05-29');
  assert.equal(iana.source_updated_at, '2025-08-12');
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
    && row.risk_level === 'unknown' && row.scope.usages.includes('pre-hash-signature')));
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
      assert.ok(match.assessments.every((item) => item.risk_level === 'unknown'));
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
    assert.ok(risk.entities[0].assessments.every((item) => item.risk_level === 'unknown'));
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
  assert.ok(legacy.assessments.some((a) => a.assessment_status === 'needs_parameters' && a.risk_level === 'unknown'));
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

test('JOSE ES384 exposes its binding and encoding without adopting the registry description or a COSE namesake', () => {
  const dataset = buildDataset(repo);
  const full = lookup(dataset, 'ES384', 'iana.jose.alg');
  assert.equal(full.status, 'matched');
  assert.deepEqual(full.entities.map((entity) => entity.id), ['jose-es384']);
  const [entry] = full.entities;
  assert.equal(entry.synonyms, undefined);
  assert.equal(lookup(dataset, 'ECDSA using P-384 and SHA-384').status, 'unrecognized');
  assert.deepEqual(entry.parameters, {
    signature_hash: { value: 'SHA-384' },
    named_curve: { value: 'P-384' },
    ecdsa_component_length: { value: 384, unit: 'bits' },
    jws_signature_length: { value: 96, unit: 'octets' },
  });
  for (const entity of dataset.entities) {
    assert.equal(entity.parameters?.elliptic_curve, undefined);
    for (const [key, parameter] of Object.entries(entity.parameters ?? {})) {
      if (parameter.value === 'P-384') assert.equal(key, 'named_curve');
    }
  }
  assert.equal(entry.registry.original_status, 'JOSE Implementation Requirements: Optional');
  const identifier = entry.identifiers.find((item) => item.namespace === 'iana.jose.alg');
  assert.deepEqual(identifier.claim_ids, ['jose-es384-registration']);
  assert.deepEqual(entry.registry.claim_ids, ['jose-es384-implementation-requirement']);
  assert.deepEqual(entry.targets, [{
    entity_ref: 'ecdsa-signature-fips186',
    claim_ids: ['jose-es384-binding'],
  }]);
  assert.equal(full.linked_entities[0].id, 'ecdsa-signature-fips186');
  assert.ok(entry.assessments.every((item) => item.assessment_status === 'not_applicable' && !Object.hasOwn(item, 'risk_level')));

  const risk = lookup(dataset, 'ES384', 'iana.jose.alg', 'risk');
  const visible = new Map(risk.entities[0].claims.map((claim) => [claim.claim_id, claim]));
  assert.equal(visible.get('jose-es384-binding').scope.parameters.named_curve.value, 'P-384');
  assert.equal(visible.get('jose-es384-binding').scope.parameters.signature_hash.value, 'SHA-384');
  assert.equal(visible.get('jose-es384-signature-encoding').scope.parameters.ecdsa_component_length.value, 384);
  assert.equal(visible.get('jose-es384-signature-encoding').scope.parameters.jws_signature_length.value, 96);
  assert.equal(visible.has('jose-es384-registration'), false);
  assert.equal(visible.has('jose-es384-fully-specified'), false);
  assert.deepEqual(risk.linked_entities.map((entity) => entity.id), ['ecdsa-signature-fips186']);
  assert.ok(risk.linked_entities[0].assessments.some((item) =>
    item.risk_level === 'quantum-vulnerable' && item.claim_ids.includes('ecdsa-signature-qv')));
  assert.ok(risk.entities[0].assessments.every((item) => item.assessment_status === 'not_applicable' && !Object.hasOwn(item, 'risk_level')));
  const policy = lookup(dataset, 'ES384', 'iana.jose.alg', 'policy');
  assert.deepEqual(policy.entities[0].institutional_stances, []);
  assert.equal(policy.linked_entities, undefined);
  assert.deepEqual(policy.evidence, []);

  assert.deepEqual(dataset.evidence_usage['iana-jose-es384'], [
    { entity_id: 'jose-es384', claim_id: 'jose-es384-registration' },
    { entity_id: 'jose-es384', claim_id: 'jose-es384-implementation-requirement' },
  ]);
  assert.deepEqual(dataset.evidence_usage['rfc7518-jose-es384'], [
    { entity_id: 'jose-es384', claim_id: 'jose-es384-binding' },
    { entity_id: 'jose-es384', claim_id: 'jose-es384-signature-encoding' },
  ]);
  assert.deepEqual(dataset.evidence_usage['rfc9864-jose-ecdsa-fully-specified'], [
    { entity_id: 'jose-es384', claim_id: 'jose-es384-fully-specified' },
  ]);
  assert.equal(dataset.evidence_usage['rfc9864-cose-es384-deprecated'], undefined);
  assert.ok(dataset.evidence_usage['nist-ir8547-signatures'].every((use) => use.entity_id !== 'jose-es384'));
  const iana = full.evidence.find((source) => source.id === 'iana-jose-es384');
  assert.equal(iana.url, 'https://www.iana.org/assignments/jose/jose.xml');
  assert.equal(iana.source_published_at, '2015-01-23');
  assert.equal(iana.source_updated_at, '2015-01-30');
  assert.match(iana.locator, /date="2015-01-23"/);
  assert.match(iana.locator, /updated="2015-01-30"/);
  assert.match(iana.locator, /^registry\[@id="web-signature-encryption-algorithms"\]\/record\[value="ES384"\]/);
  const rfc = full.evidence.find((source) => source.id === 'rfc7518-jose-es384');
  assert.equal(rfc.url, 'https://www.rfc-editor.org/rfc/rfc7518.html#section-3.4');
  assert.match(rfc.locator, /§3\.4/);
  assert.match(rfc.locator, /96/);
  assert.match(rfc.locator, /\[DSS\]/);
  assert.doesNotMatch(rfc.locator, /§3\.1|§3\.5|§7\.1|ES256/);
  const fullySpecified = full.evidence.find((source) => source.id === 'rfc9864-jose-ecdsa-fully-specified');
  assert.match(fullySpecified.locator, /§2\.1/);
  assert.doesNotMatch(fullySpecified.locator, /§4\.2\.2|Updates/);
  const registration = entry.claims.find((claim) => claim.claim_id === 'jose-es384-registration');
  const requirement = entry.claims.find((claim) => claim.claim_id === 'jose-es384-implementation-requirement');
  assert.equal(requirement.claim_id, entry.registry.claim_ids[0]);
  assert.match(registration.statement, /IANA registers ES384 as a JOSE alg value/);
  assert.match(requirement.statement, /Optional\.$/);

  const root = mkdtempSync(join(tmpdir(), 'pqc-es384-status-'));
  try {
    cpSync(join(repo, 'data'), join(root, 'data'), { recursive: true });
    const path = join(root, 'data/reviewed/entity/jose-es384.yaml');
    // Query isolation only. This copy does not record previous_statuses.
    const record = parseDocument(readFileSync(path, 'utf8')).toJS();
    const oldRegistration = record.claims.find((claim) => claim.claim_id === 'jose-es384-registration');
    const oldRequirement = record.claims.find((claim) => claim.claim_id === 'jose-es384-implementation-requirement');
    const oldBinding = record.claims.find((claim) => claim.claim_id === 'jose-es384-binding');
    assert.equal(oldRequirement.statement, requirement.statement);
    oldRequirement.statement = 'IANA lists the JOSE Implementation Requirements for ES384 as Deprecated.';
    record.registry.original_status = 'JOSE Implementation Requirements: Deprecated';
    writeFileSync(path, JSON.stringify(record));
    const after = buildDataset(root);
    const updated = lookup(after, 'ES384', 'iana.jose.alg').entities[0];
    assert.equal(updated.registry.original_status, 'JOSE Implementation Requirements: Deprecated');
    assert.equal(updated.claims.find((claim) => claim.claim_id === oldRequirement.claim_id).statement,
      oldRequirement.statement);
    assert.equal(updated.claims.find((claim) => claim.claim_id === oldRegistration.claim_id).statement,
      oldRegistration.statement);
    assert.equal(updated.claims.find((claim) => claim.claim_id === oldBinding.claim_id).statement,
      oldBinding.statement);
    assert.deepEqual(updated.identifiers, entry.identifiers);
    assert.deepEqual(updated.parameters, entry.parameters);
    assert.deepEqual(updated.targets, entry.targets);
    assert.deepEqual(lookup(after, 'ES384', 'iana.jose.alg', 'risk'), risk);
    assert.deepEqual(lookup(after, 'ES384', 'iana.jose.alg', 'policy'), policy);
    assert.deepEqual(after.evidence_usage['rfc7518-jose-es384'], dataset.evidence_usage['rfc7518-jose-es384']);
    assert.deepEqual(after.evidence_usage['iana-jose-es384'], dataset.evidence_usage['iana-jose-es384']);
    assert.deepEqual(lookup(after, 'ecdsa-signature-fips186', undefined, 'risk'),
      lookup(dataset, 'ecdsa-signature-fips186', undefined, 'risk'));
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('public data retains scoped R16 evidence and excludes maintenance metadata', () => {
  const maintained = buildDataset(repo);
  const data = publicDataset(maintained);
  for (const [id, view, field] of [
    ['ML-DSA-44', 'risk', 'cryptographic_analysis'],
    ['rsa-signature-fips186', 'policy', 'institutional_stances'],
  ]) {
    const actual = lookup(data, id, undefined, view).entities[0][field];
    const expected = lookup(maintained, id, undefined, view).entities[0][field];
    assert.ok(actual.length > 0);
    assert.deepEqual(actual, expected);
  }
  const { entities: [sha1], evidence } = lookup(data, 'sha1-signature-hash');
  assert.deepEqual(sha1.assessments.map(({ risk_level }) => risk_level), ['weak']);
  assert.deepEqual(sha1.assessments[0].scope.usages, ['digital-signature']);
  const mapping = sha1.claims.find((claim) => claim.rule_id === 'R16-A');
  assert.ok(sha1.assessments[0].claim_ids.includes(mapping.claim_id));
  assert.ok(evidence.some((item) => mapping.evidence_ids.includes(item.id) && item.locator.includes('Table 3')));
  assert.equal(lookup(data, 'HMAC-SHA1').status, 'unrecognized');
  const levels = new Set(data.entities.flatMap((entity) => entity.assessments
    .filter((row) => row.assessment_status !== 'not_applicable').map((row) => row.risk_level)));
  assert.deepEqual(levels, new Set(['weak', 'quantum-vulnerable', 'quantum-safe', 'unknown']));
  for (const item of [...data.entities, ...data.evidence, ...data.entities.flatMap((entry) => entry.claims)]) {
    assert.equal(Object.hasOwn(item, 'review'), false);
  }
});

test('public JSON and risk lookup expose machine-readable applicability rules without leaking policy rules (PQC-01)', () => {
  const dataset = buildDataset(repo);
  const pub = publicDataset(dataset);
  const evaluateRule = (rule, observed) => {
    for (const cond of rule.all_of) {
      if (!Object.hasOwn(observed, cond.parameter)) return 'indeterminate';
      const input = observed[cond.parameter];
      if ((input.unit ?? null) !== (cond.unit ?? null)) return 'indeterminate';
      if (cond.operator === 'lt' && !(input.value < cond.value)) return 'not_matched';
    }
    return 'matched';
  };
  const evaluateDisjunction = (rules, observed) => {
    const outcomes = rules.map((rule) => evaluateRule(rule, observed));
    if (outcomes.includes('matched')) return 'matched';
    if (outcomes.includes('indeterminate')) return 'indeterminate';
    return 'not_matched';
  };

  const pubShortRsa = pub.entities.find((item) => item.id === 'rsa-short-signature');
  const riskShortRsa = lookup(dataset, 'rsa-short-signature', undefined, 'risk').entities[0];
  // Risk view must not leak policy-only parameter_rules or claims.
  assert.deepEqual(riskShortRsa.parameter_rules.map((r) => r.rule_id), ['rsa-sig-below-2048']);
  assert.equal(riskShortRsa.claims.some((c) => c.claim_id === 'rsa-short-sig-verify-legacy-range'), false);

  for (const entity of [pubShortRsa, riskShortRsa]) {
    assert.ok(entity.parameter_requirements.some((req) => req.name === 'modulus_length' && req.unit === 'bits'));
    const weakAssessment = entity.assessments.find((row) => row.risk_level === 'weak');
    const quantumAssessment = entity.assessments.find((row) => row.risk_level === 'quantum-vulnerable');
    assert.deepEqual(weakAssessment.parameter_rule_ids, ['rsa-sig-below-2048']);
    assert.equal(quantumAssessment.parameter_rule_ids, undefined);
    const rule = entity.parameter_rules.find((item) => item.rule_id === 'rsa-sig-below-2048');
    assert.ok(rule);
    assert.ok(rule.claim_ids.every((id) => entity.claims.some((claim) => claim.claim_id === id)));
    assert.equal(evaluateRule(rule, { modulus_length: { value: 1024, unit: 'bits' } }), 'matched');
    assert.equal(evaluateRule(rule, { modulus_length: { value: 2048, unit: 'bits' } }), 'not_matched');
    assert.equal(evaluateRule(rule, {}), 'indeterminate');
  }

  // Multi-rule OR (DNF) semantics on dsa-short-signature (L < 2048 OR N < 224).
  const pubDsa = pub.entities.find((item) => item.id === 'dsa-short-signature');
  const dsaWeak = pubDsa.assessments.find((row) => row.risk_level === 'weak');
  assert.deepEqual(dsaWeak.parameter_rule_ids, ['dsa-short-l-below-2048', 'dsa-short-n-below-224']);
  const dsaRules = dsaWeak.parameter_rule_ids.map((id) => pubDsa.parameter_rules.find((r) => r.rule_id === id));
  assert.equal(evaluateDisjunction(dsaRules, { field_modulus_length: { value: 1024, unit: 'bits' } }), 'matched');
  assert.equal(evaluateDisjunction(dsaRules, { field_modulus_length: { value: 2048, unit: 'bits' }, subgroup_order_length: { value: 224, unit: 'bits' } }), 'not_matched');
  assert.equal(evaluateDisjunction(dsaRules, { field_modulus_length: { value: 2048, unit: 'bits' } }), 'indeterminate');
});

test('Sweet32 and TLS 1.0/1.1 mappings preserve narrowed primary-source wording (PQC-06)', () => {
  const pub = publicDataset(buildDataset(repo));
  for (const [id, observedVolume] of [
    ['blowfish', /705 GB/],
    ['tdea-3key', /610 GB/],
    ['tdea-3des', /610 GB/],
  ]) {
    const entity = pub.entities.find((item) => item.id === id);
    const mapping = entity.claims.find((claim) => claim.rule_id === 'R16-B');
    assert.match(mapping.rationale, /32 GiB/);
    assert.match(mapping.rationale, /785 GB/);
    assert.match(mapping.rationale, observedVolume);
    assert.match(mapping.rationale, /universal recovery threshold/i);
  }
  for (const id of ['tls-1-0', 'tls-1-1']) {
    const entity = pub.entities.find((item) => item.id === id);
    const mapping = entity.claims.find((claim) => claim.rule_id === 'R16-A');
    assert.ok(entity.assessments.some((row) => row.risk_level === 'weak' && row.scope.security_properties.includes('handshake-integrity')));
    assert.match(mapping.rationale, /does not establish the full prerequisites/i);
    assert.match(mapping.rationale, /SLOTH/i);
  }
});
