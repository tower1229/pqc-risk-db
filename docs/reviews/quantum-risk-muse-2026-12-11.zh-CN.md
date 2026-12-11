# 量子风险研究首稿验收

基线提交 `8c222b92`，方法学 `0.3.0`。首稿 SHA-256 为 `2bd7a3e2ab0b0718c21b81f218dbd1ad4e60d4dcba9f303507c779c1f1d33125`。Muse 负责首稿和后续补证，Codex 在本机运行查询、复查正式记录和公开原文，并决定收录范围。首稿冻结后收到的提示、复核和修订单独记账。

## 覆盖与正确性

固定的 56 个词在基线有 30 个未识别。补库后 45 个直接匹配、8 个需要协议或命名空间、3 个有多个合理身份。裸 Ed25519 和 Ed448 都可能指 RFC 8032 算法或 JOSE 标识。BTC、ETH、SOL、XRP 另提供分层入口，无整链统一安全标签。

首稿中可独立比对的预设数值为哈希 8/8、TLS 混合组代码和秘密顺序 6/6、OpenSSH 三个版本 3/3。上述 17/17 只适用于这些命题。以下表格按首稿的样本、事实段、候选裁决和自报遗留逐行验收。同一事实跨表重复，部分编号包含多个命题。表格行数不作去重原子事实正确率的分母。来源定位和范围错误保留在原行处置中。

## 首稿场景建议的采纳率

按任务单的用途、属性、威胁和参数逐行评分。A 组计八个目标场景，三个对照不进入分母。其余各组按首稿裁决表的实际行计数，跨表重复出现的应用各保留其原始场景。修正、收窄以及改判为已有裁决都不给首稿全分。下表衡量整行建议可原样采纳的比例，事实正确率仍须以独立命题为分母。

| 组 | 原样保留 | 修正或收窄 | 拒绝 | 场景数 |
|---|---:|---:|---:|---:|
| A | 8 | 0 | 0 | 8 |
| B | 4 | 6 | 2 | 12 |
| C | 9 | 2 | 1 | 12 |
| D | 8 | 5 | 0 | 13 |
| E | 4 | 7 | 3 | 14 |
| F | 16 | 12 | 2 | 30 |
| 合计 | 49 | 32 | 8 | 89 |

## 二稿纠错

Muse 根据反馈修正了 SLH-DSA 十二档的库内覆盖、ML-DSA-44 的 RBG 分段、Ed448/ph 长度、JOSE 最小模数、MODP14、Taproot 风险属性、PQ3 参数和 TLS 缺参误判。对 HQC 另查团队 v5.1 表 9。OpenSSH 8.5 支持、8.9 默认清单、9.0 默认首选和 9.9 新名字分别核至对应版本。二稿一度把 ML-KEM-768 的 Cat 3 写到 SSH 组合；正式记录保留组件和组合的界限。PQ3 的约 50 条消息是上线更新策略，无法作为泄露窗口消息数上限。

## 正式入库与证据边界

相对冻结版本，新增 51 个实体、64 份证据、172 条事实、37 条场景裁决。37 条包括 20 条 quantum-vulnerable、8 条 quantum-safe、9 条 to-confirm。9 条对应三个 TLS 混合组、四个 SSH 混合方法、PQXDH 和 PQ3 的初始秘密。它们已有构造和安全目标证据；后续可用相同威胁模型下的具体强度下界复核。对 PQ3，Stebila 定理 1 已给出在新鲜性条件和组件假设下的消息密钥安全证明。

发布前复跑了全部 56 个查询、四个链入口、八个哈希性质、三个 TLS 混合组的负例、两族参数检查和全部 37 个新裁决的完整前提命中。首稿不同组的研究者与 Codex 后续查证均非独立抽样；Muse 收到具体提示后的修订不计入首次成绩。

