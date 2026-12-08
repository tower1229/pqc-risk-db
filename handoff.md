# C-01 · RS384 独立试录 B

基线 `fd131e9`。2026-12-08 UTC，采集者为 Codex Agent `/root/retest_b`。授权样本仅为 JWS 的 RS384。采集者在本工作区打开官方原文，检索基线的实体与证据 ID。未指定独立复核者，全部新增记录和主张处于候选状态。本回执也记录本次任务范围。反例约定：若另一把合规密钥仅模长不同，给定相同 RS384 标识仍须产生相同方案与散列绑定，不能得出任何一把密钥的实测模长。

## 文件与身份

`data/candidates/entity/` 新增 `jose-rs384.yaml` 与 `rsassa-pkcs1-v1-5.yaml`。前者是 JOSE 命名空间内的 alg 注册行，后者是 RFC 8017 §8.2 确定的通用签名方案，基线没有其实体。已有 `rsassa-pss` 定义的是 §8.1 方案，`rsa-signature-fips186` 限于 FIPS 186 范围。两者均不与 §8.2 方案等义。通用方案 ID 可供将来同一方案的其他绑定复用。没有收集其他注册实体。

`data/candidates/evidence/` 新增 `iana-jose-rs384.yaml`、`rfc7518-jose-rs.yaml`、`rfc8017-rsassa-pkcs1-v1-5.yaml`。它们分别定位独立注册行、§3.3 与 §8.2。另对已有 `data/reviewed/evidence/rfc9864-rsa-signing.yaml` 提出隔离补丁。新 locator 恢复 §6.1 首段明列 RS384 的上下文。旧 review.scope 与 reviewed_at 仍记载既有 PS* 核对事实。本次请求独立核对 RS384 并在接受时写入扩展后的正式核对范围、执行者与日期。

## 逐字段出处与结论边界

| 主张 ID | 字段与适用条件 | 出处及复核点 |
| --- | --- | --- |
| jose-rs384-registration | registry_mapping、名称/标识 RS384、iana.jose.alg、实现要求 Optional | iana-jose-rs384，IANA 的 JSON Web Signature and Encryption Algorithms 表 RS384 行，名称、说明、alg 位置及实现要求。另以规范 §3.3 核对 JWS 用途。组页面修订日 2026-11-16，行修订日未知。 |
| jose-rs384-binding | targets 指向 rsassa-pkcs1-v1-5；signature_hash 为 SHA-384 | rfc7518-jose-rs，RFC 7518 §3.3 首段、算法表 RS384 行和该节末部对 SHA-384 签名/验证的说明。 |
| jose-rs384-key-requirement | minimum_rsa_modulus_length 为 2048 bits，属于 JWS 操作的最低要求 | rfc7518-jose-rs 的 §3.3 第二段规定下限；已有 rfc7518-jose-ps 的 §6.3.1.1 段落说明 RSA 公钥模数 n 及密钥长度用例。仅复用后一 ID 的 §6.3.1.1。 |
| jose-rs384-key-unknown | 判定实际密钥是否合规需要实际模长，assessment_gaps 为 needs_parameters，risk_level 导出 null | rfc9864-rsa-signing，RFC 9864 §6.1 首段明确同一 RS384 可用不同密钥大小；rfc7518-jose-ps 的 §6.3.1.1 定位实际公钥 JWK 的 n。2048、4096 是前一篇的示例。 |
| rsassa-pkcs1-v1-5-definition | scheme；parameter_set_fixed 为 false；原语、编码与适用前提 | rfc8017-rsassa-pkcs1-v1-5，RFC 8017 §8.2 印刷页 35–36。两种 RSA 原语和 EMSA-PKCS1-v1_5 组成方案，散列可选。在求根困难及散列性质适当的前提下，原文以猜想表述伪造困难。 |
| rsassa-pkcs1-v1-5-rsa-family-quantum | 来源判断的主语为 RSA 签名族 | nist-ir8105-rsa-signatures，NIST IR 8105 §1 印刷页 1 介绍整数分解与 Shor 算法，页 2 表 1 的 RSA 行包括签名用途，结论以大规模量子计算机为前提。 |
| rsassa-pkcs1-v1-5-qv | 候选 M-QV-001，方法论 0.1.0；仅 rsassa-pkcs1-v1-5、digital-signature 与 signature-authenticity | 同一实体的 definition 提供 RSA 方案归属，rsa-family-quantum 提供带条件的族判断。模型须具备足以针对相应 RSA 模数运行 Shor 的量子计算能力。该映射须待独立审核，注册值仅通过 targets 关联读取方案。 |

