T0705-08 design tokens synced to RULES.md; no existing page styles changed.
T0705-04 merged T0705-04/07/08 wan-rules PRs; main is on WAN constitution v1.2 and design tokens, pending tag v2026.07.05-wan-rules-v1.2.
T0705-04 tag v2026.07.05-wan-rules-v1.2 pushed; main check_wan_constitution.sh PASS.
T0705-13 wan-rules v1.3 synced to CLAUDE.md.
T0705-15 rules slimmed: archived audit items to docs/archive, rewrote BJT entitlement/language/payment/security/architecture notes where applicable.

T0706-04 WAN 宪法 v1.4 已同步到 CLAUDE.md，MERGE_GATE 宪法版本校验保持启用；bjt 新题 mode 门禁在 bjt repo 落地。

T0706-24 WAN 宪法 v1.5 已同步到 CLAUDE.md；新增域名/API入口切换三同步与手动权益 entitlement_log 留痕红线。

T0707-14 WAN 宪法 v1.6 已同步到 CLAUDE.md，FREEZE.md 冻结区同步到仓库根目录；新增冻结区、任务三分类、CC 交付六栏规则。

HB-443（2026-11-28，B内容）：仅将公司成立年份改2015，英文established in 2015；个人2009到冲绳经历保留。精确文字/JSON-LD替换，其余字节守恒，支付/权益/预授权零影响。Wan已在交接E明确批准按原纯文字流程直接上线。

HB-1042 · 2026-12-26：七个语言首页在常见问题之后加「最新新闻」小块（最新 3 条，点进主站读正文）；数据在 content/news-cards.json，改完跑 node scripts/build-site-news.mjs。首批 BR-2026-135、133。只加公开首页内容，回退撤本PR。
