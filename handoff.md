# C-01 · RS512 单项采集回执

2026-12-08 UTC，基线 `677020d`，采集者 Codex Agent `/root/final_a`。本批仅录入 JOSE RS512 及其签名方案目标。待独立文献复核。以下主张 ID 省略本行所示实体的前缀。

| 实体与字段 | 主张后缀 | 原文定位及范围 |
| --- | --- | --- |
| `jose-rs512` 的名称、`iana.jose.alg` 标识及登记状态 | `registration` | IANA 的 RS512 行，位置 alg，实现要求 Optional。2026-11-16 为注册表组更新时间。[IANA](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms) |
| 同一注册项的目标、签名散列 | `binding` | 对照表 RS512 行及表后 SHA-512 签名、验签说明，绑定 RSASSA-PKCS1-v1_5 与 SHA-512。[RFC 7518 §3.3](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.3) |
| 密钥要求、运行前提 | `key-minimum` | 第 2 段用 MUST 要求 2048 bits 或以上，归一字段为最低 RSA 模长。[RFC 7518 §3.3](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.3) |
| 判断实际密钥是否满足要求 | `key-unknown` | 首段明确 RS512 可配不同模长。取得实际密钥前，合规问题为 needs_parameters/null。[RFC 9864 §6.1](https://www.rfc-editor.org/rfc/rfc9864.html#section-6.1) |
| JWK 格式下如何取得模数 | `jwk-modulus` | 首段规定 n 的整数值和 Base64urlUInt 表示。该主张只覆盖 RSA 公钥 JWK；最低长度和标识未定实际长度各有独立依据。[RFC 7518 §6.3.1.1](https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3.1.1) |
| `rsassa-pkcs1-v1-5` 的方案身份、可变参数 | `definition` | §8.2 前两段给出 RSASP1、RSAVP1 与 EMSA-PKCS1-v1_5，附录 A.2.4 首段列出多种散列。已有 rsassa-pss 使用不同编码，rsa-signature-fips186 的范围则是 FIPS 186 签名族。[RFC 8017 §8.2](https://www.rfc-editor.org/rfc/rfc8017.html#section-8.2) |
| 方案的量子判断 | `rsa-family-quantum`、`qv` | NIST §1 表 1 的原始主语是 RSA 家族，攻击前提是有能力对相应模数运行 Shor 算法的大规模量子计算机。结合上述方案定义，用 M-QV-001（0.1.0）映射到该方案数字签名真实性的 quantum-vulnerable。注册实体只引用该方案。[NIST IR 8105 §1 与表 1](https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf#page=7) |

新增实体位于 `data/candidates/entity/`。新增证据位于 `data/candidates/evidence/`，四个文件的 ID 依次对应登记行、算法绑定、最低密钥长度及通用方案定义，即 `iana-jose-rs512`、`rfc7518-rs512-binding`、`rfc7518-rs-minimum-key-size`、`rfc8017-rsassa-pkcs1-v1-5`。全部候选保留空复核时间。

## 既有证据反查验收

下表列出基线 `evidence_usage` 的全部原命中与复核通过后应出现的增量。两份 RFC 证据的原文件补丁细化了 locator，并在 notes 记明待复核范围。其 review.scope、审核者与审核时间保留先前范围。NIST 原核对范围已涵盖 RSA 签名族。

| 既有证据 ID | 应保留的主张 | 应新增的主张 |
| --- | --- | --- |
| `rfc9864-rsa-signing` | `jose-ps{256,384,512}-key-unknown` 共 3 项 | `jose-rs512-key-unknown` |
| `rfc7518-jose-ps` | 三个 PS 实体各自的 `settings`、`key-requirement`、`key-unknown` 共 9 项 | `jose-rs512-jwk-modulus`，仅使用既有 §6.3.1.1 定位 |
| `nist-ir8105-rsa-signatures` | `rsassa-pss-rsa-family-quantum`、`rsassa-pss-qv` | `rsassa-pkcs1-v1-5-rsa-family-quantum`、`rsassa-pkcs1-v1-5-qv` |

## 版本、检查与未覆盖项

RFC 7518 §3.3 引用 RFC 3447 §8.2。后继文献 RFC 8017 保留相同签名方案。RFC 9864 更新 RFC 7518，§6.1 未提出依 RSA 密钥特性区分的新标识，故沿用当前登记。核对官方勘误 JSON（SHA-256 `a5dbf34d56faec3f783647d22fe0589d66d82b4fcc5f27ec4f85220b88fce4c0`）后，RFC 7518 的 6612、8526、8568、8747 均未修订本批条款；RFC 9864 零项。RFC 8017 的 5154 修正附录 A.2.4 的 SHA-224 OID 标签，余项亦未改变本批构造与 SHA-512 绑定。RFC 3447 的 594 更正验签步骤的变量，596 调整 SHA-512 编码示例缩进。[RFC 7518 出版页](https://www.rfc-editor.org/info/rfc7518/) · [RFC 3447 出版页](https://www.rfc-editor.org/info/rfc3447/) · [官方勘误 JSON](https://www.rfc-editor.org/errata.json)

Node 24.22.3 上 `npm run validate` 通过，60 条记录、148 条主张。未采集 RS256、RS384、部署密钥、经典安全评价、其他用途和机构迁移要求。下一步由独立复核者核对原文后在隔离分支验收转正快照、反查和按命名空间的直接命中。