近期机构表态应按声明对象阅读。NIST 在 12 月 3 日表示 “remains confident in the security of our post-quantum cryptography standards”，并说明会加快迁移。12 月 5 日两家实验室称其私下披露的发现 “do not affect NIST’s post-quantum standards”，并明确与先前公布的格密码论文不同。[NIST 声明](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security) · [两家实验室的联合声明](https://openai.com/index/joint-statement-recent-advances-cryptography/)

## 逐项处置

原行指冻结首稿中的行号。记录链接给出本库的事实、依据与适用条件；同一编号跨组时以表名区分。

| 首稿表 | 原编号 | 原行 | 正式记录或依据 | 验收处置 |
|---|---|---:|---|---|
| A 事实 | F-A01 | 47 | [nist-ir8547-symmetric-strengths](../../data/reviewed/evidence/nist-ir8547-symmetric-strengths.yaml) | 保留类别参照；比较对象随安全性质变化。 |
| A 事实 | F-A02 | 48 | [nist-ir8547-approved-symmetric-floor](../../data/reviewed/evidence/nist-ir8547-approved-symmetric-floor.yaml) | 收窄至 NIST 批准原语和原文限定的强度。 |
| A 事实 | F-A03 | 49 | [sha-256](../../data/reviewed/entity/sha-256.yaml) | 保留 SHA-2 行。四个目标中 SHA3 的依据单列于下一行。 |
| A 事实 | F-A04 | 50 | [sha3-256](../../data/reviewed/entity/sha3-256.yaml) | 保留 SHA-3 表行。 |
| A 事实 | F-A05 | 51 | [nist-sp80057-hash-based-strengths](../../data/reviewed/evidence/nist-sp80057-hash-based-strengths.yaml) | 保留经典强度；量子类别另取表 8。 |
| A 事实 | F-A06 | 52 | 背景或排除项 | 仅作计算模型背景，门数不录为产品强度。 |
| A 事实 | F-A07 | 53 | [nist-ir8105-rsa-signatures](../../data/reviewed/evidence/nist-ir8105-rsa-signatures.yaml) | 仅作历史概括，不取代按性质评级。 |
| A 事实 | F-A08 | 54 | 背景或排除项 | 仅作理想查询复杂度背景。 |
| A 事实 | F-A09 | 55 | 背景或排除项 | 拒绝存储量推论，混用了输入空间大小与位数。 |
| A 事实 | F-A11 | 56 | [sha-224](../../data/reviewed/entity/sha-224.yaml) | 保留类别，拒绝越出文件末尾的原始行号。 |
| A 场景与对照 | A-01 | 64 | [sha-256](../../data/reviewed/entity/sha-256.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| A 场景与对照 | A-02 | 65 | [sha-256](../../data/reviewed/entity/sha-256.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| A 场景与对照 | A-03 | 66 | [sha-384](../../data/reviewed/entity/sha-384.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| A 场景与对照 | A-04 | 67 | [sha-384](../../data/reviewed/entity/sha-384.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| A 场景与对照 | A-05 | 68 | [sha-512](../../data/reviewed/entity/sha-512.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| A 场景与对照 | A-06 | 69 | [sha-512](../../data/reviewed/entity/sha-512.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| A 场景与对照 | A-07 | 70 | [sha3-256](../../data/reviewed/entity/sha3-256.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| A 场景与对照 | A-08 | 71 | [sha3-256](../../data/reviewed/entity/sha3-256.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| A 场景与对照 | C-01 | 72 | [aes-128](../../data/reviewed/entity/aes-128.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| A 场景与对照 | C-02 | 73 | [sha-224](../../data/reviewed/entity/sha-224.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| A 场景与对照 | C-03 | 74 | [sha-224](../../data/reviewed/entity/sha-224.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| B 样本 | B-01 | 92 | [tls-aes-128-gcm-sha256](../../data/reviewed/entity/tls-aes-128-gcm-sha256.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| B 样本 | B-02 | 93 | [tls-x25519mlkem768](../../data/reviewed/entity/tls-x25519mlkem768.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| B 样本 | B-03 | 94 | [tls-secp256r1mlkem768](../../data/reviewed/entity/tls-secp256r1mlkem768.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| B 样本 | B-04 | 95 | [tls-secp384r1mlkem1024](../../data/reviewed/entity/tls-secp384r1mlkem1024.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| B 样本 | B-05 | 96 | [tls-ecdsa-secp256r1-sha256](../../data/reviewed/entity/tls-ecdsa-secp256r1-sha256.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| B 样本 | B-06 | 97 | [tls-rsa-pss-rsae-sha256](../../data/reviewed/entity/tls-rsa-pss-rsae-sha256.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| B 样本 | B-07 | 98 | [secp256r1](../../data/reviewed/entity/secp256r1.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| B 样本 | B-08 | 99 | [secp384r1](../../data/reviewed/entity/secp384r1.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| B 样本 | B-09 | 100 | [x25519](../../data/reviewed/entity/x25519.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| B 事实 | F-B01 | 104 | [rfc10024-nist-curve-hybrids](../../data/reviewed/evidence/rfc10024-nist-curve-hybrids.yaml) | 保留三个标准组。 |
| B 事实 | F-B02 | 105 | [rfc10024-nist-curve-hybrids](../../data/reviewed/evidence/rfc10024-nist-curve-hybrids.yaml) | 保留发布时三个代码点和注册标志。 |
| B 事实 | F-B03 | 106 | [rfc10024-nist-curve-hybrids](../../data/reviewed/evidence/rfc10024-nist-curve-hybrids.yaml) | 保留草案代码已废止，不作新组别名。 |
| B 事实 | F-B04 | 107 | [tls-secp384r1mlkem1024](../../data/reviewed/entity/tls-secp384r1mlkem1024.yaml) | 保留三组份额长度和秘密顺序。 |
| B 事实 | F-B05 | 108 | [rfc10024-nist-curve-hybrids](../../data/reviewed/evidence/rfc10024-nist-curve-hybrids.yaml) | 只在 RFC 10024 §5 的 FIPS 合规路径下解释排列。 |
| B 事实 | F-B06 | 109 | [rfc9954-hybrid-combiner](../../data/reviewed/evidence/rfc9954-hybrid-combiner.yaml) | 返工后补齐通用组合目标与 TLS 上下文。 |
| B 事实 | F-B07 | 110 | [rfc9846-signature-schemes](../../data/reviewed/evidence/rfc9846-signature-schemes.yaml) | 仅录任务内的两个签名方案，分开 CertificateVerify 和证书链。 |
| B 事实 | F-B08 | 111 | [tls-aes-128-gcm-sha256](../../data/reviewed/entity/tls-aes-128-gcm-sha256.yaml) | 套件绑定 AEAD 和 HKDF 哈希；“TLS 1.3 唯一”不能排除 DTLS 1.3。 |
| B 事实 | F-B09 | 112 | [ml-kem-768](../../data/reviewed/entity/ml-kem-768.yaml) | 保留参数集和 RBG 前提，拒绝投射到整个组。 |
| B 事实 | F-B10 | 113 | [secp256r1](../../data/reviewed/entity/secp256r1.yaml) | 保留曲线与协商组差别。 |
| B 事实 | F-B11 | 114 | [rfc9846-cipher-suite](../../data/reviewed/evidence/rfc9846-cipher-suite.yaml) | 仅支持带临时贡献的握手；PSK 和早期数据独立。 |
| B 事实 | F-B12 | 115 | [rfc9954-hybrid-combiner](../../data/reviewed/evidence/rfc9954-hybrid-combiner.yaml) | 保留密钥协商与证书认证边界。 |
| B 事实 | F-B13 | 116 | [nist-ir8547-key-establishment](../../data/reviewed/evidence/nist-ir8547-key-establishment.yaml) | 保留 NIST 时间表与量子攻击证据的区分。 |
| B 裁决 | D-B01 | 122 | [tls-x25519mlkem768](../../data/reviewed/entity/tls-x25519mlkem768.yaml) | 收窄。组合底线仍待证。 |
| B 裁决 | D-B02 | 123 | [tls-secp256r1mlkem768](../../data/reviewed/entity/tls-secp256r1mlkem768.yaml) | 收窄。组合底线仍待证。 |
| B 裁决 | D-B03 | 124 | [tls-secp384r1mlkem1024](../../data/reviewed/entity/tls-secp384r1mlkem1024.yaml) | 收窄。组合底线仍待证。 |
| B 裁决 | D-B04 | 125 | [rfc9954-hybrid-combiner](../../data/reviewed/evidence/rfc9954-hybrid-combiner.yaml) | 拒绝。组内未编码签名不能触发 R16-C。 |
| B 裁决 | D-B05 | 126 | [x25519](../../data/reviewed/entity/x25519.yaml) | 保留。只引用已有 X25519 裁决。 |
| B 裁决 | D-B06 | 127 | [secp256r1](../../data/reviewed/entity/secp256r1.yaml) | 收窄。独立 ECDHE 可判，两份曲线记录分别限定握手。 |
| B 裁决 | D-B07 | 128 | [tls-ecdsa-secp256r1-sha256](../../data/reviewed/entity/tls-ecdsa-secp256r1-sha256.yaml) | 收窄。CertificateVerify 与证书链不合为同案。 |
| B 裁决 | D-B08 | 129 | [tls-rsa-pss-rsae-sha256](../../data/reviewed/entity/tls-rsa-pss-rsae-sha256.yaml) | 收窄。RSA-PSS 限协议签名用途和模数前提。 |
| B 裁决 | D-B09 | 130 | [tls-aes-128-gcm-sha256](../../data/reviewed/entity/tls-aes-128-gcm-sha256.yaml) | 保留。记录层 AEAD 与握手属性分别处理。 |
| B 裁决 | D-B10 | 131 | [tls-aes-128-gcm-sha256](../../data/reviewed/entity/tls-aes-128-gcm-sha256.yaml) | 拒绝。仅观察套件不足以判无保护。 |
| B 裁决 | D-B11 | 132 | [secp384r1](../../data/reviewed/entity/secp384r1.yaml) | 保留。裸曲线不能确定用途。 |
| B 裁决 | D-B12 | 133 | [rfc10024-nist-curve-hybrids](../../data/reviewed/evidence/rfc10024-nist-curve-hybrids.yaml) | 保留。预标准注册的废止属于部署指导。 |
| C 样本 | C-01 | 147 | [ssh-mlkem768x25519-sha256](../../data/reviewed/entity/ssh-mlkem768x25519-sha256.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| C 样本 | C-02 | 148 | [ssh-sntrup761x25519-sha512](../../data/reviewed/entity/ssh-sntrup761x25519-sha512.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| C 事实 | F-C01 | 152 | [openssh-pq-release-history](../../data/reviewed/evidence/openssh-pq-release-history.yaml) | 保留首选时间线。 |
| C 事实 | F-C02 | 153 | [rfc9941-sntrup761](../../data/reviewed/evidence/rfc9941-sntrup761.yaml) | 保留交换结构与哈希，注册并不表示产品默认。 |
| C 事实 | F-C03 | 154 | [ssh-sntrup761x25519-sha512](../../data/reviewed/entity/ssh-sntrup761x25519-sha512.yaml) | 保留两个拼写对应同一算法。 |
| C 事实 | F-C04 | 155 | [openssh-pq-release-history](../../data/reviewed/evidence/openssh-pq-release-history.yaml) | 限被动记录及密钥建立。 |
| C 事实 | F-C05 | 156 | [openssh-pq-release-history](../../data/reviewed/evidence/openssh-pq-release-history.yaml) | 以实际协商结果判断告警；服务端配置不是唯一原因。 |
| C 事实 | F-C06 | 157 | [rfc9941-sntrup761](../../data/reviewed/evidence/rfc9941-sntrup761.yaml) | 只录安全目标，缺组合类别下界。 |
| C 事实 | F-C07 | 158 | [rfc10042-ssh-hybrid](../../data/reviewed/evidence/rfc10042-ssh-hybrid.yaml) | 保留独立组件前提，拒绝无条件等级。 |
| C 事实 | F-C08 | 159 | [rfc10042-ssh-hybrid](../../data/reviewed/evidence/rfc10042-ssh-hybrid.yaml) | 保留 PQ 在先的线序。 |
| C 事实 | F-C09 | 160 | [rfc10042-ssh-hybrid](../../data/reviewed/evidence/rfc10042-ssh-hybrid.yaml) | 保留三种 RFC 方法，10.5p1 的 kex-names.c 可定位 P-256 变体，myproposal.h 不列为默认。 |
| C 事实 | F-C10 | 161 | [rfc10042-ssh-hybrid](../../data/reviewed/evidence/rfc10042-ssh-hybrid.yaml) | 返工后核到 §2.4 公式。 |
| C 事实 | F-C11 | 162 | [ssh-sntrup761x25519-sha512](../../data/reviewed/entity/ssh-sntrup761x25519-sha512.yaml) | 按版本标签替换不稳定的网页行号。 |
| C 事实 | F-C12 | 163 | [openssh-90-default-kex](../../data/reviewed/evidence/openssh-90-default-kex.yaml) | 原稿留空；8.5、8.9、9.0 默认顺序按标签核对，10.5 的 P-256 混合在特定构建可用，默认列表未列。 |
| C 事实 | F-C13 | 164 | [ml-kem-768](../../data/reviewed/entity/ml-kem-768.yaml) | 原稿留空；已审记录有尺寸、来源和类别。 |
| C 裁决 | D-C01 | 170 | [ssh-mlkem768x25519-sha256](../../data/reviewed/entity/ssh-mlkem768x25519-sha256.yaml) | 拒绝候选 safe；ML-KEM-768 的 Cat 3 不能填到 SSH。 |
| C 裁决 | D-C02 | 171 | [ssh-sntrup761x25519-sha512](../../data/reviewed/entity/ssh-sntrup761x25519-sha512.yaml) | 保留。sntrup 混合的具体底线未定。 |
| C 裁决 | D-C03 | 172 | [ssh-sntrup761x25519-sha512](../../data/reviewed/entity/ssh-sntrup761x25519-sha512.yaml) | 保留。别名不是第二个算法。 |
| C 裁决 | D-C04 | 173 | [ssh-mlkem768nistp256-sha256](../../data/reviewed/entity/ssh-mlkem768nistp256-sha256.yaml) | 收窄。标准定义已证，组合底线与产品部署分别处理。 |
| C 裁决 | D-C05 | 174 | [ssh-mlkem1024nistp384-sha384](../../data/reviewed/entity/ssh-mlkem1024nistp384-sha384.yaml) | 收窄。标准定义已证，组合底线与产品部署分别处理。 |
| C 裁决 | D-C06 | 175 | [openssh-85-release](../../data/reviewed/evidence/openssh-85-release.yaml) | 保留。8.5 替换旧方案；不把旧方案当别名。 |
| C 裁决 | D-C07 | 176 | [rfc10042-ssh-hybrid](../../data/reviewed/evidence/rfc10042-ssh-hybrid.yaml) | 保留。确认 PQ 秘密在前，公式只登记为定义。 |
| C 裁决 | D-C08 | 177 | [openssh-pq-release-history](../../data/reviewed/evidence/openssh-pq-release-history.yaml) | 保留。客户端默认告警，不中止连接。 |
| C 裁决 | D-C09 | 178 | [openssh-106-release](../../data/reviewed/evidence/openssh-106-release.yaml) | 保留。10.6 新增服务端日志。 |
| C 裁决 | D-C10 | 179 | [openssh-pq-release-history](../../data/reviewed/evidence/openssh-pq-release-history.yaml) | 保留。认证独立于 KEX。 |
| C 裁决 | D-C11 | 180 | [openssh-pq-release-history](../../data/reviewed/evidence/openssh-pq-release-history.yaml) | 保留。默认清单按角色和版本，不据此评级。 |
| C 裁决 | D-C12 | 181 | [x25519](../../data/reviewed/entity/x25519.yaml) | 保留。只引用已有 X25519。 |
| D 样本 | PQXDH | 195 | [pqxdh](../../data/reviewed/entity/pqxdh.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| D 样本 | X3DH | 196 | [x3dh](../../data/reviewed/entity/x3dh.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| D 样本 | PQ3 | 197 | [apple-imessage-pq3](../../data/reviewed/entity/apple-imessage-pq3.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| D 事实 | D-F01 | 201 | [x3dh](../../data/reviewed/entity/x3dh.yaml) | 保留 Rev.1 曲线和预密钥。 |
| D 事实 | D-F02 | 202 | [x3dh](../../data/reviewed/entity/x3dh.yaml) | 保留三或四项 DH；初始认证与应用层身份核验分开。 |
| D 事实 | D-F03 | 203 | [pqxdh](../../data/reviewed/entity/pqxdh.yaml) | 保留 Rev.3 的 KEM、离散对数认证和一次性/后备预密钥。 |
| D 事实 | D-F04 | 204 | [signal-pqxdh-rev3](../../data/reviewed/evidence/signal-pqxdh-rev3.yaml) | 部署公告只证明当时双方支持时可用；v0.75.0 发行说明另证 libsignal 拒绝 X3DH 预密钥消息。 |
| D 事实 | D-F05 | 205 | [signal-triple-ratchet](../../data/reviewed/entity/signal-triple-ratchet.yaml) | 保留后续棘轮独立于初始交换；不推断每个客户端版本。 |
| D 事实 | D-F06 | 206 | [signal-double-ratchet-rev4](../../data/reviewed/evidence/signal-double-ratchet-rev4.yaml) | 返工后核实 Rev.4 §5–6。 |
| D 事实 | D-F07 | 207 | [apple-imessage-pq3](../../data/reviewed/entity/apple-imessage-pq3.yaml) | 修正初始 1024、更新 768、上线更新策略。 |
| D 事实 | D-F08 | 208 | [stebila-pq3-security](../../data/reviewed/evidence/stebila-pq3-security.yaml) | 已重开独立论文 §2.1/§5，保留新鲜性条件；约 50 条没有硬上限含义。 |
| D 裁决 | D-01 | 216 | [x3dh](../../data/reviewed/entity/x3dh.yaml) | 收窄。首稿要求再收窄，基线已经限定公开输入及初始 SK。 |
| D 裁决 | D-02 | 217 | [x3dh](../../data/reviewed/entity/x3dh.yaml) | 保留基于可见公钥及主动 CRQC 的认证推论，不能从 DH 保密裁决直接继承。 |
| D 裁决 | D-03 | 218 | [signal-x3dh-rev1](../../data/reviewed/evidence/signal-x3dh-rev1.yaml) | 保留。无一次性预密钥的传统前向保密窗口另论。 |
| D 裁决 | D-04 | 219 | [pqxdh](../../data/reviewed/entity/pqxdh.yaml) | 保留。协议保证与数值下界分开。 |
| D 裁决 | D-05 | 220 | [pqxdh](../../data/reviewed/entity/pqxdh.yaml) | 收窄。还必须有相关会话记录及恢复所有 DH 输入的能力。 |
| D 裁决 | D-06 | 221 | [pqxdh](../../data/reviewed/entity/pqxdh.yaml) | 保留。Rev.3 主动量子攻击下相互认证失效。 |
| D 裁决 | D-07 | 222 | [signal-triple-ratchet](../../data/reviewed/entity/signal-triple-ratchet.yaml) | 收窄。只有此前会话状态已泄露时才有该恢复问题。 |
| D 裁决 | D-08 | 223 | [signal-triple-ratchet](../../data/reviewed/entity/signal-triple-ratchet.yaml) | 保留。Rev.4 有条件的恢复设计，组合下界另证。 |
| D 裁决 | D-09 | 224 | [apple-imessage-pq3](../../data/reviewed/entity/apple-imessage-pq3.yaml) | 收窄。已证参数和形式化模型，拒绝无条件 safe。 |
| D 裁决 | D-10 | 225 | [apple-imessage-pq3](../../data/reviewed/entity/apple-imessage-pq3.yaml) | 收窄。上线节奏不能证明恢复上限或类别。 |
| D 裁决 | D-11 | 226 | [apple-imessage-pq3](../../data/reviewed/entity/apple-imessage-pq3.yaml) | 保留。只及基于 ECDSA 的认证。 |
| D 裁决 | D-12 | 227 | 背景或排除项 | 保留。未把双人会话结论推广至群聊、通话。 |
| D 裁决 | D-13 | 228 | 背景或排除项 | 保留。可否认性非本批被评属性。 |
| E 样本与事实 | E-01 | 244 | [bitcoin-bip340](../../data/reviewed/entity/bitcoin-bip340.yaml) | 保留 32 字节公钥/64 字节签名；创建日期不能当作定稿日期。 |
| E 样本与事实 | E-02 | 245 | [secp256k1](../../data/reviewed/entity/secp256k1.yaml) | 保留曲线参数，曲线裸名只标识域。 |
| E 样本与事实 | E-03 | 246 | [bitcoin-taproot](../../data/reviewed/entity/bitcoin-taproot.yaml) | 从 BIP341 Deployment 核到主网高度 709632。 |
| E 样本与事实 | E-04 | 247 | [bitcoin-taproot](../../data/reviewed/entity/bitcoin-taproot.yaml) | 收窄为使用 32 字节公钥的签名检查；脚本不一定要求签名。 |
| E 样本与事实 | E-05 | 248 | [bitcoin-hash160](../../data/reviewed/entity/bitcoin-hash160.yaml) | 保留 OP_HASH160 对栈元素的定义；地址编码另行界定。 |
| E 样本与事实 | E-06 | 249 | [bitcoin-p2mr](../../data/reviewed/entity/bitcoin-p2mr.yaml) | 只录 P2MR 提案的结构。 |
| E 样本与事实 | E-07 | 250 | [bip361-sunset](../../data/reviewed/evidence/bip361-sunset.yaml) | 核实 BIP361 为草案。开发者意向不能代替激活。 |
| E 样本与事实 | E-08 | 251 | [bitcoin-taproot](../../data/reviewed/entity/bitcoin-taproot.yaml) | P2TR 输出即公开；其他脚本和公钥复用须另行考虑。 |
| E 样本与事实 | E-09 | 252 | [ethereum-eoa](../../data/reviewed/entity/ethereum-eoa.yaml) | 保留 EOA 签名与地址派生，更换为账户与授权的一手来源。 |
| E 样本与事实 | E-10 | 253 | [bls](../../data/reviewed/entity/bls.yaml) | 已有单验证者 BLS 签名裁决；不扩至 KZG。 |
| E 样本与事实 | E-11 | 254 | [ethereum-bls12381-precompile](../../data/reviewed/entity/ethereum-bls12381-precompile.yaml) | 七个预编译是算术接口。 |
| E 样本与事实 | E-12 | 255 | [ethereum-blob-kzg](../../data/reviewed/entity/ethereum-blob-kzg.yaml) | 保留 48 字节承诺/证明；§V.E 支持对绑定性的条件裁决。 |
| E 样本与事实 | E-13 | 256 | [eip7702-spec](../../data/reviewed/evidence/eip7702-spec.yaml) | 委托后的授权仍可涉及原 EOA 签名。 |
| E 样本与事实 | E-14 | 257 | [ethereum-pqai-dec2026](../../data/reviewed/evidence/ethereum-pqai-dec2026.yaml) | 验证逻辑扩展不等于账户自动采用 PQ 签名。 |
| E 样本与事实 | E-15 | 258 | [solana-ed25519-transaction](../../data/reviewed/entity/solana-ed25519-transaction.yaml) | 保留交易签名。程序地址不能视作每个地址都有签名私钥。 |
| E 样本与事实 | E-16 | 259 | [solana-signature-precompiles](../../data/reviewed/evidence/solana-signature-precompiles.yaml) | 程序内签名验证与交易信封授权分开。 |
| E 样本与事实 | E-17 | 260 | [solana-alpenglow](../../data/reviewed/entity/solana-alpenglow.yaml) | 主网高度单位为 epoch；1064 已由官方升级页确认。 |
| E 样本与事实 | E-18 | 261 | [solana-pq-roadmap-dec2026](../../data/reviewed/evidence/solana-pq-roadmap-dec2026.yaml) | 分别保留测试集群和两个主网目标。 |
| E 样本与事实 | E-19 | 262 | [xrpl-cryptographic-keys](../../data/reviewed/evidence/xrpl-cryptographic-keys.yaml) | 修正为各工具默认值不同，按公钥类型分场景。 |
| E 样本与事实 | E-20 | 263 | [xrpl-address-derivation](../../data/reviewed/evidence/xrpl-address-derivation.yaml) | 保留 20 字节账户标识及哈希顺序。 |
| E 样本与事实 | E-21 | 264 | [xrpl-setregularkey](../../data/reviewed/evidence/xrpl-setregularkey.yaml) | 核实 regular key 与 signer list 的功能；不能推出 PQ 迁移完成。 |
| E 样本与事实 | E-22 | 265 | [xrpl-cryptographic-keys](../../data/reviewed/evidence/xrpl-cryptographic-keys.yaml) | 核实临时验证者密钥与账户签名的差别。 |
| E 样本与事实 | E-23 | 266 | [xrpl-xls295-proposal](../../data/reviewed/evidence/xrpl-xls295-proposal.yaml) | 核实 #295 为 Draft，须修正案激活。 |
| E 样本与事实 | E-24 | 267 | [ripple-quantum-roadmap](../../data/reviewed/evidence/ripple-quantum-roadmap.yaml) | 路线图有官方来源；不采信无独立收据的 AlphaNet 密钥数量或首笔日期。 |
| E 裁决 | D-E-01 | 273 | [bitcoin-bip340](../../data/reviewed/entity/bitcoin-bip340.yaml) | 保留。需可见公钥和 CRQC。 |
| E 裁决 | D-E-03 | 274 | [bitcoin-taproot](../../data/reviewed/entity/bitcoin-taproot.yaml) | 拒绝。公开输出密钥对应支出授权和签名真实性，非被动保密性。 |
| E 裁决 | D-E-04 | 275 | [bitcoin-taproot](../../data/reviewed/entity/bitcoin-taproot.yaml) | 收窄。脚本路径依赖具体脚本和公钥类型。 |
| E 裁决 | D-E-05 | 276 | [bitcoin-hash160](../../data/reviewed/entity/bitcoin-hash160.yaml) | 收窄。地址哈希屏障与资金授权相关，没有保密性裁决。 |
| E 裁决 | D-E-06 | 277 | [bitcoin-p2mr](../../data/reviewed/entity/bitcoin-p2mr.yaml) | 保留。按提案记载。 |
| E 裁决 | D-E-07 | 278 | [ethereum-eoa](../../data/reviewed/entity/ethereum-eoa.yaml) | 收窄。公开签名允许恢复公钥，也可能由其他渠道已知。 |
| E 裁决 | D-E-08 | 279 | [bls](../../data/reviewed/entity/bls.yaml) | 拒绝。基线已有单验证者签名真实性裁决。 |
| E 裁决 | D-E-09 | 280 | [ethereum-bls12381-precompile](../../data/reviewed/entity/ethereum-bls12381-precompile.yaml) | 拒绝。裸预编译没有统一可评的签名属性。 |
| E 裁决 | D-E-10 | 281 | [ethereum-blob-kzg](../../data/reviewed/entity/ethereum-blob-kzg.yaml) | 修正。原文另有以太坊 KZG 绑定性分析，已按该属性判定。 |
| E 裁决 | D-E-11 | 282 | [solana-ed25519-transaction](../../data/reviewed/entity/solana-ed25519-transaction.yaml) | 收窄。需 CRQC 及签名者公钥；不推广到所有程序地址。 |
| E 裁决 | D-E-12 | 283 | [solana-alpenglow](../../data/reviewed/entity/solana-alpenglow.yaml) | 修正。主网共识使用与单验证者签名风险已经分别举证。 |
| E 裁决 | D-E-13 | 284 | [xrpl-account-signing](../../data/reviewed/entity/xrpl-account-signing.yaml) | 收窄。只及已授权的单个签名者，多签门限另计。 |
| E 裁决 | D-E-14 | 285 | [xrpl-account-signing](../../data/reviewed/entity/xrpl-account-signing.yaml) | 保留。轮换和多签功能不产生 PQ 裁决。 |
| E 裁决 | D-E-15 | 286 | [xrpl-xls295-proposal](../../data/reviewed/evidence/xrpl-xls295-proposal.yaml) | 保留。只录草案及激活前提。 |
| F 样本 | F-A01 | 300 | [rsa](../../data/reviewed/entity/rsa.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A02 | 301 | [rsa-2048](../../data/reviewed/entity/rsa-2048.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A03 | 302 | [rsa-2048-signature](../../data/reviewed/entity/rsa-2048-signature.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A04 | 303 | [ecdsa-signature-fips186](../../data/reviewed/entity/ecdsa-signature-fips186.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A05 | 304 | [eddsa-signature-fips186](../../data/reviewed/entity/eddsa-signature-fips186.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A06 | 305 | [rfc8032-ed25519](../../data/reviewed/entity/rfc8032-ed25519.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A07 | 306 | [rfc8032-ed448](../../data/reviewed/entity/rfc8032-ed448.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A08 | 307 | [ecdh](../../data/reviewed/entity/ecdh.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A09 | 308 | [dh](../../data/reviewed/entity/dh.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A10 | 309 | [x25519](../../data/reviewed/entity/x25519.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A28 | 310 | [ffc-dh-modp-2048](../../data/reviewed/entity/ffc-dh-modp-2048.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A24 | 311 | [jose-es256](../../data/reviewed/entity/jose-es256.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A25 | 312 | [jose-rs256](../../data/reviewed/entity/jose-rs256.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A26 | 313 | [jose-ps256](../../data/reviewed/entity/jose-ps256.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A05b | 314 | [jose-eddsa](../../data/reviewed/entity/jose-eddsa.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A11 | 315 | [ml-kem](../../data/reviewed/entity/ml-kem.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A12 | 316 | [crystals-kyber](../../data/reviewed/entity/crystals-kyber.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A13 | 317 | [ml-kem-512](../../data/reviewed/entity/ml-kem-512.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A14 | 318 | [ml-kem-768](../../data/reviewed/entity/ml-kem-768.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A15 | 319 | [ml-kem-1024](../../data/reviewed/entity/ml-kem-1024.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A16 | 320 | [ml-dsa](../../data/reviewed/entity/ml-dsa.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A17 | 321 | [ml-dsa-44](../../data/reviewed/entity/ml-dsa-44.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A18 | 322 | [ml-dsa-65](../../data/reviewed/entity/ml-dsa-65.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A19 | 323 | [ml-dsa-87](../../data/reviewed/entity/ml-dsa-87.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A20 | 324 | [slh-dsa](../../data/reviewed/entity/slh-dsa.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A21 | 325 | [slh-dsa-sha2-128s](../../data/reviewed/entity/slh-dsa-sha2-128s.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A22 | 326 | [hqc](../../data/reviewed/entity/hqc.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A23 | 327 | [falcon](../../data/reviewed/entity/falcon.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A27 | 328 | [fn-dsa](../../data/reviewed/entity/fn-dsa.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 样本 | F-A29 | 329 | [chacha20](../../data/reviewed/entity/chacha20.yaml) | 身份与范围见对应记录；候选等级以本表同组裁决处置为准。 |
| F 事实 | F-01 | 335 | [fips186-5-dsa-rsa-ecdsa-scope](../../data/reviewed/evidence/fips186-5-dsa-rsa-ecdsa-scope.yaml) | 保留三类签名及旧 DSA 验签；RSA 模数不应限为三个离散档。 |
| F 事实 | F-02 | 336 | [rsa](../../data/reviewed/entity/rsa.yaml) | 已有两类签名及独立密钥建立。 |
| F 事实 | F-03 | 337 | [rsa-2048](../../data/reviewed/entity/rsa-2048.yaml) | 保留 2048/3072 经典强度与量子前提。 |
| F 事实 | F-04 | 338 | [ecdsa-signature-fips186](../../data/reviewed/entity/ecdsa-signature-fips186.yaml) | 已有 FIPS 范围下 ECDSA。 |
| F 事实 | F-05 | 339 | [secp384r1](../../data/reviewed/entity/secp384r1.yaml) | 保留经典位数和量子威胁的区别。 |
| F 事实 | F-06 | 340 | [rfc8032-edwards-instances](../../data/reviewed/evidence/rfc8032-edwards-instances.yaml) | 保留种子、公钥、签名长度。 |
| F 事实 | F-07 | 341 | [jose-eddsa](../../data/reviewed/entity/jose-eddsa.yaml) | 保留注册弃用，RFC 9864 原文与 IANA 为准。 |
| F 事实 | F-08 | 342 | [rfc8032-edwards-instances](../../data/reviewed/evidence/rfc8032-edwards-instances.yaml) | 保留裸名与注册标识的区别。 |
| F 事实 | F-09 | 343 | [ecdh](../../data/reviewed/entity/ecdh.yaml) | 收窄：全零检查依适用协议，不能由 RFC 7748 一概写 MUST。 |
| F 事实 | F-10 | 344 | [ffc-dh-modp-2048](../../data/reviewed/entity/ffc-dh-modp-2048.yaml) | FFDHE 与 RFC 3526 的 MODP14 分开。 |
| F 事实 | F-11 | 345 | [nist-ir8547-key-establishment](../../data/reviewed/evidence/nist-ir8547-key-establishment.yaml) | 保留机构、范围与日期条件。 |
| F 事实 | F-12 | 346 | [jose-rs256](../../data/reviewed/entity/jose-rs256.yaml) | 修正 RS/PS 至少 2048 位。 |
| F 事实 | F-13 | 347 | [jose-es256](../../data/reviewed/entity/jose-es256.yaml) | 保留 ES256 曲线与哈希。 |
| F 事实 | F-14 | 348 | [crystals-kyber](../../data/reviewed/entity/crystals-kyber.yaml) | Kyber 与 ML-KEM 分列。 |
| F 事实 | F-15 | 349 | [fips203-parameter-sets](../../data/reviewed/evidence/fips203-parameter-sets.yaml) | 保留尺寸/随机数条件；类别、尺寸、RBG 按不同表和段追溯。 |
| F 事实 | F-16 | 350 | [ml-kem](../../data/reviewed/entity/ml-kem.yaml) | 保留 KEM 用途。 |
| F 事实 | F-17 | 351 | [ml-dsa](../../data/reviewed/entity/ml-dsa.yaml) | 保留 FIPS 204 签名族。 |
| F 事实 | F-18 | 352 | [ml-dsa-44](../../data/reviewed/entity/ml-dsa-44.yaml) | 修正 ML-DSA-44 在 128≤RBG<192 时为 Cat 1。 |
| F 事实 | F-19 | 353 | [slh-dsa](../../data/reviewed/entity/slh-dsa.yaml) | 保留哈希签名族。 |
| F 事实 | F-20 | 354 | [slh-dsa](../../data/reviewed/entity/slh-dsa.yaml) | 保留十二档；私钥字段从结构推得，不称表 2 直接列值。 |
| F 事实 | F-21 | 355 | [hqc](../../data/reviewed/entity/hqc.yaml) | 只录 NIST 选定状态。 |
| F 事实 | F-22 | 356 | [hqc-v51-parameters](../../data/reviewed/evidence/hqc-v51-parameters.yaml) | 以 v5.1 表 9 替换混用的密钥尺寸。 |
| F 事实 | F-23 | 357 | [fn-dsa](../../data/reviewed/entity/fn-dsa.yaml) | 区分 Falcon 提交与 FN-DSA 标准化工作。 |
| F 事实 | F-24 | 358 | [falcon](../../data/reviewed/entity/falcon.yaml) | 保留提交参数集；不同草案和编码的字节数不互转。 |
| F 事实 | F-25 | 359 | [chacha20](../../data/reviewed/entity/chacha20.yaml) | 保留 IETF 原语与 AEAD 边界。 |
| F 事实 | F-26 | 360 | [chacha20](../../data/reviewed/entity/chacha20.yaml) | 拒绝用理想搜索或标签长度判定 ChaCha20/Poly1305 等级。 |
| F 事实 | F-27 | 361 | [nist-ir8547-transition-status](../../data/reviewed/evidence/nist-ir8547-transition-status.yaml) | 保留 IR 8547 终稿的过渡范围，公告与强制范围分别归属。 |
| F 事实 | F-28 | 362 | [rfc9954-hybrid-combiner](../../data/reviewed/evidence/rfc9954-hybrid-combiner.yaml) | 保留一般性 KEM 安全要求，不从获批组合器直接推出部署等级。 |
| F 裁决 | C-01 | 368 | [rsa-2048-signature](../../data/reviewed/entity/rsa-2048-signature.yaml) | 保留。2048 位签名须看实际绑定。 |
| F 裁决 | C-01b | 369 | [rsa-signatures](../../data/reviewed/entity/rsa-signatures.yaml) | 保留。短模数使用已有比较规则。 |
| F 裁决 | C-02 | 370 | [rsa-signatures](../../data/reviewed/entity/rsa-signatures.yaml) | 保留。长模数的古典强度不改变 CRQC 前提。 |
| F 裁决 | C-03 | 371 | [rsa-key-establishment-sp80056b](../../data/reviewed/entity/rsa-key-establishment-sp80056b.yaml) | 收窄。基线已有 RSA 密钥建立范围。 |
| F 裁决 | C-04 | 372 | [ecdsa-signature-fips186](../../data/reviewed/entity/ecdsa-signature-fips186.yaml) | 收窄。基线已有 FIPS 186 ECDSA。 |
| F 裁决 | C-05 | 373 | [ecdsa-signature-fips186](../../data/reviewed/entity/ecdsa-signature-fips186.yaml) | 收窄。基线已有相同家族，不重复发行家族裁决。 |
| F 裁决 | C-06 | 374 | [rfc8032-ed25519](../../data/reviewed/entity/rfc8032-ed25519.yaml) | 保留。独立 RFC 8032 与 JWS 命名空间。 |
| F 裁决 | C-07 | 375 | [rfc8032-ed448](../../data/reviewed/entity/rfc8032-ed448.yaml) | 收窄。Pure Ed448 哈希输出 114 字节，预哈希为 64 字节。 |
| F 裁决 | C-08 | 376 | [secp256r1](../../data/reviewed/entity/secp256r1.yaml) | 保留。独立 ECDHE 场景。 |
| F 裁决 | C-09 | 377 | [secp384r1](../../data/reviewed/entity/secp384r1.yaml) | 保留。独立 ECDHE 场景。 |
| F 裁决 | C-10 | 378 | [jose-es256](../../data/reviewed/entity/jose-es256.yaml) | 保留。ES256 的 P-256/SHA-256 绑定。 |
| F 裁决 | C-11 | 379 | [jose-rs256](../../data/reviewed/entity/jose-rs256.yaml) | 收窄。合规 RS256 下限 2048 位。 |
| F 裁决 | C-11b | 380 | [jose-rs256](../../data/reviewed/entity/jose-rs256.yaml) | 收窄。短模数场景属于不合规使用。 |
| F 裁决 | C-12 | 381 | [jose-ps256](../../data/reviewed/entity/jose-ps256.yaml) | 收窄。合规 PS256 下限 2048 位。 |
| F 裁决 | C-12b | 382 | [jose-ps256](../../data/reviewed/entity/jose-ps256.yaml) | 收窄。短模数场景属于不合规使用。 |
| F 裁决 | C-13 | 383 | [jose-eddsa](../../data/reviewed/entity/jose-eddsa.yaml) | 保留。多态标识的注册状态与密码风险分开。 |
| F 裁决 | C-14 | 384 | [ml-kem-512](../../data/reviewed/entity/ml-kem-512.yaml) | 保留。引用已审参数集，需相应 RBG。 |
| F 裁决 | C-15 | 385 | [ml-kem-768](../../data/reviewed/entity/ml-kem-768.yaml) | 保留。引用已审参数集，需相应 RBG。 |
| F 裁决 | C-16 | 386 | [ml-kem-1024](../../data/reviewed/entity/ml-kem-1024.yaml) | 保留。引用已审参数集，需相应 RBG。 |
| F 裁决 | C-17 | 387 | [ml-dsa-44](../../data/reviewed/entity/ml-dsa-44.yaml) | 收窄。合规 RBG 不总是 Cat 2。 |
| F 裁决 | C-18 | 388 | [ml-dsa-65](../../data/reviewed/entity/ml-dsa-65.yaml) | 保留。引用已审参数集和使用条件。 |
| F 裁决 | C-19 | 389 | [ml-dsa-87](../../data/reviewed/entity/ml-dsa-87.yaml) | 保留。引用已审参数集和使用条件。 |
| F 裁决 | C-20 | 390 | [ml-dsa](../../data/reviewed/entity/ml-dsa.yaml) | 保留。族级无统一数值。 |
| F 裁决 | C-21 | 391 | [slh-dsa-sha2-128s](../../data/reviewed/entity/slh-dsa-sha2-128s.yaml) | 保留。使用对应 SLH-DSA 参数和签名数量限制。 |
| F 裁决 | C-22 | 392 | [slh-dsa](../../data/reviewed/entity/slh-dsa.yaml) | 拒绝。其他十一档也已有独立裁决。 |
| F 裁决 | C-23 | 393 | [hqc](../../data/reviewed/entity/hqc.yaml) | 收窄。保留候选参数，不能以选定进度单独判级。 |
| F 裁决 | C-24 | 394 | [falcon](../../data/reviewed/entity/falcon.yaml) | 收窄。Falcon 提交名与 FN-DSA 标准化工作分开。 |
| F 裁决 | C-25 | 395 | [chacha20](../../data/reviewed/entity/chacha20.yaml) | 拒绝。原记录的状态为 to-confirm。 |
| F 裁决 | C-26 | 396 | [x25519](../../data/reviewed/entity/x25519.yaml) | 保留。只引用已有离散对数裁决。 |
| F 裁决 | C-27 | 397 | [ffc-dh-modp-2048](../../data/reviewed/entity/ffc-dh-modp-2048.yaml) | 收窄。RFC 3526 Group 14，非 RFC 7919 ffdhe2048。 |
| F 事件 | D-01 | 417 | [crystals-kyber](../../data/reviewed/entity/crystals-kyber.yaml) | 历史实现问题，不推广至 FIPS 203 算法；不录实现复现细节。 |
| F 事件 | D-02 | 418 | [cirg-2026-module-lattices](../../data/reviewed/evidence/cirg-2026-module-lattices.yaml) | 仅采可验证的研究范围，不录形式化定理数。 |
| F 事件 | D-03 | 419 | [cirg-2026-module-lattices](../../data/reviewed/evidence/cirg-2026-module-lattices.yaml) | 脚注 2 的数量级限本次算法和最小两档，不能当全局强度。 |
| F 事件 | D-04 | 420 | [nist-dec2026-research-statement](../../data/reviewed/evidence/nist-dec2026-research-statement.yaml) | 以 12 月 3 日 NIST 原文为准，未给新截止日期。 |
| F 事件 | D-05 | 421 | [openai-anthropic-dec2026-cryptography](../../data/reviewed/evidence/openai-anthropic-dec2026-cryptography.yaml) | 仅采官方迁移方向，未披露算法或足以触发判据的公开证据。 |
| F 事件 | D-06 | 422 | [openai-anthropic-dec2026-cryptography](../../data/reviewed/evidence/openai-anthropic-dec2026-cryptography.yaml) | 采 12 月 5 日的直接声明；与公开格论文区分。 |
| F 事件 | D-07 | 423 | 背景或排除项 | 候选撤回史不作已标准化算法的攻击证据；不收未调和数字。 |
| F 事件 | D-08 | 424 | [nist-ir8547-transition-status](../../data/reviewed/evidence/nist-ir8547-transition-status.yaml) | 按正式库对应的日期和适用范围引用。 |
| F 事件 | D-09 | 425 | 背景或排除项 | 历史筛选结果，不据此更新任何计划内参数集等级。 |
| F 事件 | D-10 | 426 | [rfc9954-hybrid-combiner](../../data/reviewed/evidence/rfc9954-hybrid-combiner.yaml) | 只作 KEM 使用背景，条件依具体协议。 |
| F 事件 | D-11 | 427 | 背景或排除项 | 历史背景，不推广到本批对象。 |
| F 事件 | D-12 | 428 | 背景或排除项 | 浏览器信任政策与原语强度分层；单独时间表不作为本批风险裁决。 |
| U 遗留 | U-01 | 442 | 背景或排除项 | 已在本机逐条核对命中的正式记录，SLH-DSA 全十二档。 |
| U 遗留 | U-02 | 443 | 背景或排除项 | 已重跑 56 项固定查询。 |
| U 遗留 | U-03 | 444 | [fips203-parameter-sets](../../data/reviewed/evidence/fips203-parameter-sets.yaml) | 已按计划提取的数值核到 NIST 表格，复用已有证据。 |
| U 遗留 | U-04 | 445 | [rfc10042-ssh-hybrid](../../data/reviewed/evidence/rfc10042-ssh-hybrid.yaml) | 正式 RFC 已复开，已核共享秘密公式、代码及签名绑定。 |
| U 遗留 | U-05 | 446 | [iana-jose-es256](../../data/reviewed/evidence/iana-jose-es256.yaml) | ES256 行复用同源哈希的 IANA 快照，TLS 历史代码按 RFC 发布时值。 |
| U 遗留 | U-06 | 447 | [openssh-89-default-kex](../../data/reviewed/evidence/openssh-89-default-kex.yaml) | OpenSSH 按版本和角色取证；跨厂商部署率超出任务。 |
| U 遗留 | U-07 | 448 | [stebila-pq3-security](../../data/reviewed/evidence/stebila-pq3-security.yaml) | PQXDH、SPQR 和 PQ3 按版本及会话阶段取证；不推断全量覆盖率。 |
| U 遗留 | U-08 | 449 | [ethereum-pqai-dec2026](../../data/reviewed/evidence/ethereum-pqai-dec2026.yaml) | 四链的签名、承诺、激活和提案层分别处理；AlphaNet 数量排除。 |
| U 遗留 | U-09 | 450 | [hqc-v51-parameters](../../data/reviewed/evidence/hqc-v51-parameters.yaml) | HQC v5.1 表 9 已核；Falcon 和 FN-DSA 分列。 |
| U 遗留 | U-10 | 451 | [nist-dec2026-research-statement](../../data/reviewed/evidence/nist-dec2026-research-statement.yaml) | 已核 CIRG、NIST、NCSC、两家实验室声明；未公开发现不分配给具体算法。 |
| U 遗留 | U-11 | 452 | [slh-dsa](../../data/reviewed/entity/slh-dsa.yaml) | 十二档均存在；第二原像、额外哈希和群聊超出任务。 |
| U 遗留 | U-12 | 453 | 背景或排除项 | 不收资金敞口统计和未核实现层推论。 |

## 56 个固定查询的前后对照

| 词 | 基线 | 本次 | 实体 |
|---|---|---|---|
| RSA | unrecognized | matched | rsa |
| RSA-2048 | unrecognized | matched | rsa-2048 |
| rsa-2048-signature | matched | matched | rsa-2048-signature |
| ECDSA | unrecognized | matched | ecdsa-signature-fips186 |
| EdDSA | ambiguous | ambiguous | eddsa-signature-fips186, jose-eddsa |
| Ed25519 | restricted | ambiguous | jose-ed25519, rfc8032-ed25519 |
| Ed448 | restricted | ambiguous | jose-ed448, rfc8032-ed448 |
| ECDH | unrecognized | matched | ecdh |
| DH | unrecognized | matched | dh |
| X25519 | matched | matched | x25519 |
| P-256 | unrecognized | matched | secp256r1 |
| P-384 | unrecognized | matched | secp384r1 |
| secp256k1 | unrecognized | matched | secp256k1 |
| BIP340 | unrecognized | matched | bitcoin-bip340 |
| BLS | matched | matched | bls |
| BLS12-381 | unrecognized | matched | bls12-381 |
| KZG | unrecognized | matched | kzg |
| AES-128 | matched | matched | aes-128 |
| AES-192 | matched | matched | aes-192 |
| AES-256 | matched | matched | aes-256 |
| SHA-224 | matched | matched | sha-224 |
| SHA3-224 | matched | matched | sha3-224 |
| SHA-256 | unrecognized | matched | sha-256 |
| SHA-384 | unrecognized | matched | sha-384 |
| SHA-512 | unrecognized | matched | sha-512 |
| SHA3-256 | unrecognized | matched | sha3-256 |
| ChaCha20 | matched | matched | chacha20 |
| TLS_AES_128_GCM_SHA256 | matched | matched | tls-aes-128-gcm-sha256 |
| X25519MLKEM768 | restricted | restricted | tls-x25519mlkem768 |
| SecP256r1MLKEM768 | unrecognized | restricted | tls-secp256r1mlkem768 |
| SecP384r1MLKEM1024 | unrecognized | restricted | tls-secp384r1mlkem1024 |
| mlkem768x25519-sha256 | unrecognized | matched | ssh-mlkem768x25519-sha256 |
| sntrup761x25519-sha512 | unrecognized | matched | ssh-sntrup761x25519-sha512 |
| ML-KEM | matched | matched | ml-kem |
| Kyber | unrecognized | matched | crystals-kyber |
| ML-KEM-512 | matched | matched | ml-kem-512 |
| ML-KEM-768 | matched | matched | ml-kem-768 |
| ML-KEM-1024 | matched | matched | ml-kem-1024 |
| ML-DSA | unrecognized | matched | ml-dsa |
| ML-DSA-44 | matched | matched | ml-dsa-44 |
| ML-DSA-65 | matched | matched | ml-dsa-65 |
| ML-DSA-87 | matched | matched | ml-dsa-87 |
| SLH-DSA | unrecognized | matched | slh-dsa |
| SLH-DSA-SHA2-128s | matched | matched | slh-dsa-sha2-128s |
| HQC | unrecognized | matched | hqc |
| Falcon | unrecognized | matched | falcon |
| FN-DSA | unrecognized | matched | fn-dsa |
| PQXDH | unrecognized | matched | pqxdh |
| X3DH | matched | matched | x3dh |
| PQ3 | unrecognized | matched | apple-imessage-pq3 |
| ES256 | unrecognized | restricted | jose-es256 |
| RS256 | restricted | restricted | jose-rs256 |
| PS256 | restricted | restricted | jose-ps256 |
| ecdsa_secp256r1_sha256 | unrecognized | restricted | tls-ecdsa-secp256r1-sha256 |
| rsa_pss_rsae_sha256 | unrecognized | restricted | tls-rsa-pss-rsae-sha256 |
| ffc-dh-modp-2048 | matched | matched | ffc-dh-modp-2048 |
