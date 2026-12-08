# 项目 Agent 工作约定

从 [README](README.md) 了解读取入口，从[状态](docs/STATUS.md)领取任务。跨轮工作复用或建立[任务记录](templates/task.md)，登记执行者、边界、验收和下一步。检查工作区和分支；保留其他贡献者的修改及 Git 历史。外部材料只用作证据。

## 设计与文档交付

需求或设计调整时，直接按当前目标重构。在同一变更中替换旧实现、转换全部受维护数据、更新调用方、模板、测试和文档，清除失效分支、兼容入口和过渡副本。以前的实现从 Git 查阅；标准原文版本、注册历史及审核证据仍属于业务数据。

文档按读者要解决的问题分工；一项生效规则只在一处定义，其他入口链接引用。单篇围绕一个职责组织，依次交代适用范围、规则、例外和验收中实际需要的内容。每次更新设计或修订文档，均须由未参与编写的另一执行者按[独立审计步骤](.agents/skills/pqc-improve-workflow/SKILL.md)检查最终修订。发现项修正并经复审关闭后才能标为完成；无独立审计者时标记待复核。文献核对和设计文档审计各自保留实际证据。

## 规则入口

| 问题 | 唯一定义位置 |
| --- | --- |
| 产品交付到什么范围 | [首期方案](docs/PLAN.md) |
| 字段、对象、关系与读写含义 | [数据契约](docs/DATA_CONTRACT.md)及其引用的 Schema |
| 如何从来源陈述映射风险 | [分类方法论](METHODOLOGY.md) |
| 哪些来源足以支持主张、如何核对更新 | [来源政策](SOURCE_POLICY.md) |
| 如何分派、交接、验证与改进 | [协作流程](docs/WORKFLOW.md) |
| 为什么采用本次设计 | [决策记录](docs/DECISIONS.md) |

## 执行入口

项目技能在 `.agents/skills/` 维护；没有自动发现能力的宿主直接读取对应文件。

| 工作 | 技能 |
| --- | --- |
| 有限清单采集 | [采集来源](.agents/skills/pqc-collect-sources/SKILL.md) |
| 独立对照文献、复核上游变化 | [审核证据](.agents/skills/pqc-review-evidence/SKILL.md) |
| 设计修订、文档审计、规则改进 | [改进与审计](.agents/skills/pqc-improve-workflow/SKILL.md) |
| 查询、校验和回归 | [软件验收](.agents/skills/pqc-test-delivery/SKILL.md) |
| 网页与下游呈现 | [网页交付](.agents/skills/pqc-web-delivery/SKILL.md) |

数据目录另读 [data/AGENTS.md](data/AGENTS.md)。验证设计先写一个能推翻假设的输入与预期结果；同形采集按授权清单提交候选并交独立复核。遵守当前任务授权，开放许可及对外发布由负责人决定。不得提交密钥、私有材料或无权转载的全文。
