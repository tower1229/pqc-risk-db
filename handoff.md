# C-01 · RS256 独立试录 A

采集者为 Codex Agent `/root/collect_a`。基线 `69f709b`，采集日期 2026-12-08 UTC。仅送审 RS256 及其直接引用的通用签名方案。五份 YAML 均在 `data/candidates/`，由记录 ID 定位同名文件。文献独立复核待第三位执行者完成。

| 字段与主张 ID | 候选值及边界 | 来源和定位 |
| --- | --- | --- |
| 标识 `jose-rs256-registration` | 注册实体 `jose-rs256`，`iana.jose.alg` 原值 `RS256`，用途 JWS 签名 | `iana-jose-rs256` 登记表 RS256 行的算法名、用途位置与引用列。另见 `rfc7518-jose-rs` §3.3 的 alg 表。 |
| 实现要求 `jose-rs256-implementation-requirement` | Recommended。登记与实现要求可独立更正 | 同一 IANA 行的 JOSE Implementation Requirements 栏。2026-11-16 是整组注册表更新日。 |
| 目标及参数 `jose-rs256-settings` | 指向通用方案 `rsassa-pkcs1-v1-5`；`signature_hash=SHA-256` 用于 JWS 签名与验签 | `rfc7518-jose-rs` §3.3 首段、RS256 行及签名与验签段。 |
| 下限 `jose-rs256-key-requirement` | `minimum_rsa_modulus_length=2048 bits`；少于该位数违反 MUST | `rfc7518-jose-rs` §3.3 第二段、§6.3.1.1 的模数定义及长度示例。 |
| 实际值 `jose-rs256-key-unknown` | 具体密钥是否达标取决于实际模长；对应 `needs_parameters/null` | 已有 `rfc9864-rsa-signing` §6.1 第一段直接点名 RS256，举 2048、4096 比特两例；`rfc7518-jose-rs` §6.3.1.1 指向公钥模数 n。 |
| 方案 `rsassa-pkcs1-v1-5-definition` | 可选择散列的签名方案，新建一个可共用的 scheme；已有 PSS 构造不同，FIPS 186 实体是签名族 | `rfc8017-rsassa-pkcs1-v1-5` §8.2 前两段及附录 A.2.4 首段。 |
| 来源 `rsassa-pkcs1-v1-5-rsa-family-quantum` 与映射 `rsassa-pkcs1-v1-5-qv` | NIST 论 RSA 族；本库将结论映射到该方案的签名真实性，条件为大规模量子计算机能对相应模数运行 Shor 算法 | 已有 `nist-ir8105-rsa-signatures` §1、表 1 RSA 行提供族判断。RFC 8017 §8.2 确定方案采用 RSA 签名原语。两条来源主张共同支撑 M-QV-001（0.1.0）。 |

## 更新和勘误

RFC 7518 引用 RFC 3447 §8.2；其后继 RFC 8017 §8.2 保留相同构造。RFC 7518 的更新为 RFC 9864，其 §6.1 记录不同模长和关于 fully specified 称谓的不同意见，未申请新 RSA 标识。候选复用既有 RFC 9864 证据 ID，复核时应将其现有定位中只举 PS* 的说明补明本次核对的 RS256。[RFC 7518](https://www.rfc-editor.org/info/rfc7518/) · [RFC 3447](https://www.rfc-editor.org/info/rfc3447/) · [RFC 8017](https://www.rfc-editor.org/rfc/rfc8017.html#section-8.2) · [RFC 9864](https://www.rfc-editor.org/rfc/rfc9864.html#section-6.1)

从 RFC Editor 官方勘误 JSON 按 doc-id 检查。RFC7518 的 6612、8526、8568、8747 均未修改 §3.3 或 §6.3.1.1。RFC8017 有六项，5154 更正附录 A.2.4 的 SHA-224 行，保留 SHA-256 的绑定；5111、5235、7405、5576、5577 的更正未改变本次方案构造。RFC3447 的 594 修正 §8.2.2 步骤 2c 的变量名，现行 RFC 8017 使用更正后写法。RFC9864 在该快照无记录。快照 SHA-256 为 `a5dbf34d56faec3f783647d22fe0589d66d82b4fcc5f27ec4f85220b88fce4c0`。NIST 出版页历史列 2016-04-28 Final。[RFC Editor 勘误数据](https://www.rfc-editor.org/errata.json) · [NIST IR 8105](https://csrc.nist.gov/pubs/ir/8105/final)

## 查询与检查

Node.js v24.22.3 下执行 `npm run validate`，成功（59 条记录、148 条主张）。执行 `npm run --silent lookup -- RS256 iana.jose.alg` 得到 `unrecognized` 和空实体，符合候选隔离。

若复核通过，预计同一查询只直接匹配 `jose-rs256`；完整视图保留 SHA-256、密钥下限与实际模长缺口，`linked_entities` 单列 `rsassa-pkcs1-v1-5`。风险视图由注册项返回该缺口，方案返回带模型的 `quantum-vulnerable`；政策视图的命中实体没有已收录机构立场。两个实际模长可以对应相同原值，两者应得到同样的注册记录，不能据此推定某把密钥恰有 2048 位。
