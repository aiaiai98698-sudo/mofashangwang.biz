# 持续运营与数据更新指南

1. **更新品牌价格或优惠码**：修改 `raw-data/推广机场品牌清单.txt` 或直接维护 `docs/.vitepress/data/brands.json` 与 `affiliates.json`，执行 `node scripts/generate-brand-pages.mjs` 同步更新对应品牌页。
2. **新增文章**：在对应专题目录创建 Markdown 文件，并在 `docs/.vitepress/config.ts` 对应 sidebar 及 `docs/sitemap/index.md` 补充入口。
3. **发布前校验**：执行 `npm run docs:build`，自动完成数据一致性校验、VitePress 构建、Pagefind 索引重建与 `verify-dist.mjs` 产物检查。
