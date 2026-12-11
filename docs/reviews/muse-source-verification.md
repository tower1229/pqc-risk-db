# Muse 信源核验维护回执

输入数据版本 `sha256:41325c2f78f29051dab7de40192d42c9b27e8e212597ee2cb3decc20767aa5f3`。复核后版本 `sha256:22209d2178c772a54385b2e063e1d854f3e1b99e1441240054c7dbb9448244c4`。

原表 111 个信源、426 条事实、620 组关联均对齐，逐行比较两张表的数据区及预填列通过。Muse 的逐对结果为 463 已核实、139 部分支持、17 引用不准确、1 仍无法核实。下表给出维护者对 81 行异常的处置，反映的是本次重点复查，并非第二次独立逐字审阅全部 111 份出版物。

### 裁决及未决事项

逐 ID 比较 103 条直接裁决与 33 条投影。4 条直接裁决、2 条投影的引用变化，状态、适用范围和判据均相同。8 条既有待定裁决保留。两个新增信源为 FIPS 186-2 和 FIPS 186-3 历史参数规范。

唯一无法核实的事实行是 RSA 专门化关系。现已补入 FIPS 186-5 §5.1 和显式说明，区分规范规定的偶数模长、131A 的签名使用范围、800-57 的强度点估计和项目做的关系映射。FIPS 203 勘误表的文件身份可核实，出版方独立版本号仍未提供，最近勘误日期不充作版本号。

### 异常表逐项处置

