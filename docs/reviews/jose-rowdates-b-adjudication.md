# IANA JOSE 行日期 · 复核者 B 对修订者 A 的裁定

**状态：** 部分接受，另有需修正项，没有退回项。需修正项由整合者改完后，交 B 复审；复审通过前，涉及的证据不得标为已完成复核。

**裁定者：** 复核者 B，调度模型 claude-opus-5-5-high。B 没有参与 A 的修订。

**裁定对象：** A 的提交 `8fcf07a3a5db667e9d6bbc5508992c1d5ab55d3e8216d60b7c6f6cc505340476`，父提交为基线 `e9077715a5ed9ebe01075c23a50be6b254e7b6548c1a41b740ab2e7d3766a90a`。A 的交接 `docs/reviews/jose-rowdates-a-handoff.md` 只作为线索，判断以原文和 A 提交中的正式 YAML 为准。

**比对基准：** B 的封存预期在提交 `b7b15dc30ea1423d0f94421b10534a7b98d1a6804fff20fce2539d57836db4f7` 的 `docs/reviews/jose-rowdates-b-expected.md` 中，本次没有修改该提交。

**核对完成时间：** 2026-12-08T12:26:55Z（第 2 节所列核对全部完成后、开始撰写本文件时取得的 UTC 时间）。

## 1. 快照一致性

B 对自己保存的全文 `C:\Workspace\tower1229\pqc-jose-rowdates\xml-b\jose.xml` 重新计算了 SHA-256，结果为 `c232e2f8ff039ab7f8013f0e0a8baf2e39886df3582c6904dc668aa030f45d2f`。这与 B 的封存值、A 报告的值、A 夹具注释中的值都相同。双方使用同一份快照，不存在用两份快照混合裁定的问题。

**结论：接受。**

## 2. 核对方法

B 实际执行了以下核对：

- **证据日期：** 用 Python 3.14.2 的 `xml.etree.ElementTree` 解析全文，按 `registry/@id` 加 `record/value` 定位记录。再用 `git show` 读取 A 提交中的 10 份 IANA JOSE 证据，以 PyYAML `BaseLoader` 按字符串读取，逐项比较 `source_published_at`、`source_updated_at`，以及字段是否存在。脚本在仓库外：`xml-b\compare_a.py`。
- **夹具：** 把 A 的夹具与全文按 (子表 id, value) 配对，比较 record 的完整子树，包括属性、子元素和文本。脚本在仓库外：`xml-b\compare_fixture.py`。
- **测试：** 用 `git archive` 把 A 的提交导出到仓库外的 `C:\Workspace\tower1229\pqc-jose-rowdates\verify-b`，执行 `npm ci --ignore-scripts` 和 `npm run check`。然后在这份副本里做负向变异，每项变异后恢复原样。A 的工作区和文件没有被改动。
- **主张与范围：** 对实体目录做基线到 A 提交的逐行 diff，用 `git grep` 查已删除证据 ID 的残留引用，再检查 ES384、L-007、Schema、契约和政策文件是否有改动。

## 3. 逐行裁定

所有行都在子表 `web-signature-encryption-algorithms`。“原文”两列是 jose.xml 中对应 record 的属性。“A 的取值”两列是 A 提交中正式 YAML 的字段。

