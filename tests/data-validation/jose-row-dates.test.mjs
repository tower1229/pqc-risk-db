import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocument } from 'yaml';
import { XMLParser } from 'fast-xml-parser';

const test = process.env.NODE_TEST_CONTEXT == null
  ? () => {}
  : (await import('node:test')).default;

const repo = fileURLToPath(new URL('../../', import.meta.url));
const reviewedDir = join(repo, 'data', 'reviewed');
const entityDir = join(reviewedDir, 'entity');
const evidenceDir = join(reviewedDir, 'evidence');
const fixturePath = fileURLToPath(new URL('./fixtures/jose-row-dates.xml', import.meta.url));
const JOSE_CITATION = /https:\/\/www\.iana\.org\/assignments\/jose\/jose\.(?:xml|xhtml)/;

// 预期子表只写在这里。不要从 locator、证据 ID 或文件名反推。
const EXPECTED_SUBTABLE = Object.freeze({
  'iana.jose.alg': 'web-signature-encryption-algorithms',
});

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  parseAttributeValue: false,
  parseTagValue: false,
  trimValues: true,
  ignoreDeclaration: true,
  ignorePiTags: true,
  isArray: (tagName) => tagName === 'registry' || tagName === 'record',
});

function filesUnder(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isSymbolicLink()) return [];
    if (entry.isDirectory()) return filesUnder(path);
    return entry.isFile() ? [path] : [];
  });
}

function trackedFiles() {
  return [...filesUnder(reviewedDir), fixturePath].sort();
}

const diskSnapshot = new Map(trackedFiles().map((path) => [path, readFileSync(path)]));

function assertUntouched() {
  assert.deepEqual(trackedFiles(), [...diskSnapshot.keys()].sort());
  for (const [path, bytes] of diskSnapshot) {
    assert.equal(Buffer.compare(readFileSync(path), bytes), 0, `测试写回了 ${relative(repo, path)}`);
  }
}

function readYaml(path) {
  const doc = parseDocument(readFileSync(path, 'utf8'), { uniqueKeys: true });
  assert.equal(doc.errors.length, 0, `${path}: invalid YAML`);
  return doc.toJS();
}

function loadDir(dir) {
  return readdirSync(dir)
    .filter((name) => name.endsWith('.yaml') || name.endsWith('.yml'))
    .sort()
    .map((name) => readYaml(join(dir, name)));
}

function diskInputs() {
  return {
    entities: loadDir(entityDir),
    evidence: loadDir(evidenceDir),
    xml: readFileSync(fixturePath, 'utf8'),
  };
}

function cloneInputs() {
  const inputs = diskInputs();
  return {
    entities: structuredClone(inputs.entities),
    evidence: structuredClone(inputs.evidence),
    xml: inputs.xml,
  };
}

function byId(records, id) {
  const found = records.find((record) => record.id === id);
  assert.ok(found, `缺少 ${id}`);
  return found;
}

function attribute(record, name) {
  const key = `@_${name}`;
  if (!Object.hasOwn(record, key)) return undefined;
  return record[key];
}

function citesJose(record) {
  return JOSE_CITATION.test(String(record.url ?? '')) || JOSE_CITATION.test(String(record.locator ?? ''));
}

function indexFixture(xml) {
  const top = parser.parse(xml).registry?.[0];
  assert.equal(top?.['@_id'], 'jose');
  assert.equal(Object.hasOwn(top, '@_updated'), false, '组日期不应写成根元素属性');
  assert.equal(typeof top.updated, 'string');
  assert.notEqual(top.updated, '', '组级 updated 元素为空');
  const rows = new Map();
  for (const registry of top.registry ?? []) {
    const registryId = registry['@_id'];
    assert.equal(typeof registryId, 'string');
    for (const record of registry.record ?? []) {
      assert.equal(typeof record.value, 'string', `${registryId} 的 value 不是文本`);
      const key = `${registryId}\0${record.value}`;
      assert.equal(rows.has(key), false, `同一子表出现重复注册值 ${registryId} ${record.value}`);
      rows.set(key, {
        registryId,
        value: record.value,
        date: attribute(record, 'date'),
        updated: attribute(record, 'updated'),
      });
    }
  }
  return { groupUpdated: top.updated, rows };
}

