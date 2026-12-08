# IANA JOSE 行日期 · 复核者 B 的封存预期

**状态：** 本文件写于看到修订者 A 的任何结果之前。它只记录 B 对已入库证据的独立盘点、对 jose.xml 原文的读取，以及逐行预期。它不是审核回执，不修改 `data/`、测试、契约、状态或 L-007（L-007 仍为待验证）。

**执行者：** 复核者 B，调度模型 claude-opus-5-5-high。运行环境没有另外显示模型名。

**工作区与基线：** 隔离 worktree `C:\Workspace\tower1229\pqc-jose-rowdates\b`，分支 `data/jose-rowdates-b`，基线 `e9077715a5ed9ebe01075c23a50be6b254e7b6548c1a41b740ab2e7d3766a90a`。写作时没有读取其他 worktree、其他分支或任何交接文件。

**适用范围：** `data/reviewed/` 中引用 IANA JOSE 注册表（`https://www.iana.org/assignments/jose/jose.xml` 或 `jose.xhtml`）的证据，以及这些证据通过实体主张实际支撑的注册行。不新增算法，不涉及风险判断。

## 1. 原文获取

| 项 | 值 |
| --- | --- |
| 请求 URL | https://www.iana.org/assignments/jose/jose.xml |
| 最终 URL | https://www.iana.org/assignments/jose/jose.xml（`curl -L`，重定向 0 次） |
| HTTP 状态 | 200，`Content-Type: application/xml`，`Content-Length: 66413` |
| 成功获取时间（UTC） | 2026-12-08T12:05:11Z（本机时钟与响应头 `Date: Tue, 08 Dec 2026 12:05:11 GMT` 一致） |
| 原始字节 SHA-256 | `c232e2f8ff039ab7f8013f0e0a8baf2e39886df3582c6904dc668aa030f45d2f`（66413 字节） |
| 本地全文 | `C:\Workspace\tower1229\pqc-jose-rowdates\xml-b\jose.xml`，不在仓库内 |
| 缓存说明 | 响应经 Cloudflare 缓存（`cf-cache-status: HIT`，`Age: 1608`）。响应头 `Last-Modified: Tue, 17 Nov 2026 00:11:28 GMT` 是文件服务时间，不作为任何来源日期使用。 |

基线中的 `docs/reviews/es384-blind-precommit.md` 记录 2026-12-08 11:03:27 UTC 取得的 jose.xml 散列也是 `c232e2f8…5d2f`，与本次相同。

## 2. 解析方法

- 解析器：Python 3.14.2 标准库 `xml.etree.ElementTree`，底层 expat 2.7.3。未在仓库内安装任何依赖，未修改 `package.json`。
- 写代码前阅读的文档：https://docs.python.org/3.14/library/xml.etree.elementtree.html。用到的行为是：带默认命名空间的标签展开为 `{uri}tag`；`Element.attrib` 只包含元素上实际出现的属性；`Element.get(key, default)` 在属性不存在时返回 `default`。
- 脚本：`C:\Workspace\tower1229\pqc-jose-rowdates\xml-b\parse_rows.py`，不在仓库内。它对原始字节计算散列，再用 `ET.fromstring` 解析。命名空间为 `http://www.iana.org/assignments`。脚本按 `registry/@id` 加 `record/value` 定位记录，断言每个目标值在目标子表中恰有一条记录，并输出完整的 `record.attrib` 字典。缺失的属性就是字典里没有该键，脚本不填补默认值。
- 交叉核对：用文本检索在原始 XML 中复查了每条目标记录的开始标签，结果与解析一致。

文档层级事实：

- 根元素是 `<registry id="jose">`，它没有 `updated` 属性。
- 根下的子元素是 `<created>2015-01-23</created>` 和 `<updated>2026-11-16</updated>`。下文“组级更新时间”指后者。
- 子表 `web-signature-encryption-algorithms` 自身没有 `updated` 子元素。
- 文件末尾 `people` 段中的 `<updated>` 子元素属于人员条目，与任何注册行无关。

## 3. 已入库证据的完整清单

枚举方法：在 `data/reviewed/evidence/` 中检索 `iana.org/assignments/jose`，并用 `jose` 和 `iana` 宽检索查漏。其余匹配 `jose` 的证据，URL 都指向 rfc-editor.org。唯一的另一条 IANA 证据 `iana-tls-cipher-suites-1301` 指向 TLS 注册表。`data/candidates/` 中只有 README。随后在 `data/reviewed/entity/` 中检索每个证据 ID 的引用，沿主张找到实体，并以实体的 `identifiers`（全部为 `iana.jose.alg`）确认注册值。