| 注册值 | 原文 date | 原文 updated | A 的证据 ID | A 的 source_published_at | A 的 source_updated_at | 日期值 | 证据结构 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RS256 | 2015-01-23 | 2015-05-06 | `iana-jose-rs256` | 2015-01-23 | 2015-05-06 | 接受 | 接受（原 ID 保留） |
| RS384 | 2015-01-23 | 2015-05-06 | `iana-jose-rs384` | 2015-01-23 | 2015-05-06 | 接受 | 接受（原 ID 保留，不实缺口已删） |
| RS512 | 2015-01-23 | 2015-05-06 | `iana-jose-rs512` | 2015-01-23 | 2015-05-06 | 接受 | 接受（原 ID 保留） |
| PS256 | 2015-01-23 | 2015-01-30 | `iana-jose-ps256`（新） | 2015-01-23 | 2015-01-30 | 接受 | **需修正**：撤回拆分，见 4.1 |
| PS384 | 2015-01-23 | 2015-01-30 | `iana-jose-ps384`（新） | 2015-01-23 | 2015-01-30 | 接受 | **需修正**：同上 |
| PS512 | 2015-01-23 | 2015-01-30 | `iana-jose-ps512`（新） | 2015-01-23 | 2015-01-30 | 接受 | **需修正**：同上 |
| ES384 | 2015-01-23 | 2015-01-30 | `iana-jose-es384` | 2015-01-23 | 2015-01-30 | 接受（A 未改写） | 接受 |
| EdDSA | 2016-08-22 | 2025-05-12 | `iana-jose-eddsa`（新） | 2016-08-22 | 2025-05-12 | 接受 | 接受：日期与 Ed25519、Ed448 不同，必须单独成证据 |
| Ed25519 | 2025-05-12 | 原文未提供 | `iana-jose-ed25519`（新） | 2025-05-12 | 字段已省略 | 接受 | **需修正**：与 Ed448 合并，见 4.2 |
| Ed448 | 2025-05-12 | 原文未提供 | `iana-jose-ed448`（新） | 2025-05-12 | 字段已省略 | 接受 | **需修正**：同上 |

### 3.1 日期值：10 行全部接受

- 每行的 `source_published_at` 都等于该行 record 的 `date`。
- 有 `updated` 属性的 8 行，`source_updated_at` 都等于该行的 `updated`。
- Ed25519 和 Ed448 的 record 没有 `updated` 属性。A 省略了 `source_updated_at`，并在 locator、excerpt 和 gaps 中写明“原文未提供”。
- 组级日期 `2026-11-16` 没有出现在任何证据的 `source_updated_at` 中。各证据的 locator 都把它标为文档根下的子元素 `<updated>`，是组级日期。
- 同名值按子表命中：Ed25519 和 Ed448 的算法行没有使用 `web-key-elliptic-curve` 同名行的 `date="2016-08-22"` 或 `updated="2017-02-23"`。
- EdDSA 的 `updated="2025-05-12"` 只写成该行修订日。实体中的主张语句没有被改写为实现要求变更日、弃用生效日或政策生效日。
- 以上与 B 封存预期中的逐行值完全一致。

### 3.2 ES384 正向对照：接受

A 没有修改 `iana-jose-es384` 和 `jose-es384`，`git diff` 为空。原文 `date="2015-01-23" updated="2015-01-30"` 与已入库的值一致，所以不应改写。

## 4. 需修正：证据拆分

裁定标准是：各行日期相同时，现有的单一日期字段已经能准确表达，保留原证据 ID 是最小改动；只有各行日期不同、一份证据无法同时表达时，才接受拆分。

### 4.1 PS256、PS384、PS512：要求撤回拆分

三行的原文属性完全相同，都是 `date="2015-01-23"`、`updated="2015-01-30"`。原证据 `iana-jose-ps-algorithms` 只需填写 `source_published_at: 2015-01-23` 和 `source_updated_at: 2015-01-30`，就能如实表达这三行。A 在交接中也承认“一个证据在今天还能放下这一对日期”。A 拆分的理由是“沿用 ES384 的一行一证据写法”，不属于“一份证据无法同时表达”的情形。

B 的封存预期 5.1 也写明“日期本身不强制拆分”。

**结论：需修正，撤回拆分。**

### 4.2 EdDSA、Ed25519、Ed448：拆出 EdDSA 行，Ed25519 与 Ed448 合并

- **EdDSA 行（2016-08-22 / 2025-05-12）：** 日期与另外两行不同，一份证据无法同时表达，必须拆出。`iana-jose-eddsa` 接受。
- **Ed25519 与 Ed448：** 两行属性完全相同，都只有 `date="2025-05-12"`，都没有 `updated`。按同一标准，一份证据可以如实表达这两行（`source_published_at: 2025-05-12`，省略 `source_updated_at`），所以它们之间的拆分不成立。

