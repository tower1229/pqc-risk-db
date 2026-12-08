# C-01 文献复核 · JOSE 的 RS 系列

## RS256 首次试录

**裁定。** RS256 的登记、参数和关联方案可入库。首轮试录未通过放量门槛。两份候选对算法和密钥下限的回答一致，但用已有证据 ID 反查时会返回不同的 RS256 主张。暂停同类分派，修订规则后在新样本上复测。

2026-12-08 UTC，Codex Agent `/root/collect_a`、`/root/collect_b` 从同一基线 `69f709b` 分别在隔离工作区采集，A 的封存版本为 `1896a645`，B 为 `c24385ce`。Codex Agent `/root/c01_judge` 先独立打开规范和注册表，再读取两份封存 YAML 与交接。10:26 UTC 完成本轮内容核对。正式记录以 A 为底稿，补齐已存在证据的原文定位和审核范围。B 仅作对照。

## 两份候选与原文逐项对照

| 主张或字段（正式记录） | A 与 B 的实际差异 | 原文及裁定 |
| --- | --- | --- |
| `jose-rs256-registration`、`jose-rs256-implementation-requirement` | 两方都将登记与实现要求拆开。A 对登记同时引用 IANA 与 RFC 7518，B 只引用 IANA。两方对实现要求都只引用 IANA。 | IANA 的 RS256 行给出原值、`alg` 栏及实现要求 Recommended。RFC 7518 §3.3 给出其 JWS 签名用途。最终将注册主张限定为 IANA 登记的原值和字段，JWS 用途由 §3.3 的绑定主张解释，实现要求由 IANA 单独立证。IANA 2026-11-16 为注册表组更新时间。[IANA 登记表](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms) · [RFC 7518 §3.3](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.3) |
| `jose-rs256-settings`（B 的 `binding`） | A、B 均以 `iana.jose.alg` 的 RS256 直接匹配注册实体，使用同一通用目标 ID 与同一固定散列。RFC 证据 ID 的 RS 后缀粒度不同。 | §3.3 首段、标识表及签名和验签段明确规定 RSASSA-PKCS1-v1_5、SHA-256。其目标与基线中的 RSASSA-PSS 和 FIPS 186 范围 RSA 签名各有不同定义。新建一个共用方案。保留源主张、目标与参数之间的引用。[RFC 7518 §3.3](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.3) |
| `jose-rs256-key-requirement`（B 的 `minimum-modulus`） | 值、单位、作用域和违规后果一致。 | §3.3 第二段给出 2048 位下限；§6.3.1.1 解释 RSA 公钥模数 n 并举 2048 位例。限制只适用于本次 JWS 签名用法。[RFC 7518 §3.3](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.3) · [§6.3.1.1](https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3.1.1) |
| `jose-rs256-key-unknown`（B 的 `actual-modulus`） | 两方均保留 `needs_parameters/null` 及实际公钥模长缺口。A 用既有 `rfc9864-rsa-signing`；交接明确要求扩展其 PS* 核对范围，封存提交缺少对应的正式记录补丁。B 新增 `rfc9864-rs256-key-size`，其 locator 另有 §1 术语示例。 | §6.1 第一段直接讨论多种模长。保留既有证据 ID，扩充 locator 和审核范围，同时保留 PS*。实际密钥合规性取决于部署的公钥。§1 的算法术语示例不构成此缺口所需的额外前提。[RFC 9864 §1](https://www.rfc-editor.org/rfc/rfc9864.html#section-1) · [§6.1](https://www.rfc-editor.org/rfc/rfc9864.html#section-6.1) |
| `rsassa-pkcs1-v1-5-definition` | A 记录构造与散列选择，另指附录 A.2.4。B 在同一主张增加 §8.2 的经典安全猜想，并保留前提。 | §8.2 定义两项 RSA 原语和签名编码，附录列有不同散列。B 对猜想的表述有原文依据，但会在完整查询中额外返回经典判断。本次采纳 A 的构造主张，已足以确定身份和 RSA 族归属。[RFC 8017 §8.2](https://www.rfc-editor.org/rfc/rfc8017.html#section-8.2) · [A.2.4](https://www.rfc-editor.org/rfc/rfc8017.html#appendix-A.2.4) |
| `rsassa-pkcs1-v1-5-rsa-family-quantum`、`rsassa-pkcs1-v1-5-qv` | 双方在来源层级、模型、性质、目标及规则上等义，族级主张的 ID 后缀不同。 | NIST IR 8105 §1、表 1 评估 RSA 族的签名用途。RFC 8017 §8.2 支持方案归属。本库以 M-QV-001、方法论 0.1.0 映射到通用签名方案，前提是有足以对相应模数运行 Shor 算法的大规模量子计算机。该映射属于关联方案。[NIST IR 8105](https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf#page=7) · [RFC 8017 §8.2](https://www.rfc-editor.org/rfc/rfc8017.html#section-8.2) |

## 触发暂停的反例

输入为基线已有的 `evidence_usage["rfc9864-rsa-signing"]`。基线返回三个 PS 系列的实际模长主张。按封存 YAML 的 `evidence_ids` 对照导出实现，若分别采纳 A、B，各自会得到以下结果。两份候选本身未进入正式导出。

| 版本 | 原证据 ID 能找到的 RS256 主张 | 从 RS256 的实际模长缺口正向回溯 |
| --- | --- | --- |
| A | `jose-rs256-key-unknown` | 指向原有 RFC 9864 §6.1 记录；封存时该记录的已核范围只写 PS*。 |
| B | 无 | `jose-rs256-actual-modulus` 指向新证据，含 RFC 9864 §1、§6.1。 |
| 正式记录 | `jose-rs256-key-unknown` | 继续使用原证据 ID，已独立重新核对同版本同段中的 RS256 与 PS*，也能保留三个既有 PS 引用。 |

两个正向答案都把实际模长保留为未知，所据的核心原文也同为 §6.1。若该段更新，沿原证据 ID 处理上游变更的人会在 B 漏掉 RS256。另一个可见差异是按 RFC 7518 的证据反查登记主张，A 列入，B 仅从 IANA 可达。两处差异均涉及出处。适用任务门槛已触发，选择一份候选正式入库仅完成本行文献复核。

## 修订、勘误与实际检查

RFC 7518 原引 RFC 3447 §8.2，后继 RFC 8017 §8.2 保留同一构造。RFC 9864 §6.1 讨论 RS 系列密钥长度与术语分歧，并说明未登记新的 RSA 标识。RFC Editor 全量勘误快照的 SHA-256 为 `a5dbf34d56faec3f783647d22fe0589d66d82b4fcc5f27ec4f85220b88fce4c0`。RFC 7518 的 6612、8526、8568、8747 均未更改 §3.3 或 §6.3.1.1。RFC 8017 的 5154 更正 A.2.4 的 SHA-224 标识，另五项对本行主张无影响。RFC 3447 勘误 594 更正 §8.2.2 的验证变量，使用现行 RFC 8017 的 §8.2 构造。快照内没有 RFC 9864 勘误。[RFC 7518 出版记录](https://www.rfc-editor.org/info/rfc7518/) · [RFC 3447 §8.2](https://www.rfc-editor.org/rfc/rfc3447.html#section-8.2) · [RFC 8017](https://www.rfc-editor.org/info/rfc8017/) · [官方勘误快照入口](https://www.rfc-editor.org/api/v1/errata.json)

- A、B 的采集交接分别记录 `npm run validate` 通过，59/60 条记录、各 148 条主张。正式版本运行同一命令，59 条记录、148 条主张通过。
- 实跑 `npm run --silent lookup -- RS256 iana.jose.alg`，唯一直接命中为 `jose-rs256`，完整结果含实现要求、SHA-256、2048 bits 下限，以及唯一关联方案 `rsassa-pkcs1-v1-5`。
- 同一查询加 `--view risk` 返回注册项的 `needs_parameters/null` 与方案的 `assessed/quantum-vulnerable`。加 `--view policy` 返回注册项的空机构立场，没有关联方案的机构立场。
- 实跑 `npm run --silent export:data`，确认原有 RFC 9864 证据可反查三个 PS 主张和一个 RS256 主张。检查限于登记、文献主张与读取行为。


### §6.3.1.1 的既有定位

独立审计对照基线发现，两个候选及首次整理均把解释公钥模数 n 的 §6.3.1.1 重新并入 RS 证据。既有 `rfc7518-jose-ps` 的定位已含此段，后缀来自原 PS 批次。审计修正首先让两项含 n 的主张引用原 ID；修订后的来源规则进一步将 n 拆为独立主张。当前 RS 证据只覆盖 §3.3，RS 注册项使用 `rfc7518-jose-ps` 时仅引用 §6.3.1.1。最终反查结果见下表。[RFC 7518 §6.3.1.1](https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3.1.1)

## RS384 独立复测

**裁定。** RS384 单行通过文献复核。两位新采集者都修正了首轮拆分 RFC 9864 证据 ID 的问题，但对另一已有证据的反查仍产生不同的受影响主张，复测未通过整体分派门槛。

Codex Agent `/root/retest_a`（`a917225e`）及 `/root/retest_b`（`ff375ec7`）从同一盲测基线 `fd131e9` 独立采集，基线含修订后的来源规则。两位均未参加该次规则编写。Codex Agent `/root/c01_judge` 在收到两份封存版本前重开 IANA 的 RS384 行、RFC 7518 §3.3 与 RFC 9864 §6.1，收到交卷后再逐项对照 YAML 和交接。以下为 2026-12-08 10:31 UTC 的裁定。

| 对象 | A 与 B 的值、范围与来源 | 正式采用 |
| --- | --- | --- |
| 注册与绑定 | 两方一致。`iana.jose.alg` 原值 RS384，IANA 的 JOSE 实现要求为 Optional；JWS 签名和验签使用 RSASSA-PKCS1-v1_5、SHA-384。两方都把可独立修订的注册身份与实现要求合进单一主张。 | 采用 B 的注册行并拆出 `jose-rs384-implementation-requirement`。IANA 支持 `alg` 登记和状态。RFC 7518 的 JWS 用途列在绑定主张；`jose-rs384-binding` 独立支持目标和散列。组更新时间为 2026-11-16。[IANA 登记行](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms) · [RFC 7518 §3.3](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.3) |
| 密钥下限、实值缺口、模数出处 | 两方都记录 `minimum_rsa_modulus_length=2048 bits` 与 `needs_parameters/null`。A 将 JWK 的 n 单列为 `jose-rs384-jwk-modulus`，并把它和其他两项都引入缺口。B 的 `key-requirement` 解释按模长核对下限，`key-unknown` 同时解释从实际 RSA JWK 取得 n。 | 以 B 为底稿，将独立变化的三项事实分开建主张，第三项为 `jose-rs384-jwk-modulus`。§3.3 第二段给出下限；§6.3.1.1 解释 n；RFC 9864 §6.1 以两个长度说明不能从标识取得实值。对既有 RFC 9864 证据，两方均提交了定位扩展补丁，正确保留原核对人的范围，待独立复核后扩大。[RFC 7518 §6.3.1.1](https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3.1.1) · [RFC 9864 §6.1](https://www.rfc-editor.org/rfc/rfc9864.html#section-6.1) |
| 通用方案的来源主张 | 两方选择同一方案 ID 和签名用法。A 的 `definition` 写入构造与可选散列，另引 §9.2；B 在 §8.2 的构造主张中加入依赖求根困难及散列性质的经典安全猜想。后者会使完整查询多返回一项条件性判断。两方的 NIST 族级陈述及方案级 M-QV-001 的模型、性质、依赖和标签一致。 | 整合基线已有核过的 `rsassa-pkcs1-v1-5` 及其全部依赖。引用该目标，保留原审核记录。此次加入两份新正式记录，即注册实体和 IANA 行；共享 RFC 7518 §3.3 和 RFC 9864 §6.1 定位与审核范围均已扩展。[RFC 8017 §8.2](https://www.rfc-editor.org/rfc/rfc8017.html#section-8.2) · [RFC 8017 §9.2](https://www.rfc-editor.org/rfc/rfc8017.html#section-9.2) · [NIST IR 8105 §1 表 1](https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf#page=7) |

逐条读取两份封存 YAML 中的直接与映射依赖，按盲测基线已有证据 ID 比较反查。表中仅列新增主张，原有引用均保留。

| 盲测基线证据与旧引用数 | A 的反查增量 | B 的反查增量 | 整合后正式快照 |
| --- | --- | --- | --- |
| `rfc9864-rsa-signing`，3 | `jose-rs384-key-unknown` | 同 A | 5 项，含 PS 三行、RS256、RS384 的实际模长缺口。 |
| `rfc7518-jose-ps`，9 | `jose-rs384-jwk-modulus` | `jose-rs384-key-requirement`、`jose-rs384-key-unknown` | 11 项，九项 PS、`jose-rs256-jwk-modulus` 和 `jose-rs384-jwk-modulus`。 |
| `nist-ir8105-rsa-signatures`，2 | `rsassa-pkcs1-v1-5-rsa-family-quantum`、`rsassa-pkcs1-v1-5-qv` | 同 A | 4 项；RS256 已引入这两个共有方案主张，无重复增量。 |

反例为 RFC 7518 §6.3.1.1 的解释未来发生修订。A 的反查将 JWK 表示主张交给审核者，B 的反查将密钥下限与部署缺口主张交给审核者。两项表示方式均能追到正确章节，两个待审核清单不同。单行经复核、按修订规则拆分后可以采用。两份原提交的复测差异保留。

**勘误和软件。** A 已查 RFC 8017 共六项，如实报告 RFC 7518、RFC 9864 的单篇勘误页访问失败，留下两项待核。B 读取官方 JSON 总表；复核者在同一 UTC 日独立取得相同 SHA-256（见上文）并按文档核对。RFC 7518 四项均不改 §3.3 或 §6.3.1.1；RFC 9864 无条目；RFC 8017 六项均未改变这里的方案或散列选择。RFC 3447 的 594 属于 §8.2.2 验签变量。在 RS384 入库前已关闭 A 的来源缺口。[官方勘误总表](https://www.rfc-editor.org/api/v1/errata.json)

A 的 `npm run validate` 为 59 条记录、148 项主张；B 为 59 条、147 项。合入正式工作区后，独立执行同一命令，最终两行按独立事实整理后为 61 条记录、155 项主张通过。实跑 `npm run --silent lookup -- --view full RS384 iana.jose.alg`、同一查询的 `risk` 与 `policy` 视图以及 `npm run --silent export:data`。唯一直接命中为 `jose-rs384`，风险视图中注册项返回实际模长缺口，关联方案单独返回带条件的量子脆弱判断；政策视图中注册项的机构立场为空。正式导出的三个反查结果见上表。

### 两行正式主张与反查

将修订后的来源政策应用于 RS256 和 RS384。部署缺口同时引用下列三条主张。两行只引用同一份已审核的通用方案及其有条件的量子评估。

| 独立事实 | 原文与稳定证据 ID | 实查 RS256、RS384 在该证据下的相关引用 |
| --- | --- | --- |
| 本规范要求至少 2048 位的 RSA 密钥 | RFC 7518 §3.3 第二段，`rfc7518-jose-rs` | 两行各自的 `key-requirement`。同节的对照表与签名/验签段另外支持两行的 `settings` 或 `binding`。 |
| 原值可配多种长度，实际密钥位长未知 | RFC 9864 §6.1 第一段，`rfc9864-rsa-signing` | 两行各自的 `key-unknown`，另保留三个 PS 引用。 |
| 当公钥用 JWK 表示时，n 给出模数 | RFC 7518 §6.3.1.1，`rfc7518-jose-ps` | 两行各自的 `jwk-modulus`，另保留九个 PS 引用。 |

如果只有 JWK 的编码规范更正，两行各自只需重新核对 `jwk-modulus`。两条 JOSE 注册主张均缩至 IANA 的 alg 原值，JWS 用途和算法参数由绑定主张引用 §3.3；实现要求保留独立的 IANA 引用。

## RS512 末项验证与清单结论

**三行均通过独立文献复核。批量分派仍未通过。** RS512 的两份封存件在算法事实、三条密钥主张及旧证据反查上已收敛，但相同的风险查询能从 A 得到签名散列，在 B 中却读不到。清单到 RS512 结束，不再追加第四个样本。后续同类工作仍需独立执行者逐条打开原文并复核查询。此次三轮复核由 Agent 完成；其他类型条目的采集质量与人类审核表现均未在本次试验中测量。

两名未参与规则修订的 Codex Agent `/root/final_a`、`/root/final_b` 分别从盲测基线 `677020d` 出卷，封存版本为 A `c608defc`、B `5430edd1`。独立复核者 Codex Agent `/root/c01_judge` 先在整合基线 `c47d4ee` 重开 RS512 行、RFC 7518 §3.3、§6.3.1.1 及 RFC 9864 §6.1，再比对两份交卷，于 2026-12-08 10:37 UTC 完成本行文献核对。

| 核对项 | 封存件的实际差异及原文 | 正式处理 |
| --- | --- | --- |
| 注册与状态 | IANA 的 RS512 行给出 `alg` 和 Optional；2026-11-16 为组级更新时间。A 用 `registration` 同时支持标识及实施要求，B 用两条主张。若将来只调实施要求，A 的标识引用会连带进入复核。 | 以 A 为单一底稿，分出 `jose-rs512-implementation-requirement`；登记与实现要求分别引用同一 IANA 行。[IANA](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms) |
| 方案与签名散列 | 两方对于 RSASSA-PKCS1-v1_5 和 SHA-512 完全一致，且都覆盖签名和验签。A 的 `binding` 同时支持 `targets` 和 `signature_hash`；B 的 `targets` 仅引 `scheme`，参数另引 `hash`。 | 保留 A 的 `jose-rs512-binding`。在正式库既有 `rfc7518-jose-rs` 的 locator 中补入 RS512 行与该节签名/验签段；复用 `rsassa-pkcs1-v1-5` 通用方案。[RFC 7518 §3.3](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.3) |
| 下限、实值与 JWK | 两方各立三条主张，部署缺口引用三项。§3.3 第二段支持 2048 bits 下限，§6.1 的两个示例支持标识无法确定实际值，§6.3.1.1 支持 RSA 公钥 JWK 的 n 表示模数。两方为 §3.3 下限段新拟的证据 ID 后缀不同。 | `jose-rs512-key-minimum` 仅引 `rfc7518-jose-rs`，`key-unknown` 仅引 `rfc9864-rsa-signing`，`jwk-modulus` 仅引 `rfc7518-jose-ps`。保留已审核的章节与旧引用，明确 JWK 表示的适用范围。[RFC 7518 §6.3.1.1](https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3.1.1) · [RFC 9864 §6.1](https://www.rfc-editor.org/rfc/rfc9864.html#section-6.1) |
| 量子判断及方案范围 | 两方均只记录方案定义、RSA 族的原始判断和 M-QV-001 映射，无额外经典安全猜想。模型为有能力对相应模数运行 Shor 算法的大规模量子计算机。A 对两条既有 RFC 证据提出补丁，B 另外提出对 NIST 证据元数据的补丁。 | 方案、NIST 来源及风险映射已随 RS256 核过，RS512 仅新增目标引用。共用同一通用方案的 `assessed/quantum-vulnerable` 判断，注册项只返回部署合规所缺的实际模长。[RFC 8017 §8.2](https://www.rfc-editor.org/rfc/rfc8017.html#section-8.2) · [NIST IR 8105 §1 表 1](https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf#page=7) |

**复现决定分派的查询。** 从每个封存提交读取候选的两个实体，在内存构造 `entities` 输入，分别调用仓库的 `lookup(dataset, 'RS512', 'iana.jose.alg', 'risk')`。此处检查注册实体的来源主张投影，无须更改封存候选状态。对结果的 `entities[0].claims[].scope.parameters.signature_hash.value` 取非空值，A 得 `["SHA-512"]`，B 得 `[]`。风险视图会展开 `targets[].claim_ids` 和运行条件、缺口涉用的主张；B 的 `hash` 仅在完整实体的 `parameter_claim_ids` 中。从精简查询直接读取参数出处时就会遇到这个区别。

| 复测旧 ID | 两份盲测共同预测的增量 | 正式导出 |
| --- | --- | --- |
| `rfc9864-rsa-signing` | `jose-rs512-key-unknown` | 6 项，PS 三行与 RS 三行的实际模长主张。 |
| `rfc7518-jose-ps` | `jose-rs512-jwk-modulus` | 12 项，原九项 PS 引用及三个 RS 的 JWK 模数主张。 |
| `nist-ir8105-rsa-signatures` | `rsassa-pkcs1-v1-5-rsa-family-quantum`、`rsassa-pkcs1-v1-5-qv` | 4 项，两类方案各有一条来源主张及一条映射。整合基线已包含这些方案引用。 |

两份候选都从同一盲测基线新增 §3.3 定位，均可追到绑定与密钥下限。正式整合时同段已有 `rfc7518-jose-rs`，扩充其范围后，该 ID 反查到六项，分别为三行的绑定与规范下限。IANA 的 RS512 行则独立建证。

A 查到官方全量勘误 JSON，B 取得 8568 核准通知和 RFC 8017 勘误渲染，留下完整勘误清单待核。复核者已核同日官方 JSON 总表（散列见 RS256 段）：RFC 7518 的四项均不更改 §3.3/§6.3.1.1，RFC 9864 无条目，RFC 8017 的更正均未改变本次方案或 SHA-512 绑定。RFC 3447 的 594 与 596 分别涉及验证变量和编码示例，RS512 的 JWS 绑定以 RFC 7518 为据。[官方勘误数据](https://www.rfc-editor.org/api/v1/errata.json)

A 的 `npm run validate` 为 60 条记录、148 项主张；B 为 60 条、150 项。正式版本实跑同一命令，63 条记录、161 项主张通过。实跑 `npm run --silent lookup -- --view full RS512 iana.jose.alg`、同值的 `risk`、`policy` 以及 `npm run --silent export:data`。完整视图唯一直接命中 `jose-rs512`；风险视图可读 SHA-512、2048 bits 及三项缺口依据，并在关联方案上单列量子判断；政策视图仅返回该注册项的空机构立场。
