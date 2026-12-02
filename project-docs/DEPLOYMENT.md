# Apache 静态部署指南

1. 执行完整构建：`npm install && npm run docs:build`
2. 将 `docs/.vitepress/dist/` 全部文件（含隐藏文件 `.htaccess`）上传至 Apache 站点根目录（DocumentRoot）。
3. 确认 Apache 已启用 `mod_rewrite`、`mod_deflate`、`mod_expires`、`mod_headers`、`mod_mime`，且虚拟主机允许 `AllowOverride All`。
4. 路由说明：本站默认保留稳定的 `.html` 静态路径（`cleanUrls: false`），避免未配置复杂重写规则时出现深层文章 404。
5. 部署后验证：`https://mofashangwang.biz/sitemap.xml`、`https://mofashangwang.biz/robots.txt` 与 `Ctrl K` Pagefind 站内搜索。
