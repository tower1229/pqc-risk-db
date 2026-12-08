# 首次 NIST 覆盖清单

本清单以文献中明确列举的对象为分母。第一组是 FIPS 203 §8 表 2 的三个参数集，第二组是 NIST IR 8547 §2.1.1 第二段讨论的三个 FIPS 186 传统签名族。两组均覆盖身份、限定用途与量子评估依据。第一组另外逐行核对表 2 的数值与随机性要求。两类记录的范围分别止于参数集和签名族。

## ML-KEM 参数集，3/3

| 对象 | n | q | k | η₁ | η₂ | dᵤ | dᵥ | RBG 最低强度 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| ML-KEM-512 | 256 | 3329 | 2 | 3 | 2 | 10 | 4 | 128 比特 |
| ML-KEM-768 | 256 | 3329 | 3 | 2 | 2 | 10 | 4 | 192 比特 |
| ML-KEM-1024 | 256 | 3329 | 4 | 2 | 2 | 11 | 5 | 256 比特 |

`fips203-parameter-sets` 的核对范围由 ML-KEM-768 扩展为三行。表 2 给出参数取值，§3.3 规定 KeyGen 与 Encaps 调用所用的获准随机比特发生器及其最低强度。量子评估来自 NIST 对标准 KEM 用于建立共享秘密的陈述，模型、密码假设和运行条件随映射保存。潜在勘误两项的范围与文件散列见首批回执。[表 2](https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.203.pdf#page=48) · [§3.3 随机性要求](https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.203.pdf#page=25) · [出版页摘要及更新](https://csrc.nist.gov/pubs/fips/203/final) · [首批回执](m0-first-batch.md)

## FIPS 186 范围的传统签名族，3/3

| 签名族 | 正文范围 | 核对意见 |
| --- | --- | --- |
| RSA | FIPS 186 采用 RFC 8017 中的 RSA 签名 | 延用首批核对结论，三种签名族共同引用同段原文 |
| ECDSA | FIPS 186 规定的 ECDSA 数字签名 | 接受在 CRQC 上运行 Shor 算法的条件及 M-QV-001 映射 |
| EdDSA | FIPS 186 采用 RFC 8032 中的 EdDSA 数字签名 | 接受相同模型下的来源陈述及有条件映射 |

§2.1.1 同时讨论后量子及基于哈希的签名；本组分母仅包含上表所列三个传统签名族。对具体曲线、软件实现、经典安全强度、政策适用对象与迁移期限，需要分别录入支持相应结论的原文。[NIST IR 8547 最终版 §2.1.1](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=10) · [版本历史](https://csrc.nist.gov/pubs/ir/8547/final)

## 复核与迁移

采集者为 Codex Agent `/root/collection`，独立复核者为 Codex Agent `/root/review`。2026-12-08T04:50:08Z 回读并接受四个新增对象的十二条主张。ML-KEM-512 与 ML-KEM-1024 每项分别核对 `parameters`、`rbg`、`assumption` 和 `qs` 四条主张，ECDSA 与 EdDSA 每项分别核对 `crqc` 和 `qv` 两条主张。各实体 YAML 保留完整主张 ID、复核身份、时间与证据。

扩展了 `fips203-parameter-sets` 的定位与复核范围。三种传统签名均引用同段落证据 `nist-ir8547-signatures`。精确范围及数值记录在以上两张清单。

入库后运行 `npm run validate` 通过。整库现有 7 个实体与 6 个证据记录，共 22 条主张，其中包括 6 条限定用途的风险映射。
