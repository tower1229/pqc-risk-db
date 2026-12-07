# INIT-001：仓库与 Agent 协作基础初始化

- 状态：完成
- 执行者：初始化主会话及独立的数据脚手架、来源政策、项目技能子任务；全部为 Agent。
- 更新：2026-12-07（Asia/Shanghai）
- 授权：用户要求按最新设计初始化 `tower1229/pqc-risk-db`，保存方案，准备可随项目问题迭代的 `AGENTS.md` 和必要项目技能。
- 起点：远程仓库为空，默认分支为 `master`。

## 已交付内容

1. 完整保存已确认的 v2.3 方案；新增来源政策、方法论、数据契约和工程决定。
2. 建立四类实体及证据的初版 Schema、YAML 录入模板、结构和引用校验、合成边界测试与只读 CI。
3. 建立根与数据/网页范围的 Agent 约定、5 个项目技能、任务/审核/经验模板和规则迭代流程。
4. 建立阶段与任务状态入口，以及下一项 M0-01 的具体接续要求。

## 实际验证

| 检查 | 实际结果 |
| --- | --- |
| 原方案与 `docs/PLAN.md` 字节比较 | 完全一致；SHA-256 为 `956fe0d85065ca02dfbf9c9b337ebaeafedaa3c2cc16d6cf91951ec823f636ec`。 |
| `npm ci --ignore-scripts` | 锁文件安装成功。 |
| `npm run validate` | 通过；0 records、0 claims，程序明确提示不满足 M0。 |
| `npm test` | 18 项通过，0 失败；全部是软件行为测试。 |
| `npm run check:repo` | 相对文件链接、5 个项目技能 frontmatter 与 UI 元数据通过。 |
| 5 个技能的 `quick_validate.py` | 全部通过。 |
| 独立代码审查 | 发现并修复明确证据链、固定参数和显式冲突的约束缺口；见 [L-002](../lessons/L-002-validation-boundaries.md)。 |
| 独立技能试用 | 对 `pqc-review-evidence` 执行一次只读审核任务，保留来源边界和未知状态；见 [检查记录](../reviews/skill-initialization.md)。 |

远程初始化提交为 [5f11b48](https://github.com/tower1229/pqc-risk-db/commit/5f11b48d3613645d448566fa2158c7e8fb2e3ab435739b128062afa135b2f90b)。回读 Git tree 后，56 个文件的路径、字节数和 Git blob 内容哈希均与本地验收版本一致；方案全文也完成远程字节比较。

首次 [GitHub Actions 运行](https://github.com/tower1229/pqc-risk-db/actions/runs/47838523152) 已完成且为 `success`；安装依赖与 `Validate data, behavior, and repository guidance` 步骤均成功。该记录针对这一提交；后续状态以各提交对应运行结果为准。

## 交付边界

正式审核数据为空；当前初始化未执行真实文献采集、算法实验、查询引擎开发、发布构建、网页开发或 E2E。本次不完成 M0，也不发布稳定数据包。

代码/文档与整理数据的具体许可证仍由项目负责人决定。现阶段不增加开放许可承诺，见 [许可证状态](../../LICENSE_POLICY.md)。

## 接续

初始化交付后，接续 [M0-01](M0-01.md)。规则的实际使用效果随该任务复核；文字存在不能代替后续行为验证。M0-01 尚未分派执行者，本轮初始化结束不表示该任务已在后台启动。
