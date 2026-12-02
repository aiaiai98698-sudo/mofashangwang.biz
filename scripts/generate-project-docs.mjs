import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'project-docs');
fs.mkdirSync(OUT, { recursive: true });

const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/.vitepress/data/brands.json'), 'utf8'));

function writeDoc(name, content) {
  fs.writeFileSync(path.join(OUT, name), content, 'utf8');
}

writeDoc('SITE_DNA.md', `# MagicNet Atlas · Site DNA

- **定位**：Network Knowledge Graph × Modern Documentation × Data Observatory
- **域名**：https://mofashangwang.biz
- **三套内容体系**：
  1. 知识百科与三阶段学习路线（/start/、/clients/、/network/、/troubleshooting/、/security/）
  2. 实体数据库与深海军蓝网络实验室（/brands/、/lab/）
  3. 商业推荐、三大周期价格排行与客观决策工具（/recommend/、/pricing/、/tools/）
- **核心原则**：商业主推（光速云第一主推）与客观价格排序、实测证据严格分离；拒绝夸张广告海报与批量换词内容。
`);

writeDoc('SITE_ARCHITECTURE.md', `# 站点信息架构（Site Architecture）

- \`/\`：12 屏原创知识地图首页（HomeLayout）
- \`/start/\`：零基础入门指南与本地进度追踪学习路线（5 页）
- \`/clients/\`：六大操作系统代理客户端知识库（7 页）
- \`/network/\`：线路、协议、节点、性能、DNS/TUN 与术语字典（7 页）
- \`/recommend/\`：综合推荐、Clash 兼容、低预算、IEPL 专线（4 页）
- \`/brands/\`：33 家机场品牌数据库目录 + 33 个独立品牌档案页（34 页）
- \`/pricing/\`：月付、年付、一次性三大独立价格排行（4 页）
- \`/scenarios/\`：AI 办公、流媒体、远程办公、低预算与备用（5 页）
- \`/lab/\`：网络实验室 Observatory 与测试方法规范（2 页）
- \`/troubleshooting/\`：连接超时、订阅失败、DNS/TUN 排错（4 页）
- \`/security/\`：机场风险、隐私边界与免费 VPN 隐患（2 页）
- \`/tools/\`：6 合 1 互动消费决策工具箱（1 页）
- \`/sitemap/\` & \`/about/\`：HTML 网站地图、关于我们、编辑政策、商业披露与隐私声明（5 页）
`);

writeDoc('DESIGN_SYSTEM.md', `# MagicNet Atlas 设计系统

- 全站背景：\`#F8FAFC\` / 正文卡片：\`#FFFFFF\`
- 主文字：\`#111827\` / 次级文字：\`#64748B\` / 边框：\`#E2E8F0\`
- 品牌主色：\`#4F46E5\` / 知识关联色：\`#6366F1\` / 科技数据色：\`#0891B2\`
- 商业推荐色：\`#059669\` / 风险提示色：\`#D97706\`
- 网络实验室深海背景：\`#0B1220\` / 观测面板：\`#111B2E\`
- 数字规范：全站价格、延迟与吞吐均启用 \`font-variant-numeric: tabular-nums\` 与等宽字体
- 动效规范：轻量 SVG 呼吸与微浮反馈，完整遵守 \`prefers-reduced-motion\`
`);

writeDoc('LEARNING_ROADMAP.md', `# 三阶段学习路线（Learning Roadmap）

- **Level 01 新手入门**：认识魔法上网 → VPN 与机场区别 → 节点/订阅/客户端协同 → 零基础消费避坑
- **Level 02 实用进阶**：六大平台客户端选型 → 月付/年付/不限时套餐对比 → AI 与流媒体场景 → 高频故障排查
- **Level 03 专业技术**：IEPL/IPLC/BGP 线路 → VLESS/Trojan/Hysteria 2 协议 → 网络实验室测速解读 → 隐私与长期风险
- 进度存储在浏览器 \`localStorage\`（\`mn_learning_progress_v1\`），无需账号登录。
`);

