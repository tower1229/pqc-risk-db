# JOSE 行日期修订交接（修订者 A）

## 身份与基线

- 身份：Grok 4.7（调度模型 grok-4.7-high），行日期修订者 A。只记录这次能确认的调度身份。
- 工作区：`C:\Workspace\tower1229\pqc-jose-rowdates\a`
- 分支：`data/jose-rowdates-a`
- 基线 HEAD：`e9077715a5ed9ebe01075c23a50be6b254e7b6548c1a41b740ab2e7d3766a90a`（origin/master，Merge pull request #7）
- 修订过的证据把 `review.collected_by` 写成上面的身份，`review.reviewed_by` 写成 `PENDING-INDEPENDENT-REVIEW`，`independence` 仍为 `independent`。独立文献复核尚未写入，合入前必须替换，不能把本次修订当成复核已完成。
- [L-007](../lessons/L-007-es384-dispatch.md) 保持“待验证”。没有改该文件，也没有改 `docs/LESSONS.md`。没有写 `docs/tasks/C-03.md`。没有改来源政策或数据契约。

## 获取

- 成功结束时刻：`2026-12-08T12:06:48Z`（curl 退出时刻，UTC）。响应头 `Date` 为 `Tue, 08 Dec 2026 12:06:47 GMT`。
- 请求 URL 与最终 URL 相同：<https://www.iana.org/assignments/jose/jose.xml>
- HTTP 状态：200。跟随重定向后的响应头只有这一次 `HTTP/1.1 200 OK`，`url_effective` 没有换成别的地址。
- 原始字节 SHA-256：`c232e2f8ff039ab7f8013f0e0a8baf2e39886df3582c6904dc668aa030f45d2f`
- 字节数：66413
- 全文留在工作区外的 `C:\Workspace\tower1229\pqc-jose-rowdates\xml-a\jose.xml`，不入库。基线导出在同目录的 `baseline-export.json`，也不入库。
- 行属性用 `fast-xml-parser` 5.12.1 的 `XMLParser` 读取。`ignoreAttributes: false`，`parseAttributeValue: false`，`parseTagValue: false`。属性不存在时对象里没有该键；空字符串属性仍是空字符串。官方全文里 `updated=""` 的 record 为 0 条。核对完成时刻是 `2026-12-08T12:12:18Z`，写入修订证据的 `reviewed_at`。`accessed_at` 用获取结束时刻。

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

修订后仍是这 10 行、这 1 个子表，证据变为 10 份。同名值 Ed25519、Ed448 还出现在 `web-key-elliptic-curve`，本库没有引用那两行，只放进离线夹具作对照。

## 逐行对照

旧值来自基线证据。原文属性来自本次获取的 jose.xml，经 XML 解析器按子表 id 加注册值读出。组日期 `2026-11-16` 不写入 `source_updated_at`。

| 证据 | 注册值 | 旧 source_published_at | 旧 source_updated_at | record date | record updated | 新 source_published_at | 新 source_updated_at |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `iana-jose-es384` | ES384 | 2015-01-23 | 2015-01-30 | 2015-01-23 | 2015-01-30 | 未改 | 未改 |
| `iana-jose-rs256` | RS256 | 缺 | 2026-11-16 | 2015-01-23 | 2015-05-06 | 2015-01-23 | 2015-05-06 |
| `iana-jose-rs384` | RS384 | 缺 | 2026-11-16 | 2015-01-23 | 2015-05-06 | 2015-01-23 | 2015-05-06 |
| `iana-jose-rs512` | RS512 | 缺 | 2026-11-16 | 2015-01-23 | 2015-05-06 | 2015-01-23 | 2015-05-06 |
| `iana-jose-ps256` | PS256 | 缺（原在 `iana-jose-ps-algorithms`） | 2026-11-16 | 2015-01-23 | 2015-01-30 | 2015-01-23 | 2015-01-30 |
| `iana-jose-ps384` | PS384 | 缺（同上） | 2026-11-16 | 2015-01-23 | 2015-01-30 | 2015-01-23 | 2015-01-30 |
| `iana-jose-ps512` | PS512 | 缺（同上） | 2026-11-16 | 2015-01-23 | 2015-01-30 | 2015-01-23 | 2015-01-30 |
| `iana-jose-eddsa` | EdDSA | 缺（原在 `iana-jose-eddsa-algorithms`） | 2026-11-16 | 2016-08-22 | 2025-05-12 | 2016-08-22 | 2025-05-12 |
| `iana-jose-ed25519` | Ed25519 | 缺（同上） | 2026-11-16 | 2025-05-12 | 属性缺失 | 2025-05-12 | 省略 |
| `iana-jose-ed448` | Ed448 | 缺（同上） | 2026-11-16 | 2025-05-12 | 属性缺失 | 2025-05-12 | 省略 |

