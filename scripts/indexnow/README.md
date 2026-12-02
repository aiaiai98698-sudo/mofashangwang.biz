# IndexNow 手动提交工具集（`https://mofashangwang.biz`）

本目录提供符合 IndexNow 官方协议的 **Windows BAT、PowerShell 与 Python** 三套手动提交脚本，用于生产环境部署至 Apache 后向 Bing / Yandex / IndexNow 枢纽主动通知 URL 更新。

> **安全与合规原则**：
> 1. **切勿将私有密钥或管理令牌写入公开 Git 仓库**；
> 2. IndexNow 验证 Key 为公开协议要求的 8–128 位十六进制/字母数字串，需将 `<YOUR_KEY>.txt`（内容仅为 `<YOUR_KEY>`）部署至站点根目录 `https://mofashangwang.biz/<YOUR_KEY>.txt`；
> 3. **API 返回 HTTP 200/202 仅代表请求已被接收，不代表搜索引擎已完成抓取或正式收录**。

## 使用步骤

1. 生成一个随机 32 位 Key（例如使用 PowerShell：`[guid]::NewGuid().ToString('N')`）。
2. 在 `docs/public/` 下创建 `<YOUR_KEY>.txt`，文件内容仅写 `<YOUR_KEY>` 并随构建产物部署至 `https://mofashangwang.biz/<YOUR_KEY>.txt`。
3. 设置环境变量 `INDEXNOW_KEY=<YOUR_KEY>` 后，任选以下脚本运行（默认从 `docs/.vitepress/dist/sitemap.xml` 自动提取全部规范 URL）：
   - **PowerShell**：`.\scripts\indexnow\submit-indexnow.ps1`
   - **Python**：`python scripts/indexnow/submit-indexnow.py`
   - **BAT**：`scripts\indexnow\submit-indexnow.bat`
