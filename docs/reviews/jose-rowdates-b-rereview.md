# IANA JOSE 行日期 · 复核者 B 的复审

**结论：通过。** 没有仍需修正的事实错误。两份合并证据的审核元数据还要由整合者按第 6 节填写。

**复审者：** 复核者 B，调度模型 claude-opus-5-5-high。B 没有参与 A 的修订。

**复审对象：** A 的提交 `01207aaf7ea438bb2e69e37ed9c2e717a97873479f12e3f00016184077ce1a93`。

- 它的父提交是上一轮已裁定的 `8fcf07a3a5db667e9d6bbc5508992c1d5ab55d3e8216d60b7c6f6cc505340476`，基线 `e9077715a5ed9ebe01075c23a50be6b254e7b6548c1a41b740ab2e7d3766a90a` 也是它的祖先。
- A 的工作区在复审期间没有未提交改动，B 没有修改 A 的任何文件。

**比对基准：** B 的封存预期（提交 `b7b15dc30ea1423d0f94421b10534a7b98d1a6804fff20fce2539d57836db4f7`）和裁定（提交 `569da81650e9768d9e167d55da5a796523247b1645848161b87dfe10948c2252`）。这两个提交本次都没有修改。

**复审完成时间：** 2026-12-08T12:42:44Z（UTC），即下文全部核对完成后取得的时间。

## 1. 快照

B 重新计算了 `C:\Workspace\tower1229\pqc-jose-rowdates\xml-b\jose.xml` 的 SHA-256，结果仍是 `c232e2f8ff039ab7f8013f0e0a8baf2e39886df3582c6904dc668aa030f45d2f`。本次复审与封存、裁定使用的是同一份快照。

## 2. 原文事实与 locator 逐行一致

方法：用 Python 3.14.2 的 `xml.etree.ElementTree` 解析全文，在子表 `web-signature-encryption-algorithms` 中按 value 定位 record。再用 `git show` 读取 A 提交中的证据 YAML，以 PyYAML `BaseLoader` 按字符串读取。然后把 locator 按“`<value>` 的 record”切成逐行片段，检查每个片段是否含有原文的以下事实：`date`、`updated`（属性缺失时须写“没有 updated 属性”，且不得出现 `updated="`）、value、description、usage、requirements、xref 和 analysis。

description 中嵌入的 `<xref type="rfc" data="rfc8032" section="5.x">` 按“RFC 8032 section 5.x”展开比较。脚本在仓库外：`xml-b\rereview_check.py`。

这项检查不是空跑。第一次运行时，B 的切段逻辑有错误，把每段都截成了一个字符，结果 10 行全部报缺失；修正切段后才全部通过。

| 证据 | value | 原文 date | 原文 updated | description | usage | requirements | xref | locator | 日期字段 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `iana-jose-rs256` | RS256 | 2015-01-23 | 2015-05-06 | RSASSA-PKCS1-v1_5 using SHA-256 | alg | Recommended | RFC 7518 §3.3 | 一致 | 2015-01-23 / 2015-05-06，一致 |
| `iana-jose-rs384` | RS384 | 2015-01-23 | 2015-05-06 | RSASSA-PKCS1-v1_5 using SHA-384 | alg | Optional | RFC 7518 §3.3 | 一致 | 2015-01-23 / 2015-05-06，一致 |
| `iana-jose-rs512` | RS512 | 2015-01-23 | 2015-05-06 | RSASSA-PKCS1-v1_5 using SHA-512 | alg | Optional | RFC 7518 §3.3 | 一致 | 2015-01-23 / 2015-05-06，一致 |
| `iana-jose-ps-algorithms` | PS256 | 2015-01-23 | 2015-01-30 | RSASSA-PSS using SHA-256 and MGF1 with SHA-256 | alg | Optional | RFC 7518 §3.5 | 一致 | 共用 2015-01-23 / 2015-01-30，一致 |
| 同上 | PS384 | 2015-01-23 | 2015-01-30 | RSASSA-PSS using SHA-384 and MGF1 with SHA-384 | alg | Optional | RFC 7518 §3.5 | 一致 | 同上 |
| 同上 | PS512 | 2015-01-23 | 2015-01-30 | RSASSA-PSS using SHA-512 and MGF1 with SHA-512 | alg | Optional | RFC 7518 §3.5 | 一致 | 同上 |
| `iana-jose-es384` | ES384 | 2015-01-23 | 2015-01-30 | ECDSA using P-384 and SHA-384 | alg | Optional | RFC 7518 §3.4 | 一致 | 2015-01-23 / 2015-01-30，一致，未改 |
| `iana-jose-eddsa` | EdDSA | 2016-08-22 | 2025-05-12 | EdDSA signature algorithms | alg | Deprecated | RFC 9864 §2.2 | 一致 | 2016-08-22 / 2025-05-12，一致 |
| `iana-jose-eddsa-algorithms` | Ed25519 | 2025-05-12 | 原文未提供 | EdDSA using the Ed25519 parameter set in RFC 8032 §5.1 | alg | Optional | RFC 9864 §2.2 | 一致 | 只有 `source_published_at: 2025-05-12`，`source_updated_at` 已省略，一致 |
| 同上 | Ed448 | 2025-05-12 | 原文未提供 | EdDSA using the Ed448 parameter set in RFC 8032 §5.2 | alg | Optional | RFC 9864 §2.2 | 一致 | 同上 |

