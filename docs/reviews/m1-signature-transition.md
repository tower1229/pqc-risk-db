# 签名迁移与后量子签名参数集文献复核

2026-12-08。采集者为 Codex Agent `/root/policy`（机构政策）与 `/root/signatures`（签名参数集），复核者为 Codex Agent `/root/audit`。复核者打开原文、核对表格和脚注，检查候选 YAML 与已有主张的引用。以下为本次实际核对的范围。

## 三个传统签名族

| 文献范围 | 整理结论 | 证据与边界 |
| --- | --- | --- |
| NIST IR 8547 §4.1.1 表 2 | RSA、ECDSA 两行的参数条件为至少 112 比特经典安全强度，EdDSA 为至少 128 比特。三个签名族的通常日程皆为 2030 年后弃用、2035 年后禁用。 | 两个阶段分别以 2031–2035 年、2036 年起表示，保留表中原文和年份精度。强度指参数实现的经典安全强度。限定在 NIST 标准与指南下。[表 2](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=22) |
| 同文 §4.1、附录 A | 弃用意味着数据所有者须检查风险，决定是否继续使用。禁用针对施加保护的用途。术语 legacy use 允许表达处理既有受保护资料，其中包括历史签名验证。 | 表 2 的三行均未列出对 2035 年后历史验签的单独授权。查询新签名阶段时保留此边界，具体历史验证情形仍需对应制度依据。[状态定义](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=21) · [术语](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=32) |
| EO 14412 §4(b) | 命令指示 OMB 发布指南，要求机构将高价值资产及高影响系统的数字签名迁至 PQC，期限为 2031-12-31。 | 核对 §4(b)(i)–(iii) 与签名日期。命令将密钥建立列于另一项，日期为 2030-12-31。OMB 实施备忘录排除国家安全系统。[EO 正文](https://www.govinfo.gov/content/pkg/FR-2026-06-25/pdf/2026-12909.pdf#page=2) |
| OMB M-26-15 §3.D 第四阶段 | 备忘录要求机构制定分阶段计划，2031 年签名阶段以 should migrate 描述高价值资产、高影响系统、含高度敏感数据系统及机构认定特别易受 CRQC 攻击的系统。 | 分别保留阶段年份、用语和对象。EO 的日级日期仅用于其明列的资产类别。[备忘录及第四阶段](https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf#page=5) |

本轮将适用生命周期写进新增 NIST 主张及机构立场，补上 OMB 的原文用语，并回查三个实体原有的量子判断。政策资料仅产生来源主张与机构立场。

## 参数集的身份与编码

| FIPS 204 §4 参数集 | 公钥 / 签名（字节） | 类别与密钥生成条件 |
| --- | --- | --- |
| ML-DSA-44 | 1312 / 2420 | 获准 RBG 强度至少 192 比特时为类别 2；达到 128 但低于 192 比特时为类别 1 |
| ML-DSA-65 | 1952 / 3309 | 类别 3，获准 RBG 强度至少 192 比特 |
| ML-DSA-87 | 2592 / 4627 | 类别 5，获准 RBG 强度至少 256 比特 |

逐条对照 FIPS 204 §3.6.1、§4 的表 1、表 2 及 IR 8547 §4.1.1 表 3 脚注 2。ML-DSA-44 的两种类别分别保存其适用条件。[FIPS 204](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf#page=26) · [IR 8547 表 3](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=23)

| FIPS 205 §11 表 2 后缀 | 适用系列 | 公钥（字节） | s / f 签名（字节） | 类别 |
| --- | --- | ---: | ---: | ---: |
| 128s、128f | SHA2、SHAKE | 32 | 7856 / 17088 | 1 |
| 192s、192f | SHA2、SHAKE | 48 | 16224 / 35664 | 3 |
| 256s、256f | SHA2、SHAKE | 64 | 29792 / 49856 | 5 |

逐个核对 12 个全名、尺寸与安全类别。SLH-DSA 的类别声明以选择消息攻击下的存在性不可伪造为性质，每个密钥对最多签署 2^64 条消息。§3.1 将密钥生成的获准 RBG 最低强度与参数 n 联系；这三个组分别为 128、192、256 比特。[FIPS 205 §11](https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.205.pdf#page=53) · [§3.1](https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.205.pdf#page=19)

本批的风险映射限直接使用纯签名接口的原始消息。两份标准对预哈希及应用层先取摘要的场景另有要求：维持对应安全强度时，所用获准哈希或 XOF 对碰撞和第二原像均须提供所列的经典安全强度。对具体的预哈希实例，仍需知道实际哈希及输出长度。[FIPS 204 §5.4](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf#page=29) · [FIPS 205 §10.2](https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.205.pdf#page=48)

## 勘误状态

复核者下载并解析 FIPS 204 官方潜在更新工作簿，SHA-256 为 `5bc93ce63bc647e6d1d456cb2d3a171426c15aca4a7a0e0edd40d08b7a34c793`。Sheet1 的第 16–27 行列出拟修订项。其中第 27 行涉及 §4 表 1 的重复次数与附录 C 表 3 的内部循环次数，整表未列 §4 表 2 中本批公钥、签名字节数的修订。本次查看 FIPS 205 官方出版页，其文档栏目未列单独勘误表。后续更新须重新核对这些入口。[FIPS 204 出版页](https://csrc.nist.gov/pubs/fips/204/final) · [潜在勘误工作簿](https://csrc.nist.gov/files/pubs/fips/204/final/docs/fips-204-potential-updates.xlsx) · [FIPS 205 出版页](https://csrc.nist.gov/pubs/fips/205/final)

## 入库与读取边界

- 15 个新签名参数集及其 4 份证据在 2026-12-08T05:00:47Z 完成逐条对照，共 79 条主张。修正了 FIPS 204 官方下载地址，并在 15 条预哈希主张的作用域保留应用层先取摘要的场景。各参数集另以 `needs_context` 标记计算预哈希强度所缺的输入，引用其预哈希来源主张；直接签署的评估可独立读取。
- 3 个传统签名族各新增 5 条政策或历史验证边界主张、4 项机构立场，共复核 4 个新的文献定位。2026-12-08T05:00:51Z 完成迁入，原有量子风险主张及其审核元数据均保持原值。
