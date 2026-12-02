# 全站内部链接与自动相关引擎质量报告

1. **自动相关文章引擎（`RelatedKnowledge.vue` + `content-graph.ts`）**：
   - 挂载于 `MagicLayout.vue` 的 `#doc-after` 插槽，经 VitePress SSR 静态输出至 HTML（无 JS 环境下同样可抓取）。
   - 采用确定性语义映射（零随机波动），每条推荐附带可读关系标签（如“配套实战教程”“主力档同口径对比”“相关故障排错”），自动排除当前页与重复链接，并提供一键返回上级支柱入口。
2. **商业与推广链接合规**：
   - 全部推广链接保持原始 URL、Hash、大小写与推广码（光速云 `https://sahude.gsyvipaff.com/#/?code=keqgvT5Y`，优惠码 `AMM`），统一带有 `target="_blank" rel="nofollow sponsored noopener"` 及佣金披露。
3. **索引协同**：
   - `sitemap.xml`、`robots.txt`、HTML `/sitemap/` 与 Pagefind 中文全文索引（94 页 / 15,285 词条）全部同步更新并通过验证。