EdDSA 的 `updated="2025-05-12"` 只作为该行修订日写入 `source_updated_at`。requirements 仍是 Deprecated，这个日期不是实现要求的生效日，也不是政策生效日。

## 实际修改

- 改写 [iana-jose-rs256](../../data/reviewed/evidence/iana-jose-rs256.yaml)、[iana-jose-rs384](../../data/reviewed/evidence/iana-jose-rs384.yaml)、[iana-jose-rs512](../../data/reviewed/evidence/iana-jose-rs512.yaml)。URL 改为 jose.xml。locator 写明该行 `date` / `updated`，并把 `2026-11-16` 标明为根下子元素、组级日期。RS384 删除缺口“注册表未给出该行单独的修订日或版本号”，因为该行有 `updated`。
- 删除 `iana-jose-ps-algorithms`，拆成 [iana-jose-ps256](../../data/reviewed/evidence/iana-jose-ps256.yaml)、[iana-jose-ps384](../../data/reviewed/evidence/iana-jose-ps384.yaml)、[iana-jose-ps512](../../data/reviewed/evidence/iana-jose-ps512.yaml)。`jose-ps256`、`jose-ps384`、`jose-ps512` 的登记主张只把 `evidence_ids` 换成对应新 ID。主张语句和原采集者、复核者未改。
- 删除 `iana-jose-eddsa-algorithms`，拆成 [iana-jose-eddsa](../../data/reviewed/evidence/iana-jose-eddsa.yaml)、[iana-jose-ed25519](../../data/reviewed/evidence/iana-jose-ed25519.yaml)、[iana-jose-ed448](../../data/reviewed/evidence/iana-jose-ed448.yaml)。`jose-eddsa`、`jose-ed25519`、`jose-ed448` 的登记主张同样只更换 `evidence_ids`。
- Ed25519、Ed448 的算法行没有 `updated` 属性，证据省略 `source_updated_at`，locator 与 gaps 写明原文未提供。
- 新增 [jose-row-dates.test.mjs](../../tests/data-validation/jose-row-dates.test.mjs) 和 [jose-row-dates.xml](../../tests/data-validation/fixtures/jose-row-dates.xml)。夹具只含上述官方 record 片段、根级 `<updated>2026-11-16</updated>`，以及曲线表里的 Ed25519、Ed448 对照行。测试从解析结果取日期，再和正式 YAML 比较。
- 开发依赖钉住 `fast-xml-parser` 5.12.1，并更新 `package-lock.json`。该包没有被依赖的安装脚本；CI 的 `npm ci --ignore-scripts` 仍能加载它。
- [状态](../STATUS.md) 里 RS 三个标识的“下一项工作”不再说行修订日写成未知、另立任务且不在本样本改正。该句已不成立。

## 无需修改

