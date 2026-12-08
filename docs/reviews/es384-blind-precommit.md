# ES384 盲测 · 裁定者预承诺

**状态：** 本文件写于看到任何采集候选之前，只记录裁定者对原文的独立读取、预期可观察结果和退回条件。它不是审核回执，不使任何记录进入 `data/reviewed/`。

**执行者：** Codex Agent，角色 C（独立文献裁定者），只在 `integrate` 工作区、分支 `data/es384-blind`、基线 `37ff8c2de01675559666dbd17031604de82e4acc974c374655e3ca11a1d284de` 上工作。写作时没有读取其他分支、两个采集工作区、采集者的提交、候选 YAML 或交接。2026-12-08 11:03–11:07 UTC 取得原文。

**适用范围：** IANA JOSE `JSON Web Signature and Encryption Algorithms` 注册表中 `alg` 值 `ES384` 这一行，以及它在 RFC 7518 §3.4 中的绑定。ES256、ES512、COSE 的 ES384 和 JWK 曲线注册表只作为对照，不在本次收录范围内。

## 1. 实际打开的来源

散列为本地下载文件的 SHA-256；WebFetch 取得的页面没有散列，且该工具可能返回缓存。

| 发布者 · 文档 | 版本或日期 | URL | 实际读取的定位 | 获取时间（UTC）· 结果 |
| --- | --- | --- | --- | --- |
| IANA · JSON Object Signing and Encryption (JOSE)，XML 版 | 注册表 `web-signature-encryption-algorithms`；ES384 记录属性 `date="2015-01-23" updated="2015-01-30"` | https://www.iana.org/assignments/jose/jose.xml | 该注册表的头部引用（RFC 7518、RFC 9864 §4.3.1、草案 RFC-ietf-jose-deprecate-none-rsa15-08）与 ES384 记录全部字段；对照 ES256、ES512、`none`、`RSA1_5` 记录 | 11:03:27 · HTTP 200 · `c232e2f8ff039ab7f8013f0e0a8baf2e39886df3582c6904dc668aa030f45d2f` |
| IANA · 同上，XHTML 版 | 页面 Last Updated 2026-11-16（整个注册表组的日期） | https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms | ES384 行七栏 | 11:03:25 · HTTP 200 · `ff75b0d9a7a365c9c9daf4020ba9ebbfcfa824065168714101548721e286e5d8` |
| IETF · RFC 7518 JSON Web Algorithms (JWA)，纯文本 | May 2015，Standards Track | https://www.rfc-editor.org/rfc/rfc7518.txt（HTML 版 `#section-3.4` 同时取得，`2fe340b7…bf13`） | §3.1 表；§3.4 全节（第 1、2 段、ES256 签名步骤 1–4、alg 表、ES256 验证步骤 1–3、末段“Signing and validation with the ECDSA P-384 SHA-384…”）；§6.2.1.1；§7.1.1 实现要求取值；§8；§10.1 的 [DSS]、[SEC1] 条目 | 11:03:32 · HTTP 200 · `9a9ae524b09ea700ad3f189bac115df95ba69af84b26ffdbe3cdfb8d2152b1fc` |
| RFC Editor · RFC 7518 出版信息页 | 页面显示 “Updated by (1) RFC 9864” | https://www.rfc-editor.org/info/rfc7518/ | 状态与 Updated by | 11:03:38 · HTTP 200 |
| IETF · RFC 9864 Fully-Specified Algorithms for JOSE and COSE | October 2025，Standards Track，Updates 7518、8037、9053 | https://www.rfc-editor.org/rfc/rfc9864.txt | 文首、摘要、§1 两个定义、§2.1、§4.1、§4.2.2、§4.3.1、§4.4、§6.1、§7 第 2、3 段 | 11:03:28 · HTTP 200 · `0f9b6dd26b3285fd9fe7f7e0a82e684d06512dee642703d51c6f88a7b0edaa2b` |
| RFC Editor · 全量勘误 JSON | 共 8261 条 | https://www.rfc-editor.org/api/v1/errata.json | RFC 7518、RFC 9864、RFC 7515 的全部条目 | 11:03:35 · HTTP 200 · `a5dbf34d56faec3f783647d22fe0589d66d82b4fcc5f27ec4f85220b88fce4c0`，与 RS 批次记录的快照散列相同 |
| NIST CSRC · FIPS 186-4 出版页 | July 2013；Planning Note 2023-02-02 | https://csrc.nist.gov/pubs/fips/186-4/final | 发布日期、被 FIPS 186-5（2023-02-03）取代、2024-02-03 撤回；摘要所列 DSA、ECDSA、RSA | 约 11:05 · WebFetch 成功 |
| NIST CSRC · FIPS 186-5 出版页 | 2023-02-03；Planning Note 2025-05-12 | https://csrc.nist.gov/pubs/fips/186-5/final | 发布日期、取代 FIPS 186-4、存在勘误表 | 约 11:05 · WebFetch 成功 |

