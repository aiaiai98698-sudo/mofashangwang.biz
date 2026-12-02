# 搜索系统配置说明（Pagefind + Algolia）

- **默认启用（生产可用）**：**Pagefind** 本地静态全文检索。执行 `npm run docs:build` 时自动对 `docs/.vitepress/dist` 建立中文分词索引（输出至 `docs/.vitepress/dist/pagefind/`），无需任何外部账号即可在 Apache 静态环境离线运行。
- **可选扩展（Algolia）**：`docs/.vitepress/data/site-meta.ts` 预留了环境变量 `VITE_ALGOLIA_APP_ID`、`VITE_ALGOLIA_API_KEY`、`VITE_ALGOLIA_INDEX_NAME` 读取口。当前未配置真实 DocSearch 凭据，因此**未启用虚假密钥或占位搜索框**，全站统一使用唯一搜索入口（`Ctrl K`）。
