# 数据目录操作

继承[项目约定](../AGENTS.md)。进入本目录先按任务查看[身份判定与数据契约](../docs/DATA_CONTRACT.md)、[来源核对与更新](../SOURCE_POLICY.md)和[风险映射](../METHODOLOGY.md)。

按[来源政策的采集与审核规则](../SOURCE_POLICY.md#4-从采集到审核)选择新记录或已有记录的送审路径。正式数据只从 `reviewed/` 构建。保留原文定位及[审核回执](../templates/review.md)，运行 `npm run validate`。真实来源暴露出契约缺口时，提交能改变读取结果的最小反例。
