# Muse 盲审补证与裁决验收

2026-12-11。基线为 `3fbcc9d`，方法学 0.3.0。Muse 在 19 个真实样本中提出候选，Codex 分工重开一手资料，另由主代理核对来源、正式导出及查询结果。本轮采纳以下四项。盲测没有预设真值，未测量 Muse 的准确率。

| 对象 | 入库范围与验收边界 |
|---|---|
| TLS 静态 RSA | `tls-rsa-kt-crqc-premaster-decision` 评估 TLS 1.2 预主密钥的机密性。依据实际协商、匹配的服务器 RSA 公钥和已获得的加密预主密钥，在 CRQC 假设下匹配 M-QV-001。最终裁决以已观测 RSA 模长至少 2048 位为界，给较短模数保留经典强度优先评估的空间。Shor 攻击事实本身也适用于较短模数。三个已建模的非 EXPORT 套件 0x002F、0x0035、0x003B 分别关联到同一条裁决。密钥传输、记录层机密性和实现预言机分别核对。[RFC 5246 §7.4.7.1](https://www.rfc-editor.org/rfc/rfc5246.html#section-7.4.7.1) · [附录 C](https://www.rfc-editor.org/rfc/rfc5246.html#appendix-C) · [NIST IR 8547 §2.1.2](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf) · [SP 800-131A Rev. 2 §6](https://doi.org/10.6028/NIST.SP.800-131Ar2) |
| TLS-SRP | RFC 5054 附录 A 的 1024 位与 1536 位群分别有强度事实。ECRYPT II 表 7.3 的 73 位、89 位是当时模型对素数域离散对数成本的对称等效估算。OpenSSL 3.5 文档证实两个群可按标识查取，实际连接选择的群仍待观测。保留原有 2048 位、匹配 verifier 与握手记录条件下的量子裁决。[RFC 5054 §3.2](https://www.rfc-editor.org/rfc/rfc5054.html#section-3.2) · [ECRYPT II 表 7.3](https://cordis.europa.eu/docs/projects/cnect/6/216676/080/deliverables/002-DSPA20.pdf#page=40) · [OpenSSL 参数查询](https://docs.openssl.org/3.5/man3/SRP_create_verifier/) |
| OPAQUE | 仅为 RFC 9807 的 ristretto255、P-256 两个 3DH 配置加入会话密钥事实。条件含双方临时份额、匹配的长期公钥、身份与上下文。登录响应会掩蔽服务器长期公钥，单凭一次握手记录不足以确认全部条件。另核实 opaque-ke 4.0.1 提供 TripleDh 接口。口令保护和其他 AKE 各有不同前提，OPAQUE 保持零裁决。[RFC 9807 §§6.3–6.4](https://www.rfc-editor.org/rfc/rfc9807.html#section-6.3) · [附录 B](https://www.rfc-editor.org/rfc/rfc9807.html#appendix-B) · [opaque-ke 4.0.1](https://docs.rs/opaque-ke/4.0.1/opaque_ke/) |
| RC2 | CRYPTREC 报告中约 2⁶⁰ 是单密钥理论模型要求的选择明文数量。作为研究事实记录其前提和实用性限制，保留按有效密钥位数、输入密钥字节数区分的两条短密钥裁决。128 位有效密钥配合 16 字节输入时，两条原有短密钥裁决均排除。[CRYPTREC 报告摘要及 §3](https://www.cryptrec.go.jp/exreport/cryptrec-ex-1042-2001.pdf) |

### 验收入口

前后两份公开导出均有 164 个实体。本次新增 13 条事实、8 条证据、1 条直接裁决和 3 条套件投影。逐项比较确认原有 126 条直接裁决、35 条投影均保留。启用历史快照后 78 项测试全部通过，发布演练及本次发布差异核对均通过。

运行 `npm run check` 与 `npm run check:release`。查询回归覆盖套件名、代码点、缺参、显式相反观测、模长边界、错误协议和用途。仅指定套件时可用下面的命令查看裁决仍缺哪些条件。

```sh
npm run --silent lookup -- --view risk 0x00,0x35 iana.tls-cipher-suites
```

本轮暴露的取文截断、发布模板与继承作用域误读、原断言范围外推，以及来源正文与脚注不一致，均已纳入[维护者校准样例](../../.agents/skills/crypto-evidence-review/references/calibration.md#盲测中的误判)。向研究者派发未见样本时可单独使用[盲审任务单](../../.agents/skills/crypto-evidence-review/references/blind-review.md)。

### 两轮配对盲测与收尾

在 `be6191b` 上，旧、新任务单各用一个独立 Muse 会话核查每轮相同的八条命题。两轮各含四条已核实的错误和四条正确断言。第一轮由调度者给查询结果，第二轮要求找回被截断的原表、实际执行查询并区分规范许可和部署事实。每轮两组都检出四条错误，误报与无法核查数均为零。两轮均未观察到新版提高查准率或检出率。第一轮旧单另猜测被排除的裁决可能为已匹配；公开查询将该类结果列在 `excluded_decisions`，其适用性为 `excluded`。这个额外评论未计入预先指定的八题。[查询契约](../DATA_CONTRACT.md#exports-and-lookup)

收尾复核补入 TLS NULL 原文定位、SLH-DSA-SHAKE-256s 的类别 5 裁决依据，以及 RSA 历史模长在 NIST 正文和脚注中的差异。三个场景沿用原有风险等级及适用范围。[RFC 5246 §6.2.3.1](https://www.rfc-editor.org/rfc/rfc5246.html#section-6.2.3.1) · [FIPS 205 表 2](https://doi.org/10.6028/NIST.FIPS.205) · [SP 800-131A Rev. 2 §3](https://doi.org/10.6028/NIST.SP.800-131Ar2)
