# JOSE 行日期修订交接（修订者 A）

## 身份与基线

- 身份：Grok 4.7（调度模型 grok-4.7-high），行日期修订者 A。只记录这次能确认的调度身份。
- 工作区：`C:\Workspace\tower1229\pqc-jose-rowdates\a`
- 分支：`data/jose-rowdates-a`
- 基线 HEAD：`e9077715a5ed9ebe01075c23a50be6b254e7b6548c1a41b740ab2e7d3766a90a`（origin/master，Merge pull request #7）
- B 的裁定提交是 `569da81650e9768d9e167d55da5a796523247b1645848161b87dfe10948c2252`。日期值全部接受。RS256、RS384、RS512 和 EdDSA 的 `reviewed_by` 现为“复核者 B，调度模型 claude-opus-5-5-high”，`reviewed_at` 为 `2026-12-08T12:26:55Z`。PS 三行与 Ed25519、Ed448 的证据仍是 `PENDING-INDEPENDENT-REVIEW`，等待 B 复审。
- [L-007](../lessons/L-007-es384-dispatch.md) 保持“待验证”。没有改该文件，也没有改 `docs/LESSONS.md`。没有写 `docs/tasks/C-03.md`。没有改来源政策或数据契约。

## 获取

- 成功结束时刻：`2026-12-08T12:06:48Z`（curl 退出时刻，UTC）。响应头 `Date` 为 `Tue, 08 Dec 2026 12:06:47 GMT`。
- 请求 URL 与最终 URL 相同：<https://www.iana.org/assignments/jose/jose.xml>
- HTTP 状态：200。跟随重定向后的响应头只有这一次 `HTTP/1.1 200 OK`，`url_effective` 没有换成别的地址。
- 原始字节 SHA-256：`c232e2f8ff039ab7f8013f0e0a8baf2e39886df3582c6904dc668aa030f45d2f`
- 字节数：66413
- 全文留在工作区外的 `C:\Workspace\tower1229\pqc-jose-rowdates\xml-a\jose.xml`，不入库。基线导出在同目录的 `baseline-export.json`，也不入库。
- 行属性用 `fast-xml-parser` 5.12.1 的 `XMLParser` 读取。`ignoreAttributes: false`，`parseAttributeValue: false`，`parseTagValue: false`。属性不存在时对象里没有该键；空字符串属性仍是空字符串。官方全文里 `updated=""` 的 record 为 0 条。`accessed_at` 用获取结束时刻。B 已接受的四份证据，`reviewed_at` 用裁定核对完成时间 `2026-12-08T12:26:55Z`。按裁定改回结构的两份证据，`reviewed_at` 是这次修正写入的 `2026-12-08T12:33:09Z`。

根元素下的子元素 `<updated>` 文本是 `2026-11-16`。它是注册表组日期，不是 record 的 `updated` 属性。文件后部 person 记录另有自己的 `<updated>`，没有当作组日期或行日期。

## 枚举

修订前扫描 `data/reviewed/evidence`，URL 或 locator 指向 `iana.org/assignments/jose` 的 `jose.xml` / `jose.xhtml` 的证据共 6 份。它们全部落在子表 `web-signature-encryption-algorithms`，去重后 10 个注册行。

| 证据 ID | 子表 id | 注册值 |
| --- | --- | --- |
| `iana-jose-es384` | `web-signature-encryption-algorithms` | ES384 |
| `iana-jose-rs256` | `web-signature-encryption-algorithms` | RS256 |
| `iana-jose-rs384` | `web-signature-encryption-algorithms` | RS384 |
| `iana-jose-rs512` | `web-signature-encryption-algorithms` | RS512 |
| `iana-jose-ps-algorithms` | `web-signature-encryption-algorithms` | PS256、PS384、PS512 |
| `iana-jose-eddsa-algorithms` | `web-signature-encryption-algorithms` | EdDSA、Ed25519、Ed448 |

上表是基线的 6 份证据。B 接受日期值，并要求撤回日期相同的拆分。现在仍是这 10 行、这 1 个子表，证据为 7 份：PS 三行回到 [iana-jose-ps-algorithms](../../data/reviewed/evidence/iana-jose-ps-algorithms.yaml)；EdDSA 单独为 [iana-jose-eddsa](../../data/reviewed/evidence/iana-jose-eddsa.yaml)；Ed25519 与 Ed448 回到 [iana-jose-eddsa-algorithms](../../data/reviewed/evidence/iana-jose-eddsa-algorithms.yaml)。同名值 Ed25519、Ed448 还出现在 `web-key-elliptic-curve`，本库没有引用那两行，只放进离线夹具作对照。

## 逐行对照

旧值来自基线证据。原文属性来自本次获取的 jose.xml，经 XML 解析器按子表 id 加注册值读出。组日期 `2026-11-16` 不写入 `source_updated_at`。