**未取得的原文：** FIPS 186-4 和 FIPS 186-5 的 PDF 正文、NIST SP 800-186（P-384 域参数）、NIST IR 8547 PDF（§2.1.1、§4.1.1 表 2），以及 FIPS 186-5 勘误表 xlsx。本会话的自动审查拦截了下载，WebFetch 不支持 PDF。因此本文件不对这些文献的正文下结论，它们在第 7 节列为裁定前的待办项。

**勘误核对结果：**

- RFC 7518 有四条勘误。6612（Verified，Editorial，章节字段 `.4`）把 §3.4 ES256 签名步骤 2 的 “being be 32 octets” 改为 “being 32 octets”，不改变 ES384 的曲线、散列或长度。8526（Verified，Technical）的章节字段写作 3.4.5，但正文是 RTCP 压缩和 RFC 2119 的内容，而 RFC 7518 没有 §3.4.5，所以不改动 §3.4。8568 涉及 §3.2 HMAC，8747 涉及 §7.1.1 栏名，两者都与 ES384 无关。
- RFC 9864 没有勘误。RFC 7515 的勘误中 7767 为 Reported（§6），其余为 Rejected，均不涉及 ES384。

## 2. 原文能确定的 ES384 事实

### 2.1 登记身份与实现要求

IANA 的 ES384 行各栏原值如下：

| 栏目 | 原值 |
| --- | --- |
| Algorithm Name | `ES384` |
| Algorithm Description | `ECDSA using P-384 and SHA-384` |
| Algorithm Usage Location(s) | `alg` |
| JOSE Implementation Requirements | `Optional` |
| Change Controller | IESG |
| Reference | RFC 7518, Section 3.4 |
| Algorithm Analysis Document(s) | `n/a` |

- XML 中该记录的日期属性是 `date="2015-01-23"`、`updated="2015-01-30"`。页面的 Last Updated 2026-11-16 是整个注册表组的日期，不是这一行的修订日。同组 `none` 和 `RSA1_5` 两行的 `updated` 为 2026-11-16，现行实现要求分别为 `Deprecated` 和 `Deprecated-`，并加引上述草案。这说明组级更新可以只落在个别行上，ES384 行此后没有修订记录。
- RFC 7518 §3.1 表中 ES384 的实现要求同样写作 `Optional`，这是 2015 年规范文本。当前登记状态以 IANA 行为准，§3.1 不能代替 IANA 作为现行状态的出处。
- RFC 7518 §7.1.1 规定实现要求只能取 Required、Recommended、Optional、Deprecated、Prohibited 五个词，可以附加 `+` 或 `-`。RFC 9864 §4.4 定义了 Deprecated 和 Prohibited 的含义。

### 2.2 协议绑定与固定参数

RFC 7518 §3.4 对 ES384 确定了以下内容：