function placesIn(record) {
  assert.equal(typeof record.locator, 'string', `${record.id}: locator 不是文本`);
  const registry = record.locator.match(/id 为 ([a-z0-9-]+) 的 registry/);
  assert.ok(registry, `${record.id}: locator 没有子表 id，无法登记该证据`);
  const values = [...record.locator.matchAll(/([A-Za-z0-9_.+-]+) 的 record/g)].map((match) => match[1]);
  assert.ok(values.length > 0, `${record.id}: locator 没有注册值，无法登记该证据`);
  return values.map((value) => ({ registryId: registry[1], value }));
}

function show(value) {
  return value === undefined ? '未提供' : JSON.stringify(value);
}

function rowState(row) {
  return `${row.date === undefined ? '缺date' : row.date}\0${row.updated === undefined ? '缺updated' : row.updated}`;
}

function rowLabel(row) {
  return `${row.registryId} ${row.value}`;
}

function rowSet(rows) {
  return [...new Set(rows.map(rowLabel))].sort();
}

function subtableSet(rows) {
  return [...new Set(rows.map((row) => row.registryId))].sort().join('、');
}

function assertRowsShareOneDate(record, rows) {
  if (new Set(rows.map(rowState)).size <= 1) return;
  const detail = rows.map((row) => `${row.registryId} ${row.value} date=${show(row.date)} updated=${show(row.updated)}`).join('；');
  assert.fail(`${record.id}: 一份证据无法同时表达 ${detail}`);
}

function assertMatchesRow(record, row, groupUpdated) {
  const where = `${record.id} ${row.registryId} ${row.value}`;
  assert.equal(typeof record.source_published_at, 'string', `${where}: source_published_at 应为文本`);
  assert.equal(
    record.source_published_at,
    row.date,
    `${where}: source_published_at=${show(record.source_published_at)}，该行 date=${show(row.date)}，组 updated=${show(groupUpdated)}`,
  );
  if (row.updated === undefined) {
    assert.equal(
      Object.hasOwn(record, 'source_updated_at'),
      false,
      `${where}: 原文未提供 updated，source_updated_at=${show(record.source_updated_at)}，不能改用组 updated=${show(groupUpdated)}`,
    );
    return;
  }
  assert.equal(typeof row.updated, 'string', `${where}: 行 updated 不是文本`);
  assert.notEqual(row.updated, '', `${where}: 行 updated 是空字符串，不能当成缺失`);
  assert.equal(
    record.source_updated_at,
    row.updated,
    `${where}: source_updated_at=${show(record.source_updated_at)}，该行 updated=${show(row.updated)}，组 updated=${show(groupUpdated)}`,
  );
}

function claimsOf(entity) {
  const claims = new Map();
  for (const claim of entity.claims ?? []) {
    assert.equal(claims.has(claim.claim_id), false, `${entity.id}: 重复主张 ${claim.claim_id}`);
    claims.set(claim.claim_id, claim);
  }
  return claims;
}

