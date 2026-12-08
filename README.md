# PQC Risk DB

从标准、官方注册表和原始安全评估整理密码对象的量子风险。每项判断保留原文定位、用途、参数、攻击模型和复核记录。主要交付物为数据、数据契约及可重复生成的 JSON。

首次接手的 Agent 从 [AGENTS.md](AGENTS.md) 和[接续队列](docs/STATUS.md) 开始。任务 ID 与角色已足够定位资料、产出路径、检查命令和下一位接手者。

## 读取数据

使用 Node.js 24，在仓库根目录执行：

```sh
npm ci --ignore-scripts
npm run check
npm run --silent lookup -- ML-KEM-768
npm run --silent lookup -- --view risk rsa-signature-fips186
npm run --silent lookup -- --view policy rsa-signature-fips186
npm run --silent lookup -- EdDSA iana.jose.alg
npm run --silent lookup -- PS256 iana.jose.alg
npm run --silent lookup -- '0x13,0x01' iana.tls-cipher-suites
npm run --silent export:data > /tmp/pqc-risk-db.json
```

默认查询返回匹配的完整实体和证据。对于同一个 RSA 签名对象，`--view risk` 用于查看 CRQC 假设下的安全评估，`--view policy` 用于查看机构、过渡阶段、适用对象与原文。以 TLS 套件为例，注册行能确定名称和代码点，规范能确定记录保护与 HKDF 散列；判断某次连接的密钥建立风险还需握手信息。实体中的 `assessments` 给出各作用域的分类或缺口，`claim_ids` 可以追到具体陈述与文献位置。快照中的 `evidence_usage` 可以从发生变化的文献反查主张。

查询 `PS256` 时，匹配项给出 SHA-256、MGF1、32 字节盐长和 RSA 密钥的规范下限。实际密钥模长须从密钥读取。直接关联的 RSASSA-PSS 方案出现在 `linked_entities`，可沿其主张查看签名真实性的量子风险及攻击前提。

## 当前范围

当前覆盖 FIPS 203 的三个 ML-KEM 参数集、FIPS 204 的三个 ML-DSA 参数集、FIPS 205 的十二个 SLH-DSA 参数集、RFC 7518 §3.5 的三个 JOSE 签名标识及其通用方案、RFC 9864 修订或新增的三个 JOSE EdDSA 标识，以及一个 TLS 1.3 注册项。NIST IR 8547 中 RSA、ECDSA 和 EdDSA 三个传统签名族同时具备量子风险与机构迁移资料。各批的分母、未覆盖项与下一批范围见[项目状态](docs/STATUS.md)，逐项来源见[已审核数据](data/reviewed/)和[签名复核回执](docs/reviews/m1-signature-transition.md)。

| 读取入口 | 内容 |
| --- | --- |
| [实施方案](docs/PLAN.md) | 数据覆盖、更新、开放发布与验收 |
| [数据契约](docs/DATA_CONTRACT.md) | YAML、实体与证据、按作用域导出的分类、缺口与迁移 |
| [来源政策](SOURCE_POLICY.md) · [方法论](METHODOLOGY.md) | 权威来源适用范围、独立复核和映射规则 |
| [贡献指南](CONTRIBUTING.md) · [Agent 入口](AGENTS.md) | 采集、复核、测试和接续工作 |
| [许可状态](LICENSE_POLICY.md) | 代码和整理数据的开放授权尚待负责人确定，第三方材料保留其原有条件 |

公开标签为 weak、quantum-vulnerable 和 quantum-safe，其含义随主张的作用域返回。缺参数、缺上下文、证据不足或来源争议保留空标签。仓库当前提供已审核数据及本地构建，尚未发布带开放许可的稳定版本。
