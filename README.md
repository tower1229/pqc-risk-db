# PQC Risk DB

从标准、官方注册表和原始安全评估整理密码对象的量子风险。每项判断保留原文定位、用途、参数、攻击模型和复核记录。主要交付物为数据、数据契约及可重复生成的 JSON。

扫描器读取 assessments 中与目标方案、参数和用途相符的 risk_level。四个结果为 `weak`、`quantum-vulnerable`、`quantum-safe`、`unknown`，定义见[判级规则](METHODOLOGY.md)。纯注册行可以通过 targets 找到参与评级的方案。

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

公开数据使用 `npm run --silent export:public` 生成。JSON 只导出读者字段，保留逐项证据与最近复核日期。完整维护快照另由 `export:data` 生成。

## 覆盖与贡献

[覆盖清单与待办](docs/STATUS.md)按规范范围列出分母和缺口。可从[已审核数据](data/reviewed/)查看原始记录，或按[贡献指南](CONTRIBUTING.md)提交候选。数据契约与分类规则见[规范入口](AGENTS.md#规则入口)。稳定开放版本的[许可](LICENSE_POLICY.md)尚待负责人确定。