export function verifyJoseRows({ entities, evidence, xml }) {
  assert.ok(Array.isArray(entities) && entities.length > 0, 'entities 为空');
  assert.ok(Array.isArray(evidence) && evidence.length > 0, 'evidence 为空');
  assert.equal(typeof xml, 'string', 'xml 不是文本');

  const evidenceById = new Map();
  for (const record of evidence) {
    assert.equal(typeof record.id, 'string', '证据缺少 id');
    assert.equal(evidenceById.has(record.id), false, `重复证据 ${record.id}`);
    evidenceById.set(record.id, record);
  }

  const expectedByEvidence = new Map();
  const ownerByRow = new Map();
  function addRow(evidenceId, row) {
    const key = `${row.registryId}\0${row.value}`;
    const owner = ownerByRow.get(key);
    if (owner !== undefined && owner !== evidenceId) {
      assert.fail(`重复证据 ${owner} 与 ${evidenceId} 同时指向 ${row.registryId} ${row.value}`);
    }
    ownerByRow.set(key, evidenceId);
    let rows = expectedByEvidence.get(evidenceId);
    if (!rows) {
      rows = new Map();
      expectedByEvidence.set(evidenceId, rows);
    }
    rows.set(key, row);
  }

  for (const entity of entities) {
    const claims = claimsOf(entity);
    for (const identifier of entity.identifiers ?? []) {
      const registryId = EXPECTED_SUBTABLE[identifier.namespace];
      if (registryId === undefined) continue;
      assert.equal(typeof identifier.value, 'string', `${entity.id}: 注册值不是文本`);
      assert.notEqual(identifier.value, '', `${entity.id}: 注册值为空`);
      const claimIds = identifier.claim_ids;
      assert.ok(Array.isArray(claimIds) && claimIds.length > 0, `${entity.id} ${identifier.value}: 登记标识没有主张`);
      const joseIds = [];
      for (const claimId of claimIds) {
        const claim = claims.get(claimId);
        assert.ok(claim, `${entity.id}: 缺少登记主张 ${claimId}`);
        const evidenceIds = claim.evidence_ids ?? [];
        assert.ok(Array.isArray(evidenceIds), `${entity.id} ${claimId}: evidence_ids 不是数组`);
        for (const evidenceId of evidenceIds) {
          const record = evidenceById.get(evidenceId);
          assert.ok(record, `${entity.id} ${claimId}: 缺少证据 ${evidenceId}`);
          if (!citesJose(record)) continue;
          joseIds.push(evidenceId);
          addRow(evidenceId, { registryId, value: identifier.value });
        }
      }
      if (joseIds.length === 0) {
        assert.fail(`${entity.id} ${identifier.value}: 登记主张没有 JOSE 行证据`);
      }
    }
  }
  assert.ok(expectedByEvidence.size > 0, '没有从登记主张得到 IANA JOSE 行');

  const identityFailures = [];
  const matched = [];
  for (const evidenceId of [...expectedByEvidence.keys()].sort()) {
    const record = evidenceById.get(evidenceId);
    const expectedRows = [...expectedByEvidence.get(evidenceId).values()];
    const actualRows = placesIn(record);
    const expectedLabels = rowSet(expectedRows);
    const actualLabels = rowSet(actualRows);
    if (expectedLabels.join('\n') !== actualLabels.join('\n')) {
      identityFailures.push(
        `${evidenceId}: 预期子表 ${subtableSet(expectedRows)}，实际子表 ${subtableSet(actualRows)}；预期行 ${expectedLabels.join('、')}；实际行 ${actualLabels.join('、')}`,
      );
      continue;
    }
    matched.push({ record, rows: expectedRows });
  }
  if (identityFailures.length > 0) assert.fail(identityFailures.join('\n'));

  const index = indexFixture(xml);
  const checked = [];
  for (const { record, rows } of matched) {
    const parsed = rows.map((place) => {
      const row = index.rows.get(`${place.registryId}\0${place.value}`);
      assert.ok(row, `${record.id}: 夹具缺少 ${place.registryId} ${place.value}`);
      return row;
    });
    assertRowsShareOneDate(record, parsed);
    for (const row of parsed) {
      assertMatchesRow(record, row, index.groupUpdated);
      checked.push({
        evidenceId: record.id,
        registryId: row.registryId,
        value: row.value,
        date: row.date,
        updated: row.updated,
        sourcePublishedAt: record.source_published_at,
        hasSourceUpdatedAt: Object.hasOwn(record, 'source_updated_at'),
      });
    }
  }

  return {
    groupUpdated: index.groupUpdated,
    coverage: [...expectedByEvidence.entries()]
      .map(([id, rows]) => ({
        id,
        rows: [...rows.values()].map(rowLabel).sort(),
      }))
      .sort((left, right) => left.id.localeCompare(right.id)),
    checked,
  };
}

function sliceRegistry(xml, id) {
  const match = xml.match(new RegExp(`<registry id="${id}">[\\s\\S]*?</registry>`));
  assert.ok(match, `缺少子表 ${id}`);
  return match[0];
}

function replaceCurveEd25519(xml, openingTag) {
  const pattern = /(<registry id="web-key-elliptic-curve">\s*)<record\b[^>]*>(\s*<value>Ed25519<\/value>)/;
  assert.match(xml, pattern, '曲线表缺少 Ed25519');
  const next = xml.replace(pattern, `$1${openingTag}$2`);
  assert.notEqual(next, xml);
  assert.equal(
    sliceRegistry(next, 'web-signature-encryption-algorithms'),
    sliceRegistry(xml, 'web-signature-encryption-algorithms'),
    '算法表被改动',
  );
  assert.match(
    sliceRegistry(next, 'web-key-elliptic-curve'),
    /<record date="2016-08-22" updated="2017-02-23">\s*<value>Ed448<\/value>/,
  );
  return next;
}

