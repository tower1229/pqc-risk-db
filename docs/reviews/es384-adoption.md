# 文献审核回执：JOSE ES384

- 候选数据及提交：封存 A `e5b932024016227e77dc2f84c1b07633f34a9513d905d2ca3a084460b657c561`，封存 B `5ab15f2a0c5b10976293e8bdd0d6ef069ba406387c8111fd8ad05a4ae57efdca`。正式记录以 B 为底稿，并按裁定加入下列修正。
- 采集者：Grok 4.7（`grok-4.7-high`）子 Agent，A 与 B 各一名。采用底稿来自 B。
- 复核者：裁定者 C，调度模型 `claude-opus-5-5-high`。裁定正文自称为 Codex Agent。整合者在 2026-12-08T11:32:35Z 重开 jose.xml、RFC 7518 与 RFC 9864 后写入正式记录。
- 复核时间：2026-12-08T11:32:35Z
- 独立性：采集与文献裁定由不同子 Agent 完成。整合者没有担任采集者。最终差异另由未参与编写的审计者复查。
- 审核范围：`jose-es384-registration`、`jose-es384-implementation-requirement`、`jose-es384-binding`、`jose-es384-signature-encoding`、`jose-es384-fully-specified`。未把 FIPS 186-4 与 186-5 的 ECDSA 算法逐条比对，也不收录安全位数。

盲采差异以 [裁定](es384-blind-adjudication.md) 为准。下表只记录入库时相对 B 的修正，这些修正不能倒算成两位采集者最初就一致。

| 主张/字段 | 原文与定位 | 适用范围/条件 | 核对意见 | 处理 |
| --- | --- | --- | --- | --- |
| `jose-es384-registration` | jose.xml，ES384，`date="2015-01-23"`，`updated="2015-01-30"` | JOSE `alg` | 值、说明和用途与 XML 一致。说明不是别名。 | 接受 |
| `jose-es384-implementation-requirement` | 同一行 `requirements` 为 Optional | JOSE 实现要求 | 与登记身份分开。 | 接受 |
| `iana-jose-es384` 日期 | [jose.xml](https://www.iana.org/assignments/jose/jose.xml) 中 ES384 `record` 的属性 `date="2015-01-23"`、`updated="2015-01-30"`。组日期是根下子元素 `<updated>2026-11-16</updated>` | 仅这一行 | A、B 都写了行日期未知，与 XML 不符。 | 退回该项；入库时写入行日期 |
| `jose-es384-binding` | RFC 7518 §3.4 定义段、alg 表、[DSS]=FIPS PUB 186-4（2013 年 7 月） | P-384 与 SHA-384 | `targets` 只引用本主张。 | 接受 |
| `jose-es384-signature-encoding` | RFC 7518 §3.4：R 与 S 各 384 比特，签名 96 八位字节 | JWS 签名长度 | 这是标识的固定参数，不支持“指向 ECDSA 方案”这一关系。 | 接受；从 `targets` 移出，保留参数和运行条件 |
| `jose-es384-fully-specified` | RFC 9864 §2.1 括注 | RFC 7518 的 JOSE ECDSA 注册，举例是 COSE ES256 | 该段没有点名 ES384，复数陈述可以覆盖。 | 接受 |
| `jose-es384-cose-distinct` | RFC 9864 §4.2.2，COSE 值 -35 | COSE，不是 JOSE alg | A、B 都建了主张。COSE 状态变化会反查到本实体。 | 退回主张和证据；否定结论写入 `gaps` |

## 分类映射

本注册项没有分类映射。导出评估为 `not_applicable/null`。`ecdsa-signature-fips186` 的量子判断仍使用该方案自己的主张和条件。

## 上游修订（有来源变更时填写）

本次不是旧记录的版本迁移。隔离演练只在测试副本中把实现要求改写为 Deprecated：登记标识、`targets`、参数、风险视图和政策视图保持不变。正式数据仍为 Optional。

## 软件检查与结论

- 实际检查命令及结果：见任务收口时的 `npm run check`。查询回归覆盖 full、risk、policy 和 `evidence_usage`。
- 整体处理：可转入 reviewed。
- 遗留问题与后续动作：同类有限分派未通过，规则见 [L-007](../lessons/L-007-es384-dispatch.md)。`iana-jose-rs384` 的同类日期缺口另立任务。不扩采 ES256 或 ES512。

本回执只陈述文献与转录的核对，不表示本项目完成密码实验、攻击复现或安全证明。