| 证据 ID | 现行 `url` | 引用它的主张（实体） | 子表 id | 注册值 |
| --- | --- | --- | --- | --- |
| `iana-jose-rs256` | `jose.xhtml#web-signature-encryption-algorithms` | `jose-rs256` 的登记身份与实现要求两条主张 | `web-signature-encryption-algorithms` | RS256 |
| `iana-jose-rs384` | 同上 | `jose-rs384-registration`、`jose-rs384-implementation-requirement` | `web-signature-encryption-algorithms` | RS384 |
| `iana-jose-rs512` | 同上 | `jose-rs512` 的登记身份与实现要求两条主张 | `web-signature-encryption-algorithms` | RS512 |
| `iana-jose-ps-algorithms` | 同上 | `jose-ps256-registration`、`jose-ps384-registration`、`jose-ps512-registration` | `web-signature-encryption-algorithms` | PS256、PS384、PS512 |
| `iana-jose-eddsa-algorithms` | 同上 | `jose-eddsa-registration`、`jose-ed25519-registration`、`jose-ed448-registration` | `web-signature-encryption-algorithms` | EdDSA、Ed25519、Ed448 |
| `iana-jose-es384` | `jose.xml` | `jose-es384` 的登记身份与实现要求两条主张 | `web-signature-encryption-algorithms` | ES384 |

**统计：** 6 份证据，1 个子表，去重后 10 个注册行。没有任何证据引用 JOSE 的其他子表。

**同名值：** Ed25519 和 Ed448 在子表 `web-key-elliptic-curve` 中也各有一行，属性为 `date="2016-08-22" updated="2017-02-23"`。那是 JWK `crv` 值，不是本批证据所指的 `alg` 行，其日期不得用于任何一份本批证据。其余 8 个值在整个 jose.xml 中只出现在 `web-signature-encryption-algorithms`。

## 4. 原文中的行属性

以下均位于子表 `web-signature-encryption-algorithms`。“原文未提供”表示该 record 元素上没有这个属性。

| 注册值 | record `date` | record `updated` | requirements | xref |
| --- | --- | --- | --- | --- |
| RS256 | 2015-01-23 | 2015-05-06 | Recommended | RFC 7518 §3.3 |
| RS384 | 2015-01-23 | 2015-05-06 | Optional | RFC 7518 §3.3 |
| RS512 | 2015-01-23 | 2015-05-06 | Optional | RFC 7518 §3.3 |
| PS256 | 2015-01-23 | 2015-01-30 | Optional | RFC 7518 §3.5 |
| PS384 | 2015-01-23 | 2015-01-30 | Optional | RFC 7518 §3.5 |
| PS512 | 2015-01-23 | 2015-01-30 | Optional | RFC 7518 §3.5 |
| ES384 | 2015-01-23 | 2015-01-30 | Optional | RFC 7518 §3.4 |
| EdDSA | 2016-08-22 | 2025-05-12 | Deprecated | RFC 9864 §2.2 |
| Ed25519 | 2025-05-12 | 原文未提供 | Optional | RFC 9864 §2.2（description 内另引 RFC 8032 §5.1） |
| Ed448 | 2025-05-12 | 原文未提供 | Optional | RFC 9864 §2.2（description 内另引 RFC 8032 §5.2） |

所有行的组级更新时间都是 2026-11-16（根下子元素 `<updated>`）。

**缺失属性：** 只有 Ed25519 和 Ed448 缺少 `updated` 属性，这两行都有 `date`。所有目标行都没有版本号属性。

**解释边界：** 行的 `updated` 只说明 IANA 在该日修订过这条记录，XML 没有说明修订了哪一栏。不能把它解释为实现要求的变更日、某项政策的生效日或弃用日。例如，EdDSA 的 `updated="2025-05-12"` 不能写成“EdDSA 自 2025-05-12 起 Deprecated”。RS 三行的 `2015-05-06` 也不能推断为某次要求变更。

## 5. 逐行预期

