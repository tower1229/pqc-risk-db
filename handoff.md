# 交接：iana.jose.alg ES384

候选仍待独立复核。JOSE 的 ES384 是使用 P-384 和 SHA-384 的 ECDSA，IANA 实现要求为 Optional。RFC 9864 没有改写这个 JOSE 注册项；它标为 Deprecated 的是 COSE 值 -35 的同名项。

- 采集者：Grok 4.7（Cursor 子代理）
- 复核者：空
- 日期：2026-12-08
- 对象：新注册项 `jose-es384`。复用已审核方案 `ecdsa-signature-fips186`，不改该方案。

## 文件

| 路径 | 作用 |
| --- | --- |
| [data/candidates/entity/jose-es384.yaml](data/candidates/entity/jose-es384.yaml) | 注册项、参数、目标和缺口 |
| [data/candidates/evidence/iana-jose-es384.yaml](data/candidates/evidence/iana-jose-es384.yaml) | IANA ES384 行 |
| [data/candidates/evidence/rfc7518-jose-es.yaml](data/candidates/evidence/rfc7518-jose-es.yaml) | RFC 7518 §3.1、§3.4、§7.1 中的 ES384 |
| [data/candidates/evidence/rfc9864-jose-ecdsa.yaml](data/candidates/evidence/rfc9864-jose-ecdsa.yaml) | RFC 9864 §2.1 与 §4.2.2 |

没有修改已审核记录。§3.4 和 ES384 行不在既有证据的定位里，所以新开证据，而不是扩展 `rfc7518-jose-rs` 或某一条 IANA 行证据。

## 字段与原文

| 主张 | 字段 | 原文 |
| --- | --- | --- |
| `jose-es384-registration` | `identifiers[].claim_ids` | IANA 表 ES384 行：alg，说明 ECDSA using P-384 and SHA-384，引用 RFC 7518 Section 3.4。2026-12-08T11:05:39Z 打开；页顶 Last Updated 2026-11-16，属整个注册表组。 |
| `jose-es384-implementation-requirement` | `registry.original_status` | 同一行 JOSE Implementation Requirements 为 Optional。与 `identifiers` 的主张分开。RFC 7518 §3.1 和 §7.1 的初始值也是 Optional，本次状态只引用 IANA。 |
| `jose-es384-binding` | `targets`，`signature_hash`，`elliptic_curve` | RFC 7518 §3.4：ES384 是使用 P-384 和 SHA-384 的 ECDSA。ECDSA 与这些曲线定义于 [DSS]，即 FIPS PUB 186-4（2013 年 7 月）。目标为已审核的 `ecdsa-signature-fips186`。 |
| `jose-es384-signature-encoding` | 两个长度参数，运行条件，并列入 `targets[].claim_ids` | §3.4：R 与 S 各 384 位，签名值 96 八位组；P-384 沿用 P-256 步骤的大端序，且不得缩短前导零。 |
| `jose-es384-fully-specified` | 仅完整记录 | RFC 9864 §2.1：RFC 7518 中相应 JOSE 注册是 fully specified。该段点名的是 ES256，没有写 ES384。 |
| `jose-es384-cose-distinct` | 仅完整记录 | RFC 9864 §4.2.2：COSE ES384，值 -35，说明 ECDSA w/ SHA-384，Recommended 为 Deprecated。 |

注册项上没有分类映射。方案上的量子判断和机构立场沿 `targets` 读取，不复制到本实体。

## 未知与不采用的材料

- IANA 该行 Algorithm Analysis Document(s) 为 n/a。
- 公钥坐标不由 alg 决定。曲线已经固定为 P-384。JSON Web Key Elliptic Curve 表的 P-384 行也是 Optional，但是另一个注册表，本次不建实体。
- 附录 A.1 的 XML DSIG URI、`SHA384withECDSA` 和 OID `1.2.840.10045.4.3.3` 不记为别名。
- 未打开 FIPS 186-4 PDF、FIPS 186-5、SEC1 和 RFC 7515 附录 A.3、A.4。
- 勘误 EID 6612 只改正 P-256 步骤的 “being be”。EID 8526 的 RTCP 引文不在 RFC 7518 正文中。EID 8568、8747 不在 ES384 行。RFC 9864 勘误页显示 No matching errata found。
- §4.4 说明既有 JOSE 注册不必因 Deprecated/Prohibited 的新定义而改值。主语不是单独的 ES384 行，不单列主张。
- 没有后量子替代项。COSE 同名弃用不是 JOSE ES384 的迁移目标。

## 预期查询

候选不进入 `buildDataset`。当前 `lookup('ES384','iana.jose.alg')` 的 full、risk、policy 都是 unrecognized；`es384` 同样 unrecognized。

对候选调用仓库的 `assessments()`，得到一条 `scope` 为空、`assessment_status` 为 not_applicable、`risk_level` 为 null 的结果。入库后按同一规则，完整查询应只直接命中 `jose-es384`：`signature_hash` 为 SHA-384，`elliptic_curve` 为 P-384，`ecdsa_rs_component_bit_length` 为 384 bits，`jws_signature_length` 为 96 octets，`registry.original_status` 为 `JOSE Implementation Requirements: Optional`。`identifiers[].claim_ids` 与 `registry.claim_ids` 不相交。

风险视图应能从 `targets[].claim_ids` 读到绑定主张中的 SHA-384 和 P-384，并从签名编码主张读到 384 位与 96 八位组。注册项评估保持 not_applicable。关联实体是 `ecdsa-signature-fips186`，其已审核风险视图有一条 quantum-vulnerable。政策视图只看本注册项，机构立场为空，不返回关联实体。登记主张、fully specified 主张和 COSE 区分主张留在完整记录，不进入风险视图。

## 已有证据反查

本次不给下列已有证据增加主张。正式导出里它们的引用数保持原样，且都不指向 `jose-es384`：`rfc7518-jose-rs` 6，`rfc7518-jose-ps` 12，`rfc9864-rsa-signing` 6，`rfc9864-jose-eddsa-parameters` 7，`rfc9864-jose-eddsa-deprecation` 1，`fips180-4-sha2-digest-sizes` 3，`nist-ir8547-signatures` 6，`iana-jose-rs384` 2，`iana-jose-ps-algorithms` 3，`iana-jose-eddsa-algorithms` 3。

R、S 的 384 位是 §3.4 对曲线结果的陈述，不是 FIPS 180-4 的摘要长度，所以不引用 `fips180-4-sha2-digest-sizes`。§6.1 只讨论 RSA 密钥长度，不挂到 ES384。

若候选入库，新证据会增加的反查是：`iana-jose-es384` 指向登记和实现要求两条主张；`rfc7518-jose-es` 指向绑定和签名编码；`rfc9864-jose-ecdsa` 指向 fully specified 和 COSE 区分。只改其中一段时，只重审挂在该段上的主张。

## 校验与下一步

`npm run validate` 退出码 0：`Data validation passed: 67 records, 167 claims.` 这只说明结构和引用通过。

下一步：未参与本次采集的复核者按 [docs/tasks/jose-es384.md](docs/tasks/jose-es384.md) 打开上述原文。通过前不要把候选移入 `reviewed/`。
