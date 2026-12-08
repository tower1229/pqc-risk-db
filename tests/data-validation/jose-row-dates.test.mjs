import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocument } from 'yaml';
import { XMLParser } from 'fast-xml-parser';

const repo = fileURLToPath(new URL('../../', import.meta.url));
const evidenceDir = join(repo, 'data', 'reviewed', 'evidence');
const fixturePath = fileURLToPath(new URL('./fixtures/jose-row-dates.xml', import.meta.url));
const joseCitation = /https:\/\/www\.iana\.org\/assignments\/jose\/jose\.(?:xml|xhtml)/;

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

function readYaml(path) {
  const doc = parseDocument(readFileSync(path, 'utf8'), { uniqueKeys: true });
  assert.equal(doc.errors.length, 0, `${path}: invalid YAML`);
  return doc.toJS();
}

function attribute(record, name) {
  const key = `@_${name}`;
  if (!Object.hasOwn(record, key)) return undefined;
  return record[key];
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

function loadJoseEvidence() {
  const files = readdirSync(evidenceDir).filter((name) => name.endsWith('.yaml') || name.endsWith('.yml'));
  const jose = [];
  const named = [];
  for (const name of files) {
    const record = readYaml(join(evidenceDir, name));
    if (name.startsWith('iana-jose-')) named.push(record.id);
    const blob = `${record.url ?? ''}\n${record.locator ?? ''}`;
    if (joseCitation.test(blob)) jose.push(record);
  }
  const seen = new Set(jose.map((record) => record.id));
  for (const id of named) {
    assert.equal(seen.has(id), true, `漏登记 ${id}`);
  }
  assert.ok(jose.length > 0, '没有扫描到引用 IANA JOSE 的证据');
  return jose;
}

function locatedRow(record) {
  const match = record.locator.match(/id 为 ([a-z0-9-]+) 的 registry。(\S+) 的 record/);
  assert.ok(match, `${record.id}: locator 没有子表 id 与注册值，无法登记该证据`);
  return { registryId: match[1], value: match[2] };
}

function show(value) {
  return value === undefined ? '未提供' : JSON.stringify(value);
}

const fixture = indexFixture(readFileSync(fixturePath, 'utf8'));
const evidence = loadJoseEvidence();
const byId = new Map(evidence.map((record) => [record.id, record]));
const located = evidence.map((record) => {
  const place = locatedRow(record);
  const row = fixture.rows.get(`${place.registryId}\0${place.value}`);
  assert.ok(row, `${record.id}: 夹具缺少 ${place.registryId} ${place.value}`);
  return { record, row };
});

function assertMatchesRow(record, row) {
  const where = `${record.id} ${row.registryId} ${row.value}`;
  assert.equal(typeof record.source_published_at, 'string', `${where}: source_published_at 应为文本`);
  assert.equal(
    record.source_published_at,
    row.date,
    `${where}: source_published_at=${show(record.source_published_at)}，该行 date=${show(row.date)}，组 updated=${show(fixture.groupUpdated)}`,
  );
  if (row.updated === undefined) {
    assert.equal(
      Object.hasOwn(record, 'source_updated_at'),
      false,
      `${where}: 原文未提供 updated，source_updated_at=${show(record.source_updated_at)}，不能改用组 updated=${show(fixture.groupUpdated)}`,
    );
    return;
  }
  assert.equal(typeof row.updated, 'string', `${where}: 行 updated 不是文本`);
  assert.notEqual(row.updated, '', `${where}: 行 updated 是空字符串，不能当成缺失`);
  assert.equal(
    record.source_updated_at,
    row.updated,
    `${where}: source_updated_at=${show(record.source_updated_at)}，该行 updated=${show(row.updated)}，组 updated=${show(fixture.groupUpdated)}`,
  );
}

test('a missing updated attribute stays absent and an empty one stays empty', () => {
  const parsed = parser.parse(`<registry xmlns="http://www.iana.org/assignments" id="sample"><record date="2015-01-23" updated=""/><record date="2015-01-23"/></registry>`);
  const [emptyRow, absentRow] = parsed.registry[0].record;
  assert.equal(Object.hasOwn(emptyRow, '@_updated'), true);
  assert.equal(emptyRow['@_updated'], '');
  assert.equal(Object.hasOwn(absentRow, '@_updated'), false);
});

test('every IANA JOSE evidence uses the parsed row date rather than the registry group date', () => {
  const keys = new Set();
  for (const { record, row } of located) {
    const key = `${row.registryId}\0${row.value}`;
    assert.equal(keys.has(key), false, `重复证据同时指向 ${row.registryId} ${row.value}`);
    keys.add(key);
    assertMatchesRow(record, row);
  }
});

test('a row date that differs from the group update stays on that row', () => {
  const differed = located.filter(({ row }) => row.updated !== undefined && row.updated !== fixture.groupUpdated);
  assert.ok(differed.length > 0, '夹具没有行修订日与组更新时间不同的已引用行');
  for (const { record, row } of differed) assertMatchesRow(record, row);
});

test('a record without updated does not inherit the group update time', () => {
  const missing = located.filter(({ row }) => row.updated === undefined);
  assert.ok(missing.length > 0, '夹具没有被证据引用且缺少 updated 的行');
  for (const { record, row } of missing) {
    assert.equal(Object.hasOwn(record, 'source_updated_at'), false, `${record.id} ${row.registryId} ${row.value}`);
    assert.notEqual(record.source_published_at, fixture.groupUpdated, `${record.id} 把组日期写成了登记日`);
    assertMatchesRow(record, row);
  }
});

test('the same registered value in another subtable does not supply this row', () => {
  let collisions = 0;
  for (const { record, row } of located) {
    const others = [...fixture.rows.values()].filter((other) => other.value === row.value && other.registryId !== row.registryId);
    if (!others.length) continue;
    collisions += 1;
    for (const other of others) {
      assert.notEqual(
        `${row.date ?? ''}\0${row.updated ?? ''}`,
        `${other.date ?? ''}\0${other.updated ?? ''}`,
        `${row.value} 在 ${row.registryId} 与 ${other.registryId} 的行日期相同，对照行无法证明按子表命中`,
      );
      assert.equal(record.source_published_at, row.date, `${record.id} 未使用 ${row.registryId} 的登记日`);
      assert.notEqual(
        record.source_published_at,
        other.date,
        `${record.id} ${row.registryId} ${row.value}: 串到子表 ${other.registryId} 的 date=${show(other.date)}`,
      );
      assert.notEqual(
        record.source_updated_at,
        other.updated,
        `${record.id} ${row.registryId} ${row.value}: 串到子表 ${other.registryId} 的 updated=${show(other.updated)}`,
      );
    }
  }
  assert.ok(collisions > 0, '没有同名值出现在另一子表的已引用行');
});

test('split multi-row JOSE evidence keeps each successor on its own parsed row', () => {
  const groups = [
    ['iana-jose-ps256', 'iana-jose-ps384', 'iana-jose-ps512'],
    ['iana-jose-eddsa', 'iana-jose-ed25519', 'iana-jose-ed448'],
  ];
  assert.equal(byId.has('iana-jose-ps-algorithms'), false);
  assert.equal(byId.has('iana-jose-eddsa-algorithms'), false);
  for (const group of groups) {
    const values = new Set();
    const states = [];
    for (const id of group) {
      const record = byId.get(id);
      assert.ok(record, `漏登记后继证据 ${id}`);
      const place = locatedRow(record);
      const row = fixture.rows.get(`${place.registryId}\0${place.value}`);
      assert.ok(row, `${id}: 夹具缺少 ${place.registryId} ${place.value}`);
      values.add(`${row.registryId}\0${row.value}`);
      states.push(row.updated);
      assertMatchesRow(record, row);
    }
    assert.equal(values.size, group.length, `${group.join(', ')} 没有分别追溯到不同行`);
    if (group[0] === 'iana-jose-eddsa') {
      assert.ok(new Set(states.map((state) => state ?? '未提供')).size > 1, 'EdDSA 各行的 updated 应能区分，不能共用一个行修订日');
    }
  }
});
