# 数据目录操作

继承[项目约定](../AGENTS.md)。进入本目录先按任务查看[身份判定与数据契约](../docs/DATA_CONTRACT.md)、[来源核对与更新](../SOURCE_POLICY.md)和[风险映射](../METHODOLOGY.md)。

新采集写入 `candidates/`，正式数据只从 `reviewed/` 构建。复核通过后将记录和依赖移入正式目录，移除同 ID 的候选副本。保留原文定位及[审核回执](../templates/review.md)，运行 `npm run validate`。真实来源暴露出契约缺口时，提交能改变读取结果的最小反例。
