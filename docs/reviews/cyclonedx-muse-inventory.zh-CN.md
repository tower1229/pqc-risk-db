# CycloneDX P2 的 Muse 交付验收

本机 Muse 的 B 件覆盖优先级 17–62 的全部 46 个目录行。从 Muse 文档完整提取并重新缩进的 JSON 验收副本 SHA-256 为 `40aff6e9d4ab71549902dd1116a24d29b0f4cb70a40c4a2dbe04845b78375988`。每行都有范围、参数、来源与空裁决。稿件共列 204 条带命题和定位的引用，对应 73 个不同 URL。Muse 自标 169 条标准类、35 条工程类。引用数量含同一文件的不同段落。

维护者逐行比较了草稿、正式实体和正式证据，核对新采纳的命题。下表记录进入公开库的范围以及留在草稿的内容。草稿中的每项参数、算法历史和攻击数字未全部重新验证。原件仅用于审计，正式数据的证据均指向公开资料。

46 个目录名称在公开查询入口均能唯一匹配实体。裸名字查询在这 46 项上均返回 `no-decision`。另验 PBES2、PBMAC1、scrypt 的 ASN.1 OID，各自命中正确实体。该结果衡量目录识别覆盖；在客户工程中是否真的使用某种配置，仍取决于观测证据。