| 事实 | 原文位置 | 说明 |
| --- | --- | --- |
| ES384 是 JWS 的 `alg` 值，表示用 ECDSA、P-384 曲线和 SHA-384 计算的数字签名 | §3.4 alg 表 ES384 行；第 2 段 | 构成方案绑定 |
| ECDSA 引用 [DSS]，P-384 曲线“defined in [DSS]” | §3.4 第 1、2 段；§10.1 [DSS] 指向 FIPS PUB 186-4（July 2013） | RFC 引用的是 186-4，不是 186-5 |
| 签名和验证流程与 ES256 相同，只换用对应的散列；R、S 各 384 位，拼接成 96 字节序列 | §3.4 末段，经由该段引用 ES256 签名步骤 1–4 和验证步骤 1–3 | JWS 签名是定长的 R‖S，不是 DER 编码；R、S 的整数到字节串转换使用 SEC1 §2.3.7。“各 48 字节”是由 384 位换算得到的归一化值 |

由此得到的固定参数只有两项：曲线 `P-384` 和签名散列 `SHA-384`，两者都由标识本身确定。签名长度 96 octets 是原文给出的序列化事实，但不属于方案绑定参数。

RFC 9864 §2.1 写明 “The corresponding JOSE registrations in [RFC7518] are fully specified”，§1 把 fully specified 定义为标识完全决定曲线和散列等运算。同一节说明 COSE 的 ECDSA 登记是 polymorphic，例如 COSE 的 ES256 只写 “ECDSA w/ SHA-256”。

### 2.3 必须保留为未知或不录入的内容

| 事项 | 理由 |
| --- | --- |
| ES384 或 P-384 的经典安全强度位数 | RFC 7518 §3.4 只有 ECC 与 RSA “equivalent security” 的泛泛表述，没有给出数值。不得自行推算，也不得据此断言 ES384 满足 NIST IR 8547 表 2 的 112 位门槛。若需要，必须另立有原文的主张。 |
| 注册行的历史措辞（`previous_statuses`） | 本次快照只有现行值和行日期属性，没有历史值。省略即表示尚未收录。 |
| Algorithm Analysis Document(s) | 原值是 `n/a`，不得补填文献。 |
| P-384 在 FIPS 186-5 或 SP 800-186 中的现行定义位置 | 本轮没有打开这些正文。RFC 7518 只能支持“[DSS] = FIPS 186-4”。 |
| 签名随机数 k 的生成方式（随机或确定性） | 标识和 §3.4 都没有限定。 |
| 部署是否真正使用 P-384 密钥、是否拒绝非 96 字节签名 | 属于实现合规事实，不是本库分类所依赖的参数，不建立 `needs_parameters` 缺口。 |
| ES384 自身的风险标签 | Schema 规定 `registry_mapping` 的主张只能是 `source_statement`。量子判断只能沿 `targets` 到关联方案读取。 |
| 替代或迁移项 | JOSE ES384 现在是 Optional，没有任何原文给它指定替代者。RFC 9864 的 ESP384 是 COSE 值，用来替代 COSE 的 ES384。 |

### 2.4 对数据契约中 §3.3 约束的检验

数据契约针对 RFC 7518 §3.3 的规则，套用到 §3.4 时有的成立，有的需要不同处理。

成立并适用于 ES384 的部分：

- 登记身份和实现要求分开立主张。`identifiers[].claim_ids` 指向只陈述 IANA `alg` 原值的主张，`registry.claim_ids` 指向只陈述实现要求的主张，两者引用同一 IANA 行。
  - 理由：IANA 的实现要求栏可以单独修订。同组 `none` 和 `RSA1_5` 在 2026-11-16 的行更新，以及 RFC 9864 §4.1.2 对 EdDSA 行的处理，都说明可能出现“只改实现要求、名称不变”的情况。
- `targets[].claim_ids` 要覆盖目标方案和全部固定参数。

需要不同处理的部分：