| 证据 | 注册值 | 旧 source_published_at | 旧 source_updated_at | record date | record updated | 新 source_published_at | 新 source_updated_at |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `iana-jose-es384` | ES384 | 2015-01-23 | 2015-01-30 | 2015-01-23 | 2015-01-30 | 未改 | 未改 |
| `iana-jose-rs256` | RS256 | 缺 | 2026-11-16 | 2015-01-23 | 2015-05-06 | 2015-01-23 | 2015-05-06 |
| `iana-jose-rs384` | RS384 | 缺 | 2026-11-16 | 2015-01-23 | 2015-05-06 | 2015-01-23 | 2015-05-06 |
| `iana-jose-rs512` | RS512 | 缺 | 2026-11-16 | 2015-01-23 | 2015-05-06 | 2015-01-23 | 2015-05-06 |
| `iana-jose-ps-algorithms` | PS256 | 缺 | 2026-11-16 | 2015-01-23 | 2015-01-30 | 2015-01-23 | 2015-01-30 |
| `iana-jose-ps-algorithms` | PS384 | 缺 | 2026-11-16 | 2015-01-23 | 2015-01-30 | 2015-01-23 | 2015-01-30 |
| `iana-jose-ps-algorithms` | PS512 | 缺 | 2026-11-16 | 2015-01-23 | 2015-01-30 | 2015-01-23 | 2015-01-30 |
| `iana-jose-eddsa` | EdDSA | 缺（原与后两行共用一份证据） | 2026-11-16 | 2016-08-22 | 2025-05-12 | 2016-08-22 | 2025-05-12 |
| `iana-jose-eddsa-algorithms` | Ed25519 | 缺 | 2026-11-16 | 2025-05-12 | 属性缺失 | 2025-05-12 | 省略 |
| `iana-jose-eddsa-algorithms` | Ed448 | 缺 | 2026-11-16 | 2025-05-12 | 属性缺失 | 2025-05-12 | 省略 |

EdDSA 的 `updated="2025-05-12"` 只作为该行修订日写入 `source_updated_at`。requirements 仍是 Deprecated，这个日期不是实现要求的生效日，也不是政策生效日。

## 实际修改

- 改写 [iana-jose-rs256](../../data/reviewed/evidence/iana-jose-rs256.yaml)、[iana-jose-rs384](../../data/reviewed/evidence/iana-jose-rs384.yaml)、[iana-jose-rs512](../../data/reviewed/evidence/iana-jose-rs512.yaml)。URL 改为 jose.xml。locator 写明该行 `date` / `updated`，并把 `2026-11-16` 标明为根下子元素、组级日期。RS384 删除缺口“注册表未给出该行单独的修订日或版本号”，因为该行有 `updated`。
- B 要求撤回日期相同的拆分。PS256、PS384、PS512 恢复为 [iana-jose-ps-algorithms](../../data/reviewed/evidence/iana-jose-ps-algorithms.yaml)，三行都是 `2015-01-23` / `2015-01-30`。`jose-ps256.yaml`、`jose-ps384.yaml`、`jose-ps512.yaml` 已相对基线完全恢复。
- EdDSA 仍由 [iana-jose-eddsa](../../data/reviewed/evidence/iana-jose-eddsa.yaml) 单独承担，日期内容未改，`jose-eddsa.yaml` 继续引用它。Ed25519 与 Ed448 合并回 [iana-jose-eddsa-algorithms](../../data/reviewed/evidence/iana-jose-eddsa-algorithms.yaml)，只覆盖算法表这两行，不写 `source_updated_at`。`jose-ed25519.yaml` 与 `jose-ed448.yaml` 已相对基线完全恢复。
- 新增 [jose-row-dates.test.mjs](../../tests/data-validation/jose-row-dates.test.mjs) 和 [jose-row-dates.xml](../../tests/data-validation/fixtures/jose-row-dates.xml)。夹具只含上述官方 record 片段、根级 `<updated>2026-11-16</updated>`，以及曲线表里的 Ed25519、Ed448 对照行。测试从解析结果取日期，再和正式 YAML 比较。
- 开发依赖钉住 `fast-xml-parser` 5.12.1，并更新 `package-lock.json`。该包没有被依赖的安装脚本；CI 的 `npm ci --ignore-scripts` 仍能加载它。
- [状态](../STATUS.md) 里 RS 三个标识的“下一项工作”不再说行修订日写成未知、另立任务且不在本样本改正。该句已不成立。

## 无需修改

