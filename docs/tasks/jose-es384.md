# JOSE ES384 候选采集

- 状态：待复核
- 执行者：Grok 4.7（Cursor 子代理）
- 更新日期：2026-12-08
- 授权与范围：只为 `iana.jose.alg` 的 ES384 提交候选、必要的已有记录补丁和交接。本批没有需要修改的已审核记录。不推送，不切换分支。
- 类型：常规采集
- 前置依赖：当前工作区基线，以及已打开的 IANA 注册行、RFC 7518 §3.4、RFC 9864 和所列勘误。

## 输入与已有证据

授权对象是一个尚未入库的 JOSE alg。已有 `ecdsa-signature-fips186` 可作目标方案。RFC 7518 §3.3、§3.5 和已有 JOSE 行证据都不覆盖 ES384，因此不扩展那些证据 ID。

## 交付物与验收

| 产物路径 | 可观察的验收条件 | 验证方式 |
| --- | --- | --- |
| [../../data/candidates/entity/jose-es384.yaml](../../data/candidates/entity/jose-es384.yaml) | 登记主张与实现要求主张分离；风险视图能读到 P-384 和 SHA-384 | 文献核对；结构见 validate |
| [../../data/candidates/evidence/](../../data/candidates/evidence/) | IANA 行、RFC 7518 §3.4 和 RFC 9864 §2.1、§4.2.2 可定位 | 复核者重开原文 |
| [../../handoff.md](../../handoff.md) | 写明未知项、预期查询和已有证据反查增量 | 阅读交接 |

## 本次新增结果

新增 1 个候选实体、3 条候选证据、6 条主张。`npm run validate` 退出码 0，输出 `Data validation passed: 67 records, 167 claims.` 当前查询 ES384 为 unrecognized，因为候选不进入正式数据集。

## 阻塞与接续

- 阻塞：无。FIPS 186-4 正文、SEC1 和 RFC 7515 示例未打开，已记入缺口，不阻断这条注册候选。
- 下一步：另一名执行者按来源政策做文献复核，核对主张与原文后再决定是否转入 reviewed。
- 规则改进：没有触发规则变更。