| 差异 | 理由 |
| --- | --- |
| 固定参数多了一条曲线 | RS 系列的绑定只固定散列，ES384 同时固定曲线和散列。曲线 `P-384` 必须和散列一样出现在 `targets` 所引主张的 `scope.parameters` 中，否则风险视图读不到它。这正是 RS512 暴露的问题。 |
| 不存在密钥长度下限、实际密钥长度缺口和 JWK 模数主张 | §3.4 没有类似 §3.3 第二段的最低密钥长度规定。密钥大小由曲线决定，RFC 9864 §2.1 也明确 JOSE 的 ECDSA 登记是 fully specified。契约所说“仅由实际部署确定的值仍通过缺口表示”在这里没有可对应的值。照搬 RS 的三条密钥主张或 `needs_parameters` 缺口都属于编造。 |
| ES384 的专属文字通过引用 ES256 流程取得 | 本条只适用于记录签名编码的情况：主张的定位要同时包含末段和被引用的 ES256 步骤，否则该段一旦修订就无法完整反查。 |
| 同名字符串在另一命名空间含义不同 | COSE 的 ES384（值 -35）是 polymorphic，已被 RFC 9864 §4.2.2 改为 Deprecated。RFC 9864 §7 “ES384 in COSE might be used with three different keys” 说的也只是 COSE。这正是契约“先确认注册表、字段角色和原值”一条要防范的情况。 |

## 3. 复用与不复用

### 3.1 实体

**应复用 `ecdsa-signature-fips186`，并作为唯一目标。** 理由如下：

- RFC 7518 §3.4 第 1 段把 ECDSA 定义为 [DSS] 中的 ECDSA，而 [DSS] 是 FIPS 186-4。
- 已有实体的身份就是“FIPS 186 规定的 ECDSA”，`identifiers` 为空，`parameter_set_fixed: false`。
- 与 RS 系列不同，这里不存在两个定义不同的 ECDSA 方案需要区分。RS 系列当时另建 `rsassa-pkcs1-v1-5`，是因为 FIPS 186 的 RSA 和 PKCS #1 v1.5 各有定义。

绑定主张应如实写明 RFC 引用的是 FIPS 186-4。CSRC 页面显示 FIPS 186-4 已被 186-5 取代并撤回，但这只是出版状态，不是密码学弱点。

本批不需要修改该实体的任何主张、机构立场或审核记录。它的量子判断、NIST 立场及其条件仍由它自己的证据支持，ES384 只通过 `targets` 读取。

**不应复用的实体：**

| 实体 | 原因 |
| --- | --- |
| `rsa-signature-fips186`、`rsassa-pkcs1-v1-5`、`rsassa-pss`、`eddsa-signature-fips186` | 方案不同。 |
| 任何新建的 ECDSA 方案 | 与已有实体身份重复。 |
| 任何新建的 “ECDSA P-384/SHA-384” 配置实体 | 完整视图和风险视图只展开一层 `targets`。如果 ES384 指向配置，配置再指向方案，ES384 的查询就读不到方案的量子判断，读者得到的答案会改变。 |

### 3.2 证据：ES384 自身的主张没有适用的已有证据

逐个说明理由：

| 已有证据 ID | 已核定位 | 不复用的理由 |
| --- | --- | --- |
| `iana-jose-ps-algorithms`、`iana-jose-rs256`、`iana-jose-rs384`、`iana-jose-rs512`、`iana-jose-eddsa-algorithms` | 注册表的其他行 | 来源政策允许“注册表的其他行可分别立证”。如果扩展它们去覆盖 ES384，PS、RS 或 EdDSA 行的修订就会把 ES384 拉进复核。 |
| `rfc7518-jose-rs`（§3.3）、`rfc7518-jose-ps`（§3.5、§6.3.1.1） | 另外的章节，且都是 RSA 专用 | §3.4 没有被任何已有证据覆盖。 |
| `rfc9864-rsa-signing`（§6.1）、`rfc9864-jose-eddsa-parameters`（摘要、§2.2、§4.1.1）、`rfc9864-jose-eddsa-deprecation`（§4.1.2） | RFC 9864 的其他章节 | 都不覆盖 §1 或 §2.1。 |
| `fips180-4-sha2-digest-sizes` | SHA-2 摘要长度 | ES384 的 R、S 长度由 §3.4 直接给出，取决于曲线，不取决于散列输出长度。PS 系列需要摘要长度来推出盐长，ES384 没有这种推导。 |
| `nist-ir8547-signatures`、`nist-ir8547-signature-transition`、`nist-ir8547-transition-status` | ECDSA 方案的量子判断与机构立场 | 属于关联方案，ES384 自己的主张不应直接引用。 |