与封存预期的差异：B 封存时在 5.2 中写的是“按行拆成三份”，理由是来源政策 §2 的定位规则；同时写明“仅就日期而言，最低限度是两份”。本次裁定采用调度方给出的最小改动标准。该标准既然要求 PS 不拆，就必须同样用于 Ed25519 与 Ed448，否则同类情形会得到不同结论。因此这里按“两份”裁定，偏离了 B 封存时偏好的“三份”。若负责人决定按来源政策 §2 的定位规则逐行立证，就应同时用于 PS，这两组不能分别处理。

**结论：需修正，Ed25519 与 Ed448 合并为一份证据。**

### 4.3 整合者必须做的修改

PS 三行：

1. 恢复 `data/reviewed/evidence/iana-jose-ps-algorithms.yaml`，ID 不变。
   - `url` 写 `https://www.iana.org/assignments/jose/jose.xml`。
   - `locator` 分别写出子表 `web-signature-encryption-algorithms` 中 value 为 PS256、PS384、PS512 的三个 record，每个都写明 `date="2015-01-23"`、`updated="2015-01-30"` 及其 description、usage、requirements（Optional）和 xref（RFC 7518 section 3.5）。另外写明组级 `2026-11-16` 是根下子元素，不写入 `source_updated_at`。
   - 日期字段：`source_published_at: 2015-01-23`，`source_updated_at: 2015-01-30`。
   - 在 gaps 或 notes 中写明：这对日期只在三行属性相同时共用；任一行修订后，须按行拆分。“未给出各行独立版本号”可以保留，但不得写成“未给出行修订日”。
2. 删除 `iana-jose-ps256.yaml`、`iana-jose-ps384.yaml`、`iana-jose-ps512.yaml`。
3. 把 `jose-ps256`、`jose-ps384`、`jose-ps512` 登记主张的 `evidence_ids` 改回 `iana-jose-ps-algorithms`。这三个实体文件相对基线应当没有差异。

EdDSA 一组：

4. 保留 A 的 `iana-jose-eddsa`，内容不变。`jose-eddsa` 登记主张继续引用它。
5. 把 `iana-jose-ed25519`、`iana-jose-ed448` 合并回原 ID `iana-jose-eddsa-algorithms`。这样只有 `jose-eddsa` 一个实体需要改引用，`jose-ed25519` 和 `jose-ed448` 相对基线没有差异。
   - 新范围只含 value 为 Ed25519 和 Ed448 的两个 record。`locator` 分别写明 `date="2025-05-12"` 和“没有 updated 属性，原文未提供”。
   - 日期字段：`source_published_at: 2025-05-12`，不写 `source_updated_at`。
   - gaps 写明两行都没有 `updated` 属性，删除基线中“三行各自的最近修改日未单列”。
   - notes 写明 EdDSA 行已移到 `iana-jose-eddsa`。
6. 把 `jose-ed25519`、`jose-ed448` 登记主张的 `evidence_ids` 改回 `iana-jose-eddsa-algorithms`，然后删除 `iana-jose-ed25519.yaml` 和 `iana-jose-ed448.yaml`。

预期反查结果（`evidence_usage`）：

| 证据 ID | 应反查到的主张 |
| --- | --- |
| `iana-jose-ps-algorithms` | `jose-ps256-registration`、`jose-ps384-registration`、`jose-ps512-registration`，与基线相同 |
| `iana-jose-eddsa-algorithms` | `jose-ed25519-registration`、`jose-ed448-registration` |
| `iana-jose-eddsa` | `jose-eddsa-registration` |

RS 和 ES384 的反查结果不变。证据总数应为基线 33 份加 1 份，即 34 份；A 提交中是 37 份。

## 5. 夹具：接受

`tests/data-validation/fixtures/jose-row-dates.xml` 中的 12 个 record，与全文对应 record 的子树（属性、子元素、文本）全部相同，差异数为 0：

