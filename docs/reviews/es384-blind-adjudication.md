# ES384 盲测 · 文献裁定

## 结论

**单条数据：修正后可以采用。** 以 B 为底稿，必须先完成两项修正（6.1 节第 1、2 项）。其中第 1 项是两份候选一致、但与原文不符，按规则退回该项；第 2 项是两份候选一致的建模问题，会扩大更新影响范围。本轮没有写入正式记录。

两份候选在下列关键点上都与原文相符，在隔离查询中给出的答案也相同：

- 登记身份与 `Optional` 分为两条主张。
- 协议绑定 ECDSA + P-384 + SHA-384，出处为 RFC 7518 §3.4。
- 唯一目标为 `ecdsa-signature-fips186`。
- 注册项评估为 `not_applicable/null`，不复制方案的风险判断或机构立场。

**当前规则不能支持同类有限分派。** 原因有两类：

- 同一套规则下，两份候选仍出现三处实质分歧：A 加的别名改变了按名称查询的答案；RFC 9864 证据的粒度不同；RFC 7518 证据的定位范围不同。另有一处参数键名分歧：只看本条不影响答案，但扩展到同类批次就会出问题。
- 两份候选犯了两个相同的错误，规则和已审核先例都没能拦住。

## 执行者、基线与隔离

| 项目 | 内容 |
| --- | --- |
| 裁定者 | Codex Agent，角色 C |
| 工作区与分支 | `integrate`，`data/es384-blind` |
| 预承诺提交 | `a4527bd31331bb0926590e28e14cfdb1b76e871347865893a07834be7eaddd13`，在看到交卷前写成，本轮未修改 |
| 封存交卷 A | `e5b932024016227e77dc2f84c1b07633f34a9513d905d2ca3a084460b657c561` |
| 封存交卷 B | `5ab15f2a0c5b10976293e8bdd0d6ef069ba406387c8111fd8ad05a4ae57efdca` |
| 共同父提交 | `37ff8c2de01675559666dbd17031604de82e4acc974c374655e3ca11a1d284de` |
| 完成时间 | 2026-12-08 11:27 UTC |

- 两份交卷都只用 `git show <SHA>:<路径>` 读取。没有 checkout，没有打开 `a`、`b` 工作区，也没有改动这两个工作区。
- 两份交卷的采集者都自报为 Grok 4.7 子代理，未参与本裁定。
- 下文所有“A 与 B”的对照，都指上述两个原始 SHA 的内容。修正建议是裁定者的结论，不代表两位采集者最初就一致。

## 1. 再次打开的原文

### 1.1 本轮重新下载的材料（2026-12-08 11:21 UTC，均为 HTTP 200）

| 材料 | SHA-256 | 与预承诺轮比较 |
| --- | --- | --- |
| IANA `jose.xml` | `c232e2f8…5d2f` | 相同 |
| IANA `jose.xhtml` | `ff75b0d9…e5d8` | 相同 |
| RFC 7518 txt | `9a9ae524…b1fc` | 相同 |
| RFC 9864 txt | `0f9b6dd2…aa2b` | 相同 |
| RFC Editor 勘误 JSON | `a5dbf34d…c4c0` | 相同 |