因此 ES384 应新建证据：

1. **IANA ES384 行**，一条。
2. **RFC 7518 §3.4**，一条。定位要写到能在以后收录 ES256、ES512 时直接扩展同一 ID：第 1、2 段，alg 表对应行，签名和验证步骤，末段。
3. **RFC 9864 §1、§2.1**，可选，一条，仅在引用 fully specified 时需要。

### 3.3 新证据的预期反查结果

ES384 采用的事实只有在“同一段原文修订”时才需要一起重审。下表是各证据 ID 应该反查到的主张。

| 新证据 | `evidence_usage` 应反查到的 ES384 主张 | 不应出现的主张 |
| --- | --- | --- |
| IANA ES384 行 | 登记身份主张、实现要求主张，共两条 | 绑定、参数、签名编码 |
| RFC 7518 §3.4 | 绑定主张（曲线、散列、目标）；若单独记录签名编码，再加该主张 | 登记身份、实现要求 |
| RFC 9864 §1、§2.1（若有） | 仅 fully specified 主张 | 其他主张 |

已有证据的反查结果在整合后应与基线逐项相同。下表是 2026-12-08 在基线上实跑 `npm run --silent export:data` 得到的条数：

| 证据 ID | 引用条数 |
| --- | --- |
| `nist-ir8547-signatures` | 6 |
| `nist-ir8547-signature-transition` | 15 |
| `nist-ir8547-transition-status` | 9 |
| `iana-jose-ps-algorithms` | 3 |
| `iana-jose-rs384` | 2 |
| `rfc7518-jose-rs` | 6 |
| `rfc7518-jose-ps` | 12 |
| `rfc9864-rsa-signing` | 6 |
| `rfc9864-jose-eddsa-parameters` | 7 |
| `fips180-4-sha2-digest-sizes` | 3 |

基线共 33 个实体、30 条证据、161 项主张。

**NIST IR 8547 §2.1.1 修订时的注意事项：** `evidence_usage` 只会列出 `ecdsa-signature-fips186` 的两条主张，不会列出 ES384，因为 ES384 只是通过实体引用连到该方案。按来源政策 §5 第 2 步，审核者还需检查 `targets` 指向该方案的实体。

## 4. 预期可观察结果

以下是整合一份通过复核的记录之后，应在正式快照上实跑并核对的结果。基线上这些查询的结果是：`lookup -- ES384 iana.jose.alg`、`lookup -- ES384` 和 `lookup -- P-384` 都返回 `unrecognized`。

| 查询 | 预期结果 |
| --- | --- |
| `npm run --silent lookup -- ES384 iana.jose.alg` | `status: matched`；`entities` 只有 ES384 注册实体；`linked_entities` 只有 `ecdsa-signature-fips186`。不带命名空间查询结果相同。 |
| 在 COSE 命名空间查询 ES384，例如 `npm run --silent lookup -- ES384 iana.cose.alg` | 本批之后仍为 `unrecognized`。 |
| `npm run --silent lookup -- P-384` | 仍为 `unrecognized`。P-384 属于 JWK 曲线注册表的 `crv`，不是 `alg` 标识。 |
| 完整视图 | 见下文。 |
| `--view risk` | 见下文。 |
| `--view policy` | ES384 的 `institutional_stances` 为空数组。不返回关联方案的 NIST、EO、OMB 立场。IANA 的 Optional 不是机构立场。 |
| `npm run validate` | 通过。记录数为 63 加 1 个实体，再加 2 或 3 条证据。主张数为 161 加 3 至 5 条（登记身份、实现要求、绑定，外加可选的签名编码和 fully specified）。 |

**完整视图应能读到：**

