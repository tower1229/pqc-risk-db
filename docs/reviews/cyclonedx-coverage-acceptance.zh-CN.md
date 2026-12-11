# CycloneDX 算法族补录验收

后续的 [50 族场景裁决复核](cyclonedx-50-family-risk-review.zh-CN.md) 记录了按权威原文验收后的最新覆盖率。

2026-12-11，对照 [98 族基线](cyclonedx-algorithm-family-coverage.zh-CN.md) 和 [72 项优先级](cyclonedx-missing-family-priorities.zh-CN.md)。以下数字来自工作区最终公开格式导出。一个族只计一次，有裁决表示至少一个有依据的成员、用途与参数场景有明确等级。

| 指标 | 基线 18439ff | 本次验收 |
|---|---:|---:|
| 有正式实体的算法族 | 26/98 | 88/98（89.8%） |
| 至少一条明确风险裁决的族 | 23/98 | 38/98（38.8%） |
| 已收录，只有事实或待确认 | 3 | 50 |
| 尚缺 | 72 | 10 |

16 个优先裁决族已全部识别，15 个获得条件裁决；PBKDF1 保留定义与工程证据。46 个优先收录族均可用目录原名唯一命中，裸名查询均为 `no-decision`。其他 10 族保留在暂缓队列。该分母衡量 CycloneDX 目录覆盖；实际工程的检测召回率和裁决准确率还需有标签的独立观测样本评估。

## 从草稿到正式数据

- [3 族校准的 31 个场景](cyclonedx-muse-calibration.zh-CN.md)逐条比对原文和判据。11 条保留，16 条收窄，4 条不采纳。初版 RC2 漏掉的短有效密钥已用范围覆盖。
- [46 族事实收录](cyclonedx-muse-inventory.zh-CN.md)记录各族正式身份、工程证据、取舍和来源。草稿的 204 条引用涉及 73 个不同 URL。
- [后续 13 族复核](cyclonedx-muse-followup.zh-CN.md)列出候选结论、成立条件与正式处置，包括 SRP、SPAKE2+ 的凭据暴露条件。
- [项目取证与复核技能](../../.agents/skills/crypto-evidence-review/SKILL.md)供后续采集者和维护者使用。独立试跑核验 scrypt 派生长度、TLS 套件与协商证据，以及 RSAES-OAEP 经典阈值。实操发现的 TLS 规范继任关系和并行写库时的固定快照验收方法已纳入技能。

## 已收录仍无明确裁决

- 只有待确认裁决：HMAC。
- 仅事实，共 49 族：RSA-X931、J-PAKE、HKDF、CMAC、UMAC、ChaCha、Poly1305、ChaCha20、Salsa20、IDEA、IKE-PRF、ANSI-KDF、SSH-KDF、TLS-PRF、SM3、SM4、SM9、SEED、ARIA、CAMELLIA、Twofish、SP800-108、SP800-56C、BLAKE2、BLAKE3、OPAQUE、MILENAGE、SPAKE2、TUAK、ZUC、SNOW3G、MD2、RIPEMD、Whirlpool、Serpent、Ascon、SipHash、Argon2、PBKDF1、PBKDF2、PBES2、PBMAC1、bcrypt、scrypt、yescrypt、Fortuna、CTR_DRBG、Hash_DRBG、HMAC_DRBG。
- 尚缺的 10 族：Skipjack、3GPP-XOR、CAST6、RC5、RC6、HC、RABBIT、A5/2、CMEA、Yarrow。

## 本地验证

最终导出的数据版本为 `sha256:1ae27ea2ab9e9de310398a3545dc8058d8a162eddddf718012dc99be04315430`，方法学 0.3.0。与基线比较新增 64 个实体、120 条证据、147 条事实、23 条直接裁决和 1 条投影。原有的 103 条直接裁决均通过原样比较。带历史快照的 77 项仓库测试全部通过，发布演练通过。在最终快照回放了校准批 42 例、后续批 78 例、46 个收录族名、3 个 OID，并遍历 RC2 的 111 个短有效长度；均符合预期。

## 98 族逐项结果

实体列列出计算覆盖所用的代表记录。成员较多的族可在基线和正式导出中查看完整范围。