- `web-signature-encryption-algorithms` 中的 RS256、RS384、RS512、ES384、PS256、PS384、PS512、EdDSA、Ed25519、Ed448 共 10 行，属性与第 3 节“原文”列一致。
- `web-key-elliptic-curve` 中的 Ed25519、Ed448 两行，均为 `date="2016-08-22" updated="2017-02-23"`，与全文一致。
- 夹具根下的 `<updated>2026-11-16</updated>` 与全文一致，根元素没有 `updated` 属性。

两条曲线表同名行确实是官方事实，但只用作“不得串表”的对照，没有任何正式证据引用它们，也没有被写成算法行的事实。夹具注释写明了来源 URL、获取时间和全文 SHA-256，并说明它不是全文。

## 6. 测试：接受方法，结构需随第 4 节修正

### 6.1 比较的确实是解析结果

`tests/data-validation/jose-row-dates.test.mjs` 用 `fast-xml-parser` 解析夹具，取 record 的 `@_date` 和 `@_updated`，并用 `Object.hasOwn` 区分属性缺失和空字符串。然后与 `data/reviewed/evidence/` 中实际读取的 YAML 比较。日期没有写成两份手写常量。证据按 URL 或 locator 中的 jose.xml/jose.xhtml 自动扫描，凡以 `iana-jose-` 开头却没被扫描到的文件都会报“漏登记”。

B 在仓库外副本中实跑的结果：

| 变异 | 结果 |
| --- | --- |
| 未修改 | `npm run check` 退出 0（71 条记录、166 项主张、39 项测试）；本测试退出 0 |
| RS384 的 `source_updated_at` 改为组日期 2026-11-16 | 退出 1，报 RS384 行 updated=2015-05-06 |
| Ed25519 加上 `source_updated_at: 2017-02-23`（曲线表同名行的日期） | 退出 1，报原文未提供 updated |
| Ed448 的 `source_published_at` 改为 2016-08-22（曲线表同名行的日期） | 退出 1，报该行 date=2025-05-12 |
| Ed448 加上 `source_updated_at: 2026-11-16` | 退出 1 |
| PS256 的 `source_updated_at` 改为 2015-05-06 | 退出 1，报该行 updated=2015-01-30 |
| EdDSA 的 `source_updated_at` 改为组日期 | 退出 1，报该行 updated=2025-05-12 |
| 全部恢复 | 退出 0 |

交接中记录的负向输出（RS384 改为组日期后退出 1，两项断言失败）与 B 的复跑结果一致。

### 6.2 局限（不阻断）

B 把夹具中 RS384 行的 `updated` 和 RS384 的 YAML 同时改成 2026-11-16，测试仍然通过（6 项通过，退出 0）。也就是说，测试只能防止正式数据偏离夹具，不能防止夹具偏离官方原文。夹具是否忠于原文，要靠人工比对（本次见第 5 节），今后修改夹具时也必须重新比对。这个局限要写进回执，但不要求本轮修改。

### 6.3 需修正（第 4 节的连带修改）

当前测试按“一份证据对应一行”编写：

- `locatedRow` 只从 locator 中取出一个 (子表 id, value)。
- 拆分测试断言 `iana-jose-ps-algorithms` 和 `iana-jose-eddsa-algorithms` 不存在，并把 PS 三份证据、EdDSA 三份证据作为固定分组。

第 4 节的修改落地后，这些断言会失败。整合者要做以下修改：

1. 让 locator 能列出多个 record，每个 record 逐一与夹具比较日期。
2. 对覆盖多行的证据，断言各行的 `date` 相同，`updated` 也相同（包括同为缺失）；不同则失败，并在失败信息中说明“一份证据无法同时表达”。
3. 把拆分测试改为：`iana-jose-ps-algorithms` 覆盖 PS 三行；`iana-jose-eddsa` 只覆盖 EdDSA 行；`iana-jose-eddsa-algorithms` 覆盖 Ed25519 和 Ed448 两行；任何一行都不能被两份证据同时覆盖。
4. 补充一个负向验证并记录实际输出：只把夹具中 PS384 行的 `updated` 改成另一个日期，测试必须失败。
5. 修改后，6.1 表中的各项变异仍须失败，恢复后仍须通过。

## 7. 主张与范围：接受

