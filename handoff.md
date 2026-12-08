# C-01 · RS256 独立采集 B

基线 `69f709b`。采集者为 Codex Agent `/root/collect_b`。本工作区的六份候选 YAML 位于 `data/candidates/{entity,evidence}/`，文件名与下列 ID 相同。采集日期为 2026-12-08 UTC，等待第三位执行者独立复核。

| 字段或关系 | 候选值与主张 ID | 原文与定位 |
| --- | --- | --- |
| 注册身份、用途及实现要求 | `jose-rs256` 是 `registry_mapping`，命名空间 `iana.jose.alg`，原值 `RS256`，用于 JWS 的 `alg`。实现要求为 `Recommended`。主张 `jose-rs256-registration`、`jose-rs256-implementation-requirement`。 | `iana-jose-rs256`，[IANA JOSE 注册表](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms) 中 RS256 行。2026-11-16 为整组注册表更新时间。 |
| 目标、固定参数 | `jose-rs256-binding` 同时支持目标 `rsassa-pkcs1-v1-5` 及 `signature_hash=SHA-256`。 | `rfc7518-jose-rs256`，[RFC 7518 §3.3](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.3) 的 alg 对照表、签名和验证段。 |
| 下限、部署值 | `jose-rs256-minimum-modulus` 记录 `minimum_rsa_modulus_length=2048 bits`，较短密钥违反 §3.3。`jose-rs256-actual-modulus` 记录实际模长未知，判定密钥合规须补公钥模长。 | RFC 7518 §3.3 第二段及 [§6.3.1.1](https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3.1.1)。`rfc9864-rs256-key-size` 包含 [RFC 9864 §1](https://www.rfc-editor.org/rfc/rfc9864.html#section-1) 的术语示例和 [§6.1](https://www.rfc-editor.org/rfc/rfc9864.html#section-6.1) 对不同模长的明示讨论；原有证据 `rfc9864-rsa-signing` 的已核范围仅写到 PS 系列。 |
| 通用方案 | 新建共享方案 `rsassa-pkcs1-v1-5`，哈希可选。主张 `rsassa-pkcs1-v1-5-definition`。基线仅有不同编码的 PSS 方案及限定在 FIPS 186 的 RSA 族对象。 | `rfc8017-rsassa-pkcs1-v1-5`，[RFC 8017 §8.2](https://www.rfc-editor.org/rfc/rfc8017.html#section-8.2) 前三段。RFC 7518 直接引用的 [RFC 3447 §8.2](https://www.rfc-editor.org/rfc/rfc3447.html#section-8.2) 定义相同构造。RFC 8017 取代 RFC 3447。 |
| 风险主语、依据 | `rsassa-pkcs1-v1-5-rsa-family` 保留 NIST 对 RSA 签名族的原始判断。`rsassa-pkcs1-v1-5-qv` 依赖方案定义与族级判断，按 M-QV-001 / 0.1.0 映射到通用方案的签名真实性，前提为足以对该模数运行 Shor 算法的大规模量子计算机。 | 复用 `nist-ir8105-rsa-signatures`，[NIST IR 8105 §1、表 1 的 RSA 行](https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf#page=7)；结合 RFC 8017 §8.2 的原语与假设。 |

**更新与勘误。** RFC 7518 的出版记录列出 RFC 9864。该更新在 §1 举 RS256 为已指定运算的例子，§6.1 说明不同模长带来的术语分歧，并说明未申请新 RSA 标识。RFC 8017、9864 的出版元数据均无后继更新。[RFC 7518 出版记录](https://www.rfc-editor.org/info/rfc7518/) · [RFC 8017 元数据](https://www.rfc-editor.org/rfc/rfc8017.json) · [RFC 9864 元数据](https://www.rfc-editor.org/rfc/rfc9864.json)

按 doc-id 筛选当天取得的 RFC Editor 全量勘误 JSON（SHA-256 `a5dbf34d56faec3f783647d22fe0589d66d82b4fcc5f27ec4f85220b88fce4c0`），逐条阅读原文和更正文。RFC 7518 有 6612、8526、8568、8747；RFC 8017 有 5111、5154、5235、5576、5577、7405；RFC 9864 为零条。5154 更正 A.2.4 中 SHA-224 对应 OID 的标签。上述条目未改变候选使用的 JOSE 绑定、散列、密钥下限或 §8.2 的方案定义。NIST CSRC 出版历史仍列 2016 年 4 月正式报告。[RFC Editor 勘误快照入口](https://www.rfc-editor.org/errata.json) · [NIST IR 8105 出版历史](https://csrc.nist.gov/pubs/ir/8105/final)

**软件结果与验收预期。** 实跑 `npm run validate` 通过（60 records, 148 claims）。实跑 `npm run --silent lookup -- RS256 iana.jose.alg` 返回 `unrecognized`，正式快照尚未纳入候选。两条实体均经复核并入正式目录后，预期为 `matched`，直接命中仅有 `jose-rs256`，完整及风险视图另返回关联方案。注册行的部署合规性为 `needs_parameters/null`，方案的限定量子映射单独返回 `assessed/quantum-vulnerable`。政策视图中注册项的机构立场为空。
