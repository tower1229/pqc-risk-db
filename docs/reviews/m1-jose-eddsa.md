# M1-04 · JOSE 的三个 EdDSA 注册值

2026-12-08。Codex Agent `/root/review_cold` 依仓库入口和 M1-04 任务，独立打开 RFC 8037、RFC 9864 与 IANA 的 JSON Web Signature and Encryption Algorithms 表，并重读已审核签名族援引的 NIST 原文。核对范围是该表的三条 `alg` 记录。

| 标识 | RFC 8037 原登记 | 复核时 IANA 实现要求 | 如何确定签名参数集 |
| --- | --- | --- | --- |
| EdDSA | Optional | Deprecated | 在 RFC 8037 定义的两个变体中，读取 OKP 密钥的 `crv`，才能确定选用哪一个。 |
| Ed25519 | 此 RFC 登记的是同名的密钥子类型 | Optional | 该 `alg` 指定 RFC 8032 §5.1 的 Ed25519 参数集。 |
| Ed448 | 此 RFC 登记的是同名的密钥子类型 | Optional | 该 `alg` 指定 RFC 8032 §5.2 的 Ed448 参数集。 |

RFC 8037 §5 分开列出 EdDSA 的算法登记与两个曲线登记。RFC 9864 §2.2 表 2 分列 JOSE 与 COSE 的实现信息，§4.1.1–2 给出 JOSE 的新登记和旧值修订。旧消息若只给出 `alg=EdDSA`，两个替代标识都可能适用；改用哪个标识须与密钥子类型相符。§4.4 建议新部署优先使用替代机制，并保留有记录的运营或监管要求阻止迁移时的例外。IANA 显示的 2026-11-16 是注册表组最近更新时间；RFC 9864 的出版日期精度为 2025-10。[RFC 8037 §§2–3.1](https://www.rfc-editor.org/rfc/rfc8037.html#section-2) · [RFC 8037 §5](https://www.rfc-editor.org/rfc/rfc8037.html#section-5) · [RFC 9864 §2.2](https://www.rfc-editor.org/rfc/rfc9864.html#section-2.2) · [RFC 9864 §4.1](https://www.rfc-editor.org/rfc/rfc9864.html#section-4.1) · [RFC 9864 §4.4](https://www.rfc-editor.org/rfc/rfc9864.html#section-4.4) · [IANA 原表](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms)

## 来源变动的影响

旧标识的当前实现要求从 Optional 修订为 Deprecated，原始登记作为 RFC 8037 的历史事实仍成立。两个新标识分别解决参数集选择。三个注册值都可以指向已有的 EdDSA 族，以便沿其自身证据查看量子风险。NIST IR 8547 §2.1.1 的签名算法全称后明列缩写 EdDSA，据此为已有实体补充检索同义名。原先的 `eddsa-signature-crqc` 与 `eddsa-signature-qv` 以 FIPS 186 范围的签名真实性和 Shor/CRQC 为条件。RFC 和 IANA 的本次修订均未提出新的量子评估、FIPS 合规结论或 NIST 迁移时间。未检查具体密钥、产品、部署、COSE 注册行或 NIST 政策的后续变化。[既有签名族](../../data/reviewed/entity/eddsa-signature-fips186.yaml) · [NIST IR 8547 §2.1.1，正文第 3 页](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=10)

## 候选逐项处理

采集者 Codex Agent `/root/collect_cold` 交接了三个实体、五条证据定位。复核者于 2026-12-08 05:31:57 UTC 完成逐项对照，保留原主张与稳定 ID，将八份 YAML 从 `data/candidates/` 移入 `data/reviewed/`。每项复核均在 YAML 中注明执行者与核对范围。

| 主张 ID | 原文定位和核对结果 | 处理 |
| --- | --- | --- |
| jose-eddsa-registration | IANA 的 EdDSA 算法行及 RFC 9864 §4.1.2 都将 `alg` 的实现要求记作 Deprecated。 | 接受，作当前登记 |
| jose-eddsa-original-registration | RFC 8037 §5 正文第 7 页算法注册块原列 Optional。 | 接受，作历史登记 |
| jose-eddsa-key-subtype | RFC 8037 §2 要求 OKP 携带 `crv`，§3.1 将两个子类型分别对应到签名变体；RFC 9864 §2.2 明示多态。 | 接受，保留参数缺口 |
| jose-eddsa-replacement-ed25519 | RFC 9864 摘要和 §2.2 表 2 给出替代关系及参数集，RFC 8037 §3.1 给出旧密钥子类型。 | 接受，沿用原变体时须为 Ed25519 |
| jose-eddsa-replacement-ed448 | 同一替代关系中，RFC 9864 §2.2 表 2 的 Ed448 行对应 RFC 8037 §3.1 的 Ed448 密钥子类型。 | 接受，沿用原变体时须为 Ed448 |
| jose-ed25519-registration | IANA 的 Ed25519 行与 RFC 9864 §4.1.1 登记均给出 `alg`、Optional。 | 接受 |
| jose-ed25519-parameter-set | RFC 9864 §2.2 表 2 的 Ed25519 行明确指向 RFC 8032 §5.1。 | 接受，固定为 Ed25519 |
| jose-ed448-registration | IANA 的 Ed448 行与 RFC 9864 §4.1.1 登记均给出 `alg`、Optional。 | 接受 |
| jose-ed448-parameter-set | RFC 9864 §2.2 表 2 的 Ed448 行明确指向 RFC 8032 §5.2。 | 接受，固定为 Ed448 |

旧契约的 `registry.original_status` 只能公开一个实现要求。用 2017 年与 2025 年两份 RFC 分别支持两个状态后，0.2.2 的 `previous_statuses` 能从旧行追到已被修订的字段。原查询的已审核签名族名称含有 FIPS 范围限定，缺少可匹配的裸名；本次补入有原文依据的同义名。这两个问题均在三条指定记录内出现。

迁移后执行 `npm run validate` 通过，全库 54 份记录、140 条主张。本批九条均为来源陈述，未增加分类映射。独立复核者使用 IANA 官方 HTML。整合者另对照本日取得的官方 CSV 中同名三行，实现要求与引用均一致。[CSV](https://www.iana.org/assignments/jose/web-signature-encryption-algorithms.csv)

两份 RFC Editor 状态页均记为 Proposed Standard，并双向列出 RFC 9864 更新 RFC 8037。RFC 8037 的勘误页列出 Reported 状态的 5329，涉及 §4 的 ECDH-ES 密钥协商，与本批签名注册字段无交集。独立复核者访问 RFC 9864 单文档勘误列表失败。整合者重新取得 RFC Editor 全量 JSON，以 doc-id 精确筛选；本次快照的 RFC8037 命中 5329，RFC9864 命中 0 条。快照 SHA-256 为 `a5dbf34d56faec3f783647d22fe0589d66d82b4fcc5f27ec4f85220b88fce4c0`。[官方勘误数据](https://www.rfc-editor.org/errata.json)[RFC 8037 状态](https://www.rfc-editor.org/info/rfc8037/) · [RFC 8037 勘误](https://errata.rfc-editor.org/search/?rfc_number=8037) · [RFC 9864 状态](https://www.rfc-editor.org/info/rfc9864/) · [RFC 9864 勘误入口](https://errata.rfc-editor.org/search/?rfc_number=9864)