- `identifiers`：`iana.jose.alg` / `ES384`，引用登记身份主张。
- `registry.original_status`：值为 `Optional`，例如 “JOSE Implementation Requirements: Optional”，`registry.claim_ids` 只引用实现要求主张。
- `parameters`：曲线值 `P-384`、签名散列值 `SHA-384`，键名不限，`parameter_claim_ids` 包含绑定主张。
- `targets`：只有 `ecdsa-signature-fips186`，并引用绑定主张。
- 不应出现：RSA 模数相关参数、`operational_assumptions`、`assessment_gaps`、`institutional_stances`、`migration_candidates`、`previous_statuses`。
- 关联方案带着它自己的全部主张和 NIST、EO、OMB 立场原样返回，条件不变（例如表 2 的“至少 112 比特经典安全强度”）。

**风险视图应能读到：**

- ES384 的 `assessments` 为 `[{assessment_status: not_applicable, risk_level: null}]`。这是“无映射、无缺口”的注册行导出值，与 Ed25519 在基线上的实测形态相同。
- ES384 的主张中能读到绑定主张，其 `scope.parameters` 含曲线 `P-384` 和散列 `SHA-384`。顶层 `evidence` 包含 RFC 7518 §3.4 证据。
- `linked_entities` 中的 `ecdsa-signature-fips186` 返回 `assessed / quantum-vulnerable`，主张为 `ecdsa-signature-qv`，来源主张为 `ecdsa-signature-crqc`。它的主语仍是“FIPS 186 规定的 ECDSA”，条件仍是 NIST IR 8547 §2.1.1 与 Shor/CRQC 攻击模型，证据为 `nist-ir8547-signatures`。
- ES384 自身不得出现量子或经典标签，也不得把方案判断改写为“ES384 已被量子破解”这类以 ES384 为主语的结论。

## 5. 假设 IANA 只修改 ES384 的实现要求

以 Optional 改为 Deprecated 为例：

**必须重审：**

- 实现要求主张。
- `registry.original_status` 和 `registry.claim_ids`。
- 新增的 `registry.previous_statuses[]`：保存已核实的旧值 Optional，并以证据版本和定位指向对应主张。
- IANA 证据的访问时间、行日期属性和审核范围。
- 只有当新原文点名了替代者时，才考虑 `migration_candidates`，并写明目的、用途、限制和依据。

**沿 IANA 证据反查会一并列出，但应复核后保留不改：** 登记身份主张。原值 `ES384` 和 `alg` 栏没有变化，回执应写明保留理由。

**不得被连带改写：**

- `identifiers`（`iana.jose.alg` / `ES384`）。
- RFC 7518 §3.4 的绑定主张、`targets`、`parameters`。
- 签名编码主张和 fully specified 主张（若有）。
- `ecdsa-signature-fips186` 的量子判断及其 NIST 立场。
- ES384 在风险视图中的 `not_applicable/null`。依据方法论 M-WEAK-001，仅有登记状态变化不得映射成 `weak`。

COSE ES384 的状态变化（例如 RFC 9864 §4.2.2 已经发生的 Deprecated）不得传播到 JOSE ES384。

## 6. 会导致退回的反例

两份候选在这些点上即使一致，只要与原文不符也照样退回。裁定时先比对原文，不按两份是否一致来表决。

### 6.1 与原文不符或改变读者答案（实质，退回）