- [iana-jose-es384](../../data/reviewed/evidence/iana-jose-es384.yaml)。本次解析的行属性仍是 `date="2015-01-23"`、`updated="2015-01-30"`，locator 里的组级日期仍是根下子元素 `2026-11-16`。全文 SHA-256 也与该证据入库时核对过的那份 jose.xml 相同。没有为了改时间戳而重写。
- 实体主张语句、风险映射、机构立场、规则 ID、算法与注册项集合都没有新增或改写。登记主张的采集者与复核者保持原记录。
- 来源政策、数据契约、L-007 状态和 Schema 未改。日期相同的行共用现有日期字段；只有日期不同才拆开。

## 缺少 updated 的行

算法表 `web-signature-encryption-algorithms` 中：

- Ed25519：`date="2025-05-12"`，没有 `updated` 属性。
- Ed448：`date="2025-05-12"`，没有 `updated` 属性。

这两行不使用组日期 `2026-11-16`。曲线表同名行是 `date="2016-08-22"`、`updated="2017-02-23"`，也没有拿来填算法行。其余 8 个已引用行都有 `updated` 属性。

## 是否拆分

B 的标准是：各行日期相同时保留原证据；只有一份证据无法同时表达时才拆。没有改 Schema。

必须拆开的反例只有 EdDSA 与另外两行：

- EdDSA：`date="2016-08-22"`，`updated="2025-05-12"`，证据为 `iana-jose-eddsa`
- Ed25519 与 Ed448：都是 `date="2025-05-12"`，都没有 `updated`，共用 `iana-jose-eddsa-algorithms`

PS256、PS384、PS512 都是 `date="2015-01-23"`、`updated="2015-01-30"`，已撤回按行拆分，恢复 `iana-jose-ps-algorithms`。gaps 写明这一对日期只在三行属性相同时共用。Ed25519 与 Ed448 也撤回彼此拆分，合并回 `iana-jose-eddsa-algorithms`。这些按行文件已删除，交接不保留指向它们的相对链接。

## 负向测试

两次都先改一份文件、确认失败，再从事先保存的副本恢复，没有把窃改提交。恢复不用 `git checkout`，避免把未提交的正确稿退回基线。

第一次只把 `iana-jose-rs384.yaml` 的 `source_updated_at` 从 `2015-05-06` 改成 `2026-11-16`，运行 `node --test tests/data-validation/jose-row-dates.test.mjs`。退出码 1。失败信息点名该行，并写出证据日期、行 `updated` 与组日期：

```text
✔ a missing updated attribute stays absent and an empty one stays empty (0.8845ms)
✖ every IANA JOSE evidence uses the parsed row date rather than the registry group date (1.7948ms)
✖ a row date that differs from the group update stays on that row (0.2367ms)
✔ a record without updated does not inherit the group update time (0.1543ms)
✔ the same registered value in another subtable does not supply this row (0.1699ms)
✔ shared JOSE evidence covers only rows that already have the same dates (0.6339ms)
✔ one evidence cannot express a PS384 row after its updated attribute changes (1.7951ms)
ℹ tests 7
ℹ suites 0
ℹ pass 5
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 183.5126

✖ failing tests:

test at tests\data-validation\jose-row-dates.test.mjs:159:1
✖ every IANA JOSE evidence uses the parsed row date rather than the registry group date (1.7948ms)
  AssertionError [ERR_ASSERTION]: iana-jose-rs384 web-signature-encryption-algorithms RS384: source_updated_at="2026-11-16"，该行 updated="2015-05-06"，组 updated="2026-11-16"
  + actual - expected
  
  + '2026-11-16'
  - '2015-05-06'
       ^
  
      at assertMatchesRow (file:///C:/Workspace/tower1229/pqc-jose-rowdates/a/tests/data-validation/jose-row-dates.test.mjs:128:10)
      at TestContext.<anonymous> (file:///C:/Workspace/tower1229/pqc-jose-rowdates/a/tests/data-validation/jose-row-dates.test.mjs:166:5)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:387:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: '2026-11-16',
    expected: '2015-05-06',
    operator: 'strictEqual',
    diff: 'simple'
  }

test at tests\data-validation\jose-row-dates.test.mjs:170:1
✖ a row date that differs from the group update stays on that row (0.2367ms)
  AssertionError [ERR_ASSERTION]: iana-jose-rs384 web-signature-encryption-algorithms RS384: source_updated_at="2026-11-16"，该行 updated="2015-05-06"，组 updated="2026-11-16"
  + actual - expected
  
  + '2026-11-16'
  - '2015-05-06'
       ^
  
      at assertMatchesRow (file:///C:/Workspace/tower1229/pqc-jose-rowdates/a/tests/data-validation/jose-row-dates.test.mjs:128:10)
      at TestContext.<anonymous> (file:///C:/Workspace/tower1229/pqc-jose-rowdates/a/tests/data-validation/jose-row-dates.test.mjs:173:43)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: '2026-11-16',
    expected: '2015-05-06',
    operator: 'strictEqual',
    diff: 'simple'
  }
```

