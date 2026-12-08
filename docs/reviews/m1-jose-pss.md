# JOSE 的三个 RSASSA-PSS 签名标识

2026-12-08。采集者为 Codex Agent `/root/collection`，独立复核者为 Codex Agent `/root/audit`。本批分母为 IANA 的 JSON Web Signature and Encryption Algorithms 表中由 RFC 7518 §3.5 定义的三行。读取 IANA HTML 和官方 CSV，按原值同时定位 Algorithm Usage Location(s)、JOSE Implementation Requirements 与 Reference。

| 名称 | PSS 哈希 | MGF1 哈希 | 盐长度 | JOSE 注册状态 |
| --- | --- | --- | ---: | --- |
| PS256 | SHA-256 | SHA-256 | 32 字节 | Optional |
| PS384 | SHA-384 | SHA-384 | 48 字节 | Optional |
| PS512 | SHA-512 | SHA-512 | 64 字节 | Optional |

三者均位于 `alg`。RFC 7518 §3.5 以输出长度指定盐长，并要求所用 RSA 密钥至少 2048 比特。IANA 的 Optional 表示实现要求。注册表的 2026-11-16 更新日期属于整组注册表。[注册表](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms) · [CSV](https://www.iana.org/assignments/jose/web-signature-encryption-algorithms.csv) · [JOSE 参数定义](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.5)

## 身份和风险适用范围

RFC 8017 §8.1 将 RSASSA-PSS 定义为采用 RSA 签名与验证原语和 EMSA-PSS 编码的签名方案。NIST IR 8105 §1 表 1 在大规模量子计算机的条件下评价 RSA 签名家族。两份材料共同支持本库将该结论限定到 RSASSA-PSS 的签名性质；适用范围和依据随映射公开。JOSE 的三条注册记录引用这一通用目标。给定其中一个标识，可以得到哈希、MGF1、盐长度和密钥下限。实际 RSA 模长、实现是否满足这些要求或某项机构政策是否适用，还需针对相应密钥和部署另行查证。[RFC 8017 §8.1](https://www.rfc-editor.org/rfc/rfc8017.html#section-8.1) · [NIST IR 8105 §1 表 1](https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf#page=7)

## 版本与勘误

- RFC 7518 §3.5 原始引用 RFC 3447；RFC 8017 已取代 RFC 3447。复核时保留 JOSE 的原引用，并对照后继版本的通用签名定义。[RFC 3447 状态](https://www.rfc-editor.org/info/rfc3447/)
- RFC 7518 的更新 RFC 9864 在 §6.1 专门讨论 RSA 签名标识可以使用不同位数的密钥，明确提及 PS*。该文记录了对统一术语的不同看法，未提出新的 RSA 签名注册值。三项 JOSE 参数绑定仍以注册表引用的 §3.5 为据。[RFC 7518 状态](https://www.rfc-editor.org/info/rfc7518/) · [RFC 9864 §6.1](https://www.rfc-editor.org/rfc/rfc9864.html#section-6.1)
- 在 RFC Editor 官方勘误快照中按 doc-id 精确筛选 RFC7518，本次取得 6612、8526、8568、8747 四条。逐条检查定位与更正文，未发现修订 §3.5 三项 PSS 定义。快照 SHA-256 为 `a5dbf34d56faec3f783647d22fe0589d66d82b4fcc5f27ec4f85220b88fce4c0`；后续复核需重取当前版本。[RFC Editor 勘误数据](https://www.rfc-editor.org/errata.json)
- 对通用对象另核 RFC 8017 已确认勘误 5111。该项把附录 A.2.3 的对象类型校正为签名方案，与 §8.1 的构造定义一致。勘误 5235 修订 §8.1.1 错误名称的标点。[RFC 8017 勘误](https://www.rfc-editor.org/info/rfc8017/)

## 入库结果

复核通过 3 个 JOSE 注册实体、1 个通用 RSASSA-PSS 方案、6 份证据以及 15 条主张。其中 14 条转述来源，1 条为本库依据 M-QV-001 生成的风险映射。通用方案单列该映射，三项注册实体均保留对它的引用、注册状态和实际公钥模数位长缺口。

复核时按 FIPS 180-4 §1 图 1 的摘要位数逐行换算盐长，核验所有参数同时出现在对应主张的作用域中。经修订，三项实体均以 `minimum_rsa_modulus_length` 表达可检索的规范下限，并绑定相应密钥要求主张。RFC 7518 §6.3.1.1 说明 JWK 的 `n` 是实际公钥模数；若要判定某把密钥是否满足该下限，需要取得实际模数。复核数据未包含部署样本。[FIPS 180-4 §1 图 1](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf#page=8) · [RFC 7518 §6.3.1.1](https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3.1.1)

验收时 `npm run check` 通过 26 项测试及数据、仓库检查。三个原始标识在命名空间 `iana.jose.alg` 均命中对应记录；两次独立导出的 JSON 逐字节一致，包含 26 个实体、20 份证据与 131 条主张。