analysis 也逐行核对过：RS、PS、ES384 为 `n/a`；EdDSA、Ed25519、Ed448 都指向 RFC 8032。

**接受。**

## 3. 结构

- `iana-jose-ps-algorithms` 恰好覆盖 PS256、PS384、PS512，日期为 2015-01-23 / 2015-01-30。
  - gaps 写明这对日期只在三行属性相同时共用，任一行不同就必须拆开。
  - 保留的“未给出各行独立版本号”在事实上成立，没有写成“未给出行修订日”。
- `iana-jose-eddsa` 只覆盖 EdDSA，日期为 2016-08-22 / 2025-05-12。
- `iana-jose-eddsa-algorithms` 只覆盖 Ed25519 和 Ed448。
  - 它只有 `source_published_at: 2025-05-12`，没有 `source_updated_at`。
  - locator 写明不得使用 `web-key-elliptic-curve` 同名行的 `date="2016-08-22"` 和 `updated="2017-02-23"`。
  - 基线中“三行各自的最近修改日未单列”这条不实缺口已删除。
- A 提交的证据目录中已没有 `iana-jose-ps256`、`iana-jose-ps384`、`iana-jose-ps512`、`iana-jose-ed25519`、`iana-jose-ed448`。现存的 IANA JOSE 证据共 7 份：上述 3 份，加上 RS256、RS384、RS512 和 ES384 各 1 份。

**接受。**

## 4. 实体、范围与禁止项

- **实体：** 相对基线，实体目录中只有 `jose-eddsa.yaml` 一处改动，即登记主张 `jose-eddsa-registration` 的 `evidence_ids` 从 `iana-jose-eddsa-algorithms` 改为 `iana-jose-eddsa`。`jose-ps256`、`jose-ps384`、`jose-ps512`、`jose-ed25519`、`jose-ed448` 与基线相同（`git diff --quiet` 退出 0）。
- **组日期：** 组级日期 2026-11-16 没有出现在任何证据的 `source_updated_at` 中。
- **曲线表日期：** Ed25519、Ed448 所在证据没有使用 2016-08-22 或 2017-02-23。EdDSA 的 `source_published_at: 2016-08-22` 是它自己算法行的 `date`，与曲线表日期只是数值相同，不是串表。
- **ES384：** `iana-jose-es384`、`jose-es384` 与基线相同。
- **其余：** L-007、Schema、数据契约、来源政策、方法论与基线相同。没有新增算法、注册项、风险判断或机构立场，主张语句没有被改写。
- **自上一轮以来未变：** 夹具、`package.json`、`package-lock.json`、`docs/STATUS.md` 自 `8fcf07a…` 以来没有变化。夹具已在裁定中逐子树确认与全文一致。依赖和 STATUS 仍按裁定第 8 节，由整合者或负责人确认。

**接受。**

## 5. 测试

B 读了 `tests/data-validation/jose-row-dates.test.mjs` 的新版本：

- 证据仍按 URL 或 locator 自动扫描，日期取自 `fast-xml-parser` 对夹具 XML 的解析结果，用 `Object.hasOwn` 区分属性缺失和空字符串，再与 YAML 比较，不是比较两份手写常量。
- locator 现在可以列出多个 record。每份证据在模块加载时都会经过 `assertRowsShareOneDate`：同一份证据覆盖的各行，只要 date 或 updated 有一项不同就失败，并报“一份证据无法同时表达”。
- 结构测试断言 PS、EdDSA、Ed 两行三份证据的覆盖范围，并断言任何一行都不会被两份证据同时覆盖。