完整散列见[预承诺](es384-blind-precommit.md#1-实际打开的来源)。五份材料散列全部相同，说明原文在两轮之间没有变化。

### 1.2 本轮补开的 NIST 正文

用 curl 下载，再用 pypdf 7.2.0 抽取文本。

| 文档 | 获取时间（UTC） | SHA-256 | 读取的定位与原文要点 |
| --- | --- | --- | --- |
| NIST IR 8547（October 2026）<br>https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf | 11:21:49 | `3049cdfdd7c20417cf588a3d55ace6e8813982d1499502b7ef69e9593b2dc280` | PDF 第 10 页 §2.1.1 第 2 段：“The current revision of FIPS 186 specifies the Elliptic Curve Digital Signature Algorithm (ECDSA)… The related SP 800-186 specifies the elliptic curves to be used with ECDSA… These algorithms are vulnerable to Shor's Algorithm on a cryptanalytically relevant quantum computer.” |
| FIPS 186-5<br>https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.186-5.pdf | 11:21:52 | `fbb9c7c2ba442f03c57b63b43c888311903c9d0f29f89b06efdebd9b619140c5` | 封面写明 Supersedes FIPS 186-4。PDF 第 30 页：“NIST-recommended curves for ECDSA are provided in SP 800-186”。第 86 页的修订摘要包括：X9.62 被移除，因此在 186-5 中新增 ECDSA 规范；新增确定性 ECDSA；许多曲线细节移到 SP 800-186。 |
| SP 800-186（February 2023）<br>https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-186.pdf | 11:21:55 | `53c7cf3340528aaa0a7bbeaef947f2099568192367d4341a7d4abceb55f78432` | PDF 第 22 页 §3.2.1.4 定义 P-384 为素域上的 Weierstrass 曲线。 |

FIPS 186-5 勘误表（xlsx）仍未打开。它不支持本次任何主张，也不支持本次的任何关联。

### 1.3 本轮新增核对的原文点

这些点由候选提出，预承诺轮没有读过：

- RFC 7518 §7.1.2 的 ES384 初始登记块：Optional，Specification Document 为 §3.4。B 的转述正确。
- RFC 7518 附录 A.1 的 ES384 行：XML DSIG `…#ecdsa-sha384`、JCA `SHA384withECDSA`、OID `1.2.840.10045.4.3.3`。A 的缺口转述正确。
- RFC 9864 §4.4 末两段：JOSE 实现要求的术语集合不变，“consistent with all existing registrations… none will need to change”。A 的缺口转述正确。
- 勘误 8747 的说明写明 IANA 注册表本身没有该拼写错误。A 的转述正确。
- IANA XML 中各行的日期属性：ES384 为 `date="2015-01-23" updated="2015-01-30"`；RS384 的 `updated` 为 `2015-05-06`；PS384、ES256、ES512 的 `updated` 均为 `2015-01-30`。

## 2. 逐项复核

“原文”列以第 1 节重开的材料为准。

| 对象 | A（`e5b9320…`） | B（`5ab15f2…`） | 原文与裁定 |
| --- | --- | --- | --- |
| 命名空间与原值 | `iana.jose.alg` / `ES384`，引用 `jose-es384-registration` | 同 A | 一致，符合 IANA 行。 |
| 登记身份主张 | 引用 IANA 证据；写入 alg、说明和 Reference | 引用 IANA 证据；写入 alg 和说明 | 等义。两者都只引用 IANA，未混入实现要求。 |
| 实现要求 | 独立主张，`original_status` 为 “JOSE Implementation Requirements: Optional”，只引用 IANA | 同 A | 一致，符合 IANA 行。都没有引用 RFC 7518 §3.1 作为现行状态的出处。 |
| 协议绑定 | 曲线 P-384（键名 `elliptic_curve`）+ SHA-384，出处 `rfc7518-jose-es`；写明 [DSS] 为 FIPS PUB 186-4 | 曲线 P-384（键名 `named_curve`）+ SHA-384，出处 `rfc7518-jose-es384`；写明 FIPS PUB 186-4 | 一致，符合 §3.4 第 1、2 段、alg 表和 §10.1 [DSS]。键名不同，见 4.4 节。 |
| 签名编码 | 独立主张：R、S 各 384 bits，签名 96 octets；另述大端序和不得省略前导零（经由引用 ES256 步骤 2） | 独立主张：R、S 各 384 bits，签名 96 octets | 两者都符合 §3.4 末段。A 多出的内容需要 ES256 步骤 2 作支撑，A 的定位已经包含它。<br>A 的运行条件“必须是 96 八位组，否则验证不通过”依赖 ES256 **验证**步骤 1，A 的定位没有覆盖这一步，定位应补上。 |
| `targets` | `ecdsa-signature-fips186`，引用绑定和编码两条主张 | 同 A | 目标正确。两份都把编码主张挂在 `targets` 上，见 6.1 节第 3 项。 |
| 运行条件 | 签名必须是 96 octets 的 R‖S，引用编码主张 | 签名和验证使用 P-384 曲线上的密钥，引用绑定主张 | 内容不同，各自有原文依据。B 的条件是从 §3.4 的定义直接推出的，没有逐字原文。两者在风险视图中都可见。 |
| fully specified | RFC 9864 §2.1，条件写明该段未点名 ES384 | RFC 9864 §2.1，条件写明复数形式覆盖 ES384 | 等义，符合原文。 |
| COSE 同名项 `jose-es384-cose-distinct` | 有，与 §2.1 共用 `rfc9864-jose-ecdsa`；`usages` 写成 `jws-signature`（主语是 COSE，用途不对） | 有，单独证据 `rfc9864-cose-es384-deprecated` | 内容符合 §4.2.2，但主语是 COSE 的值 -35，不是本实体。两份都需修正，见 6.1 节第 2 项。 |
| 别名 | `synonyms: ["ECDSA using P-384 and SHA-384"]`，另有 `search_keywords` | 无 | 实质分歧，见 4.1 节。 |
| IANA 证据日期 | `source_updated_at: 2026-11-16`（定位里标明是组级日期）；缺口写“注册表未给出该行单独的修订日或版本号” | 同 A | 两份一致，但与原文不符：XML 给出了 `updated="2015-01-30"`。按要求退回该项，见 6.1 节第 1 项。 |
| RFC 7518 证据定位 | §3.1 表 ES384 行、§3.4（含 ES256 生成步骤 2）、§7.1 初始登记块、[DSS] | §3.4 第 2 段、alg 表、末段、[DSS]；§3.1 和 §7.1.2 只写在缺口里 | 实质分歧（更新影响范围），见 4.3 节。 |
| 勘误 | RFC 7518 四条、RFC 9864 无，结论正确 | 同 A，并引用勘误 JSON 的散列 | 与重开的勘误 JSON 一致。6612 只是编辑性修正；8526 的正文是 RTCP，与本节无关。 |
| 未知项 | 安全位数、FIPS 186-4 正文、SEC1、RFC 7515 示例未开；不另录附录 A.1 的标识和 JWK 曲线表 | 安全位数、FIPS 正文未开；无 `needs_parameters` 缺口 | 都没有编造。两份都没有照搬 RSA 的密钥长度、实际密钥长度缺口或 JWK 模数主张，也没有引用任何 RSA 证据或 FIPS 180-4。 |
| 风险与政策主语 | 注册项无映射、无机构立场 | 同 A | 正确。Schema 也不允许注册项带分类映射。 |

### 2.1 数据契约中 §3.3 约束在 §3.4 上的检验

**成立的部分。** 登记身份与实现要求分开立主张，`targets` 所引主张要覆盖目标和全部固定参数。第 3 节的模拟显示，按这一结构，IANA 只改实现要求时，注册标识、协议绑定和密码风险都不会被改写。

**不适用的部分。** §3.4 没有最低密钥长度，曲线由标识固定，RFC 9864 §2.1 也明确说 JOSE 的 ECDSA 登记是 fully specified。所以“仅由部署决定的值用缺口表示”这一条在 ES384 上没有对象可用，注册项应导出 `not_applicable/null`。两份候选都正确处理了这一点。

**本次暴露、契约没有回答的问题：**

1. 不属于方案绑定的参数（签名编码）能否挂在 `targets` 上。
2. 同名字符串在另一个命名空间里不是同一对象时，这个否定结论记在哪里。
3. 新参数用什么键名。

第 7 节逐项给出最小反例和应修改的规则文件。

## 3. 隔离查询（实跑）

### 3.1 正式快照（只含 `data/reviewed`）

在 `integrate` 工作区运行：

| 命令 | 退出码 | 输出 |
| --- | --- | --- |
| `npm run validate` | 0 | `Data validation passed: 63 records, 161 claims.` |
| `npm run --silent lookup -- --view full ES384 iana.jose.alg`（`risk`、`policy` 同） | 均为 0 | 均为 `{"status":"unrecognized","entities":[],"evidence":[]}` |

这三个 `unrecognized` 只说明候选没有进入正式快照，不能当作两份候选一致的证据。

### 3.2 内存合并仿真

脚本放在仓库外：`%TEMP%\es384-adj\sim.mjs`，SHA-256 `456c2c27…9a7e`，在 Node v24.22.3 下运行。输出 `report.json` 的 SHA-256 为 `0eda64a9…164f`。

命令：`node "$env:TEMP\es384-adj\sim.mjs"`，退出码 0。运行前后 `git status --short` 都为空。

脚本的做法：

1. 只调用仓库自带的函数：`buildDataset(root)`、`assessments()`、`lookup()`、`parseYaml()`、`readRepository()`、`validateDocuments()`。
2. 对每份交卷，从 `git show <SHA>:<路径>` 解析候选 YAML，保持原来的 `review_status: candidate`，以 `collection: candidates` 和基线文档一起交给 `validateDocuments()`。
3. 用 `assessments()` 为候选实体生成评估，和基线 `buildDataset()` 的已审核实体、证据合并成内存数据集，再调用 `lookup()`。
4. 证据反查：复制基线的 `evidence_usage`，按 `buildDataset()` 里同一段链接循环，把候选主张对证据的引用叠加进去。已有证据 ID 和新证据 ID 分开记录。

没有任何文件写入 `data/`。

| 观察项 | 基线 | A | B |
| --- | --- | --- | --- |
| 候选的 `review_status` | — | 4 个文件全部为 `candidate` | 5 个文件全部为 `candidate` |
| `validateDocuments` 结果 | 63 条记录、161 项主张 | 无错误，67 条、167 项 | 无错误，68 条、167 项 |
| `ES384` + `iana.jose.alg`，完整视图 | unrecognized | matched，命中 `[jose-es384]`，关联 `[ecdsa-signature-fips186]` | 同 A |
| `ES384` 不带命名空间；`es384` 不带命名空间 | unrecognized | 两者都 matched `jose-es384`（后者按名称忽略大小写命中） | 同 A |
| `es384` + `iana.jose.alg`；`ES384` + `iana.cose.alg`；`ES384` + `iana.tls-cipher-suites` | unrecognized | 全部 unrecognized | 全部 unrecognized |
| `P-384`；`ECDSA` | unrecognized | 都是 unrecognized | 都是 unrecognized |
| **`ECDSA using P-384 and SHA-384`** | unrecognized | **matched `jose-es384`**（来自 `synonyms`） | **unrecognized** |
| 完整视图：`registry` | — | Optional，引用实现要求主张 | 同 A |
| 完整视图：`parameters` | — | `signature_hash` SHA-384、`elliptic_curve` P-384、`ecdsa_rs_component_bit_length` 384 bits、`jws_signature_length` 96 octets | `signature_hash` SHA-384、`named_curve` P-384、`ecdsa_component_length` 384 bits、`jws_signature_length` 96 octets |
| 完整视图：评估 | — | `not_applicable/null` | 同 A |
| 风险视图：能读到的参数及出处 | — | SHA-384、P-384 来自 `jose-es384-binding`[`rfc7518-jose-es`]；384 bits、96 octets 来自 `jose-es384-signature-encoding`[同一证据] | 值相同，出处为 `rfc7518-jose-es384`，键名按上一行 |
| 风险视图：证据 | — | `nist-ir8547-signatures`、`rfc7518-jose-es` | `nist-ir8547-signatures`、`rfc7518-jose-es384` |
| 风险视图：关联方案 | — | 见表后说明 | 同 A |
| 政策视图 | — | 注册项的 `institutional_stances` 为 `[]`；无关联实体；无证据 | 同 A |

**风险视图中的关联方案**（A、B 相同）：`ecdsa-signature-fips186` 返回 `assessed / quantum-vulnerable`，主张为 `ecdsa-signature-qv`（来源主张 `ecdsa-signature-crqc`）。攻击模型是“Shor 算法运行于 CRQC”，条件是“适用于 NIST IR 8547 §2.1.1 讨论的 FIPS 186 规定的 ECDSA”，用途是 `digital-signature`。风险的主语和条件仍属于方案本身，注册项上没有出现以 ES384 为主语的风险判断。

结合 §1.2 的 NIST 正文：IR 8547 §2.1.1 把 ECDSA 使用的曲线指向 SP 800-186，P-384 定义在其 §3.2.1.4。因此 ES384 链接到这一方案、读取该方案的有条件判断，有直接原文支持。

需要说明的版本差：RFC 7518 引用的是 FIPS 186-4；FIPS 186-5 取代了 186-4，并重写了 ECDSA 规范。我没有逐条比对两版 ECDSA 的算法文本。这个链接的作用仅限于读取方案，不构成对 ES384 的独立风险结论。

### 3.3 局部更新模拟：IANA 只把实现要求改为 Deprecated

在内存副本中，只修改实现要求主张的措辞和 `registry.original_status`，然后对比修改前后三个视图。A、B 结果相同：

- 沿 `iana-jose-es384` 反查必须复核的主张：`jose-es384-registration`（落在 `identifiers[0]`）和 `jose-es384-implementation-requirement`（落在 `registry`）。
- 前者复核后保留不变；后者需要改写，并按契约补上 `previous_statuses`。
- 修改后：`identifiers` 不变，`targets` 不变，`parameters` 和 `parameter_claim_ids` 不变，登记身份主张不变，关联方案不变。风险视图和政策视图与修改前逐字节相同。完整视图中 `registry.original_status` 变为 “JOSE Implementation Requirements: Deprecated”。

结论：在两份候选的结构下，只改实现要求不会连带改写注册标识、协议绑定或密码风险。

## 4. 证据反查与实质分歧

### 4.1 已有证据 ID

两份候选都没有引用任何已有证据 ID。叠加后，已有证据的引用数与基线逐项相同：

| 证据 ID | 引用数 |
| --- | --- |
| `nist-ir8547-signatures` | 6 |
| `nist-ir8547-signature-transition` | 15 |
| `nist-ir8547-transition-status` | 9 |
| `iana-jose-ps-algorithms` | 3 |
| `iana-jose-eddsa-algorithms` | 3 |
| `iana-jose-rs384` | 2 |
| `rfc7518-jose-rs` | 6 |
| `rfc7518-jose-ps` | 12 |
| `rfc9864-rsa-signing` | 6 |
| `rfc9864-jose-eddsa-parameters` | 7 |
| `rfc9864-jose-eddsa-deprecation` | 1 |
| `fips180-4-sha2-digest-sizes` | 3 |

两份候选给出的不复用理由，与预承诺第 3.2 节逐项一致，均成立：

- 已有 IANA 证据覆盖的是其他行。
- 已有 RFC 7518 证据覆盖 §3.3、§3.5、§6.3.1.1，不覆盖 §3.4。
- 已有 RFC 9864 证据覆盖其他章节。
- FIPS 180-4 证据给的是摘要长度，与 ES384 的签名长度无关。
- NIST 证据属于方案。

没有为了通过而制造引用。

ES384 与 NIST IR 8547 §2.1.1 之间只有实体链接，没有证据引用。所以该段修订时，`evidence_usage` 不会列出 ES384，需要按来源政策 §5 第 2 步检查 `targets` 指向 `ecdsa-signature-fips186` 的实体。

### 4.2 新证据 ID（不会出现在正式导出中）

候选的新证据 ID 只存在于内存叠加结果里，正式快照的 `export:data` 不含它们。

| 新证据 ID | 反查到的主张 | 落在哪些字段 |
| --- | --- | --- |
| A：`iana-jose-es384` | registration、implementation-requirement | `identifiers[0]`、`registry` |
| A：`rfc7518-jose-es` | binding、signature-encoding | `targets[0]`、`parameter_claim_ids`、`operational_assumptions[0]` |
| A：`rfc9864-jose-ecdsa` | fully-specified、**cose-distinct** | 无字段 |
| B：`iana-jose-es384` | 同 A | 同 A |
| B：`rfc7518-jose-es384` | binding、signature-encoding | 同 A |
| B：`rfc9864-jose-ecdsa-fully-specified` | fully-specified | 无字段 |
| B：`rfc9864-cose-es384-deprecated` | cose-distinct | 无字段 |

### 4.3 同一段原文修订时的反查

| 假设修订的原文 | A 需复核的主张 | B 需复核的主张 | 判定 |
| --- | --- | --- | --- |
| IANA ES384 行 | registration、implementation-requirement | 同 A | 语义相同 |
| RFC 7518 §3.4 末段或 alg 表 | binding、signature-encoding | 同 A | 语义相同 |
| RFC 7518 §3.1 表或 §7.1.2 块 | binding、signature-encoding（这两处在 A 的定位内） | 无 | **实质分歧**：更新影响范围不同；B 的主张都不依赖这两处 |
| ES256 生成步骤 2（真实例子：勘误 6612） | binding、signature-encoding | 无 | **实质分歧**；A 的编码主张确实依赖这一步，但 binding 被一并拉入复核 |
| RFC 9864 §4.2.2（COSE ES384 状态改变） | fully-specified、cose-distinct | cose-distinct | **实质分歧**；两份都把 COSE 的变化带进 JOSE 记录 |
| RFC 9864 §2.1 | fully-specified、cose-distinct | fully-specified | **实质分歧** |

### 4.4 参数键名与别名

**参数键名。** 两份交卷的值完全相同，键名不同：`elliptic_curve` 对 `named_curve`，`ecdsa_rs_component_bit_length` 对 `ecdsa_component_length`。只看这一条，预承诺第 6.3 节把它归为措辞差异，读者按本条查询能得到同样的值。但在同类批次中，读者若按 `named_curve` 读取，会拿不到 A 风格记录的曲线。所以它不影响单条采用，但影响分派判断，见第 7 节。

**别名。** A 把 IANA 的 Algorithm Description 记为 `synonyms`，使得按这个字符串查询时直接命中注册项 `jose-es384`；B 中同一查询为 `unrecognized`。这改变了读者得到的答案。

基线已审核的 JOSE 注册项都没有把 Description 记为别名。这一串描述的是一组算法参数，不是这个注册行独有的名称（RFC 9864 表 1 中 COSE ESP384 的说明是 “ECDSA using P-384 curve and SHA-384”）。采用时不收录这个别名。`search_keywords` 只用于导航，查询不使用它，A 的写法不影响答案。

## 5. 来源与未知

**版本与更新。** RFC 7518 May 2015 被 RFC 9864（October 2025）更新。RFC 9864 不改 §3.4 和 [DSS] 引用，只把 COSE 的 ES384 标为 Deprecated，并说明 JOSE 的 ECDSA 登记是 fully specified。两份候选都没有把 COSE 状态写进 JOSE 的 `registry`。

**FIPS 186 的版本。** FIPS 186-4 已被 186-5 取代并撤回。两份候选都没有把这一点写成弱点，也都没有声称 RFC 7518 引用的是 186-5。

**勘误。** 两份候选与重开的勘误 JSON 一致。

**机构立场。** 两份候选都没有给 ES384 附加立场。方案上的 NIST 表 2 ECDSA 行（至少 112 比特经典强度）没有被套用到 ES384，也没有出现没有出处的“满足门槛”判断。SP 800-186 的强度表列出 P-384 为 192，但本次没有任何主张需要它，没有收录。

**仍未支持、不得采用的判断：**

- ES384 自身的经典或量子安全位数。
- FIPS 186-4 与 186-5 的 ECDSA 算法逐条等价。
- 行注册日期之后（2015-01-30 起）是否有过状态变化：B 的交接以“初始值与现行值都是 Optional”推出无历史，这个推理不成立。但记录本身省略 `previous_statuses`，按契约表示“尚未收录”，不需要修改。

## 6. 单条采用的修正要求（以 B 为底稿）

### 6.1 必须修正

**1. IANA 证据的日期缺口（A、B 一致，与原文不符，退回该项）。**

- 删除“注册表未给出该行单独的修订日”。
- 在定位中加入 `jose.xml` 的 ES384 记录，写明 `date="2015-01-23"`、`updated="2015-01-30"`。
- `source_updated_at` 使用行日期，或者保留组级日期 2026-11-16，但必须注明它是组级日期。

**2. 去掉 `jose-es384-cose-distinct` 主张及其证据（A、B 一致，是建模问题）。**

这条主张的主语是 COSE 值 -35，不是本实体。它会让 COSE 登记的变化反查到 JOSE 记录（见 4.3 节），完整视图中 JOSE 的 ES384 下也会出现一条写着 “Deprecated” 的陈述。

“COSE 同名项不是本对象”的结论改写在实体 `gaps` 和本回执里，可采用 A 的缺口文字。

**这一项与预承诺的关系：** 预承诺第 6.1 节第 3 项按字面会把它列为“与原文不符”，因为它要求不得把 COSE 的 Deprecated 挂到 JOSE 的 ES384 上。实际检查后，两份候选的字段归属都没有错，`registry` 仍是 Optional，所以本裁定把它降为“更新影响范围”一类，但仍要求修正后才能采用。

**3. `targets[0].claim_ids` 只保留绑定主张（A、B 一致，不阻断）。**

签名编码不是方案绑定的参数，不支持“ES384 指向 ECDSA”这一关系。由于编码主张与绑定共用同一条证据，反查范围不会变；它仍可经 `parameter_claim_ids` 读取。若需要在风险视图中可见，可以采用 A 的运行条件写法。

### 6.2 可选整合

- 采纳 A 的两条准确缺口文字：附录 A.1 中的其他标识不记为别名；JWK 曲线注册表中的 P-384 是另一个注册表。
- 若采纳 A 的“大端序、不缩短前导零”表述，定位要同时包含 ES256 的生成步骤 2 和验证步骤 1。

### 6.3 修正后整合时应复跑并核对

- 记录数：63 加 1 个实体、3 条证据，共 67 条。
- 主张数：161 + 5 = 166 项。
- ES384 三个视图与第 3.2 节 B 列一致。
- `ECDSA using P-384 and SHA-384` 查询为 unrecognized。
- 已有证据的反查与基线相同。
- 新证据 `rfc9864-jose-ecdsa-fully-specified` 只反查到 fully-specified 主张。

本轮不写 `data/reviewed`。

## 7. 分派结论与规则缺口

C-01 的门槛是“两份候选都由原文支持，且关键查询一致”。本次未达到：

- 4.3 节有四处更新影响范围的分歧。
- 4.4 节的别名改变了名称查询的答案。
- 两份候选都犯了同样的日期错误。

**参数键名不统一。** A 与 B 对同一曲线分别用 `elliptic_curve` 和 `named_curve`。若 ES256、ES512 交给其他人采集，按任一键名跨记录读取曲线，都会漏掉另一种写法的记录。另外三个缺口见下表。

| 缺口 | 最小反例 | 应修改的唯一规则文件 |
| --- | --- | --- |
| 参数键名不统一 | 风险视图中，同一个 P-384 在 A 是 `elliptic_curve`，在 B 是 `named_curve`。 | [数据契约](../DATA_CONTRACT.md)“主张、参数与证据”：复用已有键名；新键名的命名方式需固定。 |
| 注册说明是否算别名；同名异空间对象的否定结论记在哪里 | `lookup("ECDSA using P-384 and SHA-384")`：A 命中 `jose-es384`，B 为 unrecognized。COSE ES384 的状态若从 Deprecated 改为 Prohibited，A 会反查出 2 条 JOSE 主张，B 会反查出 1 条，而正确答案应为 0 条。 | [数据契约](../DATA_CONTRACT.md)“采集时的身份判定”表。 |
| 同一文献跨章节的证据粒度和定位范围 | 勘误 6612 这类编辑性修正：A 拉入绑定和编码两条主张复核，B 一条也不拉。 | [来源政策](../../SOURCE_POLICY.md)第 2 节中“必要时将同一文献的不同章节建成不同证据记录”一句：需要明确何时拆分、定位只写主张实际依赖的段落。 |
| 动态注册表的行级日期 | `jose.xml` 中 ES384 行 `updated="2015-01-30"`，两份候选却都写“未给出该行修订日”。已审核的 `iana-jose-rs384` 也有同样的缺口文字，而 XML 给出了该行 `updated="2015-05-06"`。 | [来源政策](../../SOURCE_POLICY.md)第 3 节：动态注册表有机器可读的行级日期时，必须记录。 |

**范围说明：**

- 本轮不修改规则、不修改 `data/reviewed`、不扩采其他标识。
- 已审核 IANA 证据中同类缺口文字的更正，需另立任务按来源更新流程处理。
- 此次采集与裁定都由 Agent 完成，没有人工审核参与。
