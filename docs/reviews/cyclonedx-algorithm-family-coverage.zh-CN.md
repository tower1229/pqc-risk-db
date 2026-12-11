# CycloneDX 98 个算法族覆盖审计

在 2026-12-11 的补录前基线 `18439ff` 上，PQC Risk DB 已有 **26/98（26.5%）** 个 CycloneDX 算法族的正式记录，其中 **23/98（23.5%）** 至少有一项明确风险裁决。**72/98（73.5%）** 尚无对应记录。

| 对照结果 | 算法族数 |
|---|---:|
| 有明确裁决 | 23 |
| 已收录，仅有 `to-confirm` | 1 |
| 已收录，无裁决记录 | 2 |
| 缺失 | 72 |
| 合计 | 98 |

补录后的覆盖率和逐项结果见[最终验收](cyclonedx-coverage-acceptance.zh-CN.md)。

## 输入和判定口径

- 上游分母来自 CycloneDX 官方 JSON 的 `algorithms[].family`，按原顺序逐项核对。快照的 `lastUpdated` 为 `2026-02-24T00:00:00Z`，原始文件 SHA-256 为 `86cad42c3efb18caac241025696d5a7d08adffa472fbc35934f7b105d1b11550`。[官方目录](https://cyclonedx.org/registry/cryptography/) · [原始 JSON](https://cyclonedx.org/schema/cryptography-defs.json)
- 库侧采用提交 `18439ff9cd5c7f1aaf338e202c216bf927eb23d91afa4552f352978bb5119c51` 的公开导出，Schema 0.6.0、Methodology 0.3.0、数据版本 `sha256:3bd6908bd96f132a4353be92d03b17e4a7d5215098c7277ef5816914db9de582`。导出含 100 个实体、103 条直接裁决和 34 条投影。[公开导出契约](../DATA_CONTRACT.md)
- 按规范含义将一个算法族映射到已有实体。算法族本身、明确的参数变体或实体中明确界定的同一机制均可计入。某算法只在另一实体中被提到、作为组件使用，或只能从引用的泛化范围间接推断时，该算法族仍记为缺失。
- 有明确裁决须存在同一机制适用范围内的 `weak`、`quantum-vulnerable` 或 `quantum-safe`，计入直接裁决和公开投影。`to-confirm` 表示已有正式待决问题。族级命中表示至少一个有记录的成员或用途，分母采用目录原样登记的 98 个族，曲线条目及模式、参数和协议标识的完整性各有自己的计数单位。

## 已收录但没有明确风险裁决

| 算法族 | 库内记录 | 当前情况 |
|---|---|---|
| HKDF | [`hkdf`](../../data/reviewed/entity/hkdf.yaml) | 有定义、证据限制和 SHA-1 测试向量事实。零直接裁决、零投影。 |
| HMAC | [`hmac-md5`](../../data/reviewed/entity/hmac-md5.yaml)、[`hmac-sha1`](../../data/reviewed/entity/hmac-sha1.yaml) | HMAC-MD5 的消息认证和 MAC 不可伪造性各有一条 `to-confirm`。HMAC-SHA1 有事实，零直接裁决、零投影。 |
| PBKDF2 | [`pbkdf2`](../../data/reviewed/entity/pbkdf2.yaml) | 有参数定义和 HMAC-MD5 作为 PRF 的证据限制。零直接裁决、零投影。 |

## 逐项对照

下表的实体 ID 可直接在公开导出中检索。裁决范围列给出计入覆盖的主要依据。

| 序号 | CycloneDX 算法族 | 对照结果 | 库内实体 ID | 裁决范围或边界 |
|---:|---|---|---|---|
| 1 | RSASSA-PKCS1 | 有裁决 | `rsassa-pkcs1-v1-5` | PKCS#1 v1.5 数字签名有公开投影，含模长和威胁条件。 |
| 2 | RSASSA-PSS | 有裁决 | `rsassa-pss` | PSS 数字签名有公开投影，含模长和威胁条件。 |
| 3 | RSA-X931 | 缺失 | | 泛 RSA 签名记录没有标识 X9.31 方案。 |
| 4 | RSAES-PKCS1 | 有裁决 | `tls-rsa-key-transport` | 定义事实明确 TLS 静态 RSA 密钥传输使用 RSAES-PKCS1-v1_5，该用法有条件性 `weak` 裁决。 |
| 5 | RSAES-OAEP | 缺失 | | 有 SP 800-56B 的 RSA 密钥建立裁决，缺少明确标识 OAEP 方案的实体或绑定。 |
| 6 | EdDSA | 有裁决 | `eddsa-signature-fips186`, `jose-ed25519`, `jose-ed448` | FIPS 186 的 EdDSA 签名真实性，另有 Ed25519、Ed448 的 JWS 投影。 |
| 7 | ECDSA | 有裁决 | `ecdsa-signature-fips186`, `ecdsa-p192`, `ecdsa-p224`, `jose-es384` | FIPS 186 签名及特定曲线有裁决。ES384 标识已有事实。 |
| 8 | ECIES | 缺失 | | |
| 9 | HPKE | 缺失 | | |
| 10 | MQV | 有裁决 | `ecc-dh-mqv-sp80056a`, `ffc-dh-mqv-sp80056a` | SP 800-56A 的椭圆曲线及有限域 MQV，裁决覆盖密钥建立的保密性。 |
| 11 | ElGamal | 缺失 | | |
| 12 | DSA | 有裁决 | `dsa-signature-fips186`, `dsa-fips186-2-signature`, `dsa-1024-160-signature`, `dsa-2048-224-signature` | FIPS 186 数字签名和特定参数下的签名真实性。 |
| 13 | ECDH | 有裁决 | `ecc-dh-mqv-sp80056a`, `ecdh-p192`, `ecdh-p224`, `x25519` | 有 SP 800-56A 及特定曲线的密钥建立裁决。CycloneDX 将 X25519 归入此族。 |
| 14 | FFDH | 有裁决 | `ffc-dh-mqv-sp80056a`, `ffc-dh-1024-160`, `ffc-dh-2048-224`, `ffc-dh-modp-1024`, `ffc-dh-modp-2048` | 有有限域 DH 密钥建立裁决和特定群组记录。 |
| 15 | SRP | 缺失 | | |
| 16 | J-PAKE | 缺失 | | |
| 17 | SHA-1 | 有裁决 | `sha-1`, `sha1-signature-hash` | 抗碰撞性、原像抗性及签名用途分别评估。 |
| 18 | SHA-2 | 有裁决 | `sha-224` | 计入 SHA-224 的抗碰撞性和原像抗性。SHA-256 等成员出现在其他构造中。 |
| 19 | SHA-3 | 有裁决 | `sha3-224` | 计入 SHA3-224 的抗碰撞性和原像抗性。 |
| 20 | AES | 有裁决 | `aes-128`, `aes-192`, `aes-256` | 三种密钥长度的密钥搜索抗性。 |
| 21 | HKDF | 无裁决 | `hkdf` | 有定义和证据事实。 |
| 22 | HMAC | 待确认 | `hmac-md5`, `hmac-sha1` | HMAC-MD5 有两条 `to-confirm`，HMAC-SHA1 有事实。 |
| 23 | CMAC | 缺失 | | AES-CMAC 只作为其他机制记录中的建议被提到。 |
| 24 | UMAC | 缺失 | | |
| 25 | ChaCha | 缺失 | | 上游将 ChaCha 和 ChaCha20 分别登记。 |
| 26 | Poly1305 | 缺失 | | |
| 27 | ChaCha20 | 缺失 | | 含上游归于此族的 ChaCha20-Poly1305。 |
| 28 | Salsa20 | 缺失 | | |
| 29 | RC4 | 有裁决 | `rc4` | HTTPS/TLS 和 WPA-TKIP 的特定用途与条件。 |
| 30 | 3DES | 有裁决 | `tdea-3des`, `tdea-2key`, `tdea-3key` | TDEA 的双密钥和三密钥用法，裁决依配置和场景适用。 |
| 31 | DES | 有裁决 | `des-single` | 单 DES 的加密保密性。 |
| 32 | IDEA | 缺失 | | |
| 33 | RC2 | 缺失 | | |
| 34 | ML-DSA | 有裁决 | `ml-dsa-44`, `ml-dsa-65`, `ml-dsa-87` | 三种参数集的签名不可伪造性。 |
| 35 | SLH-DSA | 有裁决 | `slh-dsa-sha2-128f` 等 12 个参数集 | SHA2 和 SHAKE 变体的签名不可伪造性。 |
| 36 | XMSS | 有裁决 | `xmss-xmssmt-sp800208` | SP 800-208 的 XMSS 和 XMSSMT，在所列参数和状态管理条件下。 |
| 37 | LMS | 有裁决 | `lms-hss-sp800208` | SP 800-208 的 LMS 和 HSS，在所列参数和状态管理条件下。 |
| 38 | ML-KEM | 有裁决 | `ml-kem`, `ml-kem-512`, `ml-kem-768`, `ml-kem-1024` | 家族实体定义参数域，三个参数集各有共享秘密保密性裁决。 |
| 39 | IKE-PRF | 缺失 | | |
| 40 | ANSI-KDF | 缺失 | | |
| 41 | SSH-KDF | 缺失 | | SSH 密钥交换记录与 SSH 密钥派生有各自的用途。 |
| 42 | TLS-PRF | 缺失 | | TLS 记录和 HKDF 原语存在，缺少 TLS 的 PRF 或密钥派生机制记录。 |
| 43 | GOST | 缺失 | | |
| 44 | SM2 | 缺失 | | |
| 45 | SM3 | 缺失 | | |
| 46 | SM4 | 缺失 | | |
| 47 | SM9 | 缺失 | | |
| 48 | SEED | 缺失 | | |
| 49 | ARIA | 缺失 | | |
| 50 | CAMELLIA | 缺失 | | |
| 51 | Twofish | 缺失 | | |
| 52 | Blowfish | 有裁决 | `blowfish` | HTTP over OpenVPN 的限定情形有 `weak`，SSH 和 IPsec 有 `to-confirm`。 |
| 53 | Skipjack | 缺失 | | |
| 54 | SP800-108 | 缺失 | | |
| 55 | SP800-56C | 缺失 | | |
| 56 | BLAKE2 | 缺失 | | |
| 57 | BLAKE3 | 缺失 | | |
| 58 | X3DH | 缺失 | | |
| 59 | BLS | 缺失 | | |
| 60 | OPAQUE | 缺失 | | |
| 61 | MILENAGE | 缺失 | | |
| 62 | SPAKE2 | 缺失 | | |
| 63 | SPAKE2PLUS | 缺失 | | |
| 64 | TUAK | 缺失 | | |
| 65 | ZUC | 缺失 | | |
| 66 | SNOW3G | 缺失 | | |
| 67 | 3GPP-XOR | 缺失 | | |
| 68 | MD2 | 缺失 | | |
| 69 | MD4 | 缺失 | | |
| 70 | MD5 | 有裁决 | `md5` | 依赖抗碰撞性的数字签名和特定证书用途。 |
| 71 | RIPEMD | 缺失 | | |
| 72 | Whirlpool | 缺失 | | |
| 73 | Serpent | 缺失 | | |
| 74 | CAST5 | 缺失 | | |
| 75 | CAST6 | 缺失 | | |
| 76 | RC5 | 缺失 | | |
| 77 | RC6 | 缺失 | | |
| 78 | HC | 缺失 | | |
| 79 | RABBIT | 缺失 | | |
| 80 | Ascon | 缺失 | | |
| 81 | SipHash | 缺失 | | |
| 82 | Argon2 | 缺失 | | |
| 83 | PBKDF1 | 缺失 | | |
| 84 | PBKDF2 | 无裁决 | `pbkdf2` | 有定义和证据事实。 |
| 85 | PBES1 | 缺失 | | |
| 86 | PBES2 | 缺失 | | |
| 87 | PBMAC1 | 缺失 | | |
| 88 | bcrypt | 缺失 | | |
| 89 | scrypt | 缺失 | | |
| 90 | yescrypt | 缺失 | | |
| 91 | A5/1 | 缺失 | | |
| 92 | A5/2 | 缺失 | | |
| 93 | CMEA | 缺失 | | |
| 94 | Fortuna | 缺失 | | |
| 95 | Yarrow | 缺失 | | |
| 96 | CTR_DRBG | 缺失 | | |
| 97 | Hash_DRBG | 缺失 | | |
| 98 | HMAC_DRBG | 缺失 | | |