- 实体文件相对基线只有 6 行 `evidence_ids` 被替换，主张语句、scope、参数、`targets`、`registry`、`previous_statuses`、迁移候选、风险映射和审核字段都没有改动。
- 没有新增算法、注册项、风险判断或机构立场。
- `iana-jose-es384`、`jose-es384`、L-007、Schema、数据契约、来源政策、方法论都没有改动。
- 已删除的旧 ID 只残留在历史回执（`es384-blind-precommit.md`、`es384-blind-adjudication.md`）和 A 的测试中。历史回执保留当时的含义，不需要修改。第 4 节恢复原 ID 后，这些残留会再次指向现存的证据。

## 8. 范围外改动（提请整合者或负责人确认，不属本次文献裁定）

1. **新增开发依赖：** `package.json` 新增 `fast-xml-parser` 5.12.1，`package-lock.json` 新增 8 个包（均为 MIT 许可）。引入依赖由整合者或负责人决定。
2. **STATUS 修改：** A 改了 `docs/STATUS.md` 中 RS 一行的“下一项工作”。改后的文字在事实上成立，但 A 是否获授权修改 STATUS，由整合者确认。
3. **许可说明措辞：** `iana-jose-rs256` 和 `iana-jose-rs512` 的 `license_note` 被改写成与 ES384 相同的措辞。含义没变，也不是主张，B 不要求恢复。
4. **交接中的失效链接：** A 的交接用相对链接指向 `iana-jose-ps256.yaml`、`iana-jose-ps384.yaml`、`iana-jose-ps512.yaml`、`iana-jose-ed25519.yaml`、`iana-jose-ed448.yaml`。第 4 节删除这些文件后，若交接随整合进入主线，`npm run check:repo` 会报失效的相对链接。整合者需要改掉这些链接，或不把该交接带入主线。

## 9. 审核元数据

A 修订的 9 份证据中，`review.reviewed_by` 仍为 `PENDING-INDEPENDENT-REVIEW`。这是本阶段的预期状态，不代表复核已经完成。B 没有修改 A 的任何 YAML。

整合者按以下规则填写：

- `review.reviewed_by` 写成 B 的可确认身份：“复核者 B，调度模型 claude-opus-5-5-high”。`independence` 保持 `independent`。
- `reviewed_at` 现在是 A 自查的完成时刻 2026-12-08T12:12:18Z，不是独立复核时间，不得沿用。
- 本轮已接受的 `iana-jose-rs256`、`iana-jose-rs384`、`iana-jose-rs512`、`iana-jose-eddsa`：`reviewed_at` 写本裁定的核对完成时间 2026-12-08T12:26:55Z。
- `iana-jose-ps-algorithms` 和合并后的 `iana-jose-eddsa-algorithms`：等整合者完成第 4、6 节的修改、B 复审通过后，才填写 `reviewed_by`。`reviewed_at` 写复审实际完成的时间，不能用本裁定的时间。
- `accessed_at` 可以保留 A 的实际获取时间 2026-12-08T12:06:48Z。两次获取的内容 SHA-256 相同。
- `iana-jose-es384` 的审核元数据保持不变。

## 10. 汇总

| 项 | 结论 |
| --- | --- |
| 快照一致性 | 接受 |
| 枚举：6 份证据、1 个子表、10 行 | 接受，与封存预期一致 |
| RS256、RS384、RS512 | 接受 |
| ES384 | 接受（未改写） |
| EdDSA 行单独成证据 `iana-jose-eddsa` | 接受 |
| PS 三行拆分 | 需修正：撤回，恢复 `iana-jose-ps-algorithms` |
| Ed25519 与 Ed448 彼此拆分 | 需修正：合并回 `iana-jose-eddsa-algorithms` |
| 10 行日期值 | 全部接受 |
| 夹具 | 接受 |
| 测试方法与负向能力 | 接受；有夹具可信度的局限，不阻断 |
| 测试结构 | 需修正，随第 4 节一起改 |
| 主张与范围 | 接受 |
| 审核元数据 | 待整合者按第 9 节填写 |
| 退回项 | 无 |
