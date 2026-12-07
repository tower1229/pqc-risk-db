# 数据契约草案 0.1.0

日期：2026-12-07。依据：[实施方案 v2.3](PLAN.md)、[方法论](../METHODOLOGY.md)、[来源政策](../SOURCE_POLICY.md)。

这是供 M0 首批文献条目检验的结构草案。目前没有正式数据、参数查询引擎或发布器。Schema 和软件测试通过，仅表示已实现的格式与引用约束通过；不能说明原文支持某个主张，也不能说明 M0 已完成。

## 运行与文件约定

使用 Node.js 24 和锁定的 npm 依赖：

```bash
npm ci --ignore-scripts
npm run validate
npm test
npm run check
```

`validate` 递归读取 `data/candidates/` 和 `data/reviewed/` 中的 `.yaml`、`.yml`。一文件一个文档、一个实体或一条证据。两个目录都必须存在。除 `README.md`、`AGENTS.md`、`.gitkeep` 外，数据目录中的其他格式会报错，防止未被校验的数据混入仓库。YAML 重复键、多文档、自定义标签、符号链接和超过 2 MiB 的单记录会报错。

维护源是 YAML；Schema 使用 [JSON Schema 2020-12](https://json-schema.org/draft/2020-12)。Schema 的 URN 仅是本地解析标识，校验不通过网络下载 Schema。JSON/CSV 是后续构建产物，不在维护目录手工编辑。

| 文件 | 职责 |
| --- | --- |
| [common.schema.json](../schemas/common.schema.json) | 身份、日期、审核记录、作用域、主张和受控条件定义 |
| [entity.schema.json](../schemas/entity.schema.json) | 四类实体、信息区块和分类视图 |
| [evidence.schema.json](../schemas/evidence.schema.json) | 来源、定位、日期、许可与审核元数据 |
| [entity.yaml](../templates/entity.yaml) | 尚未评估的候选方案录入起点 |
| [evidence.yaml](../templates/evidence.yaml) | 必须替换的证据录入占位模板 |

三个 Schema 都拒绝未知字段。扩展字段时同时修改 Schema、相关文档和必要的反例测试，不能在数据中私下增加同义字段。

## 身份、文件状态与证据

每个文档都有 `schema_version: "0.1.0"`、`record_type` 和全库唯一的 `id`。ID 使用小写字母/数字及中间的 `-`、`_`、`.`，首次发布后保持稳定；名称变化不自动更换 ID。`claim_id` 在全库唯一。

| 字段 | 含义与约束 |
| --- | --- |
| `record_type` | `entity` 或 `evidence` |
| `review_status` | `candidate`、`reviewed`、`needs_review`、`withdrawn` |
| `reviewed_at` | 最近成功核对的 RFC 3339 时间；尚未核对为 `null` |
| `specification_status` | `unknown`、`draft`、`final`、`deprecated`、`withdrawn`、`not_applicable`；描述来源规范成熟度，与本库审核状态独立 |
| `gaps` | 明确的缺口或待核对事项；不能据此默认补值 |

`data/reviewed/` 只接受 `review_status: reviewed`。已审核实体中的每项主张也必须为 `reviewed`，全部引用必须指向已审核目录中的相应记录。`candidates/` 可保留候选、待复核和撤回记录；已通过审核的记录应迁入 `reviewed/`。撤回和重新复核过程由 Git 历史保留，后续发布器必须只选择已审核内容。

`reviewed` 文档和主张均要求真实的 `review` 记录：

```yaml
reviewed_at: "实际成功核对时间，RFC 3339"
review:
  collected_by: "实际采集者或 agent 身份/会话标识"
  reviewed_by: "实际复核者或 agent 身份/会话标识"
  independence: independent # 或 same_actor_second_pass
  scope: "实际核对了什么，哪些内容不在本轮核对范围"
  notes: "核对发现、条件与结果"
```

这是说明片段，时间占位符不可直接入库。同一身份不得写 `independent`；同一 agent 的独立第二遍阅读使用 `same_actor_second_pass` 并如实记录。校验器仅核对字段与身份标记一致，不能证明审核真实发生或两个身份实际独立。不得为了通过校验编造审核者。

证据另外要求 `publisher`、`title`、HTTP(S) 原始 `url`、`document_id`、`document_version`、`locator`、`accessed_at`、`license_note`。未知文档编号或版本用 `null`，并在 `gaps` 说明。`source_published_at`、`source_updated_at` 支持 `YYYY`、`YYYY-Qn`、`YYYY-MM`、`YYYY-MM-DD`，保留来源精度；完整日期会校验真实日历日期。

可选字段 `archive_url`、`content_sha256`、`excerpt` 用于必要的复核辅助；Schema 的摘录长度上限不是转载授权，应遵守原文许可和来源政策。一次成功访问不等于完成文献核对。

## 四类实体

实体通用必填项还包括 `entity_type`、`name`、`identifiers`、`claims`、`dataset_classification`。候选条目的前两种列表可以为空；已审核实体至少需要一项已审核主张。

| `entity_type` | 附加结构 | 边界 |
| --- | --- | --- |
| `scheme` | `parameter_set_fixed`；可选 `parameters`、`parameter_requirements`、`parameter_rules` | 固定参数集也是方案；`true` 不代表所有用途、上下文或运行前提已齐全；`null` 表示尚不清楚是否固定 |
| `configuration` | `scheme_ref`、非空 `parameters`、`parameter_set_fixed: true` | 来源明确的具名配置；不能与所指方案的已固定参数冲突 |
| `composite_profile` | 非空 `components`、`profile_constraints` | 每组件保存 `role`、`entity_ref`、`conditions`、`claim_ids`；结构存在不表示已完成组合安全分析 |
| `registry_mapping` | 非空 `identifiers`、`registry`、`targets` | `registry` 保存 `name`、`original_status`、`claim_ids`；每目标保存 `entity_ref`、`claim_ids`；自身分类固定为 `not_applicable/null`，应查询实际目标及条件 |

`identifiers[]` 使用 `namespace`、原样 `value` 和支持这一绑定的 `claim_ids`。不同实体可共享存在歧义的原始名称；当前校验器不把这种情况强行当作唯一匹配。标识解析、歧义返回和参数绑定是后续查询契约，不由此脚手架推导。

`synonyms` 只放语义同义名称；`search_keywords` 仅作导航。底层关联 `underlying_primitives[]` 使用 `entity_ref` 和 `claim_ids`，不传播风险。

## 主张与作用域

每条 `claims[]` 包含 `claim_id`、`statement`、`basis`、`evidence_ids`、`scope`、`review_status`、`reviewed_at`。已审核主张和任何分类映射至少引用一条存在的证据。`claim_changed_at` 可记录主张本身变更时间，不以来源访问时间代替。

`scope` 只记录可定位到来源的适用范围，可包含：

- `usages`：具体用途。
- `security_properties`：所评价的密码性质。
- `parameters`：有明确来源的已知参数及单位。
- `attack_model`：攻击模型。
- `lifecycle_stages`：新建保护、历史验证等阶段。
- `conditions`：来源的其他适用条件或限制。

`source_statement` 是来源陈述，不附本库映射规则。`classification_mapping` 另外必须有 `source_claim_ids`、`rule_id`、`methodology_version: "0.1.0"`、`risk_level`、`rationale`，并在 `scope.security_properties` 明确性质。目前接受的方法论规则为 `M-WEAK-001`、`M-QV-001`、`M-QS-001`；规则与三级标签必须一致。这些映射前提由文献复核确认，校验器不会读原文来代做判断。

`source_claim_ids` 必须引用本实体内的 `source_statement`，不能引用映射自身或其他分类映射。已审核映射所依赖的来源主张也必须已审核。这样保留“原文主张 → 本库映射 → 展示分类”的明确链路；一个存在的证据 URL 本身不能取代来源主张。Schema 无法判断引用的来源主张在语义上是否真正支持映射，仍需文献核对。

同一实体内部的 `claim_ids` 只能引用该实体自己的主张；实际实体关系使用 `entity_ref`、`scheme_ref` 或 `target_ref`，避免悄悄把另一个实体的结论挪到本对象上。证据可以跨实体复用，但每条主张仍需单独核对其具体适用性。

### 分类是带作用域的视图

当前草案每个实体提供一个 `dataset_classification` 视图，包含 `risk_level`、`assessment_status`、`claim_ids`、`scope`、`missing_information`，可另加 `rationale`。

- `assessed` 必须有三级标签之一、至少一项分类映射主张、非空的安全性质以及空的 `missing_information`；每项被引用映射的标签和完整 `scope` 必须与视图一致。
- `needs_parameters`、`needs_context` 必须解释所缺信息；这两种状态及 `unassessed`、`disputed`、`not_applicable` 的 `risk_level` 都是 `null`。
- 数组条件目前按存储顺序比较，字段对象顺序不影响比较；不要把有不同范围的结论塞进同一个视图。
- 映射作用域中明确给出的参数不能与实体已固定参数矛盾；未重复填写的固定参数仍由实体身份绑定，不由此补造其他条件。完全相同作用域中同时存在已审核的 `quantum-safe` 与 `quantum-vulnerable` 映射时，不接受 `assessed`；必须保留争议。这是有限的显式矛盾检查，不是通用语义冲突识别。

**一个用途中的 `weak` 不代表该实体所有用途都为 `weak`。** 候选与已审核主张可同时记录不同用途；首批样本若需要多个分类视图，应先扩展此契约与消费契约，不得删除作用域来迁就当前单视图结构。记录已知量子事实但尚不能形成完整分类时，将事实留在来源主张与密码评估区，分类保留明确缺口。

## 三个信息区块与扩展关系

`cryptographic_analysis[]` 每项以 `security_property` 划分，要求 `classical_status`、`quantum_status`、`claim_ids`；可带攻击模型、条件和来源明确提供的数值。`classical_status` 为 `known_weakness/no_known_attack/unknown`；`quantum_status` 为 `known_vulnerability/assessed_resistant/reduced_margin/unknown`。`quantum_security_bits` 可为 `null` 或正数，不能以 `0` 代替脆弱；`nist_security_category` 可为 `null` 或 1–5，两者不会互相换算。

`institutional_stances[]` 保存 `institution`、`document_version`、`scope`、`original_status`、`claim_ids`，可带 `stance_date`、`applies_from`、`applies_until`。机构地位或注册表状态不会自动转成密码学结论。

`operational_assumptions[]` 记录 `statement`、`violation_effect` 和 `claim_ids`；`hndl` 记录显式 `status`、`conditions`、`claim_ids`；`migration_candidates[]` 记录 `target_ref`、`usages`、`limitations`、`claim_ids`。这些字段仅整理来源，不检查真实部署或推导整改优先级。

## 参数与条件的当前实现边界

`parameters` 使用参数名到 `{ value, unit? }` 的映射。`value` 是字符串、数字或布尔值；无单位可省略或写 `null`。`parameter_requirements[]` 声明 `name`、`type`、`unit`、`required`、`claim_ids`，其中类型仅允许 `string/number/integer/boolean`。

`parameter_rules[]` 保存 `rule_id`、非空 `all_of` 条件数组和 `claim_ids`。条件为 `parameter`、`operator`、`value`、可选 `unit`。操作符只支持 `eq/ne/lt/lte/gt/gte/in`；不允许任意脚本，比较运算要求数字，`in` 要求非空列表。条件引用的参数必须已声明，其类型和单位必须匹配。

这里**尚未实现条件求值**，不能拿此结构对外宣称“已实现参数化风险查询”。当前没有规则输出/冲突合并/未知传播引擎，也没有来源语义等价判断、单位换算、周期时间线计算、协议组合评价或混合构造安全推导。必要参数缺失不会由校验器填入默认值。

## 校验覆盖与下一步

已实现：Schema 编译；未知字段/枚举/日期格式；文档和主张 ID 唯一性；主张、证据及实体引用；来源主张到分类映射的显式依赖；已审核依赖隔离；审核元数据一致性；有作用域的分类映射；固定参数冲突；完全相同作用域的显式量子结论冲突；已声明参数类型与单位；条件结构；明显合成夹具和占位来源不得进入正式数据目录。参数名称按业务数据处理，即使与 `claim_ids` 等系统字段同名，也不解释为引用。

尚待 M0 样本推进：来源原文实际核对；标识身份和绑定语义；适用条件完整性；来源冲突的正确建模；参数条件求值与查询返回。M2 再完成构建产物、包内引用、版本与导出一致性。

[测试目录](../tests/data-validation/README.md) 中的所有记录都用 `FIXTURE` 明确标记，只用于软件行为测试，不构成数据集内容、真实文献核对或任何密码安全结论。
