# M0 首批文献审核

采集者为 Codex Agent `/root/collection`，复核者为另一执行者 Codex Agent `/root/review`。复核者独立读取原文与勘误表，再逐条对照候选 YAML。每份证据、实体和主张均带有实际核对时间及范围。此次审核覆盖三个对象、六个证据记录和十条主张，包含两条本库分类映射。

| 对象及主张 ID | 原始依据 | 核对意见与处理 |
| --- | --- | --- |
| RSA 签名 · `rsa-signature-crqc`、`rsa-signature-qv` | NIST IR 8547 Final，§2.1.1，第 3 页；出版历史确认 2026-10-27 为终版发布日期。[报告](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=10) · [版本历史](https://csrc.nist.gov/pubs/ir/8547/final) | 修正节标题为 Digital Signature Algorithms。接受对 FIPS 186 采用的 RSA 签名在 CRQC 上受 Shor 算法影响的转述及 M-QV-001 映射。范围限于该签名用途及攻击模型。 |
| ML-KEM-768 · `ml-kem-768-parameters`、`ml-kem-768-rbg` | FIPS 203，§8，表 2 的 ML-KEM-768 行；§3.3 关于随机性生成的要求。[表 2](https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.203.pdf#page=48) | 补入各参数集共用的 n=256、q=3329，复核 k=3、η₁=2、η₂=2、dᵤ=10、dᵥ=4。192 比特是随机比特发生器最低强度，单列为运行条件。 |
| ML-KEM-768 · `ml-kem-768-assumption`、`ml-kem-768-qs` | FIPS 203 出版页摘要与正文 §8。[摘要](https://csrc.nist.gov/pubs/fips/203/final) · [参数集](https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.203.pdf#page=48) | 接受来源的有条件评估与 M-QS-001 映射，限定在标准参数集按规范用于建立共享秘密的用途。具体软件的实现质量、协议组合、对端认证均在本次评估范围外。 |
| ML-KEM-768 · `ml-kem-768-errata` | NIST 出版页 2025-11-17 的 Planning Note 及官方工作簿 Sheet1 第 16–17 行。[潜在勘误](https://csrc.nist.gov/files/pubs/fips/203/final/docs/fips-203-potential-updates.xlsx) | 独立下载并解析工作簿，SHA-256 为 `edf899c89762449f43d7713883caeefc2e4ae9ae98d5a76b339547db22cb3ac7`。已列条目分别涉及附录 A 的索引说明与 §5.3 算法 15 的行内注释。本次快照未列出表 2 变更。 |
| TLS 套件 · `tls-1301-registration` | IANA TLS Cipher Suites，按 Value 与 Description 定位，HTML、CSV 交叉检查。[注册表](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-parameters-4) · [CSV](https://www.iana.org/assignments/tls-parameters/tls-parameters-4.csv) | 接受代码点、名称与 Recommended 字段。2026-11-05 是整组注册表的更新时间；此行的独立修订日期未知。 |
| TLS 套件 · `tls-1301-algorithms`、`tls-1301-kex-boundary` | RFC 9846，§1.3、§4.1.1、附录 B.4 表 4–5。[套件定义](https://www.rfc-editor.org/rfc/rfc9846.html#appendix-B.4) · [握手选择](https://www.rfc-editor.org/rfc/rfc9846.html#section-4.1.1) | 接受 AES-128-GCM 记录保护、SHA-256 用于 HKDF 的陈述。根据 §4.1.1 中的协商条件，收窄措辞至单凭套件不能确定本次握手的认证或密钥交换方式；对连接密钥建立的量子风险保留条件缺口。 |

## 来源替代回查

RFC 9846 于 2026 年 7 月发布并取代 RFC 8446。逐条比较旧规范 §1.2、附录 B.4 与新规范 §1.3、附录 B.4 后，上表涉及的套件代码点、AEAD、HKDF 散列及握手机制边界保持一致。新规范附录 B.4 的 HASH 栏还明确列出 Transcript-Hash。新规范 §1.2 列有其他技术修订，前述结果只涉及本批主张。[旧版套件表](https://www.rfc-editor.org/rfc/rfc8446.html#appendix-B.4) · [新版替代说明](https://www.rfc-editor.org/rfc/rfc9846.html#section-1.2)

后续复查应关注 NIST 两份出版物的修订公告、FIPS 潜在勘误工作簿、RFC Editor 文档状态及 IANA 对应注册行。新材料涉及本批定位时，按证据 ID 回查上述主张及映射。该批只覆盖明列的三个对象。

## 入库结果

三处修订经回读通过，于 2026-12-08T04:47:30Z 将 9 份记录移入 `data/reviewed/`。`npm run validate` 通过，校验了 9 份记录、10 条主张。源文件的判断限定于本表列出的原文、时间和适用条件。

扩展三种 FIPS 186 签名族后，首次发布前将本批 RSA 使用的证据标识 `nist-ir8547-rsa-signature` 统一为 `nist-ir8547-signatures`。所引文献、版本和段落相同，详情见[范围清单](nist-first-scopes.md)。
