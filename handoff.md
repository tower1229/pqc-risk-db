# ES384 候选交接

- 状态：待复核
- 执行者：Grok 4.7（Cursor 采集会话，工作区 b）
- 更新日期：2026-12-08
- 授权与范围：只为 `iana.jose.alg` 的 ES384 提交候选。未改已审核结论，未推送。
- 类型：常规采集
- 前置依赖：当前基线、IANA JOSE 注册表、RFC 7518 §3.4、RFC 9864、RFC 7518 勘误

## 输入与已有证据

打开的材料：IANA JSON Web Signature and Encryption Algorithms 表的 ES384 行（注册表组 Last Updated 为 2026-11-16）、RFC 7518 §3.1、§3.4、§6.2.1.1、§7.1.2 与参考文献 [DSS]、RFC 9864 §2.1、§4.2.2、§6、§7，以及官方勘误 JSON（SHA-256 `a5dbf34d56faec3f783647d22fe0589d66d82b4fcc5f27ec4f85220b88fce4c0`）。RFC 7518 有四条勘误，RFC 9864 为零条。成功访问时间为 2026-12-08T11:13:34Z。

复用 `ecdsa-signature-fips186` 作为目标，没有改该文件。没有复用 `rfc7518-jose-rs`、`rfc7518-jose-ps`、`rfc9864-rsa-signing`、`fips180-4-sha2-digest-sizes` 或任一已有 IANA 行证据：它们的定位不是 §3.4，也不是 ES384 这一行。

## 交付物与验收

| 产物路径 | 可观察的验收条件 | 验证方式 |
| --- | --- | --- |
| `data/candidates/entity/jose-es384.yaml` | 登记身份与 Optional 分开；绑定给出 P-384 与 SHA-384 | 文献核对；下方为入库前的读取投影 |
| `data/candidates/evidence/iana-jose-es384.yaml` | ES384 行与注册表组日期 | 同上 |
| `data/candidates/evidence/rfc7518-jose-es384.yaml` | §3.4 的曲线、散列和 96 八位字节 | 同上 |
| `data/candidates/evidence/rfc9864-jose-ecdsa-fully-specified.yaml` | §2.1 说明对应的 JOSE 注册完全指定 | 同上 |
| `data/candidates/evidence/rfc9864-cose-es384-deprecated.yaml` | COSE 的 ES384（-35）被标为 Deprecated | 同上 |

## 字段与原文定位

| 字段或主张 | 取值 | 原文 |
| --- | --- | --- |
| `identifiers[].value` / `jose-es384-registration` | `ES384`，使用位置 `alg` | IANA ES384 行；说明文字为 ECDSA using P-384 and SHA-384 |
| `registry.original_status` / `jose-es384-implementation-requirement` | `JOSE Implementation Requirements: Optional` | 同一 IANA 行的实现要求栏。RFC 7518 §3.1 与 §7.1.2 的初始登记也是 Optional，故不记 `previous_statuses` |
| `parameters.signature_hash`、`named_curve` / `jose-es384-binding` | SHA-384，P-384 | RFC 7518 §3.4 第二段与 alg 表 ES384 行；[DSS] 为 FIPS PUB 186-4（2013-07） |
| `targets[0]` | `ecdsa-signature-fips186` | 同一绑定。曲线和散列主张都挂在该目标上 |
| `ecdsa_component_length`、`jws_signature_length` / `jose-es384-signature-encoding` | 各 384 bits；96 octets | RFC 7518 §3.4 对 P-384 SHA-384 的 R、S 与签名长度 |
| `jose-es384-fully-specified` | 对应的 JOSE 注册是完全指定的 | RFC 9864 §2.1。举例是 COSE ES256；复数“registrations”覆盖 RFC 7518 的 JOSE ECDSA 注册，ES384 计入其中。取值仍以 RFC 7518 为准 |
| `jose-es384-cose-distinct` | COSE ES384 为 -35，Deprecated | RFC 9864 §4.2.2。描述是 ECDSA w/ SHA-384，不是 JOSE 这一行 |

`identifiers[].claim_ids` 只有登记主张，`registry.claim_ids` 只有实现要求。二者不共用主张，因此 Optional 可以单独修订。

## 未知项

- 未打开 FIPS 186-4 或 FIPS 186-5 的 P-384 域参数，不记录安全位数。
- 公钥坐标不由标识决定。曲线已经固定，所以没有 `needs_parameters` 缺口。§6.2.1.1 把 JWK 的 `crv` 值 `P-384` 列入 DSS 曲线，本候选不另立主张。
- 勘误 6612 只改正 §3.4 里 P-256 步骤的 “being be”，不改 384 比特或 96 八位字节。8526 的正文是 RTCP，不在已读的 §3.4。8568、8747 分别属于 §3.2 和 §7.1.1。
- RFC 9864 §6 讨论 RSA、ECDH 和 HSS/LMS，§7 里的 “ES384 in COSE” 指 COSE。二者都不改 JOSE ES384。
- 注册项自身不复制量子标签或机构日程。完整视图中本对象的评估为 `not_applicable` / `null`；量子脆弱性只出现在链接的 `ecdsa-signature-fips186`。

## 已有证据反查增量

现有证据 ID 都没有新增主张，也没有修改已审核文件。入库后的新引用只来自本次候选：

| 证据 | 将反查到的主张 |
| --- | --- |
| `iana-jose-es384` | `jose-es384-registration`、`jose-es384-implementation-requirement` |
| `rfc7518-jose-es384` | `jose-es384-binding`、`jose-es384-signature-encoding` |
| `rfc9864-jose-ecdsa-fully-specified` | `jose-es384-fully-specified` |
| `rfc9864-cose-es384-deprecated` | `jose-es384-cose-distinct` |
| `nist-ir8547-signatures` 及其他已审核证据 | 无新增主张。风险视图仍会随链接方案读到 `nist-ir8547-signatures`，那是方案原有引用 |

## 预期查询结果

`npm run lookup` 只读取 `reviewed/`。当前基线查询 `ES384`、`iana.jose.alg` 的结果是 `unrecognized`。下列结果是把候选原样并入数据集后，用仓库的 `lookup` 与 `assessments` 作的投影，不是已审核查询。

- 完整视图：`matched`，唯一实体 `jose-es384`。参数为 SHA-384、P-384、组件 384 bits、签名 96 octets。注册状态为 Optional。目标为 `ecdsa-signature-fips186`。本对象评估为 `not_applicable` / `null`。链接方案含 `quantum-vulnerable`。
- 风险视图：目标主张带出 `signature_hash=SHA-384` 与 `named_curve=P-384`，编码主张带出 384 bits 与 96 octets。本对象评估仍为 `not_applicable` / `null`。链接方案仍在。该视图证据为 `rfc7518-jose-es384` 与 `nist-ir8547-signatures`。
- 政策视图：`institutional_stances` 为空，无链接实体，证据为空。
- `es384` 以及命名空间 `iana.tls-cipher-suites` 下的 `ES384` 均为 `unrecognized`。

## 本次新增结果

`npm run validate` 退出码 0，输出：`Data validation passed: 68 records, 167 claims.`

## 阻塞与接续

- 阻塞：无。记录保持候选。
- 下一步：未参与本次采集的复核者对照 IANA 行、RFC 7518 §3.4 和 RFC 9864 §2.1、§4.2.2。
- 规则改进：没有。
