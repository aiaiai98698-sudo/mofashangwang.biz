<div align="center">

<img src="./docs/public/avatar.webp" alt="MagicNet Atlas Logo" width="96" height="96" />

# MagicNet Atlas · 魔法上网

**中文网络技术知识图谱 · 六大平台代理客户端百科 · 33 家机场品牌数据库与消费决策平台**

[![Website](https://img.shields.io/badge/Website-mofashangwang.biz-4F46E5?style=flat-square&logo=google-chrome&logoColor=white)](https://mofashangwang.biz/)
[![VitePress](https://img.shields.io/badge/VitePress-1.6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitepress.dev/)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-42B883?style=flat-square&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Pagefind](https://img.shields.io/badge/Search-Pagefind_1.6-0EA5E9?style=flat-square)](https://pagefind.app/)
[![Pages](https://img.shields.io/badge/Static_Pages-94_Indexable-10B981?style=flat-square)](https://mofashangwang.biz/sitemap/)

[在线访问](https://mofashangwang.biz/) · [品牌数据库](https://mofashangwang.biz/brands/) · [价格排行榜](https://mofashangwang.biz/pricing/) · [消费决策工具箱](https://mofashangwang.biz/tools/) · [网络实验室](https://mofashangwang.biz/lab/)

</div>

---

## ✨ 项目简介

**MagicNet Atlas（魔法上网）** 是一个基于 **VitePress + Vue 3 + TypeScript + Pagefind** 构建的全静态（SSG）内容与数据驱动站点，聚焦跨境网络基础设施科普、多端代理客户端配置、33 家机场品牌同口径数据建档以及自动化 SEO / GEO / AEO 工程化交付。

全站零后端依赖，编译输出纯静态 HTML + 离线中文全文索引，可直接部署至 Apache、Nginx、Cloudflare Pages 或任意静态托管平台。

---

## 🚀 核心特性

| 模块 | 核心能力 |
| :--- | :--- |
| **🗺️ 知识图谱架构** | 12 屏交互式知识地图首页 + 11 大支柱栏目 + 31 个二级专题 + 8 篇三级排障实战教程，全站点击深度 ≤ 2 层。 |
| **📊 33 家品牌数据库** | 覆盖 13 家重点推荐、16 家收录品牌与 4 家历史归档品牌；严格区分实付金额、每月重置流量与一次性总流量池，杜绝折算口径混淆。 |
| **💰 三大周期价格榜** | 独立呈现月付、年付、一次性不限时三张实时排序榜单，分离商业推荐位次与客观价格升序排序。 |
| **🧰 6 合 1 决策工具箱** | 内置需求匹配器、多品牌实时横向对比、不限时包时长测算、客户端兼容查询与故障诊断决策树。 |
| **🔍 Pagefind 中文检索** | 构建期自动生成离线全文索引（94 页 / 19,245+ 中文词），无需外部搜索服务即可实现毫秒级站内搜索。 |
| **📈 生产级 SEO / GEO** | 自动输出自引用 Canonical、94 页 1:1 Sitemap、`robots.txt`、3 级 `BreadcrumbList`、100% 匹配可见正文的 `FAQPage` JSON-LD，以及 IndexNow 批量推送套件。 |

---

## 🏗️ 系统架构与构建流水线

```mermaid
flowchart LR
    A["结构化数据源<br/>brands.json / affiliates.json"] --> B["数据一致性校验<br/>validate-data.mjs"]
    B --> C["VitePress 1.6 SSG<br/>94 可索引 HTML + 404 + Sitemap"]
    C --> D["Pagefind 离线索引<br/>zh-CN 19,245+ 词条"]
    D --> E["产物自动化验收<br/>verify-dist.mjs"]
    E --> F["静态部署产物<br/>docs/.vitepress/dist/"]
```

---

## 📁 目录结构

```text
mofashangwang.biz/
├── docs/
│   ├── .vitepress/
│   │   ├── config.ts              # 导航、多专题侧边栏、SEO Head、JSON-LD Schema 与 Sitemap
│   │   ├── data/                  # 统一数据底座（brands.json / affiliates.json / clients.ts / 图谱）
│   │   └── theme/                 # MagicNet Atlas 主题、HomeLayout、品牌卡、价格榜与工具箱组件
│   ├── public/                    # 静态资源（avatar.webp / og-cover.png / robots.txt / .htaccess）
│   ├── brands/                    # 33 家品牌档案页与筛选目录
│   ├── articles/                  # 三级长尾实战与排障教程
│   ├── compare/                   # 同口径品牌横向深度对比
│   ├── clients/                   # Windows / macOS / iOS / Android / Linux / OpenWrt 指南
│   ├── network/                   # 线路、协议、节点、测速与网络基础百科
│   ├── pricing/                   # 月付 / 年付 / 一次性价格数据库
│   ├── recommend/                 # 综合推荐、Clash 兼容、低预算、IEPL 专线专题
│   ├── scenarios/                 # AI 办公、流媒体、远程办公、低预算备用方案
│   ├── troubleshooting/           # 连接超时、订阅报错、DNS / TUN 冲突排障手册
│   ├── lab/                       # 网络实验室 Observatory 与评测方法论
│   └── tools/                     # 6 合 1 交互式消费决策工具箱
├── scripts/
│   ├── validate-data.mjs          # 33 家品牌与返佣数据构建前强校验
│   ├── generate-brand-pages.mjs   # 差异化品牌档案生成脚本（保留旗舰手工页）
│   ├── verify-dist.mjs            # 构建后 HTML / Sitemap / Robots / Pagefind / .htaccess 验收
│   └── indexnow/                  # Bing / IndexNow 手动批量提交脚本（PS1 / Python / BAT）
├── project-docs/                  # 站点架构、实体图谱、关键词矩阵与运维交付文档
├── reports/                       # 内链审计、内容生产与多阶段升级进度报告
└── Preventive_SEO_Audit_Report.md # 上线前预防性 SEO 与 GEO 全站审计报告
```

---

## 🛠️ 快速开始

### 环境要求
- **Node.js** `>= 18`（推荐 `v20` / `v22` / `v24`）
- **npm** `>= 9`

### 安装与运行

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run docs:dev

# 3. 执行完整生产构建（数据校验 → VitePress 构建 → Pagefind 索引 → 产物验收）
npm run docs:build

# 4. 本地预览生产构建产物
npm run docs:preview

# 5. 单独校验品牌与推广链接数据一致性
npm run data:validate
```

---

## 🌐 部署与搜索引擎接入

### 1. 静态部署（Apache / Nginx / Cloudflare）
执行 `npm run docs:build` 后，将 `docs/.vitepress/dist/` 目录内全部文件上传至站点根目录即可：
- **Apache**：已内置 `docs/public/.htaccess`，自动配置 `http/www → https://mofashangwang.biz` 301 重定向、真实 `ErrorDocument 404 /404.html`、Gzip 压缩与缓存头。
- **Cloudflare**：若套用 Cloudflare，请确保 WAF / Bot Fight Mode 未对 `Googlebot`、`bingbot`、`Baiduspider`、`yisouspider` 施加 JS Challenge 或 403/429 拦截。

### 2. 站长平台静态验证预留位
在 [docs/.vitepress/config.ts](./docs/.vitepress/config.ts) 顶部 `SITE_VERIFICATION` 中填入对应验证码（或配置环境变量 `GOOGLE_SITE_VERIFICATION`、`BING_SITE_VERIFICATION`、`SHENMA_SITE_VERIFICATION`、`BAIDU_SITE_VERIFICATION`）后重新构建，验证码会直接写入静态 `<head>` 源码中。

### 3. IndexNow 首批索引推送
站点上线后，可使用 `scripts/indexnow/submit-indexnow.ps1` 或 `submit-indexnow.py` 一键向 Bing / IndexNow 提交全部 94 个规范 URL。

---

## 📋 数据口径与商业披露

- 本站为独立第三方知识图谱与评测数据库，部分商业推广链接可能为本站带来佣金，全站商业推广外链均严格遵循 `rel="nofollow sponsored noopener"` 规范。
- 商业主推排序与客观价格排序、需求匹配筛选严格分离；所有文字测速与截图证据均标注采样日期与测试条件，不虚构评分或未经验证的实测结论。
- 商务与勘误联系：Telegram `@XXFF555333`

---

<div align="center">
  <sub>Built with VitePress · Vue 3 · TypeScript · Pagefind · MagicNet Atlas</sub>
</div>
