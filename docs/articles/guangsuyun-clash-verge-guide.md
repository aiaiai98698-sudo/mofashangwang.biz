---
title: 光速云 Clash Verge Rev 订阅导入与 AI 分流规则配置实战教程
description: 面向 Windows 与 macOS 用户的实战教程：从安装开源 Clash Verge Rev（Mihomo 内核）、导入光速云 Clash 订阅、开启规则分流到将 ChatGPT/Claude 固定锁定新加坡或美国节点。
updatedAt: 2026-12-01
---

# 光速云 Clash Verge Rev 订阅导入与 AI 分流规则配置实战

> **核心结论（Answer-First）**：[光速云](/brands/guangsuyun.html)（本站第一商业主推）资料明确支持自研客户端与 Clash / Shadowrocket 第三方订阅双模式。在 Windows 或 macOS 上使用开源活跃维护的 **Clash Verge Rev（Mihomo 内核）** 导入光速云订阅，只需 **4 个步骤（装官方版 → 复制 Clash 订阅 → 开启规则模式 → 为 AI 域名单独锁区）**，即可同时兼顾国内网站高速直连与 ChatGPT/Claude/GitHub 稳定访问。

## 一、适用平台与前置条件

- **适用系统**：Windows 10/11（`x64` / `arm64`）、macOS（区分 Apple Silicon `aarch64` 与 Intel `x64`）、Linux 桌面端。
- **前置准备**：
  1. 从官方 GitHub Releases 下载并安装最新版 [Clash Verge Rev](/clients/windows.html#clash-verge-rev)（切勿使用停更的原版 Clash for Windows）。
  2. 拥有有效订阅账号（如尚未注册可查看 [光速云完整套餐与优惠码 AMM 说明](/brands/guangsuyun.html) ；页面含推广链接，通过链接注册可能为本站带来佣金）。
  3. 确认本机已关闭其他同时运行的 VPN、游戏加速器或浏览器 Proxy SwitchyOmega 插件。

---

## 二、标准 4 步导入与配置流程

### 第 1 步：在光速云后台获取 Clash 订阅链接
登录用户中心，进入订阅管理页，优先点击 **“复制 Clash 订阅链接”**（不要直接复制单节点链接，也不要手动框选导致末尾字符截断）。

### 第 2 步：导入订阅并更新配置
1. 打开 Clash Verge Rev，进入左侧 **“订阅（Profiles）”** 菜单。
2. 将刚刚复制的订阅 URL 粘贴到顶部输入框，点击 **“导入（Import）”**。
3. 导入成功后点击该订阅卡片激活（卡片高亮），并点击右上角刷新图标确认拉取成功。
4. 若提示超时，请先关闭旧的系统代理开关后重试，详见 [订阅更新失败排查](/troubleshooting/subscription.html)。

### 第 3 步：切换规则模式与测试节点延迟
1. 进入左侧 **“代理（Proxies）”** 页面，确认顶部模式为 **规则（Rule）**（不要长期挂在全局模式）。
2. 点击测速图标发起 **URL Test（真连接测试）**，观察香港、台湾、新加坡、日本、美国节点返回延迟。
3. 日常浏览策略组可选择低延迟的 **香港 / 新加坡** 节点（参考 2026-10-19 非晚高峰历史文字记录，光速云香港延迟 22ms、新加坡 46ms）。

### 第 4 步：为 ChatGPT / Claude / Gemini 单独锁区
1. 在策略组列表中找到 **AI / OpenAI / ChatGPT** 分组（若订阅自带该策略组）。
2. 将该分组固定选择为 **新加坡、日本、台湾或美国** 中的某一个稳定单节点，**切勿选香港节点**，也不要将其挂在频繁自动跳区的轮询组下。
3. 返回 **“设置（Settings）”**，打开 **“系统代理（System Proxy）”** 开关；如果你是开发者需要让终端 Git/Cursor/Docker 走代理，先安装 **服务模式（Service Mode）** 再开启 **TUN 模式**。

---

## 三、配置成功验证清单

1. 打开百度或微信网页版：确认秒开且 IP 归属仍为本地宽带（证明国内直连分流生效）。
2. 打开 Google 或 GitHub：确认流畅加载（证明海外代理生效）。
3. 打开 ChatGPT / Claude：确认出口地区为新加坡/日本/美国而非香港，未提示地区限制。

## 四、常见报错与延伸阅读

- TUN 开启失败或退出后断网：[Windows Clash Verge Rev TUN 断网修复手册](/articles/clash-verge-tun-fix.html)
- 所属二级专题：[Clash 兼容机场专题](/recommend/clash.html) · [Windows 客户端指南](/clients/windows.html)
- 品牌完整评测：[光速云旗舰深度评测](/brands/guangsuyun.html)