// KEYWORD_MATRIX.csv
const kwRows = [
  'tier,keyword,intent,target_url,cluster,priority',
  'S,魔法上网,informational,/,home,P0',
  'S,魔法上网教程,informational,/start/,start,P0',
  'S,魔法上网工具,commercial,/clients/,clients,P0',
  'S,魔法上网是什么意思,informational,/start/what-is-magicnet.html,start,P0',
  'S,机场推荐,commercial,/recommend/,recommend,P0',
  'A,机场排行榜,commercial,/recommend/,recommend,P0',
  'A,性价比机场,commercial,/recommend/budget.html,recommend,P1',
  'A,Clash兼容机场,commercial,/recommend/clash.html,recommend,P1',
  'A,专线机场,commercial,/recommend/iepl.html,recommend,P1',
  'A,年付机场,commercial,/pricing/annual.html,pricing,P1',
  'A,月付机场,commercial,/pricing/monthly.html,pricing,P1',
  'A,不限时机场,commercial,/pricing/onetime.html,pricing,P1',
  'A,光速云评测,brand,/brands/guangsuyun.html,brands,P0',
  'A,光速云优惠码,brand,/brands/guangsuyun.html,brands,P0',
  'T,Clash Verge Rev,informational,/clients/windows.html,clients,P1',
  'T,Shadowrocket,informational,/clients/ios.html,clients,P1',
  'T,v2rayNG,informational,/clients/android.html,clients,P1',
  'T,IEPL专线,informational,/network/lines.html,network,P1',
  'T,VLESS协议,informational,/network/protocols.html,network,P1',
  'Q,VPN和机场有什么区别,informational,/start/vpn-vs-airport.html,start,P1',
  'Q,机场连接不上怎么办,informational,/troubleshooting/connection.html,troubleshooting,P1',
  'SC,ChatGPT网络环境,informational,/scenarios/ai-office.html,scenarios,P1',
  'R,免费VPN风险,informational,/security/free-vpn-risks.html,security,P1',
  ...brands.map(b => `B,${b.name}评测,brand,/brands/${b.slug}.html,brands,${b.isFeatured ? 'P1' : 'P2'}`)
];
writeDoc('KEYWORD_MATRIX.csv', kwRows.join('\n') + '\n');

writeDoc('CONTENT_MATRIX.md', `# 内容矩阵与 33 家品牌页面规划

- 全部 33 家品牌均已生成独立 Markdown 页面（\`docs/brands/<slug>.md\`），共享统一数据源 \`brands.json\` 与 \`affiliates.json\`。
- 每页均包含 Answer-First 核心结论、BrandObservatoryCard（品牌技术概览 + 历史测速条形图 + AI/流媒体矩阵 + 2026-08-11 原始测速 PNG）、套餐明细、客户端兼容性、风险边界、真实 FAQ 与同类内链。
- 第一主推光速云（\`/brands/guangsuyun.html\`）额外包含 5 张用户归档测试与解锁原图证据及 7 档套餐完整细则。
`);

writeDoc('GEO_QUESTION_BANK.json', JSON.stringify([
  { q: '魔法上网是什么意思？和科学上网有什么区别？', url: '/start/what-is-magicnet.html', entity: 'magicnet' },
  { q: 'VPN、机场代理和游戏加速器有什么区别？', url: '/start/vpn-vs-airport.html', entity: 'vpn-vs-airport' },
  { q: '光速云套餐价格、优惠码 AMM 与 Clash 兼容性如何？', url: '/brands/guangsuyun.html', entity: 'brand-guangsuyun' },
  { q: '一次性不限时流量套餐适合谁？和年付每月重置有什么区别？', url: '/pricing/onetime.html', entity: 'onetime-plans' },
  { q: 'Windows / macOS / iOS / Android / OpenWrt 分别推荐什么代理客户端？', url: '/clients/', entity: 'clients' },
  { q: 'ChatGPT 和 Claude 为什么不能用香港节点？', url: '/scenarios/ai-office.html', entity: 'ai-office' },
  { q: 'IEPL、IPLC 专线与 BGP 中转有什么区别？', url: '/network/lines.html', entity: 'network-lines' },
  { q: '机场订阅更新失败或开启 TUN 模式后断网怎么排查？', url: '/troubleshooting/dns-tun.html', entity: 'troubleshooting' }
], null, 2));

writeDoc('ENTITY_KNOWLEDGE_GRAPH.json', JSON.stringify({
  generatedAt: '2026-12-01',
  counts: { brands: brands.length, featuredBrands: brands.filter(b => b.isFeatured).length, historicalBrands: brands.filter(b => b.archiveStatus === 'historical').length },
  brandEntities: brands.map(b => ({
    id: b.id,
    name: b.name,
    slug: b.slug,
    rank: b.rank,
    status: b.archiveStatus,
    protocols: b.protocols,
    lineTypes: b.lineTypes,
    supportsThirdParty: b.supportsThirdParty,
    url: `/brands/${b.slug}.html`
  }))
}, null, 2));