function replaceRecordOpening(xml, value, openingTag) {
  const source = `<record\\b[^>]*>(\\s*<value>${value}</value>)`;
  const matches = [...xml.matchAll(new RegExp(source, 'g'))];
  assert.equal(matches.length, 1, `${value} 的 record 不唯一`);
  const next = xml.replace(new RegExp(source), `${openingTag}$1`);
  assert.notEqual(next, xml);
  return next;
}

function swapLocators(evidence, leftId, rightId) {
  const left = byId(evidence, leftId);
  const right = byId(evidence, rightId);
  const held = left.locator;
  left.locator = right.locator;
  right.locator = held;
}

test('a missing updated attribute stays absent and an empty one stays empty', () => {
  const parsed = parser.parse('<registry xmlns="http://www.iana.org/assignments" id="sample"><record date="2015-01-23" updated=""/><record date="2015-01-23"/></registry>');
  const [emptyRow, absentRow] = parsed.registry[0].record;
  assert.equal(Object.hasOwn(emptyRow, '@_updated'), true);
  assert.equal(emptyRow['@_updated'], '');
  assert.equal(attribute(emptyRow, 'updated'), '');
  assert.equal(Object.hasOwn(absentRow, '@_updated'), false);
  assert.equal(attribute(absentRow, 'updated'), undefined);
  assertUntouched();
});

test('reviewed JOSE rows match the official fixture', () => {
  const result = verifyJoseRows(diskInputs());
  const byCoverage = new Map(result.coverage.map((item) => [item.id, item.rows]));
  const namedIds = readdirSync(evidenceDir)
    .filter((name) => name.startsWith('iana-jose-') && (name.endsWith('.yaml') || name.endsWith('.yml')))
    .map((name) => readYaml(join(evidenceDir, name)).id)
    .sort();
  assert.deepEqual(result.coverage.map((item) => item.id), namedIds);
  assert.deepEqual(byCoverage.get('iana-jose-ps-algorithms'), [
    'web-signature-encryption-algorithms PS256',
    'web-signature-encryption-algorithms PS384',
    'web-signature-encryption-algorithms PS512',
  ]);
  assert.deepEqual(byCoverage.get('iana-jose-eddsa-algorithms'), [
    'web-signature-encryption-algorithms Ed25519',
    'web-signature-encryption-algorithms Ed448',
  ]);
  assert.deepEqual(byCoverage.get('iana-jose-eddsa'), ['web-signature-encryption-algorithms EdDSA']);
  assert.deepEqual(byCoverage.get('iana-jose-rs256'), ['web-signature-encryption-algorithms RS256']);
  assert.deepEqual(byCoverage.get('iana-jose-rs384'), ['web-signature-encryption-algorithms RS384']);
  assert.deepEqual(byCoverage.get('iana-jose-rs512'), ['web-signature-encryption-algorithms RS512']);
  assert.deepEqual(byCoverage.get('iana-jose-es384'), ['web-signature-encryption-algorithms ES384']);
  assertUntouched();
});

test('a row date that differs from the group update stays on that row', () => {
  const result = verifyJoseRows(diskInputs());
  const differed = result.checked.filter((row) => row.updated !== undefined && row.updated !== result.groupUpdated);
  assert.ok(differed.length > 0, '夹具没有行修订日与组更新时间不同的已引用行');
  for (const row of differed) assert.equal(row.hasSourceUpdatedAt, true);
  assertUntouched();
});

test('a record without updated does not inherit the group update time', () => {
  const result = verifyJoseRows(diskInputs());
  const missing = result.checked.filter((row) => row.updated === undefined);
  assert.ok(missing.length > 0, '夹具没有被证据引用且缺少 updated 的行');
  for (const row of missing) {
    assert.equal(row.hasSourceUpdatedAt, false, `${row.evidenceId} ${row.registryId} ${row.value}`);
    assert.notEqual(row.sourcePublishedAt, result.groupUpdated, `${row.evidenceId} 把组日期写成了登记日`);
  }
  assertUntouched();
});