| 工作簿行 | 信源 | 事实 | 维护处理 |
|---:|---|---|---|
| 5 | bhargavan-leurent-2016-sweet32 | — | 采用作者公开副本，按新 PDF 更新章节定位与文件指纹。 |
| 6 | fips203-potential-updates | ml-kem-768-errata | 重新下载字节与原 SHA-256 相同。保留未编号版本，并在公开定位给出指纹。 |
| 7 | fips204-signature-parameter-sets | ml-dsa-44-category-1 | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 8 | fips46-3-des-specification | des-single-classical-key-strength | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 9 | fips46-3-des-specification | des-single-fips46-3-withdrawn | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 10 | iana-jose-eddsa | — | 已更新公开信源元数据或原文定位。 |
| 11 | iana-tls-cipher-suites-0000 | — | 已更新公开信源元数据或原文定位。 |
| 12 | iana-tls-cipher-suites-0008 | tls-0008-rfc10015-deprecated | 已更新公开信源元数据或原文定位。 |
| 13 | iana-tls-cipher-suites-0014 | tls-0014-rfc10015-deprecated | 已更新公开信源元数据或原文定位。 |
| 14 | iana-tls-cipher-suites-002f | tls-002f-rfc10015-deprecated | 已更新公开信源元数据或原文定位。 |
| 15 | iana-tls-cipher-suites-003b | tls-003b-rfc10015-deprecated | 已更新公开信源元数据或原文定位。 |
| 16 | iana-tls-cipher-suites-006c | tls-006c-rfc10015-deprecated | 已更新公开信源元数据或原文定位。 |
| 17 | nist-fr-2005-fips46-3-withdrawal | des-single-fips46-3-withdrawn | Muse 经同一入口重试取得原文。保留发布方地址和既有撤回依据。 |
| 18 | nist-ir8547-key-establishment | rsa-ke-definition-agreement | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 19 | nist-ir8547-key-establishment | rsa-ke-definition-transport | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 20 | nist-ir8547-pq-key-establishment-table5 | ml-kem-512-ir8547-parameter-selection | 已更新公开信源元数据或原文定位。 |
| 21 | nist-sp800-131ar2-table2-digital-signatures | rsa-short-sig-verify-legacy-range | 依正文 1792；脚注 39 印为 1732，保留正文与脚注的区别。 |
| 22 | nist-sp800-131ar2-table2-digital-signatures | rsa-signature-fips186-rsa-binding | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 23 | nist-sp800-131ar2-table4-5-key-establishment | ffc-dh-modp-1024-classical-strength | 驳回更改群长的建议。RFC 4253 §8.1 明确 SSH group1 对应 Oakley Group 2，并将该规范加入强度事实的适用范围依据。 |
| 24 | nist-sp800-131ar2-tdea-transition | tdea-3des-sp800131ar2-3tdea-deprecated | 旧政策的过渡安排与强度裁决分别保留。 |
| 25 | nist-sp800-186-p192-p224 | ecdh-p224-specialization | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 26 | nist-sp800-186-p192-p224 | ecdsa-p192-verify-legacy | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 27 | nist-sp800-208-scope-and-applications | lms-hss-category-3 | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 28 | nist-sp800-208-scope-and-applications | lms-hss-state-prerequisite | 已更新公开信源元数据或原文定位。 |
| 29 | nist-sp800-57pt1r5-symmetric-strength | des-single-classical-key-strength | FIPS 46-3 给有效位数；SP 800-57 §5.6.1.1 给穷举上界。原事实已说明分工。表 2、脚注 68 用于 TDEA。 |
| 30 | nist-sp800-57pt1r5-symmetric-strength | md5-signature-collision-strength | RFC 1321 给摘要宽度，Stevens 与 RFC 6151 给攻击工作量，SP 800-57 给比较基准。原事实已区分。 |
| 31 | nist-sp800-57pt1r5-table2-asymmetric-strengths | dsa-short-sig-range-strength | 核对原陈述，(2048,256) 属 131A 的范围，未列为 800-57 表 2 的点估计。保留。 |
| 32 | nist-sp800-57pt1r5-table2-asymmetric-strengths | rsa-signature-fips186-rsa-binding | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 33 | nist-sp800-67r2-tdea-specification | tdea-2key-strength-le-80 | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 34 | nist-sp800-67r2-tdea-specification | tdea-3des-2tdea-strength-le-80 | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 35 | nist-sp800-67r2-tdea-specification | tdea-3des-3tdea-strength-112 | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 36 | nist-sp800-67r2-tdea-specification | tdea-3des-sweet32-https-tls-attack | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 37 | nist-sp800-67r2-tdea-specification | tdea-3key-strength-112 | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 38 | nist-sp800-67r2-tdea-specification | tdea-3key-sweet32-https-tls-attack | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 39 | nist-sp80056ar3-dh-mqv-scope | ecc-dh-mqv-definition | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 40 | omb-m2615-signature-phase | ecdsa-signature-priority-hva-deadline | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 41 | omb-m2615-signature-phase | eddsa-signature-priority-hva-deadline | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 42 | omb-m2615-signature-phase | rsa-signature-priority-hva-deadline | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 43 | openssl-ciphers-static-rsa-names | tls-rsa-with-aes-256-cbc-sha-definition | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 44 | poodle-google2014-ssl30-cbc | — | 已更新公开信源元数据或原文定位。 |
| 45 | proos-zalka-ecdlp | x25519-ecdh | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 46 | rfc1321-md5-specification | md5-signature-collision-strength | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 47 | rfc2409-oakley-group2 | — | 已更新公开信源元数据或原文定位。 |
| 48 | rfc3526-modp-group14 | — | 已更新公开信源元数据或原文定位。 |
| 49 | rfc3526-modp-group14 | ffc-dh-modp-2048-specialization | 已更新公开信源元数据或原文定位。 |
| 50 | rfc4253-ssh-pubkey-and-kex | — | 已更新公开信源元数据或原文定位。 |
| 51 | rfc4253-ssh-pubkey-and-kex | ffc-dh-modp-2048-specialization | 已更新公开信源元数据或原文定位。 |
| 52 | rfc4253-ssh-pubkey-and-kex | ssh-rsa-signature-collision | 已更新公开信源元数据或原文定位。 |
| 53 | rfc4419-ssh-dh-group-exchange | — | 已更新公开信源元数据或原文定位。 |
| 54 | rfc5869-risk-review | hkdf-definition | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 55 | rfc5869-risk-review | hkdf-hmac-md5-evidence-limit | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 56 | rfc6101-ssl30-cbc-padding | ssl30-cbc-nondeterministic-padding | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 57 | rfc6151-md5-security-considerations | md5-signature-collision-strength | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 58 | rfc6151-md5-security-considerations | md5-x509-rogue-ca-practical-collision | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 59 | rfc6176-prohibiting-ssl20 | — | 已更新公开信源元数据或原文定位。 |
| 60 | rfc6194-risk-review | hmac-sha1-definition | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 61 | rfc7465-prohibiting-rc4-tls | rc4-missing-prerequisites-boundary | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 62 | rfc7518-jose-es384 | — | 已更新公开信源元数据或原文定位。 |
| 63 | rfc7568-deprecating-ssl30 | ssl30-cbc-nondeterministic-padding | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 64 | rfc7748-risk-review | x25519-ecdh | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 65 | rfc8018-risk-review | pbkdf2-hmac-md5-evidence-limit | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 66 | rfc8037-jose-eddsa-key-subtypes | jose-eddsa-replacement-ed25519 | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 67 | rfc8037-jose-eddsa-key-subtypes | jose-eddsa-replacement-ed448 | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 68 | rfc8332-rsa-key-format | ssh-rsa-signature-collision | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 69 | rfc8996-deprecating-tls10-tls11 | tls10-handshake-integrity-2pow77 | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 70 | rfc8996-deprecating-tls10-tls11 | tls11-handshake-integrity-2pow77 | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 71 | rfc9325-tls-cipher-guidelines | tls-rsa-kt-rfc10015-prohibition | 保留对照。RFC 9325 §4.1 说明旧 SHOULD NOT，RFC 10015 §4 及表 6 明确更新到 MUST NOT。 |
| 72 | rfc9864-jose-eddsa-parameters | jose-eddsa-binds-eddsa-signature-fips186 | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 73 | rfc9864-jose-eddsa-parameters | jose-eddsa-key-subtype | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 74 | rfc9864-rsa-signing | jose-ps256-key-unknown | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 75 | rfc9864-rsa-signing | jose-ps384-key-unknown | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 76 | rfc9864-rsa-signing | jose-ps512-key-unknown | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 77 | rfc9864-rsa-signing | jose-rs256-key-unknown | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 78 | rfc9864-rsa-signing | jose-rs384-key-unknown | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 79 | rfc9864-rsa-signing | jose-rs512-key-unknown | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 80 | schneier-1994-blowfish-specification | blowfish-sweet32-openvpn-attack | 已更新事实或其依据。请按事实 ID 对照两个快照。 |
| 81 | shor-quantum-discrete-logarithms | dsa-2048-224-signature-quantum-discrete-log | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 82 | shor-quantum-discrete-logarithms | dsa-2048-256-discrete-log | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 83 | shor-quantum-discrete-logarithms | dsa-3072-256-discrete-log | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |
| 84 | sloth-ndss2016-tls10-tls11-transcript-collision | tls10-handshake-integrity-2pow77 | 改为研究作者在 Inria 公开的会议论文，保留 §V-D 定位。 |
| 85 | vanhoef-piessens-2015-rc4-nomore | rc4-missing-prerequisites-boundary | 保留。单一来源承担相关定义、参数或政策部分；其余依据及项目适用范围按事实 ID 查阅。 |

补充核对：DSA 历史签名验证的参数步长增加两份原始 FIPS 版本及 186-4；三密钥 TDEA 的外推边界补入构造规范；HMAC-MD5 用作 PRF 的不确定性分别从 HKDF、PBKDF2 定义规范中解开，直接引用 RFC 6151。
