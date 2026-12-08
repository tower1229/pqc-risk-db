# 数据契约 0.2.0

2026-12-08。适用于维护 YAML 和当前 JSON 快照。方法论版本为 0.1.0。字段全集、枚举与必填条件见 [common](../schemas/common.schema.json)、[entity](../schemas/entity.schema.json) 和 [evidence](../schemas/evidence.schema.json)。

## 记录与身份

一个 YAML 文档承载一个实体或一条证据，记录 ID 和主张 ID 在各自范围内全库唯一。实体有 scheme、configuration、composite_profile、registry_mapping 四类。对象可用带命名空间的标识绑定若干主张。搜索关键词仅作导航。同一名称、代码点可能对应多项，消费者应保留歧义。

scheme 的固定状态可为 true、false、null。configuration 有方案引用、非空固定参数。组合记录保留组件角色与条件。注册项保留原始状态及其出处，允许只录入有来源的注册行；targets 为空时必须有 gaps 说明哪些目标尚未收录。注册项本身只承载来源陈述。

## 主张、参数与证据

- `source_statement` 对应可定位的原文，`scope` 保存用途、性质、攻击模型、参数、阶段和条件。证据保存文档、版本、locator、成功访问及实际审核时间。不同章节或更新时间不同的材料可分别引用。
- 顶层 `parameters` 是供读取的值/单位。已审核实体的每项参数必须通过 `parameter_claim_ids` 引用本实体已审核的来源陈述，其中 `scope.parameters` 明确记录同名、同值、同单位的定义。多项参数可共用同一条主张。含义与出处的适用性由复核者判断。
- `classification_mapping` 使用本实体的 `source_claim_ids`、证据、规则、方法论版本、带性质的 scope、标签与理由。经典问题、量子风险、机构要求分别保留。具名配置、组件、注册推荐状态均不会自动传播分类。
- 原文发布日期和修订日期保留原有精度；成功访问、最近复核与本库结论变更分别记录。规范成熟度与本库审核状态独立。审核元数据保留实际采集者、复核者、独立性、核对范围和说明。
- 参数要求与声明式条件可整理类型、单位和运算符。当前读取按对象与标识匹配，条件以原范围返回；通用规则求值留到真实查询需要时实施。

## 分类视图

录入者只维护已核对的映射和需要明示的 `assessment_gaps[]`。每个缺口含 `scope`、`assessment_status`、原因列表 `missing_information` 和相关 `claim_ids`。导出时为每个实体生成 `assessments[]`：

1. 按完整作用域归组。用途、性质、阶段和条件列表采用集合语义，字符串逐字比较。自由文本同义、范围包含或部分交叠需人工复核。
2. 有同范围显式缺口时保留空标签和相关主张。缺口的 scope 应精确指明所阻断的问题。
3. 同范围相反的量子映射生成 disputed/null，并保留双方引用。已确定的经典标签可并列返回；不同用途分别呈现。
4. 一个对象缺少映射与显式缺口时导出 unassessed/null。未识别标识由查询层返回 unrecognized。

原始映射中的 risk_level 是本库按规则作出的判断；消费者应读取 assessments 判断其当前评估状态，并用 claim_ids 回溯原文。

## 校验、查询与导出

`npm run check` 检查数据结构、引用、测试和仓库指引。`npm run --silent export:data` 输出经校验的 reviewed 数据，包含 entities、evidence、schema_version、methodology_version 和 evidence_usage。evidence_usage 列出引用各证据的实体和主张，含通过 source_claim_ids 间接依赖的映射。每次构建使用固定排序，无运行时时间戳；同一输入可重复构建。

`npm run --silent lookup -- <名称或标识> [命名空间]` 返回 matched、ambiguous 或 unrecognized、实体记录及相关证据。名称/实体 ID/同义名忽略大小写，标识使用原值精确匹配，指定命名空间后仅在该空间匹配标识。仓库版本中生成的快照可供本地读取，正式开放发布的元数据和许可见 [计划](PLAN.md)。

## 从 0.1.0 迁移

0.1.0 没有正式数据版本。迁移已有工作草稿时更新 schema_version，取出手写 dataset_classification：保留其依赖的映射及完整作用域，将尚未解决的判断写入 assessment_gaps。复核参数的定义主张并填 parameter_claim_ids，完成现有检查后对照新生成的 assessments。历史提交保留原契约。