test('swapped RS256 and RS512 locators fail even when the dates match', () => {
  const inputs = cloneInputs();
  const left = byId(inputs.evidence, 'iana-jose-rs256');
  const right = byId(inputs.evidence, 'iana-jose-rs512');
  assert.equal(left.source_published_at, '2015-01-23');
  assert.equal(left.source_updated_at, '2015-05-06');
  assert.equal(right.source_published_at, '2015-01-23');
  assert.equal(right.source_updated_at, '2015-05-06');
  swapLocators(inputs.evidence, 'iana-jose-rs256', 'iana-jose-rs512');
  assert.equal(left.source_published_at, '2015-01-23');
  assert.equal(left.source_updated_at, '2015-05-06');
  assert.equal(right.source_published_at, '2015-01-23');
  assert.equal(right.source_updated_at, '2015-05-06');
  assert.match(left.locator, /RS512 的 record/);
  assert.match(right.locator, /RS256 的 record/);
  assert.throws(() => verifyJoseRows(inputs), (error) => {
    assert.match(error.message, /预期行 web-signature-encryption-algorithms RS256/);
    assert.match(error.message, /实际行 web-signature-encryption-algorithms RS512/);
    assert.match(error.message, /预期行 web-signature-encryption-algorithms RS512/);
    assert.match(error.message, /实际行 web-signature-encryption-algorithms RS256/);
    assert.doesNotMatch(error.message, /source_published_at/);
    return true;
  });
  assertUntouched();
});

test('the same curve registration date does not reject the algorithm row', () => {
  const inputs = cloneInputs();
  const evidence = byId(inputs.evidence, 'iana-jose-eddsa-algorithms');
  assert.match(evidence.locator, /id 为 web-signature-encryption-algorithms 的 registry/);
  assert.equal(Object.hasOwn(evidence, 'source_updated_at'), false);
  const xml = replaceCurveEd25519(inputs.xml, '<record date="2025-05-12" updated="2017-02-23">');
  assert.match(
    sliceRegistry(xml, 'web-key-elliptic-curve'),
    /<record date="2025-05-12" updated="2017-02-23">\s*<value>Ed25519<\/value>/,
  );
  const result = verifyJoseRows({ ...inputs, xml });
  assert.deepEqual(
    result.coverage.find((item) => item.id === 'iana-jose-eddsa-algorithms').rows,
    ['web-signature-encryption-algorithms Ed25519', 'web-signature-encryption-algorithms Ed448'],
  );
  assertUntouched();
});

test('a curve row with the same date and no updated still passes', () => {
  const inputs = cloneInputs();
  const xml = replaceCurveEd25519(inputs.xml, '<record date="2025-05-12">');
  const curve = sliceRegistry(xml, 'web-key-elliptic-curve');
  const algorithms = sliceRegistry(xml, 'web-signature-encryption-algorithms');
  assert.match(curve, /<record date="2025-05-12">\s*<value>Ed25519<\/value>/);
  assert.doesNotMatch(curve, /<record date="2025-05-12"[^>]*updated=/);
  assert.match(algorithms, /<record date="2025-05-12">\s*<value>Ed25519<\/value>/);
  verifyJoseRows({ ...inputs, xml });
  assertUntouched();
});

test('a locator that names the curve subtable fails before comparing dates', () => {
  const inputs = cloneInputs();
  const record = byId(inputs.evidence, 'iana-jose-eddsa-algorithms');
  const from = 'id 为 web-signature-encryption-algorithms 的 registry';
  const to = 'id 为 web-key-elliptic-curve 的 registry';
  assert.equal(record.locator.includes(from), true);
  assert.match(record.locator, /不得使用 web-key-elliptic-curve 同名行/);
  record.locator = record.locator.replace(from, to);
  assert.equal(record.locator.includes(from), false);
  assert.equal((record.locator.match(/id 为 web-key-elliptic-curve 的 registry/g) ?? []).length, 1);
  assert.match(record.locator, /不得使用 web-key-elliptic-curve 同名行/);
  assert.throws(() => verifyJoseRows(inputs), (error) => {
    assert.match(error.message, /预期子表 web-signature-encryption-algorithms/);
    assert.match(error.message, /实际子表 web-key-elliptic-curve/);
    assert.match(error.message, /预期行 web-signature-encryption-algorithms Ed25519/);
    assert.match(error.message, /实际行 web-key-elliptic-curve Ed25519/);
    assert.doesNotMatch(error.message, /source_published_at|该行 date|该行 updated|串到子表/);
    return true;
  });
  assertUntouched();
});

test('the expected registered value comes from the identifier, not the evidence id', () => {
  const inputs = cloneInputs();
  const entity = byId(inputs.entities, 'jose-rs256');
  const identifier = entity.identifiers.find((item) => item.namespace === 'iana.jose.alg');
  assert.equal(identifier.value, 'RS256');
  identifier.value = 'RS256X';
  assert.throws(() => verifyJoseRows(inputs), (error) => {
    assert.match(error.message, /预期行 web-signature-encryption-algorithms RS256X/);
    assert.match(error.message, /实际行 web-signature-encryption-algorithms RS256/);
    assert.doesNotMatch(error.message, /source_published_at/);
    return true;
  });
  assertUntouched();
});

