# C-01 · RS512 独立采集交接

基线 `677020d`。采集者为 Codex Agent `/root/final_b`。目标为 JWS 的 RS512 及其直接引用的通用签名方案。独立复核待办。两个实体、四条新证据位于 `data/candidates/{entity,evidence}/`，三个已有证据补丁位于 `data/reviewed/evidence/`。已有证据上的旧复核时间属于原范围。

| 字段与主张 ID（注册项省略前缀 `jose-rs512-`） | 候选值及核对定位 |
| --- | --- |
| 身份与 `identifiers` · `registration` | 注册项 `iana.jose.alg` / `RS512`，IANA 登记行的名称与 alg 使用位置。 |
| `registry.original_status` · `implementation-status` | 同一行的 JOSE Implementation Requirements 为 Optional。注册表组更新于 2026-11-16，行级生效时间未知。[IANA 注册表](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms) |
| `targets` · `scheme`；`parameters.signature_hash` · `hash` | 同一表行分别绑定 RSASSA-PKCS1-v1_5 和 SHA-512。表后说明签名和验签均使用对应散列。[RFC 7518 §3.3](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.3) |
| `minimum_rsa_modulus_length`、运行条件 · `key-requirement` | §3.3 第二段规定下限 2048 bits。 |
| `assessment_gaps` · `key-unknown` | RFC 9864 §6.1 第一段举出 2048 和 4096 比特两个例子，标识本身不足以得出模长；第二段说明本 RFC 未申请新的 RSA 标识。[RFC 9864 §6.1](https://www.rfc-editor.org/rfc/rfc9864.html#section-6.1) |
| 缺口取值途径 · `jwk-modulus` | 采用 JWK 表示 RSA 公钥时，`n` 是以 Base64urlUInt 表示的实际模数。缺口联合引用该条、长度未知、最低要求，阻断的是具体密钥是否合规的判断。[RFC 7518 §6.3.1.1](https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3.1.1) |
| 通用方案身份、`parameter_set_fixed: false` · `rsassa-pkcs1-v1-5-definition` | RFC 7518 引用 RFC 3447 §8.2。后继 RFC 8017 §8.2 前两段给出 RSA 原语、编码和可变散列。同一通用方案可服务其他注册项。基线中的 RSASSA-PSS 与本行所用编码不同，FIPS 186 条目是带制度范围的签名族。[RFC 8017 §8.2](https://www.rfc-editor.org/rfc/rfc8017.html#section-8.2) |
| 方案量子判断 · `rsassa-pkcs1-v1-5-rsa-family-quantum`、`rsassa-pkcs1-v1-5-qv` | NIST IR 8105 §1 与表 1 评估 RSA 签名族在大规模量子计算机条件下的安全性。M-QV-001 v0.1.0 结合方案定义，拟映射到 RSASSA-PKCS1-v1_5 的签名真实性，前提是攻击者有能力对相应模数运行 Shor 算法。注册行仅表达实际模长缺口，风险标签归属于直接关联方案。[NIST IR 8105 §1](https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf#page=6) |

## 既有证据反查

下表为基线正式快照的反查结果，以及本候选独立复核通过后预期新增的全部引用，包含间接映射。量子映射仅依赖通用方案的定义和族评估。

| 既有证据 ID | 原有主张（全部保留） | 预期新增主张 |
| --- | --- | --- |
| `rfc7518-jose-ps` | PS256、PS384、PS512 各自的 `settings`、`key-requirement`、`key-unknown`，共 9 条 | `jose-rs512-jwk-modulus`。仅使用既有 §6.3.1.1 定位，§3.5 专属 PS。 |
| `rfc9864-rsa-signing` | 三个 PS 注册项各自的 `key-unknown`，共 3 条 | `jose-rs512-key-unknown` |
| `nist-ir8105-rsa-signatures` | `rsassa-pss-rsa-family-quantum`、`rsassa-pss-qv` | `rsassa-pkcs1-v1-5-rsa-family-quantum`、`rsassa-pkcs1-v1-5-qv` |

新证据 `iana-jose-rs512` 支持登记与实施要求，`rfc7518-rs512-binding` 支持方案与散列，`rfc7518-rs-minimum-key` 单独支持协议下限，`rfc8017-rsassa-pkcs1-v1-5` 支持方案定义及其量子映射。FIPS 180-4 摘要长度、PSS 构造证据及机构政策均无新增引用。

## 更新检查与验收

RFC Editor 的 RFC 7518 出版页列出 RFC 9864 为更新。已对照 §6.1、IANA 行及 RFC 8017 含已核准勘误的 §8.2。RFC 7518 的已核准勘误 8568 位于 §3.2，处理 HMAC 引文。官方逐 RFC 勘误检索结果页及 RFC 7518 合并勘误渲染页未能成功取得，完整勘误清单待复核者补核。[RFC 7518 出版页](https://www.rfc-editor.org/info/rfc7518/) · [勘误 8568 核准通知](https://mailarchive.ietf.org/arch/msg/jose/zYlg_BWAOXHfiGRiJjgxE-Kd4bE/) · [RFC 8017 勘误渲染](https://www.rfc-editor.org/rfc/inline-errata/rfc8017.html)

`npm run validate` 通过，60 份记录、150 条主张。当前候选保持隔离。未采集具体密钥、机构迁移结论、经典安全评价、其他注册行或部署。后续由独立复核者核对上述主张，在获准的隔离快照检查带命名空间的单一直接命中、关联方案的条件化量子判断，以及表中三项反查增量。