| 序号 | CycloneDX 族 | 现状 | 代表实体 |
|---:|---|---|---|
| 1 | RSASSA-PKCS1 | 有条件裁决 | [rsassa-pkcs1-v1-5](../../data/reviewed/entity/rsassa-pkcs1-v1-5.yaml) |
| 2 | RSASSA-PSS | 有条件裁决 | [rsassa-pss](../../data/reviewed/entity/rsassa-pss.yaml) |
| 3 | RSA-X931 | 仅事实 | [rsa-x931](../../data/reviewed/entity/rsa-x931.yaml) |
| 4 | RSAES-PKCS1 | 有条件裁决 | [tls-rsa-key-transport](../../data/reviewed/entity/tls-rsa-key-transport.yaml) |
| 5 | RSAES-OAEP | 有条件裁决 | [rsaes-oaep](../../data/reviewed/entity/rsaes-oaep.yaml) |
| 6 | EdDSA | 有条件裁决 | [eddsa-signature-fips186](../../data/reviewed/entity/eddsa-signature-fips186.yaml)、[jose-ed25519](../../data/reviewed/entity/jose-ed25519.yaml)、[jose-ed448](../../data/reviewed/entity/jose-ed448.yaml) |
| 7 | ECDSA | 有条件裁决 | [ecdsa-signature-fips186](../../data/reviewed/entity/ecdsa-signature-fips186.yaml)、[ecdsa-p192](../../data/reviewed/entity/ecdsa-p192.yaml)、[ecdsa-p224](../../data/reviewed/entity/ecdsa-p224.yaml)、[jose-es384](../../data/reviewed/entity/jose-es384.yaml) |
| 8 | ECIES | 有条件裁决 | [ecies](../../data/reviewed/entity/ecies.yaml) |
| 9 | HPKE | 有条件裁决 | [hpke](../../data/reviewed/entity/hpke.yaml) |
| 10 | MQV | 有条件裁决 | [ecc-dh-mqv-sp80056a](../../data/reviewed/entity/ecc-dh-mqv-sp80056a.yaml)、[ffc-dh-mqv-sp80056a](../../data/reviewed/entity/ffc-dh-mqv-sp80056a.yaml) |
| 11 | ElGamal | 有条件裁决 | [elgamal](../../data/reviewed/entity/elgamal.yaml) |
| 12 | DSA | 有条件裁决 | [dsa-signature-fips186](../../data/reviewed/entity/dsa-signature-fips186.yaml)、[dsa-fips186-2-signature](../../data/reviewed/entity/dsa-fips186-2-signature.yaml)、[dsa-1024-160-signature](../../data/reviewed/entity/dsa-1024-160-signature.yaml)、[dsa-2048-224-signature](../../data/reviewed/entity/dsa-2048-224-signature.yaml) |
| 13 | ECDH | 有条件裁决 | [ecc-dh-mqv-sp80056a](../../data/reviewed/entity/ecc-dh-mqv-sp80056a.yaml)、[ecdh-p192](../../data/reviewed/entity/ecdh-p192.yaml)、[ecdh-p224](../../data/reviewed/entity/ecdh-p224.yaml)、[x25519](../../data/reviewed/entity/x25519.yaml) |
| 14 | FFDH | 有条件裁决 | [ffc-dh-mqv-sp80056a](../../data/reviewed/entity/ffc-dh-mqv-sp80056a.yaml)、[ffc-dh-1024-160](../../data/reviewed/entity/ffc-dh-1024-160.yaml)、[ffc-dh-2048-224](../../data/reviewed/entity/ffc-dh-2048-224.yaml)、[ffc-dh-modp-1024](../../data/reviewed/entity/ffc-dh-modp-1024.yaml)、[ffc-dh-modp-2048](../../data/reviewed/entity/ffc-dh-modp-2048.yaml) |
| 15 | SRP | 有条件裁决 | [srp](../../data/reviewed/entity/srp.yaml) |
| 16 | J-PAKE | 仅事实 | [j-pake](../../data/reviewed/entity/j-pake.yaml) |
| 17 | SHA-1 | 有条件裁决 | [sha-1](../../data/reviewed/entity/sha-1.yaml)、[sha1-signature-hash](../../data/reviewed/entity/sha1-signature-hash.yaml) |
| 18 | SHA-2 | 有条件裁决 | [sha-224](../../data/reviewed/entity/sha-224.yaml) |
| 19 | SHA-3 | 有条件裁决 | [sha3-224](../../data/reviewed/entity/sha3-224.yaml) |
| 20 | AES | 有条件裁决 | [aes-128](../../data/reviewed/entity/aes-128.yaml)、[aes-192](../../data/reviewed/entity/aes-192.yaml)、[aes-256](../../data/reviewed/entity/aes-256.yaml) |
| 21 | HKDF | 仅事实 | [hkdf](../../data/reviewed/entity/hkdf.yaml) |
| 22 | HMAC | 仅待确认 | [hmac-md5](../../data/reviewed/entity/hmac-md5.yaml)、[hmac-sha1](../../data/reviewed/entity/hmac-sha1.yaml) |
| 23 | CMAC | 仅事实 | [cmac](../../data/reviewed/entity/cmac.yaml) |
| 24 | UMAC | 仅事实 | [umac](../../data/reviewed/entity/umac.yaml) |
| 25 | ChaCha | 仅事实 | [chacha](../../data/reviewed/entity/chacha.yaml) |
| 26 | Poly1305 | 仅事实 | [poly1305](../../data/reviewed/entity/poly1305.yaml) |
| 27 | ChaCha20 | 仅事实 | [chacha20](../../data/reviewed/entity/chacha20.yaml) |
| 28 | Salsa20 | 仅事实 | [salsa20](../../data/reviewed/entity/salsa20.yaml) |
| 29 | RC4 | 有条件裁决 | [rc4](../../data/reviewed/entity/rc4.yaml) |
| 30 | 3DES | 有条件裁决 | [tdea-3des](../../data/reviewed/entity/tdea-3des.yaml)、[tdea-2key](../../data/reviewed/entity/tdea-2key.yaml)、[tdea-3key](../../data/reviewed/entity/tdea-3key.yaml) |
| 31 | DES | 有条件裁决 | [des-single](../../data/reviewed/entity/des-single.yaml) |
| 32 | IDEA | 仅事实 | [idea](../../data/reviewed/entity/idea.yaml) |
| 33 | RC2 | 有条件裁决 | [rc2](../../data/reviewed/entity/rc2.yaml)、[rc2-40-cbc](../../data/reviewed/entity/rc2-40-cbc.yaml) |
| 34 | ML-DSA | 有条件裁决 | [ml-dsa-44](../../data/reviewed/entity/ml-dsa-44.yaml)、[ml-dsa-65](../../data/reviewed/entity/ml-dsa-65.yaml)、[ml-dsa-87](../../data/reviewed/entity/ml-dsa-87.yaml) |
| 35 | SLH-DSA | 有条件裁决 | [slh-dsa-sha2-128f](../../data/reviewed/entity/slh-dsa-sha2-128f.yaml) |
| 36 | XMSS | 有条件裁决 | [xmss-xmssmt-sp800208](../../data/reviewed/entity/xmss-xmssmt-sp800208.yaml) |
| 37 | LMS | 有条件裁决 | [lms-hss-sp800208](../../data/reviewed/entity/lms-hss-sp800208.yaml) |
| 38 | ML-KEM | 有条件裁决 | [ml-kem](../../data/reviewed/entity/ml-kem.yaml)、[ml-kem-512](../../data/reviewed/entity/ml-kem-512.yaml)、[ml-kem-768](../../data/reviewed/entity/ml-kem-768.yaml)、[ml-kem-1024](../../data/reviewed/entity/ml-kem-1024.yaml) |
| 39 | IKE-PRF | 仅事实 | [ike-prf](../../data/reviewed/entity/ike-prf.yaml) |
| 40 | ANSI-KDF | 仅事实 | [ansi-kdf](../../data/reviewed/entity/ansi-kdf.yaml) |
| 41 | SSH-KDF | 仅事实 | [ssh-kdf](../../data/reviewed/entity/ssh-kdf.yaml) |
| 42 | TLS-PRF | 仅事实 | [tls-prf](../../data/reviewed/entity/tls-prf.yaml) |
| 43 | GOST | 有条件裁决 | [gost](../../data/reviewed/entity/gost.yaml) |
| 44 | SM2 | 有条件裁决 | [sm2](../../data/reviewed/entity/sm2.yaml) |
| 45 | SM3 | 仅事实 | [sm3](../../data/reviewed/entity/sm3.yaml) |
| 46 | SM4 | 仅事实 | [sm4](../../data/reviewed/entity/sm4.yaml) |
| 47 | SM9 | 仅事实 | [sm9](../../data/reviewed/entity/sm9.yaml) |
| 48 | SEED | 仅事实 | [seed](../../data/reviewed/entity/seed.yaml) |
| 49 | ARIA | 仅事实 | [aria](../../data/reviewed/entity/aria.yaml) |
| 50 | CAMELLIA | 仅事实 | [camellia](../../data/reviewed/entity/camellia.yaml) |
| 51 | Twofish | 仅事实 | [twofish](../../data/reviewed/entity/twofish.yaml) |
| 52 | Blowfish | 有条件裁决 | [blowfish](../../data/reviewed/entity/blowfish.yaml) |
| 53 | Skipjack | 暂缓 | — |
| 54 | SP800-108 | 仅事实 | [sp800-108](../../data/reviewed/entity/sp800-108.yaml) |
| 55 | SP800-56C | 仅事实 | [sp800-56c](../../data/reviewed/entity/sp800-56c.yaml) |
| 56 | BLAKE2 | 仅事实 | [blake2](../../data/reviewed/entity/blake2.yaml) |
| 57 | BLAKE3 | 仅事实 | [blake3](../../data/reviewed/entity/blake3.yaml) |
| 58 | X3DH | 有条件裁决 | [x3dh](../../data/reviewed/entity/x3dh.yaml) |
| 59 | BLS | 有条件裁决 | [bls](../../data/reviewed/entity/bls.yaml) |
| 60 | OPAQUE | 仅事实 | [opaque](../../data/reviewed/entity/opaque.yaml) |
| 61 | MILENAGE | 仅事实 | [milenage](../../data/reviewed/entity/milenage.yaml) |
| 62 | SPAKE2 | 仅事实 | [spake2](../../data/reviewed/entity/spake2.yaml) |
| 63 | SPAKE2PLUS | 有条件裁决 | [spake2plus](../../data/reviewed/entity/spake2plus.yaml) |
| 64 | TUAK | 仅事实 | [tuak](../../data/reviewed/entity/tuak.yaml) |
| 65 | ZUC | 仅事实 | [zuc](../../data/reviewed/entity/zuc.yaml) |
| 66 | SNOW3G | 仅事实 | [snow3g](../../data/reviewed/entity/snow3g.yaml) |
| 67 | 3GPP-XOR | 暂缓 | — |
| 68 | MD2 | 仅事实 | [md2](../../data/reviewed/entity/md2.yaml) |
| 69 | MD4 | 有条件裁决 | [md4](../../data/reviewed/entity/md4.yaml) |
| 70 | MD5 | 有条件裁决 | [md5](../../data/reviewed/entity/md5.yaml) |
| 71 | RIPEMD | 仅事实 | [ripemd](../../data/reviewed/entity/ripemd.yaml)、[ripemd-160](../../data/reviewed/entity/ripemd-160.yaml) |
| 72 | Whirlpool | 仅事实 | [whirlpool](../../data/reviewed/entity/whirlpool.yaml) |
| 73 | Serpent | 仅事实 | [serpent](../../data/reviewed/entity/serpent.yaml) |
| 74 | CAST5 | 有条件裁决 | [cast5](../../data/reviewed/entity/cast5.yaml) |
| 75 | CAST6 | 暂缓 | — |
| 76 | RC5 | 暂缓 | — |
| 77 | RC6 | 暂缓 | — |
| 78 | HC | 暂缓 | — |
| 79 | RABBIT | 暂缓 | — |
| 80 | Ascon | 仅事实 | [ascon](../../data/reviewed/entity/ascon.yaml) |
| 81 | SipHash | 仅事实 | [siphash](../../data/reviewed/entity/siphash.yaml) |
| 82 | Argon2 | 仅事实 | [argon2](../../data/reviewed/entity/argon2.yaml) |
| 83 | PBKDF1 | 仅事实 | [pbkdf1](../../data/reviewed/entity/pbkdf1.yaml) |
| 84 | PBKDF2 | 仅事实 | [pbkdf2](../../data/reviewed/entity/pbkdf2.yaml) |
| 85 | PBES1 | 有条件裁决 | [pbes1](../../data/reviewed/entity/pbes1.yaml) |
| 86 | PBES2 | 仅事实 | [pbes2](../../data/reviewed/entity/pbes2.yaml) |
| 87 | PBMAC1 | 仅事实 | [pbmac1](../../data/reviewed/entity/pbmac1.yaml) |
| 88 | bcrypt | 仅事实 | [bcrypt](../../data/reviewed/entity/bcrypt.yaml) |
| 89 | scrypt | 仅事实 | [scrypt](../../data/reviewed/entity/scrypt.yaml) |
| 90 | yescrypt | 仅事实 | [yescrypt](../../data/reviewed/entity/yescrypt.yaml) |
| 91 | A5/1 | 有条件裁决 | [a5-1](../../data/reviewed/entity/a5-1.yaml) |
| 92 | A5/2 | 暂缓 | — |
| 93 | CMEA | 暂缓 | — |
| 94 | Fortuna | 仅事实 | [fortuna](../../data/reviewed/entity/fortuna.yaml) |
| 95 | Yarrow | 暂缓 | — |
| 96 | CTR_DRBG | 仅事实 | [ctr-drbg](../../data/reviewed/entity/ctr-drbg.yaml) |
| 97 | Hash_DRBG | 仅事实 | [hash-drbg](../../data/reviewed/entity/hash-drbg.yaml) |
| 98 | HMAC_DRBG | 仅事实 | [hmac-drbg](../../data/reviewed/entity/hmac-drbg.yaml) |
