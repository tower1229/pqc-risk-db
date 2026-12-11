# Muse 校准批的 31 条场景复核

2026-12-11，方法学 0.3.0。维护者先独立写下 RC2、MD4、HPKE 的判例与反例，再对照本机 Muse A 的 31 条场景。盲验参考 SHA-256 为 `f690834aecae16b8eae058d8df7442272042c086af0604870eec896cbe8c5957`，从 Muse 预览提取并重新缩进的 JSON 验收副本 SHA-256 为 `3175fdc206c8902adabbbd74c8b322fe460e98d2e8a43cc8c53527369f8fce49`。场景编号沿用原稿顺序。保留表示场景的风险结论或保留意见成立，收窄表示只接受列出的用途、性质或证据，不采纳表示原裁决无法按该判据成立。证据不足的场景只记复核意见。项目查询以 `conditional`、`excluded` 或 `no-decision` 区分缺参、已排除及没有裁决。

## RC2

`rc2-short-effective-key-decision` 将确认有效长度的短密钥判例合并到一条可查询规则。RFC 2268 §2 给出搜索空间的上界，取输入密钥空间与有效长度 T1 对应空间中的较小值。只要确认 T1 为 1 至 111 位，上界就严格低于 112 位。对原始输入密钥有独立观测时，按 `rc2-short-input-key-decision` 查询 `use=symmetric-encryption`、`property=key-search-resistance` 和 `when.input_key_length`（单位 bytes）。1 至 13 字节的输入已经足以判密钥搜索弱，T1 可以未知。T1 条件规则回答 confidentiality；输入长度规则回答 key-search-resistance。只查询前一性质不会返回后一性质的裁决。RC2-40-CBC 的固定 40 位参数由已评审的配置关系传递。仅观察到一般性的 RC2 名称时，保留条件分支。[RFC 2268 §2](https://www.rfc-editor.org/rfc/rfc2268.html#section-2) · [RFC 8018 附录 B.2.3](https://www.rfc-editor.org/rfc/rfc8018.html#appendix-B.2.3) · [OpenSSL PKCS#12](https://docs.openssl.org/3.5/man1/openssl-pkcs12/)

| # | Muse 场景 | 复核 | 正式裁决与理由 |
|---|---|---|---|
| 1 | `rc2-40bit-tls-confidentiality` | 收窄 | `rc2-short-effective-key-decision`。40 位上界支持 R16-A。原稿正文只需一般 RC2 加密输入，标题中的 TLS 不能证明发生过协商。 |
| 2 | `rc2-56bit-confidentiality` | 收窄 | 同一裁决。Muse 指出了初版精确枚举漏掉的真实参数。已覆盖全部短 T1。56 位是强度上界。若只掌握实际 7 字节输入，仍可通过原始密钥分支判密钥搜索弱。若只出现含义未明的“RC2-56”拼写，两项参数均待确认。 |
| 3 | `rc2-64bit-confidentiality` | 保留 | 同一裁决。64 位有效密钥限制搜索空间。分组长度和同一密钥下的数据量属于另一项评估。 |
| 4 | `rc2-112bit-confidentiality` | 收窄 | 仅有 T1=112，排除短 T1 分支。没有证明实际强度恰为 112，也没有证明其他风险均已排除。 |
| 5 | `rc2-128bit-confidentiality` | 收窄 | T1=128 同样排除短 T1 分支。常规单密钥配置没有获得新的安全等级。 |
| 6 | `rc2-128bit-related-key` | 不采纳 | Kelsey 等 §2.5 的论证使用 64 **字节**主密钥，Muse 指定 128 **位**主密钥。没有支撑所报具体参数和结果的证据，拒绝 R16-B。[原论文 §2.5](https://www.schneier.com/wp-content/uploads/2016/02/paper-relatedkey.pdf) |
| 7 | `rc2-128bit-nominal-40bit-effective` | 保留 | `rc2-short-effective-key-decision`。名义长度 128 位，有效长度 40 位，满足 R16-A。 |
| 8 | `rc2-tls-export40-confidentiality` | 收窄 | 同一裁决。实际协商的 RC2 EXPORT40 套件可提供 40 位参数。仅有 IANA 登记、实现支持或一份可选列表时，保留条件。未建立这些套件名的查询映射。[IANA TLS Cipher Suites](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-parameters-4) |
| 9 | `rc2-128bit-quantum-grover` | 保留 | 无量子裁决。通用搜索的渐近估计不足以为此配置和性质确立项目要求的量子风险等级。 |
| 10 | `rc2-smime-legacy-40bit-confidentiality` | 收窄 | `rc2-short-effective-key-decision`。已知内容以 RC2/40 加密即可评价密文保密性。单次兼容读取无法证明系统仍以它加密新邮件。[RFC 5751 §2.7.2](https://www.rfc-editor.org/rfc/rfc5751.html#section-2.7.2) |

## MD4

碰撞与原像分为两条裁决。`md4-hash-collision-decision` 基于已发表的全轮实用碰撞，采用 R16-B。`md4-unrestricted-preimage-decision` 基于 Leurent 发表的全 MD4 原像研究，采用 R16-A。后者给出约 2^102 的工作量上界，要求允许选择多分组消息的内容和长度，且能提供论文假设的大量内存。对口令、固定格式和指定既有消息应分别核对。[Wang 等，EUROCRYPT 2005](https://doi.org/10.1007/11426639_1) · [Leurent，FSE 2008](https://www.iacr.org/archive/fse2008/50860419/50860419.pdf) · [RFC 6150 §6](https://www.rfc-editor.org/rfc/rfc6150.html#section-6)

| # | Muse 场景 | 复核 | 正式裁决与理由 |
|---|---|---|---|
| 11 | `md4-signature-collision` | 收窄 | 对签名依赖的 MD4 抗碰撞性质，引用 `md4-hash-collision-decision`。能否对某一编码、证书或既有签名实施伪造，需要其消息选择条件。 |
| 12 | `md4-general-integrity-checksum` | 收窄 | 对手可选两条消息时采用碰撞裁决。给定摘要且允许不受格式约束的多分组原像时采用原像裁决。意外损坏校验以及固定原文的第二原像都超出这两项。 |
| 13 | `md4-classical-strength` | 收窄 | 同上两条裁决按性质分别发布。实用碰撞已满足 R16-B。原像工作量的上界满足 R16-A；多篇研究中的不同预计算与内存假设不能合并为一项精确强度。 |
| 14 | `md4-ntlm-nt-password-auth` | 不采纳 | 项目 R16-C 要求所需的加密或认证缺失。缺少盐和工作因子并未使 NTLMv2 的认证运算消失。保留 `md4-ntlmv2-use` 规范事实，未发布口令恢复、认证失效裁决。[MS-NLMP §3.3.2](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-nlmp/5e550938-91d4-459f-b67d-75d70009e3f3) |
| 15 | `md4-kerberos-comparison` | 保留 | 未给出 etype 时无统一裁决。RFC 4757 的特定 string-to-key 与 AES 路径不同。[RFC 4757 §2](https://www.rfc-editor.org/rfc/rfc4757.html#section-2) · [RFC 3962 §4](https://www.rfc-editor.org/rfc/rfc3962.html#section-4) |
| 16 | `md4-quantum-assessment` | 保留 | 无 MD4 量子裁决。经典碰撞证据支撑已有的经典裁决，通用量子查询复杂度不能直接折算成本项目的等级。 |
| 17 | `md4-kerberos-rc4-hmac-etype23` | 不采纳 | etype 23 的无盐派生及 IETF 弃用均有依据。R16-C 要求加密或认证缺失，不能以弱口令派生、跨协议复用或弃用替代。无此条件裁决。[RFC 4757 §2](https://www.rfc-editor.org/rfc/rfc4757.html#section-2) · [RFC 8429](https://www.rfc-editor.org/rfc/rfc8429.html) |

## HPKE

`hpke-ech-base-dhkem-confidentiality` 适用于实际加密 ClientHelloInner 的 ECH Base 模式、列明的五种经典 DHKEM、RFC 9180 的三种 HKDF 和三种加密 AEAD。在能够求解相应椭圆曲线离散对数的量子威胁下，恢复共享秘密即足以派生保护该载荷的密钥。规范支持及必实现要求都无法证明某客户已部署该组合。[RFC 9180 §§4–7](https://www.rfc-editor.org/rfc/rfc9180.html#section-4.1) · [RFC 9849 §6](https://www.rfc-editor.org/rfc/rfc9849.html#section-6) · [Proos 与 Zalka](https://arxiv.org/abs/quant-ph/0301141)

| # | Muse 场景 | 复核 | 正式裁决与理由 |
|---|---|---|---|
| 18 | `hpke-ech-x25519-aes128gcm` | 保留 | `hpke-ech-base-dhkem-confidentiality`。已观测 X25519 套件时，裁决限于 ClientHelloInner 保密性。 |
| 19 | `hpke-ech-p256-aes128gcm` | 保留 | 同一裁决。已观测 P-256 DHKEM 的真实 Base 载荷时成立。 |
| 20 | `hpke-ech-p384-aes256gcm` | 收窄 | 同一裁决。已观测 P-384 套件时成立。剔除对完整 AES-256-GCM 直接赋予类别 5 的断言。 |
| 21 | `hpke-ech-p521-aes256gcm` | 收窄 | 同一裁决。P-521 可适用相同的离散对数量子威胁。AEAD 完整性质没有一并取得类别。 |
| 22 | `hpke-ech-x448-aes256gcm` | 保留 | 同一裁决。X448 是已登记的 RFC 9180 DHKEM，Real ECH Base 的机密性依赖它的共享秘密。 |
| 23 | `hpke-aead-chacha20poly1305-component` | 保留 | 无新增整体裁决。256 位密钥长度不能证明 AEAD 的所有性质均具备同一强度，更不能决定 HPKE 整体等级。 |
| 24 | `hpke-aead-aes256gcm-component` | 收窄 | 只采用库中 `aes-256-key-search-resistance-decision` 的 AES-256 密钥搜索结论。GCM 标签完整性、nonce 条件和 HPKE 载荷另评。[NIST IR 8547 初稿 §4.1.3](https://csrc.nist.gov/pubs/ir/8547/ipd) |
| 25 | `hpke-aead-aes128gcm-component` | 收窄 | 同理，只对应 `aes-128-key-search-resistance-decision`。缺少证据支持完整 AES-128-GCM 的统一量子等级。 |
| 26 | `hpke-export-only-aead` | 不采纳 | Export-only API 只派生导出秘密，规范禁止以它 Seal/Open。选择该标识不能证明实际明文传输，也不能证明所需加密在应用整体缺失。无 R16-C 裁决。[RFC 9180 §§5.3、7.3](https://www.rfc-editor.org/rfc/rfc9180.html#section-7.3) |
| 27 | `hpke-psk-x25519` | 保留 | PSK 熵和保密条件未知，Base 裁决被排除。按 RFC 9180 §9.1.3，现有量子分析的边界也需保留。 |
| 28 | `hpke-auth-x25519` | 收窄 | `hpke-auth-x25519-sender-authenticity`。限定 RFC 9180 Auth、X25519、HKDF-SHA256、AES-128-GCM、无 PSK 及相应 CRQC，评估发送方身份真实性。接收方机密性、KCI 与 ECH 另行评估。[RFC 9180 §§4.1、5.1.3](https://www.rfc-editor.org/rfc/rfc9180.html#section-5.1.3) |
| 29 | `hpke-authpsk-p384` | 保留 | PSK 状态未知时，Auth 分支无法适用。无整体裁决。基于 PSK 的分析要区分古典证明和量子假设。[RFC 9180 §§9.1–9.1.3](https://www.rfc-editor.org/rfc/rfc9180.html#section-9.1) |
| 30 | `hpke-mlkem768` | 收窄 | 接受“组合仍缺正式裁决”。0x0041 已登记，工作组 -05 也覆盖纯 ML-KEM，纠正“仅存已过期旧稿”。FIPS 203 的类别适用 KEM，不能直接传给组合。[IANA HPKE](https://www.iana.org/assignments/hpke/hpke.xhtml) · [工作组草案 -05](https://datatracker.ietf.org/doc/html/draft-ietf-hpke-pq-05) |
| 31 | `hpke-hybrid-mlkem768-p256` | 收窄 | 同意暂留整体裁决缺口。IANA 的 0x0050 条目引 -04，工作组已发布 -05，列明此混合 KEM。单独分量的类别或量子弱点均无法决定整个组合。[工作组草案 -05 §4](https://datatracker.ietf.org/doc/html/draft-ietf-hpke-pq-05#section-4) |

校准共保留 11 条、收窄 16 条、不采纳 4 条。样本刻意选择了三个边界容易混淆的族，适合检验 Muse 的取证及裁决限制。该比例不能用来估算数据库或扫描器对真实项目的准确率。

本轮通过 42 个查询用例，另对 T1 从 1 到 111 的每个整数逐一确认命中。边界用例包括 T1=112、128 和未知 T1 的实际 7 字节输入，以及 MD4 无约束原像与受限口令格式、HPKE 的五种 ECH KEM、PSK 和 AuthPSK。
