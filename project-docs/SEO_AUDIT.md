# SEO / GEO / AEO 工程审计

- **Canonical**：通过 `transformHead` 为全部 81 个公开页面注入规范 `https://mofashangwang.biz/...` Canonical。
- **Open Graph & Twitter Card**：全站注入独立 `og:title`、`og:description`、`og:url` 与 `/og-cover.svg`。
- **JSON-LD Schema**：全站注入 `Organization` + `WebSite`，文档页注入 `Article`，品牌库页注入 33 项 `ItemList`，与页面真实可见内容完全一致。
- **XML Sitemap**：VitePress 自动生成 `docs/.vitepress/dist/sitemap.xml`。
- **Robots.txt**：位于 `docs/public/robots.txt`，构建后输出至 `docs/.vitepress/dist/robots.txt`。
- **HTML Sitemap**：`/sitemap/` 提供全站可抓取分类链接。