交接中记录了两项负向结果：RS384 的 `source_updated_at` 改为组日期时退出 1；只改夹具中 PS384 的 `updated` 时，模块加载即失败，并列出三行属性。

B 用 `git archive` 把提交导出到仓库外的 `C:\Workspace\tower1229\pqc-jose-rowdates\verify-b2`，执行 `npm ci --ignore-scripts` 后运行 `npm run check`，退出 0：68 条记录、166 项主张、40 项测试全部通过，仓库指引检查也通过，交接里没有失效的相对链接。然后逐项变异，每项变异后恢复原样：

| 变异 | 退出码与失败信息 |
| --- | --- |
| 未修改 | 0 |
| RS384 的 `source_updated_at` 改为组日期 2026-11-16 | 1，报该行 updated=2015-05-06 |
| 只把夹具中 PS384 的 `updated` 改为 2015-06-01 | 1，报“`iana-jose-ps-algorithms`: 一份证据无法同时表达”，并列出三行 |
| 只给夹具中 Ed448 加上 `updated="2026-01-01"` | 1，报“`iana-jose-eddsa-algorithms`: 一份证据无法同时表达” |
| Ed 合并证据加上 `source_updated_at: 2017-02-23`（曲线表日期） | 1，报原文未提供 updated |
| Ed 合并证据加上 `source_updated_at: 2026-11-16` | 1 |
| Ed 合并证据的 `source_published_at` 改为 2016-08-22（曲线表日期） | 1，报该行 date=2025-05-12 |
| PS 合并证据的 `source_updated_at` 改为组日期 | 1 |
| EdDSA 的 `source_updated_at` 改为组日期 | 1 |
| 全部恢复 | 0 |

裁定第 6.2 节指出的局限仍然存在，不阻断：如果夹具和 YAML 被一起改错，测试无法发现，夹具是否忠于原文仍要靠人工比对。

**接受。**

## 6. 审核元数据与整合者待办

| 证据 | 现状 | 判断 |
| --- | --- | --- |
| `iana-jose-rs256`、`iana-jose-rs384`、`iana-jose-rs512`、`iana-jose-eddsa` | `reviewed_by` 为“复核者 B，调度模型 claude-opus-5-5-high”；`reviewed_at` 为 2026-12-08T12:26:55Z；`accessed_at` 为 2026-12-08T12:06:48Z | 符合裁定第 9 节，接受 |
| `iana-jose-ps-algorithms`、`iana-jose-eddsa-algorithms` | `reviewed_by` 为 `PENDING-INDEPENDENT-REVIEW`；`reviewed_at` 为 2026-12-08T12:33:09Z（A 写入结构修正的时间） | 这是复审前的预期状态。该 `reviewed_at` 不是独立复核时间，必须替换 |

本次复审接受这两份合并证据。B 没有修改 A 的 YAML。整合者应对这两份做以下修改：

1. `review.reviewed_by` 改为“复核者 B，调度模型 claude-opus-5-5-high”，`independence` 保持 `independent`。
2. `reviewed_at` 改为本次复审实际完成的 UTC 时间 `2026-12-08T12:42:44Z`，不得沿用 12:33:09Z。
3. `review.notes` 写明：B 已在 `docs/reviews/jose-rowdates-b-rereview.md` 复审接受，原文快照 SHA-256 为 `c232e2f8ff039ab7f8013f0e0a8baf2e39886df3582c6904dc668aa030f45d2f`。可同时注明裁定提交 `569da81650e9768d9e167d55da5a796523247b1645848161b87dfe10948c2252`。
4. `accessed_at` 保留 2026-12-08T12:06:48Z。其余字段不改。

整合者改完后，必须运行 `npm run check`，并确认上表四份已接受证据的元数据没有被改动。上面的修改只涉及审核元数据，不改变任何来源事实，所以不需要 B 再做一次文献复审。

## 7. 汇总

| 项 | 结论 |
| --- | --- |
| 快照 SHA-256 | 一致 |
| 10 行的 date、updated、description、usage、requirements、xref、analysis | 全部接受 |
| PS 恢复为单份证据 | 接受 |
| EdDSA 单独成证据，Ed25519 与 Ed448 共用一份 | 接受 |
| 拆分文件已删除 | 接受 |
| 实体仅 `jose-eddsa` 一处引用变化 | 接受 |
| 组日期、曲线表日期、ES384、范围 | 接受 |
| 测试与负向验证 | 接受（夹具可信度局限仍在，不阻断） |
| 审核元数据 | 四份已符合；两份合并证据由整合者按第 6 节填写 |
| 仍须修正的事实错误 | 无 |