test('an implementation-requirement claim does not supply row identity', () => {
  const inputs = cloneInputs();
  const entity = byId(inputs.entities, 'jose-es384');
  assert.deepEqual(entity.registry.claim_ids, ['jose-es384-implementation-requirement']);
  const implementation = entity.claims.find((claim) => claim.claim_id === 'jose-es384-implementation-requirement');
  const registration = entity.claims.find((claim) => claim.claim_id === 'jose-es384-registration');
  assert.deepEqual(implementation.evidence_ids, ['iana-jose-es384']);
  assert.deepEqual(registration.evidence_ids, ['iana-jose-es384']);
  registration.evidence_ids = [];
  assert.throws(() => verifyJoseRows(inputs), (error) => {
    assert.match(error.message, /jose-es384 ES384: 登记主张没有 JOSE 行证据/);
    assert.doesNotMatch(error.message, /source_published_at|预期行/);
    return true;
  });
  assertUntouched();
});

test('RS384 rejects the registry group time as its row updated', () => {
  const inputs = cloneInputs();
  assert.match(inputs.xml, /<updated>2026-11-16<\/updated>/);
  const record = byId(inputs.evidence, 'iana-jose-rs384');
  assert.equal(record.source_updated_at, '2015-05-06');
  record.source_updated_at = '2026-11-16';
  assert.throws(() => verifyJoseRows(inputs), (error) => {
    assert.match(error.message, /iana-jose-rs384 web-signature-encryption-algorithms RS384/);
    assert.match(error.message, /source_updated_at="2026-11-16"/);
    assert.match(error.message, /该行 updated="2015-05-06"/);
    assert.match(error.message, /组 updated="2026-11-16"/);
    return true;
  });
  assertUntouched();
});

test('filling the group time into evidence without updated fails because the attribute is absent', () => {
  const inputs = cloneInputs();
  assert.match(inputs.xml, /<updated>2026-11-16<\/updated>/);
  const record = byId(inputs.evidence, 'iana-jose-eddsa-algorithms');
  assert.equal(Object.hasOwn(record, 'source_updated_at'), false);
  record.source_updated_at = '2026-11-16';
  assert.throws(() => verifyJoseRows(inputs), (error) => {
    assert.match(error.message, /iana-jose-eddsa-algorithms/);
    assert.match(error.message, /原文未提供 updated/);
    assert.match(error.message, /source_updated_at="2026-11-16"/);
    assert.match(error.message, /不能改用组 updated="2026-11-16"/);
    return true;
  });
  assertUntouched();
});

test('an empty updated attribute is not treated as absent', () => {
  const inputs = cloneInputs();
  const xml = replaceRecordOpening(inputs.xml, 'RS256', '<record date="2015-01-23" updated="">');
  assert.match(xml, /<record date="2015-01-23" updated="">\s*<value>RS256<\/value>/);
  assert.throws(() => verifyJoseRows({ ...inputs, xml }), (error) => {
    assert.match(error.message, /iana-jose-rs256 web-signature-encryption-algorithms RS256/);
    assert.match(error.message, /空字符串/);
    return true;
  });
  assertUntouched();
});

test('one evidence cannot express a PS384 row after its updated attribute changes', () => {
  const inputs = cloneInputs();
  const xml = replaceRecordOpening(inputs.xml, 'PS384', '<record date="2015-01-23" updated="2015-06-01">');
  assert.match(xml, /<record date="2015-01-23" updated="2015-06-01">\s*<value>PS384<\/value>/);
  assert.match(xml, /<record date="2015-01-23" updated="2015-01-30">\s*<value>PS256<\/value>/);
  assert.match(xml, /<record date="2015-01-23" updated="2015-01-30">\s*<value>PS512<\/value>/);
  assert.throws(() => verifyJoseRows({ ...inputs, xml }), (error) => {
    assert.match(error.message, /iana-jose-ps-algorithms: 一份证据无法同时表达/);
    assert.match(error.message, /PS384/);
    assert.match(error.message, /updated="2015-06-01"/);
    return true;
  });
  assertUntouched();
});