恢复后该字段回到 `2015-05-06`。

第二次只把夹具里 PS384 record 的 `updated` 从 `2015-01-30` 改成 `2015-06-01`。同一命令退出码 1。失败信息包含“一份证据无法同时表达”，并列出 PS256、PS384、PS512：

```text
node:internal/modules/run_main:107
    triggerUncaughtException(
    ^

AssertionError [ERR_ASSERTION]: iana-jose-ps-algorithms: 一份证据无法同时表达 web-signature-encryption-algorithms PS256 date="2015-01-23" updated="2015-01-30"；web-signature-encryption-algorithms PS384 date="2015-01-23" updated="2015-06-01"；web-signature-encryption-algorithms PS512 date="2015-01-23" updated="2015-01-30"
    at assertRowsShareOneDate (file:///C:/Workspace/tower1229/pqc-jose-rowdates/a/tests/data-validation/jose-row-dates.test.mjs:107:10)
    at file:///C:/Workspace/tower1229/pqc-jose-rowdates/a/tests/data-validation/jose-row-dates.test.mjs:140:3
    at Array.map (<anonymous>)
    at file:///C:/Workspace/tower1229/pqc-jose-rowdates/a/tests/data-validation/jose-row-dates.test.mjs:138:26
    at ModuleJob.run (node:internal/modules/esm/module_job:561:25)
    at async node:internal/modules/esm/loader:647:26
    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5) {
  generatedMessage: false,
  code: 'ERR_ASSERTION',
  actual: undefined,
  expected: undefined,
  operator: 'fail',
  diff: 'simple'
}

Node.js v24.22.3
✖ tests\data-validation\jose-row-dates.test.mjs (167.6434ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 173.5983

✖ failing tests:

test at tests\data-validation\jose-row-dates.test.mjs:1:1
✖ tests\data-validation\jose-row-dates.test.mjs (167.6434ms)
  'test failed'
```

夹具已从副本恢复。两次都恢复后再跑，退出码 0：

```text
✔ a missing updated attribute stays absent and an empty one stays empty (1.3711ms)
✔ every IANA JOSE evidence uses the parsed row date rather than the registry group date (0.2458ms)
✔ a row date that differs from the group update stays on that row (0.117ms)
✔ a record without updated does not inherit the group update time (0.1198ms)
✔ the same registered value in another subtable does not supply this row (0.1782ms)
✔ shared JOSE evidence covers only rows that already have the same dates (0.6517ms)
✔ one evidence cannot express a PS384 row after its updated attribute changes (2.6607ms)
ℹ tests 7
ℹ suites 0
ℹ pass 7
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 186.7868
```

## 导出与查询对照

基线导出是修订前的 `npm run --silent export:data`，保存在工作区外。这次结构改回后用同一构建在内存中对照。

- 实体 ID 集合相同，34 个。主张数仍是 166。证据由基线 33 份变为 34 份，净增的一份是 `iana-jose-eddsa`。
- 全部实体的 `registry.original_status`、`previous_statuses`、`targets` 无差异。
- 对每个 `iana.jose.alg` 注册值运行 `lookup(..., 'iana.jose.alg', 'risk')` 与 `lookup(..., 'iana.jose.alg', 'policy')`，结果无差异。
- 相对基线，日期和来源元数据差异是 `iana-jose-ps-algorithms`、`iana-jose-eddsa-algorithms`、`iana-jose-eddsa`、`iana-jose-rs256`、`iana-jose-rs384`、`iana-jose-rs512`。ES384 不在其中。

`evidence_usage` 相对基线只变了 EdDSA 这一处。PS 三行仍由 `iana-jose-ps-algorithms` 承担，反查与基线相同。

| 证据 ID | 旧引用 | 新引用 |
| --- | --- | --- |
| `iana-jose-ps-algorithms` | jose-ps256 / jose-ps256-registration；jose-ps384 / jose-ps384-registration；jose-ps512 / jose-ps512-registration | 相同 |
| `iana-jose-eddsa-algorithms` | jose-ed25519 / jose-ed25519-registration；jose-ed448 / jose-ed448-registration；jose-eddsa / jose-eddsa-registration | jose-ed25519 / jose-ed25519-registration；jose-ed448 / jose-ed448-registration |
| `iana-jose-eddsa` | 无 | jose-eddsa / jose-eddsa-registration |

RS256、RS384、RS512、ES384 的 `evidence_usage` 没有变。B 要求撤回的按行拆分不再有引用。

## npm run check

`npm run check` 退出码 0。记录 68 份（34 个实体、34 份证据），主张 166 条，测试 40 项全部通过。仓库指引检查通过：51 个 Markdown 文件，5 个项目技能。