- [iana-jose-es384](../../data/reviewed/evidence/iana-jose-es384.yaml)。本次解析的行属性仍是 `date="2015-01-23"`、`updated="2015-01-30"`，locator 里的组级日期仍是根下子元素 `2026-11-16`。全文 SHA-256 也与该证据入库时核对过的那份 jose.xml 相同。没有为了改时间戳而重写。
- 实体主张语句、风险映射、机构立场、规则 ID、算法与注册项集合都没有新增或改写。登记主张的采集者与复核者保持原记录。
- 来源政策、数据契约、L-007 状态未改。现有字段已能表达一行一证据。

## 缺少 updated 的行

算法表 `web-signature-encryption-algorithms` 中：

- Ed25519：`date="2025-05-12"`，没有 `updated` 属性。
- Ed448：`date="2025-05-12"`，没有 `updated` 属性。

这两行不使用组日期 `2026-11-16`。曲线表同名行是 `date="2016-08-22"`、`updated="2017-02-23"`，也没有拿来填算法行。其余 8 个已引用行都有 `updated` 属性。

## 是否拆分

拆了。没有改 Schema。

反例是算法表这三行不能共用一个 `source_updated_at`：

- EdDSA：`date="2016-08-22"`，`updated="2025-05-12"`
- Ed25519：`date="2025-05-12"`，`updated` 属性缺失
- Ed448：`date="2025-05-12"`，`updated` 属性缺失

PS256、PS384、PS512 的行属性目前相同，都是 `date="2015-01-23"`、`updated="2015-01-30"`。一个证据在今天还能放下这一对日期。仍然拆成三份，使每条登记主张只指向自己的 record，并沿用 `iana-jose-es384` 的一行一证据写法。

## 负向测试

回归先通过。然后只把 [iana-jose-rs384](../../data/reviewed/evidence/iana-jose-rs384.yaml) 的 `source_updated_at` 从该行 `2015-05-06` 改成组日期 `2026-11-16`，运行：

```text
node --test tests/data-validation/jose-row-dates.test.mjs
```

退出码 1。失败信息指出 `iana-jose-rs384 web-signature-encryption-algorithms RS384`，实际值是组日期，解析得到的该行 `updated` 是 `2015-05-06`。完整输出：