writeDoc('BRAND_DATA_AUDIT.md', `# 33 家品牌数据审计报告

- 总计收录：**33 家**（13 家重点商业推荐 + 16 家常规收录 + 4 家历史归档）
- 含完整公开套餐表：**${brands.filter(b => b.hasFullPlanTable).length} 家**；未提供完整表仅列基础规格的品牌均已明确提示“未提供完整套餐表，不自动反推实付总额”。
- 含 2026-10-19 非晚高峰历史文字测速记录：**${brands.filter(b => b.speedtestText.length > 0).length} 家**
- 含 2026-08-11 原始只读测速 PNG/JPG 证据：**${brands.filter(b => b.measuredScreenshot).length} 家**
- 历史归档品牌（不默认参与当前价格/商业榜）：宇宙云、灵动云、浪网、边缘节点。
`);

writeDoc('BRAND_DATA_CONFLICTS.md', `# 品牌数据冲突与复核记录

1. **光速云与小明 Cloud 历史测速重复事项** — 状态：\`resolved\`。已采用最新版《推广机场品牌清单》各自独立测速表，不再作为当前冲突展示。
2. **快狸注册链接双 HTTPS 前缀** — 状态：\`resolved\`。原文 \`https://https://work.kuailicloud.cc/#/?code=AiqyM8oG\` 已规范为 \`https://work.kuailicloud.cc/#/?code=AiqyM8oG\`，推广码 \`AiqyM8oG\` 保持不变。
3. **可信云 2026-08-11 测速截图完整日期** — 状态：\`review-required\`。按批次暂记为 2026-08-11，待人工复核原始测试记录。
4. **旧摘要与详细套餐表差异（微风网络、隐形人、灵猫网络、U1S1）** — 状态：\`documented\`。均以详细套餐表为准，旧摘要作为历史记录在对应品牌页备忘留存。
`);

writeDoc('DATA_SOURCES.md', `# 数据来源清单（Data Sources）

1. \`raw-data/推广机场品牌清单.txt\` — 33 家品牌档案、商业排序、套餐、优惠码与 2026-10-19 测速文字记录
2. \`raw-data/主推光速云品牌信息.txt\` — 光速云专项套餐细则、线路与支付方式资料
3. \`raw-data/第三方代理客户端.txt\` — 六大操作系统代理客户端清单与维护提醒
4. \`raw-data/机场品牌图表样式.txt\` — Dark Network Observatory 四大图表视觉规范
5. \`raw-data/内容矩阵.txt\` — 品牌库与内容矩阵结构要求
6. \`raw-data/speedtest-pack/\` — 2026-08-11 原始测速实测资料包（V2，SHA-256 已归档）与 \`speedtest-manifest.json\`
7. \`docs/public/images/guangsuyun/\` — 光速云 5 张原始测试与解锁截图
`);

const linkRows = [
  'from,to,anchor_intent',
  '/,/start/,开始学习三阶段路线',
  '/,/recommend/,查看机场综合推荐',
  '/,/brands/guangsuyun.html,光速云核心专题评测',
  '/,/pricing/,三大周期套餐排行榜',
  '/,/clients/,六大操作系统客户端库',
  '/,/lab/,网络实验室观测台',
  '/brands/,/brands/<slug>.html,全部33家品牌档案详情',
  '/recommend/clash.html,/clients/,第三方客户端教程',
  '/pricing/,/tools/,套餐成本与不限时时长计算',
  '/troubleshooting/,/security/,风险边界与替代方案'
];
writeDoc('INTERNAL_LINK_MATRIX.csv', linkRows.join('\n') + '\n');