依据来源政策 §3：行的 `date` 是登记日，写入 `source_published_at`；行的 `updated` 是修订日，写入 `source_updated_at`。组级 2026-11-16 不是行日期。若保留组级日期，只能写在 `locator` 或 `gaps` 文字中，并标明它是组级日期。行没有 `updated` 时省略 `source_updated_at`，不能用登记日、组日期、获取日或核对日填补。

| 证据 ID | 子表 id | 注册值 | record date | record updated | 组级更新时间 | 预期 `source_published_at` | 预期 `source_updated_at` | 现行记录 | 现行是否正确 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `iana-jose-rs256` | `web-signature-encryption-algorithms` | RS256 | 2015-01-23 | 2015-05-06 | 2026-11-16 | 2015-01-23 | 2015-05-06 | 无 `source_published_at`；`source_updated_at: 2026-11-16`，locator 称其属整个注册表组 | 否：缺登记日，修订日误用组日期 |
| `iana-jose-rs384` | 同上 | RS384 | 2015-01-23 | 2015-05-06 | 2026-11-16 | 2015-01-23 | 2015-05-06 | 无 `source_published_at`；`source_updated_at: 2026-11-16`；gaps 写“注册表未给出该行单独的修订日或版本号” | 否：同上；gaps 中“未给出修订日”与原文不符 |
| `iana-jose-rs512` | 同上 | RS512 | 2015-01-23 | 2015-05-06 | 2026-11-16 | 2015-01-23 | 2015-05-06 | 无 `source_published_at`；`source_updated_at: 2026-11-16`，locator 称其为整组日期 | 否：缺登记日，修订日误用组日期 |
| `iana-jose-ps-algorithms` | 同上 | PS256 | 2015-01-23 | 2015-01-30 | 2026-11-16 | 2015-01-23 | 2015-01-30 | 无 `source_published_at`；`source_updated_at: '2026-11-16'`，locator 写明它是整组日期；gaps 写“未给出各行独立版本号” | 否：缺登记日，修订日误用组日期 |
| `iana-jose-ps-algorithms` | 同上 | PS384 | 2015-01-23 | 2015-01-30 | 2026-11-16 | 2015-01-23 | 2015-01-30 | 同上（同一份证据） | 否：同上 |
| `iana-jose-ps-algorithms` | 同上 | PS512 | 2015-01-23 | 2015-01-30 | 2026-11-16 | 2015-01-23 | 2015-01-30 | 同上（同一份证据） | 否：同上 |
| `iana-jose-eddsa-algorithms` | 同上 | EdDSA | 2016-08-22 | 2025-05-12 | 2026-11-16 | 2016-08-22 | 2025-05-12 | 无 `source_published_at`；`source_updated_at: '2026-11-16'`；gaps 写“三行各自的最近修改日未单列” | 否：见 5.2，必须拆分 |
| `iana-jose-eddsa-algorithms` | 同上 | Ed25519 | 2025-05-12 | 原文未提供 | 2026-11-16 | 2025-05-12 | 省略字段 | 同上（同一份证据） | 否：见 5.2，必须拆分 |
| `iana-jose-eddsa-algorithms` | 同上 | Ed448 | 2025-05-12 | 原文未提供 | 2026-11-16 | 2025-05-12 | 省略字段 | 同上（同一份证据） | 否：见 5.2，必须拆分 |
| `iana-jose-es384` | 同上 | ES384 | 2015-01-23 | 2015-01-30 | 2026-11-16 | 2015-01-23 | 2015-01-30 | `source_published_at: 2015-01-23`、`source_updated_at: 2015-01-30`；locator 将 2026-11-16 标为根下子元素的组级日期 | 是（正向对照通过） |

### 5.1 `iana-jose-ps-algorithms`：三行日期相同

PS256、PS384、PS512 的 `date` 和 `updated` 完全相同，所以这份证据的单一日期字段可以如实表达三行：`source_published_at: 2015-01-23`，`source_updated_at: 2015-01-30`。日期本身不强制拆分。预期还需要：

- 删除 locator 与 `review.scope` 中“source_updated_at 为整个注册表组日期”的说法。若保留 2026-11-16，须写明它是组级日期。
- gaps 中“未给出各行独立版本号”在事实上成立，可以保留，但不得写成或暗示“未给出行修订日”。
- 若日后三行中任一行的 `updated` 改变，单一日期字段就无法同时表达三行，届时须按行拆分。
- 另一个与日期无关的观察：来源政策 §2 要求 locator 只覆盖主张实际依赖的段落，而 `jose-ps256-registration` 并不依赖 PS384、PS512 行。是否按行拆分属于定位范围问题，不在本次日期任务之内，本文件只记录，不作为日期预期的通过条件。