来源入口：[IANA JOSE](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms)、[RFC 7518 §3.3](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.3)、[RFC 7518 §6.3.1.1](https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3.1.1)、[RFC 9864 §6.1](https://www.rfc-editor.org/rfc/rfc9864.html#section-6.1)、[RFC 8017 §8.2](https://www.rfc-editor.org/rfc/rfc8017.html#section-8.2)、[NIST IR 8105](https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf#page=7)。

## 既有证据的反查

下表的旧引用已用 `buildDataset().evidence_usage` 核实。新增列是读取本地候选得到的引用，也是日后独立复核通过并晋级后快照应出现的增量。旧引用必须同时保留。

| 已有证据 | 已有 claim_id | 应新增 claim_id |
| --- | --- | --- |
| rfc9864-rsa-signing | jose-ps256-key-unknown、jose-ps384-key-unknown、jose-ps512-key-unknown | jose-rs384-key-unknown |
| rfc7518-jose-ps | jose-ps256、jose-ps384、jose-ps512 三个前缀，各自的 -settings、-key-requirement、-key-unknown，共 9 条 | jose-rs384-key-requirement、jose-rs384-key-unknown |
| nist-ir8105-rsa-signatures | rsassa-pss-rsa-family-quantum、rsassa-pss-qv | rsassa-pkcs1-v1-5-rsa-family-quantum、rsassa-pkcs1-v1-5-qv |

后两条原证据的 scope 已分别覆盖 §6.3.1.1 和 NIST 针对 RSA 签名族的表 1，无须扩写其来源判断。IANA 的独立 RS384 行和 RFC 的其他章节可另立证。当前候选不进入默认查询或导出。

## 上游核查、缺口与软件检查

- RFC Editor 的 RFC 7518 文档页将 RFC 9864 列为更新。后者 §6.1 说明不同长度密钥的兼容性，并未请求新的 RSA 登记。RFC 7518 明引 RFC 3447 §8.2，通用方案另以取代 RFC 3447 的 RFC 8017 §8.2 核对。RSA 模数是否符合这里的下限仍须部署方提供实际长度。[出版历史](https://www.rfc-editor.org/info/rfc7518/) · [原引用版本](https://www.rfc-editor.org/rfc/rfc3447.html#section-8.2)
- 实际读取 RFC Editor 的 JSON 勘误快照，SHA-256 为 `a5dbf34d56faec3f783647d22fe0589d66d82b4fcc5f27ec4f85220b88fce4c0`。按 doc-id 过滤，RFC 7518 的 6612、8526、8568、8747 不改本批 §3.3 或 §6.3.1.1 的取值；RFC 9864 无条目。RFC 8017 所列条目无 §8.2 构造或安全猜想的更正；5154 位于附录 A.2.4。RFC 3447 勘误 594 涉及 §8.2.2 验签步骤中的符号，本批未转录操作步骤。[RFC Editor 勘误数据](https://www.rfc-editor.org/errata.json)
- IANA 的 Optional 仅为实现要求。样本缺实际密钥；表 1 没有为该 JOSE 注册值单列量子评估或提供其破解日期。未增加注册行的分类映射、签名迁移要求、部署值或 PSS 参数。
- 实际运行 `npm run validate`，退出 0，59 条记录、147 条主张通过。用当前快照检查两个新增实体的检出数为 0，并核实上表 3 个旧 ID 的现有引用与候选引用。结构检查和文献独立复核分别验收。下一步由独立复核者重开原文，比较隔离样本并裁定。
