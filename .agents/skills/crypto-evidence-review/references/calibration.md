# 交接与校准样例

交接时可沿用项目已有的 JSON、工作簿或评审表。每个争议保留下面两行信息，多个来源各自标清所支持的命题。

| 层次 | 要交给下一位复核者的信息 |
|---|---|
| 证据 | 原稿 ID、对象和单条命题、来源及版本、可复现定位、原意、支持程度、工程证据层次、缺口 |
| 裁决 | 用途和属性、参数与单位、协议和威胁前提、所用判据及推论、正例、反例、缺参预期、去向与正式 ID、复核人和日期 |

下面的案例可用于校准新的研究者。引用时仍须查本次采用的规范版本和现行判据。这里的结果只覆盖表中场景。

| 输入 | 复核动作和应得到的结果 |
|---|---|
| NTLM 的 NT 哈希使用 MD4，候选结论声称认证缺失 | 重开微软 MS-NLMP §3.3.1–3.3.2，保留构造事实。把无盐口令猜测、凭据失窃后的重用、签名抗碰撞性逐一分开。凭前两项认定协议缺少身份认证的 R16-C 推论不成立。另案评估凭据已失窃时的影响。[微软 NTLMv2](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-nlmp/5e550938-91d4-459f-b67d-75d70009e3f3) |
| 论文提到 RC2 相关密钥攻击，研究稿给 128 位密钥默认配置判弱 | 逐一核对实验的主密钥、有效位数、单位和对手能力。原论文 §2.5 分析的主密钥为 64 字节，候选场景给的是 128 位。原文可定位，仍然无法支持该场景。记录为“引用与参数不匹配”，与判据解释错误分别计数。[Kelsey 等 §2.5](https://www.schneier.com/wp-content/uploads/2016/02/paper-relatedkey.pdf) |
| 发现 HPKE AEAD 标识 0xFFFF | RFC 9180 §5.3 支持应用仅使用 Export 接口。该接口没有要加密的消息。扫描记录不足以推断业务数据明文传输；若问题是导出密钥的保密性，回到模式、KEM、输入秘密及威胁另行判定。[RFC 9180 §5.3](https://www.rfc-editor.org/rfc/rfc9180.html#section-5.3) |
| RC2 输入密钥长 7 字节，或已单独确认有效密钥为 56 位 | 两种事实都能分别给出 56 位穷举上界，应核对对应属性的查询。检查有效位 111、112 与未知值的分界，并用短输入密钥、长输入但有效位被限制的样本抓漏报。ASN.1 参数版本须先按适用规范解码。观测器缺字段与合法编码中省略了有默认值的字段分别处理。[RFC 2268 §2](https://www.rfc-editor.org/rfc/rfc2268.html#section-2) · [RFC 8018 附录 B.2.3](https://www.rfc-editor.org/rfc/rfc8018.html#appendix-B.2.3) |
| 看到 OpenSSL 的 MD2 或某个 TLS 套件 | provider 文档能证明库支持和构建条件；协议注册能证明标识含义。要断言产品已启用或连接已协商，还需要相应产品和运行证据。[OpenSSL 3.5 legacy provider](https://docs.openssl.org/3.5/man7/OSSL_PROVIDER-legacy/) |
| 目录标签 RIPEMD，某产品使用 RIPEMD-160 | 目录行与成员分别入库，核对裸族名及成员查询。该产品的证据只加到已识别成员。分母算一个族，陈述成员覆盖的实际范围。[CycloneDX 目录](https://cyclonedx.org/registry/cryptography/) |
| 有现行 RFC，同时找到旧草案或工程扩展 | 核对文档关系、规范性措辞及实现版本。如 TLS 1.3 的 HKDF 标签出现在目录模板中，先验证协议的密钥调度，再决定是否能作为旧版 TLS PRF 的别名。[RFC 9846 §7.1](https://www.rfc-editor.org/rfc/rfc9846.html#section-7.1) |

复用既有入口，例如在项目根目录运行：

```sh
npm run --silent lookup -- --view risk --use digital-signature --property signature-authenticity --modulus 1024 RS256 iana.jose.alg
npm run --silent lookup -- --view risk --use digital-signature --property signature-authenticity --modulus 2048 RS256 iana.jose.alg
npm run --silent lookup -- --view risk --use digital-signature --property signature-authenticity RS256 iana.jose.alg
```

对照三次输出，分别记录短模长分支的命中、排除和待补条件，并检查量子分支自身的威胁前提。并行写库时，可用同批已经验证的公开导出重放，例如在以上命令的 `--view` 前加 `--snapshot <同批-public.json>`。记录 `release.data_revision`，批次收笔后在最终版本复跑。一个链接可以支持多个命题；统计逐条验收应以实际检查的命题或场景为单位。

## 盲测中的误判

| 本库真实案例 | 接受候选前可重做的检查 |
|---|---|
| strongSwan 抓取片段中找不到 `prfsha384` | 回到原页的 PRF 表，核对同一行的关键字、算法名与编号。原行存在，记录为取文截断。类似地，某文档搜索不到 MD5，仅证明该检索的结果；要认定批准状态，须给出适用制度和具有排他性的清单或明文规定。[strongSwan PRF 表](https://docs.strongswan.org/docs/latest/config/proposals.html#_pseudo_random_functions) |
| P-192 源文件含 `{{comparison}}`，PBES1 的作用域只写 `scope.from` | 用固定快照分别查询 `ecdh-p192` 和 `pbes1`，交回公开结果中的 decision ID、reason 和 scope，并与作者字段核对。模板经发布器展开，作用域从所引事实继承。只有实际消费入口仍呈现错误或遗漏时，才报相应输出缺陷。 |
| RC2 论文讨论长密钥，库里有两条短密钥裁决 | 摘录库中两个 `scope.when` 的参数、单位和界值。分别判断新论文能否推翻已有裁决，以及能否补充已有范围之外的事实。理论选择明文模型的可行性和实际部署条件须各有证据。[CRYPTREC 评估](https://www.cryptrec.go.jp/exreport/cryptrec-ex-1042-2001.pdf) |
| NIST 同一版本出现两个不同的 RSA 模长 | 重开 SP 800-131A Rev. 2 §3 印刷页 10。正文列 1792 位，脚注 39 写 1732 位。交回两个定位并指出库中数值取自正文，方便维护者区分来源内部差异与库内抄错。[原出版物](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-131Ar2.pdf#page=16) |

验收者独立复核后，将“已有断言确有错误”“新场景缺证”“编辑改善”“核查受限”和“候选被反证”分别回填。对声称影响扫描结果的缺陷，保留查询输入、实际输出字段、版本及期望差异。汇总时以“记录 ID、命题和场景”去重，同时检查各批小计与总数。

衡量新版派单的效果时，可让同一模型在两个独立新会话按新旧派单核查同一组未见样本，隐藏答案与对方输出。样本含已独立裁定的错误和正确记录，另行确认模型发现的意外真错。报告查准率（成立的错误指控 / 已裁定的错误指控）、检出率（找出的已知错误 / 样本内已知错误），并列出未能核查的数量及原因。自然挑错样本缺乏独立真值时，仅报告核实结果；分母为零时保留空值。