```text
✔ a missing updated attribute stays absent and an empty one stays empty (0.7975ms)
✖ every IANA JOSE evidence uses the parsed row date rather than the registry group date (0.9427ms)
✖ a row date that differs from the group update stays on that row (0.3959ms)
✔ a record without updated does not inherit the group update time (0.1508ms)
✔ the same registered value in another subtable does not supply this row (0.1992ms)
✔ split multi-row JOSE evidence keeps each successor on its own parsed row (0.1776ms)
ℹ tests 6
ℹ suites 0
ℹ pass 4
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 191.0047

✖ failing tests:

test at tests\data-validation\jose-row-dates.test.mjs:133:1
✖ every IANA JOSE evidence uses the parsed row date rather than the registry group date (0.9427ms)
  AssertionError [ERR_ASSERTION]: iana-jose-rs384 web-signature-encryption-algorithms RS384: source_updated_at="2026-11-16"，该行 updated="2015-05-06"，组 updated="2026-11-16"
  + actual - expected

  + '2026-11-16'
  - '2015-05-06'
       ^

      at assertMatchesRow (file:///C:/Workspace/tower1229/pqc-jose-rowdates/a/tests/data-validation/jose-row-dates.test.mjs:118:10)
      at TestContext.<anonymous> (file:///C:/Workspace/tower1229/pqc-jose-rowdates/a/tests/data-validation/jose-row-dates.test.mjs:139:5)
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

test at tests\data-validation\jose-row-dates.test.mjs:143:1
✖ a row date that differs from the group update stays on that row (0.3959ms)
  AssertionError [ERR_ASSERTION]: iana-jose-rs384 web-signature-encryption-algorithms RS384: source_updated_at="2026-11-16"，该行 updated="2015-05-06"，组 updated="2026-11-16"
  + actual - expected

  + '2026-11-16'
  - '2015-05-06'
       ^

      at assertMatchesRow (file:///C:/Workspace/tower1229/pqc-jose-rowdates/a/tests/data-validation/jose-row-dates.test.mjs:118:10)
      at TestContext.<anonymous> (file:///C:/Workspace/tower1229/pqc-jose-rowdates/a/tests/data-validation/jose-row-dates.test.mjs:146:43)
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

接着执行 `git checkout -- data/reviewed/evidence/iana-jose-rs384.yaml`。该修正当时还没提交，checkout 退回的是 HEAD 里的旧证据，而不只是这一处窃改。旧 locator 无法被回归识别为“子表 + 注册值”，所以紧接着的那次运行退出码也是 1，失败原因是漏登记，不是行日期已恢复。窃改没有保留。已把窃改前的修正稿写回，`source_updated_at` 再次为 `2015-05-06`，并重跑同一命令。退出码 0。完整输出：

```text
✔ a missing updated attribute stays absent and an empty one stays empty (0.7821ms)
✔ every IANA JOSE evidence uses the parsed row date rather than the registry group date (0.2022ms)
✔ a row date that differs from the group update stays on that row (0.1278ms)
✔ a record without updated does not inherit the group update time (0.1262ms)
✔ the same registered value in another subtable does not supply this row (0.1782ms)
✔ split multi-row JOSE evidence keeps each successor on its own parsed row (0.1702ms)
ℹ tests 6
ℹ suites 0
ℹ pass 6
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 180.3172
```

## 导出与查询对照

基线导出是修订前的 `npm run --silent export:data`。修订后用同一构建再导出，在内存中对照。

- 实体 ID 集合相同，34 个。主张数仍是 166。证据由 33 份变为 37 份，净增的 4 份就是拆分（删 2、加 6）。
- 全部实体的 `registry.original_status`、`previous_statuses`、`targets` 无差异。
- 对每个 `iana.jose.alg` 注册值运行 `lookup(..., 'iana.jose.alg', 'risk')` 与 `lookup(..., 'iana.jose.alg', 'policy')`，结果无差异。风险视图和政策视图没有因日期或证据拆分而改变。
- 日期和来源元数据差异只出现在上表 9 份修订证据（ES384 不在其中），可由逐行对照解释。

`evidence_usage` 只在拆分的 ID 上变化：

| 证据 ID | 旧引用 | 新引用 |
| --- | --- | --- |
| `iana-jose-ps-algorithms` | jose-ps256 / jose-ps256-registration；jose-ps384 / jose-ps384-registration；jose-ps512 / jose-ps512-registration | 已删除 |
| `iana-jose-ps256` | 无 | jose-ps256 / jose-ps256-registration |
| `iana-jose-ps384` | 无 | jose-ps384 / jose-ps384-registration |
| `iana-jose-ps512` | 无 | jose-ps512 / jose-ps512-registration |
| `iana-jose-eddsa-algorithms` | jose-ed25519 / jose-ed25519-registration；jose-ed448 / jose-ed448-registration；jose-eddsa / jose-eddsa-registration | 已删除 |
| `iana-jose-eddsa` | 无 | jose-eddsa / jose-eddsa-registration |
| `iana-jose-ed25519` | 无 | jose-ed25519 / jose-ed25519-registration |
| `iana-jose-ed448` | 无 | jose-ed448 / jose-ed448-registration |

RS256、RS384、RS512、ES384 的 `evidence_usage` 没有变。

## npm run check

在本交接已写入、本节摘要尚未填入时运行 `npm run check`。退出码 0。

```text
Data validation passed: 71 records, 166 claims.
ℹ tests 39
ℹ pass 39
ℹ fail 0
Repository guidance OK: 51 Markdown files, 5 project skills.
Checks cover relative file links and skill structure; content review remains separate.
```

stderr 有环境警告 `npm warn Unknown env config "devdir"`，没有使命令失败。上面是填入本节之前那一次完整检查的摘要。