| 优先次序 | 目录族与正式实体 | 正式收录范围 | 草稿差异与处置 |
|---:|---|---|---|
| 17 | [ChaCha20](../../data/reviewed/entity/chacha20.yaml) | IETF ChaCha20 的密钥、nonce、计数器、20 轮与 64 字节输出。 | AEAD 和 TLS 套件有独立构造；流密码的计数器空间不能当作 AEAD 的单条明文上限。RFC 8439 §2.8 为一次性密钥预留了计数器 0。 |
| 18 | [Poly1305](../../data/reviewed/entity/poly1305.yaml) | 一次性 32 字节密钥、16 字节标签与 OpenSSL EVP_MAC。 | 每条消息使用的一次性密钥与 AEAD 长期密钥分别记录。 |
| 19 | [ChaCha](../../data/reviewed/entity/chacha.yaml) | 原作者的 ChaCha8、ChaCha12、ChaCha20 三个轮数版本。 | XChaCha 的草案和实现需要单独绑定；ChaCha20-Poly1305 不作为族别名。 |
| 20 | [Argon2](../../data/reviewed/entity/argon2.yaml) | RFC 9106 三个变体及内存、遍数和并行度，libsodium 的 Argon2id 默认有版本界限。 | RFC 的两套推荐参数不代表任一工程的实际参数。 |
| 21 | [bcrypt](../../data/reviewed/entity/bcrypt.yaml) | OpenBSD 7.7 密码散列接口的对数 cost，明确取值 4–31。 | 稿中 55 字节和旧版默认 cost 来自早期论文，不作为当前 bcrypt 实现通用限制。 |
| 22 | [scrypt](../../data/reviewed/entity/scrypt.yaml) | RFC 7914 参数和 OpenSSL 接口。核对 §7 后补入可查询的 scrypt OID 和 ASN.1 参数。 | HMAC-SHA-256 摘要宽度与 PBKDF2、scrypt 的请求输出长度有别；不采用草稿里的固定 32 字节派生输出。 |
| 23 | [yescrypt](../../data/reviewed/entity/yescrypt.yaml) | Openwall 发布说明及 Fedora 记录的 libxcrypt 支持。 | 2015 年 PHC 提交稿的 g、flags 和草稿成熟度不移植到当前发布实现。 |
| 24 | [PBES2](../../data/reviewed/entity/pbes2.yaml) | PKCS #5 v2.1、加密方案、参数标识和 OID；按稿件线索补实此版本要求 PBKDF2。 | 区分版本约束与其他文档定义的配置；历史口令迭代建议不充作今天的部署值。 |
| 25 | [PBMAC1](../../data/reviewed/entity/pbmac1.yaml) | PKCS #5 v2.1、MAC、组合 OID 和 OpenSSL PKCS #12 选项；补实此版本要求 PBKDF2。 | PKCS #12 绑定另有 RFC 9879；单凭通用 PBMAC1 的名字不能确定迭代次数或摘要。 |
| 26 | [SM3](../../data/reviewed/entity/sm3.yaml) | RFC 8998 确认 256 位输出与 TLS 配置，OpenSSL 提供独立 SM3 摘要。 | 过期英文草案无法证明国标所有版本条款；未采纳其全套常数和测试向量。 |
| 27 | [SM4](../../data/reviewed/entity/sm4.yaml) | SM4 分组密码，TLS 1.3 的 GCM、CCM 配置和 OpenSSL 接口。 | 两个套件号识别的是完整套件，不能作为裸 SM4 标识。 |
| 28 | [SM9](../../data/reviewed/entity/sm9.yaml) | ISO/IEC 18033-5 修订涉及标识加密，GmSSL v3.1.1 的 sm9_encrypt 接口接收主公钥材料和身份。 | 不发布“字符串本身即全部公钥”的简化、未限定群的 cofactor，以及仅从加密修订推导的签名与密钥交换参数。 |
| 29 | [Ascon](../../data/reviewed/entity/ascon.yaml) | NIST SP 800-232 最终版的四个算法和作者提供的 AEAD128 C 参考实现。 | 旧投稿名与最终标准名分别保留；草稿所列目标强度未转为裁决。 |
| 30 | [OPAQUE](../../data/reviewed/entity/opaque.yaml) | RFC 9807 的注册、认证密钥交换与 opaque-ke 3.0.0 注册消息。 | 协议允许采用其他 AKE 的设计不证明特定实现已采用抗量子 AKE。 |
| 31 | [SPAKE2](../../data/reviewed/entity/spake2.yaml) | RFC 9382 的共享口令 PAKE；RFC 9588 对 Kerberos 最终派生的相似性作了单独说明。 | SPAKE2+ 的群组和口令派生参数属于另一个协议；不并入本族的参数。 |
| 32 | [J-PAKE](../../data/reviewed/entity/j-pake.yaml) | RFC 8236 有限域与椭圆曲线设定，Mbed TLS 3.6.3 可指定角色、散列、群与共享秘密。 | 规范举例的群不自动作为每种产品实现支持的群。 |
| 33 | [CMAC](../../data/reviewed/entity/cmac.yaml) | NIST 的分组密码 MAC，OpenSSL 可选择底层 cipher。 | AES-CMAC-PRF-128 有单独的变长密钥处理；历史文档中的 TDEA 也不能代表当期批准状态。 |
| 34 | [UMAC](../../data/reviewed/entity/umac.yaml) | RFC 4418 四种标签长度，OpenSSH 的 64、128 位及 EtM 名称。 | 实际可协商名称和 MAC 默认列表按实现版本限定；VMAC 单列。 |
| 35 | [IKE-PRF](../../data/reviewed/entity/ike-prf.yaml) | IKEv2 的 SKEYSEED 用 prf 生成，七项 IKE SA 密钥材料用 prf+ 扩展，strongSwan 提供 PRF 配置。 | 稿件把 SKEYSEED、AUTH 和各种派生一并置于 prf+ 用途中；依 RFC 7296 §§2.14–2.15 分开。 |
| 36 | [SSH-KDF](../../data/reviewed/entity/ssh-kdf.yaml) | SSH 传输层六项定向派生，以及 OpenSSL SSHKDF。 | 六项分别为 IV、加密密钥与完整性密钥；草稿简称“六个密钥”不作类型定义。 |
| 37 | [TLS-PRF](../../data/reviewed/entity/tls-prf.yaml) | TLS 1.2 PRF 与 TLS 1.3 的 HKDF 密钥调度分别说明。 | 删除 HKDF-Expand-Label、P_hash、P_SHA256 作为 TLS-PRF 同义词的建议。 |
| 38 | [ANSI-KDF](../../data/reviewed/entity/ansi-kdf.yaml) | 分别记录 OpenSSL 3.5 的 X9.42 ASN.1 和 X9.63，两者接受的上下文编码不同。 | 稿件只展开 X9.63；X963KDF 不作 ANSI-KDF 全族的精确别名。 |
| 39 | [SP800-108](../../data/reviewed/entity/sp800-108.yaml) | SP 800-108 Rev. 1 Update 1 的 PRF 范围；OpenSSL KBKDF 明确实现计数器和反馈模式。 | 标准的其他模式不能从 OpenSSL KBKDF 可用性外推为实现支持。 |
| 40 | [SP800-56C](../../data/reviewed/entity/sp800-56c.yaml) | Rev. 2 的一步法、提取后扩展及 OpenSSL SSKDF 的一步实现。 | Concat KDF、HKDF 与两步法各有适用约束；不登记整族同义词，也不按稿件发布 TLS/HPKE 整体获 NIST 批准的说法。 |
| 41 | [CTR_DRBG](../../data/reviewed/entity/ctr-drbg.yaml) | CTR_DRBG 机制和 OpenSSL 的 cipher、派生函数选项。 | AES-CTR DRBG 只是一个具体实现方向；旧标准中的 TDEA 或未附产品证据的 Windows 默认项不作为当前采用证明。 |
| 42 | [HMAC_DRBG](../../data/reviewed/entity/hmac-drbg.yaml) | 基于 HMAC 的机制和 OpenSSL 的 MAC、摘要参数。 | 文中引用的是 NIST 机制，无法支撑 OpenSSL 1.1.1、mbedTLS、wolfSSL 各版本的默认随机数来源。 |
| 43 | [Hash_DRBG](../../data/reviewed/entity/hash-drbg.yaml) | 基于散列的机制和 OpenSSL HASH-DRBG 摘要参数。 | 不把 Java SHA1PRNG 或未给出实现依据的旧 OpenSSL 路径映射为 NIST Hash_DRBG。 |
| 44 | [BLAKE2](../../data/reviewed/entity/blake2.yaml) | BLAKE2b、BLAKE2s、两种输出上限及 Btrfs BLAKE2b-256。 | 族、成员、指定输出长度的标识不可互作同义词；广泛适用场景不用作产品部署证据。 |
| 45 | [BLAKE3](../../data/reviewed/entity/blake3.yaml) | BLAKE3 的 XOF、三种工作方式与 OpenZFS 支持。 | Blake3-256/512 属于特定接口的长度约定；不作族级通用标识。 |
| 46 | [SipHash](../../data/reviewed/entity/siphash.yaml) | Linux 文档中的 SipHash-2-4 128 位密钥和 64 位结果。 | HalfSipHash 另有接口；EncryptionCodex 的时间线和作者的目标安全性均未转为工程证据或裁决。 |
| 47 | [RIPEMD](../../data/reviewed/entity/ripemd.yaml) | 补入族实体、目录所列四种名称及原始 RIPEMD 与 RIPEMD-160 的区别；成员保留独立实体。 | 舍弃维基百科和“最常用”断言；族名查询不会替用户选中比特长度。 |
| 48 | [MILENAGE](../../data/reviewed/entity/milenage.yaml) | ETSI 的七个示例 AKA 函数和 Open5GS 库实现。 | 实现可用、运营商配置和实际网络采用分别取证。 |
| 49 | [ZUC](../../data/reviewed/entity/zuc.yaml) | ETSI 的 LTE EEA3/EIA3 和 Open5GS NAS 对 EEA3 的调用。 | 不把 DocsLib 镜像支撑的内部参数或 ZUC-256 概称当作 5G 的默认用法。 |
| 50 | [SNOW3G](../../data/reviewed/entity/snow3g.yaml) | UMTS 与 LTE 的参数绑定，Open5GS NAS 的 128-EEA1 实现。 | 排除第三方镜像或二次论文中的寄存器、反馈公式。 |
| 51 | [TUAK](../../data/reviewed/entity/tuak.yaml) | ETSI 的 Keccak 构造和 Osmocom 的接口。 | 设计中使用 Keccak 置换不等于调用标准 SHA-3 摘要；未确认现网选用。 |
| 52 | [CAMELLIA](../../data/reviewed/entity/camellia.yaml) | 128 位分组、三种密钥长度和 VeraCrypt 的单密码 XTS 配置。 | RFC 的历史项目遴选记录不能证明当前政府系统部署。 |
| 53 | [ARIA](../../data/reviewed/entity/aria.yaml) | RFC 5794 的分组和密钥长度，RFC 6209 的 CBC/GCM TLS 套件。 | 历史 PKCS #11 收录时间未作部署事实；套件存在不代表成功协商。 |
| 54 | [SEED](../../data/reviewed/entity/seed.yaml) | RFC 4269 的单一密钥长度、分组和轮数，RFC 4162 的 TLS-CBC 套件。 | 2005 年 RFC 的地区使用描述不能支撑今天的普及率。 |
| 55 | [RSA-X931](../../data/reviewed/entity/rsa-x931.yaml) | OpenSSL 3.5 的 x931 签名填充，FIPS provider 的兼容验证和生成限制。 | 同一 ANSI 文档涵盖的密钥生成、签名和随机数生成不作为同一 API 或同一算法收录。 |
| 56 | [Salsa20](../../data/reviewed/entity/salsa20.yaml) | libsodium 的基础 Salsa20、扩展 nonce 的 XSalsa20 和 secretbox 的具体组合。 | secretbox 中的 XSalsa20-Poly1305 不能作为基础 Salsa20 别名。 |
| 57 | [Twofish](../../data/reviewed/entity/twofish.yaml) | VeraCrypt 的单密码 XTS、分组长度和组件密钥。 | 早期论文对减轮版本的分析不外推到 VeraCrypt 的完整密码；协议采用也不能从终选资格推导。 |
| 58 | [Serpent](../../data/reviewed/entity/serpent.yaml) | VeraCrypt 的单密码 XTS 配置，级联组合单列。 | 投票票数不是 NIST 对算法的正式安全排名；作者的穷举估算不作本库裁决。 |
| 59 | [Whirlpool](../../data/reviewed/entity/whirlpool.yaml) | VeraCrypt 卷头 PBKDF2 采用 HMAC-Whirlpool 时的用途。 | 不将 2004 版 ISO 条款号移植到 2018 版；第三方托管文本中的版本细节不进入本次数据。 |
| 60 | [Fortuna](../../data/reviewed/entity/fortuna.yaml) | 设计者公开说明与 FreeBSD 内核模块的重播种配置。 | 具体产品须证明熵输入和配置；不从书中建议的参数推断所有部署。 |
| 61 | [IDEA](../../data/reviewed/entity/idea.yaml) | OpenPGP 新加密禁令、兼容解密与 OpenSSL legacy provider。 | RFC 3058 的 CMS 内容加密和密钥包裹 OID 各有边界；早期安全分析不作为今天的风险裁决。 |
| 62 | [MD2](../../data/reviewed/entity/md2.yaml) | RFC 1319、6149 的摘要宽度及历史状态，OpenSSL 3.5 的构建开关。 | 旧猜想和后续攻击数字的条件、单位与证据需另审；签名 OID 也不能作为 MD2 摘要本身的别名。 |