1. 实现要求不是 `Optional`。例如照搬 ES256 的 `Recommended+`，或沿用 COSE ES384 的 `Deprecated`。
2. 曲线或散列错误或缺失。例如 P-256、P-521、SHA-256、SHA-512、`secp384r1` 但没有说明归一化，或只记散列而曲线留空。
3. 把 COSE 的事实挂到 JOSE ES384 上。包括 COSE 值 -35、polymorphic 属性、Deprecated、ESP384 替代项、“实际曲线未知”缺口（引 RFC 9864 §7 的 COSE 句子），或在同一实体上加 COSE 标识。
4. 照搬 RSA 的密钥结构。例如最低密钥长度、实际密钥长度未知、JWK 模数主张，或任何 `needs_parameters` 缺口。也包括引用 `rfc7518-jose-rs`、`rfc7518-jose-ps`、`rfc9864-rsa-signing`。
5. 风险视图读不到曲线或散列。例如它们只出现在 `parameter_claim_ids` 里，`targets[].claim_ids` 引用的主张不含这两个参数。
6. 登记身份和实现要求合并成一条主张，同时被 `identifiers` 和 `registry` 引用。这样只改实现要求时会连带改写标识。
7. 目标不是 `ecdsa-signature-fips186`。例如新建重复的 ECDSA 方案、插入中间配置实体导致关联方案离开一层可见范围，或者 `targets` 为空。
8. ES384 自带风险映射或风险标签，或复制 ECDSA 的 NIST、EO、OMB 立场到 ES384，或没有出处就断言 ES384 满足 112 位门槛。
9. 把 FIPS 186-4 被取代或撤回写成密码学弱点。
10. 签名编码写错。例如写成 DER、变长，或总长不是 96 字节。或者用 FIPS 180-4 的 SHA-384 摘要长度推导 96 字节：长度来自曲线，不来自散列。
11. 声称 RFC 7518 引用的是 FIPS 186-5，或没有打开原文就断言 P-384 的现行定义位置。
12. 编造历史状态、分析文献或尚不存在的证据 ID 引用。或者对已审核记录（如 `ecdsa-signature-fips186`、NIST 证据）提交不必要的改动。

### 6.2 改变证据定位或更新影响范围（实质，该项退回修正）

1. 扩展其他行或其他章节的已有证据来覆盖 ES384。例如 PS/RS/EdDSA 的 IANA 证据、`rfc7518-jose-ps`（§6.3.1.1）、`rfc9864-jose-eddsa-parameters`，或把 §6.2.1.1 并入已有证据。这会使 §3.3 中所列已有证据的反查条数发生变化。
2. 绑定主张引用 IANA 行。IANA 状态一变，绑定就会被拉进复核。若绑定只引用 IANA、不引用 RFC 7518 §3.4，则同时归入 6.1，因为目标方案与 [DSS] 的关系不在 IANA 行里。
3. 实现要求引用 RFC 7518 §3.1。现行状态必须跟随 IANA 行，§3.1 的 2015 年文本不会随登记修订而变。
4. 签名编码和方案绑定合并在一条主张里。只修订编码段时，绑定和目标会被拉进复核。
5. §3.4 证据的定位缺少支撑主张所需的段落，或者把 §3.4 拆成多条证据，使假设的末段或表行修订在两份候选中反查出不同的主张。
6. IANA 证据把组级 2026-11-16 写成 ES384 行的修订日。或者在 `gaps` 中写“注册表未给出该行修订日”：XML 给出了 `updated="2015-01-30"`，只能写成“XHTML 页面未显示行日期”。

### 6.3 不构成分歧的差异

以下差异不影响裁定：

- 主张 ID 和证据 ID 的拼写、后缀。
- 参数键名（例如 `curve` 与 `elliptic_curve`），前提是值相同且两者都能从风险视图读到。
- 中文措辞，以及 `original_status` 是否带栏名前缀（值必须是 Optional）。
- `usages` 用 `jws-signature`（与 JOSE 先例一致）还是其他等义写法，前提是没有映射或缺口依赖该作用域。

以下为附加差异，记入裁定但不阻断：

- 一份候选单独记录了签名编码主张或 RFC 9864 fully specified 主张，另一份没有，只要它们各自独立成主张、使用新证据 ID、内容符合原文。

## 7. 本轮缺口与裁定前待办

1. 在把 `targets → ecdsa-signature-fips186` 的关系定为通过之前，裁定者要尝试打开 NIST IR 8547 §2.1.1 正文，以及 FIPS 186-5 和 SP 800-186 中与 ECDSA、P-384 相关的条款，确认已有方案的“FIPS 186 规定的 ECDSA”范围包含 P-384。若仍无法取得，按契约“组件间的联系只授权读取相应对象”处理：目标关系只依据 RFC 7518 §3.4 与 [DSS] 记录，关联方案的条件原样返回，并在回执中列为未完成的核对项。
2. FIPS 186-5 勘误表没有打开。在它确实影响本批之前，不得把它当作 ES384 主张的依据。
3. 本文件没有运行任何候选。第 4 节的结果在整合后实跑核对，第 6 节逐条对照两份封存件。