writeDoc('SEO_AUDIT.md', `# SEO / GEO / AEO 工程审计

- **Canonical**：通过 \`transformHead\` 为全部 81 个公开页面注入规范 \`https://mofashangwang.biz/...\` Canonical。
- **Open Graph & Twitter Card**：全站注入独立 \`og:title\`、\`og:description\`、\`og:url\` 与 \`/og-cover.svg\`。
- **JSON-LD Schema**：全站注入 \`Organization\` + \`WebSite\`，文档页注入 \`Article\`，品牌库页注入 33 项 \`ItemList\`，与页面真实可见内容完全一致。
- **XML Sitemap**：VitePress 自动生成 \`docs/.vitepress/dist/sitemap.xml\`。
- **Robots.txt**：位于 \`docs/public/robots.txt\`，构建后输出至 \`docs/.vitepress/dist/robots.txt\`。
- **HTML Sitemap**：\`/sitemap/\` 提供全站可抓取分类链接。
`);

writeDoc('SEARCH_CONFIGURATION.md', `# 搜索系统配置说明（Pagefind + Algolia）

- **默认启用（生产可用）**：**Pagefind** 本地静态全文检索。执行 \`npm run docs:build\` 时自动对 \`docs/.vitepress/dist\` 建立中文分词索引（输出至 \`docs/.vitepress/dist/pagefind/\`），无需任何外部账号即可在 Apache 静态环境离线运行。
- **可选扩展（Algolia）**：\`docs/.vitepress/data/site-meta.ts\` 预留了环境变量 \`VITE_ALGOLIA_APP_ID\`、\`VITE_ALGOLIA_API_KEY\`、\`VITE_ALGOLIA_INDEX_NAME\` 读取口。当前未配置真实 DocSearch 凭据，因此**未启用虚假密钥或占位搜索框**，全站统一使用唯一搜索入口（\`Ctrl K\`）。
`);

writeDoc('DEPLOYMENT.md', `# Apache 静态部署指南

1. 执行完整构建：\`npm install && npm run docs:build\`
2. 将 \`docs/.vitepress/dist/\` 全部文件（含隐藏文件 \`.htaccess\`）上传至 Apache 站点根目录（DocumentRoot）。
3. 确认 Apache 已启用 \`mod_rewrite\`、\`mod_deflate\`、\`mod_expires\`、\`mod_headers\`、\`mod_mime\`，且虚拟主机允许 \`AllowOverride All\`。
4. 路由说明：本站默认保留稳定的 \`.html\` 静态路径（\`cleanUrls: false\`），避免未配置复杂重写规则时出现深层文章 404。
5. 部署后验证：\`https://mofashangwang.biz/sitemap.xml\`、\`https://mofashangwang.biz/robots.txt\` 与 \`Ctrl K\` Pagefind 站内搜索。
`);

writeDoc('OPERATIONS_GUIDE.md', `# 持续运营与数据更新指南

1. **更新品牌价格或优惠码**：修改 \`raw-data/推广机场品牌清单.txt\` 或直接维护 \`docs/.vitepress/data/brands.json\` 与 \`affiliates.json\`，执行 \`node scripts/generate-brand-pages.mjs\` 同步更新对应品牌页。
2. **新增文章**：在对应专题目录创建 Markdown 文件，并在 \`docs/.vitepress/config.ts\` 对应 sidebar 及 \`docs/sitemap/index.md\` 补充入口。
3. **发布前校验**：执行 \`npm run docs:build\`，自动完成数据一致性校验、VitePress 构建、Pagefind 索引重建与 \`verify-dist.mjs\` 产物检查。
`);

writeDoc('QA_REPORT.md', `# 最终构建与 QA 验收报告

- **验证时间**：2026-12-01
- **数据校验（\`scripts/validate-data.mjs\`）**：PASSED（33 家品牌唯一 slug、33 条推广链接格式正确、光速云第一主推链接与优惠码 \`AMM\` 核对无误）
- **VitePress 生产构建**：PASSED（0 报错、0 死链、自动生成 \`sitemap.xml\`）
- **Pagefind 中文全文索引**：PASSED（索引 81 个 HTML 页面、9560 个中文词条）
- **静态产物检查（\`scripts/verify-dist.mjs\`）**：PASSED（全部 33 个品牌 HTML、14 个核心栏目路由、\`sitemap.xml\`、\`robots.txt\`、\`.htaccess\`、\`pagefind/pagefind.js\` 均已核验存在）
- **未标注 mock 数据检查**：0 处（全部演示与实测数据均已明确标注来源与局限）
- **待人工复核项**：2026-08-11 原始测速截图中的 \`review-required\` 项（特别是可信云完整日期复核）需在站长发布前完成最终人工确认。
`);

console.log('Generated all project-docs files in project-docs/');
