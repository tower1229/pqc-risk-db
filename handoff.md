# C-01 独立试录交接 · RS384

基线 `fd131e9`。采集者为 Codex Agent `/root/retest_a`，2026-12-08 UTC 在指定隔离工作区完成，范围限 JOSE 的一个 RS384 注册项、其直接方案与所需证据。契约 0.3.0，方法论 0.1.0。所有新增记录为 candidate，独立复核未开始。

可推翻的预期：给出同一个 `iana.jose.alg / RS384`，分别配上 2048 位和 4096 位 RSA 密钥，两者仍解析到同一标识、签名方案和散列。若只给标识就返回实际模长 2048、PSS 参数或直接给注册行量子标签，结论即不通过。

## 记录与原文

本次新增 `data/candidates/entity/{jose-rs384,rsassa-pkcs1-v1-5}.yaml` 和 `data/candidates/evidence/{iana-jose-rs384,rfc7518-jose-rs,rfc8017-rsassa-pkcs1-v1-5}.yaml`。现有证据 `data/reviewed/evidence/rfc9864-rsa-signing.yaml` 的隔离提交差异是待审补丁。原审核日期、人员和原 scope 仍仅指 PS* 范围。审阅者须亲自复核第 1 段中 RS384 后登记扩展范围、本人及日期。NIST 和 RFC 7518 的 JWK 模数定位已涵盖本次取用的原文。

| 字段或主张 | 读取值与适用范围 | 证据及原文位置 |
| --- | --- | --- |
| `jose-rs384-registration`，identifiers、registry | 表内原值 RS384，使用位置 alg，命名空间 iana.jose.alg，JOSE Implementation Requirements 为 Optional。组更新时间 2026-11-16，行级日期未知。 | `iana-jose-rs384`，[IANA 注册表](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms)中 RS384 行及页面顶部日期 |
| `jose-rs384-binding`，targets、signature_hash | JWS 签名和验证采用 RSASSA-PKCS1-v1_5，固定 SHA-384。基线已有 rsassa-pss 和仅覆盖 FIPS 186 的 RSA 族条目，两者都不能准确命名此绑定。新方案 ID 可供今后同方案的标识复用。 | `rfc7518-jose-rs`，[RFC 7518 §3.3](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.3)，算法对照表 RS384 行及表后段落 |
| `jose-rs384-key-requirement`，minimum_rsa_modulus_length、operational_assumptions | 2048 bits 是本批算法的强制密钥下限。下限属于 JOSE 使用条件。 | `rfc7518-jose-rs`，同节表前第 2 段 |
| `jose-rs384-key-unknown`，assessment_gaps | 需要实际密钥才能判断部署是否满足下限，导出预期 needs_parameters/null。 | `rfc9864-rsa-signing`，[RFC 9864 §6.1](https://www.rfc-editor.org/rfc/rfc9864.html#section-6.1) 第 1 段列出 RS384，2048、4096 位是举例。第 2 段明确本 RFC 没有申请新的 RSA 标识。 |
| `jose-rs384-jwk-modulus` | 在密钥以 RSA JWK 提供时使用 n 的整数位长来核对要求。 | 复用 `rfc7518-jose-ps` 中独立的 [§6.3.1.1](https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3.1.1)；其 §3.5 的 PSS 要求不用于 RS384。 |
| `rsassa-pkcs1-v1-5-definition`，scheme、parameter_set_fixed | RSASP1、RSAVP1 与 EMSA-PKCS1-v1_5 构成通用签名方案，编码采用可选择的散列函数。 | `rfc8017-rsassa-pkcs1-v1-5`，[RFC 8017 §8.2](https://www.rfc-editor.org/rfc/rfc8017.html#section-8.2) 首段及 [§9.2](https://www.rfc-editor.org/rfc/rfc8017.html#section-9.2) 的 Hash 选项。此 Informational RFC 替代 RFC 7518 原引的 RFC 3447。 |
| `rsassa-pkcs1-v1-5-rsa-family-quantum` | NIST 评估的主语为 RSA 签名族。模型为可对相应 RSA 模数运行 Shor 算法的大规模量子计算机，用途限数字签名。 | `nist-ir8105-rsa-signatures`，[NIST IR 8105](https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf#page=7) §1 关于 Shor 的正文与表 1 RSA 行，原印刷页 1–2。 |
| `rsassa-pkcs1-v1-5-qv` | 本库拟按 M-QV-001 将上述族判断限定到 RSASSA-PKCS1-v1_5 的签名真实性，攻击者须具有上述规模的计算机。由定义与族评估两条来源主张共同支撑。 | 前两行分别支持方案的 RSA 签名身份和条件性家族结论。 |

登记状态表述实现要求；对具体密钥长度的核查只作用于部署。候选方案映射经独立复核后应出现在完整/风险查询的单层 linked_entities。散列自身、JWS 整体安全、具体部署安全位数、破解年份及联邦机构迁移期限均没有在本批立证。

## 证据反查验收

执行稳定导出取得下列旧值，并按候选 claims 与 source_claim_ids 在内存计算增量。复核通过且转入正式目录后，应在 `export:data` 的 `evidence_usage` 中同时找到旧值与新增值。

| 已有证据 ID | 旧引用 | 应新增的完整 claim_id | 预期数量 |
| --- | --- | --- | --- |
| rfc9864-rsa-signing | PS256、PS384、PS512 三个 key-unknown | jose-rs384-key-unknown | 3 → 4 |
| rfc7518-jose-ps | PS256、PS384、PS512 各自的 settings、key-requirement、key-unknown | jose-rs384-jwk-modulus | 9 → 10 |
| nist-ir8105-rsa-signatures | rsassa-pss-rsa-family-quantum、rsassa-pss-qv | rsassa-pkcs1-v1-5-rsa-family-quantum、rsassa-pkcs1-v1-5-qv | 2 → 4 |

IANA 的 RS384 是单独一行。RFC 7518 §3.3 与原 PS 的 §3.5、RFC 8017 §8.2 与原 PSS 的 §8.1 各自为独立条款，故新立证。RFC 9864 §6.1 首段同时覆盖 RS 与 PS，仍用同一证据 ID。

## 上游状态、缺口与校验

- RFC Editor 的 [RFC 7518 出版记录](https://www.rfc-editor.org/info/rfc7518/) 列出 RFC 9864 的更新，已打开 §6.1 核对其适用范围。IANA 的 RS384 当前行仍引用 §3.3。
- 已打开 [RFC 8017 勘误清单](https://errata.rfc-editor.org/search/?rfc_number=8017)，该页 5 条 Verified、1 条 Held for Document Update。其中 5154 修正附录中 SHA-224 OID 的行标，5576 涉及 SHA-512 变体的 ASN.1 名称，本批没有采集 OID。其余条目亦未改变本次援引的方案原语或 Hash 选项。RFC 7518 与 RFC 9864 的分 RFC 勘误结果页本次访问失败，正式采纳前须补核 §3.3、§6.3.1.1 和 §6.1，不将无法访问推断为无勘误。
- 实际密钥未提供；RS384 注册行与 SHA-384 不给出部署模长。无独立复核者签收，核对时间均留空。
- Node.js v24.22.3；`npm run validate` 成功（59 records, 148 claims）。`npm run --silent lookup -- RS384 iana.jose.alg` 返回 `unrecognized`、空实体、空证据，符合候选隔离。`git diff --check` 通过。待独立审阅者核对文献、已有证据反查和归属后裁定。