### 5.2 `iana-jose-eddsa-algorithms`：三行日期不同，单一字段无法表达

EdDSA 的行日期为 2016-08-22 / 2025-05-12，Ed25519 和 Ed448 为 2025-05-12 / 无修订日。现有 `source_published_at` 和 `source_updated_at` 各只有一个值，无论取哪一行都会给另外两行写错日期。现有 `source_updated_at: '2026-11-16'` 是组日期，三行都不对。也不能任取一行作为整份证据的共同日期。

预期拆分方式：按注册行拆成三份证据，每份的 locator 只指向 `web-signature-encryption-algorithms` 中的一个 record。各实体的登记主张改为引用对应的新证据。

| 拆分后证据（ID 仅为示意） | 定位 | `source_published_at` | `source_updated_at` | 应改引用的主张 |
| --- | --- | --- | --- | --- |
| EdDSA 行 | value=EdDSA 的 record | 2016-08-22 | 2025-05-12 | `jose-eddsa-registration` |
| Ed25519 行 | value=Ed25519 的 record | 2025-05-12 | 省略字段 | `jose-ed25519-registration` |
| Ed448 行 | value=Ed448 的 record | 2025-05-12 | 省略字段 | `jose-ed448-registration` |

理由：

- 来源政策 §2 允许注册表的其他行分别立证，并要求 locator 只覆盖主张实际依赖的段落。
- 三个实体各自只依赖自己那一行。EdDSA 行再次修订时，不应把 Ed25519、Ed448 的登记主张拉入复核。
- 仅就日期而言，最低限度的拆分是“EdDSA 行”与“Ed25519 + Ed448 两行”两份证据，因为后两行日期相同。但这样 Ed448 的登记主张仍会挂在 Ed25519 行上，与 §2 的定位规则不符。所以预期按行拆成三份。

Ed25519 和 Ed448 的新证据不得写 `source_updated_at`。不得把登记日 2025-05-12、组日期 2026-11-16、获取日或核对日填进去。gaps 可以写“该行没有 `updated` 属性”。“三行各自的最近修改日未单列”这条现有 gap 与原文不符，应删除。

### 5.3 所有被修订证据的共同预期

- 日期出处必须能复查。现行 RS、PS、EdDSA 证据的 `url` 是 jose.xhtml。本次没有打开 XHTML，不判断它是否显示行日期。行日期取自 jose.xml 的 record 属性，因此预期 `url` 或 `locator` 明确指向 jose.xml 的子表 id、record 的 value 和 `date`、`updated` 属性，写法与 `iana-jose-es384` 相同。若改动 `url`，应在复核回执中说明。
- `accessed_at` 和 `reviewed_at` 记录修订者实际成功获取和核对的时间，不能沿用旧值冒充本次核对。
- 实现要求、登记身份、绑定参数、`targets`、风险视图都不因日期修订而改变。行修订日不能写进任何主张，作为实现要求变更或政策生效的依据。
- `iana-jose-es384` 预期不变。若修订者改动了它的日期，视为偏离。

## 6. 裁定时据此判偏离的反例

1. 任何一份本批证据的 `source_updated_at` 仍为组级 2026-11-16；或 `source_published_at` 不等于该行的 `date`，例如把组级 `<created>2015-01-23</created>` 套用到 EdDSA、Ed25519 或 Ed448 上。
2. RS256、RS384 或 RS512 的 `source_updated_at` 不是 2015-05-06。如果照抄 ES384 或 PS 的 2015-01-30，这一点会特别明显。
3. Ed25519 或 Ed448 出现 `source_updated_at`，无论填的是 2025-05-12、2026-11-16、2017-02-23（JWK 曲线同名行），还是获取日或核对日。
4. `iana-jose-eddsa-algorithms` 保持为一份证据，并任取某一行的日期作为共同日期。
5. 保留“注册表未给出该行修订日”或“最近修改日未单列”之类与原文不符的 gap。
6. 把任何行修订日写成实现要求的变更日、弃用生效日或政策生效日。
7. 为了修日期而改动与日期无关的已审核主张、绑定参数或风险视图，或改动 L-007 的状态。
