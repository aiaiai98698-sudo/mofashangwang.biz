---
title: iPhone / iPad (iOS) 代理客户端指南｜Shadowrocket、Stash、Quantumult X、Surge 选型与账号安全
description: iOS 与 iPadOS 代理客户端专题：全面对比 Shadowrocket（小火箭）、Stash、Quantumult X（圈 X）、Surge 5、Karing 与 Clash Mi 的付费政策、规则分流与海外 Apple ID 安全红线。
pageClass: mn-wide-page
aside: false
updatedAt: 2026-12-01
---

# iPhone / iPad (iOS / iPadOS) 代理客户端专题指南

> **核心提示（Answer-First）**：iOS 端代理应用在中国大陆 App Store 均未上架，需使用美区等海外区 Apple ID 获取，且并非全部免费——**Shadowrocket（小火箭）**、**Stash**、**Quantumult X（圈 X）** 在美区 App Store 显示为付费应用，**Surge 5** 含应用内购买；免费/开源方向可选择 **Karing**、**Clash Mi**、**Hiddify** 与 **sing-box (SFI)**。实际售价与上架状态以所属地区商店为准。

<ClientDirectory initialPlatform="ios" />

## 一、iOS 四大商业主力 + 免费方案选型对比

| 应用名称 | 定位与特点 | 付费模式（以商店为准） | 最适合谁 |
|---|---|---|---|
| **Shadowrocket（小火箭）** | 机场一键导入兼容度全网最高，协议最全、稳定省心 | 一次性买断（美区约 $2.99） | **90% iPhone / iPad 新手与日常用户首选** |
| **Stash** | 原生兼容 Clash YAML 规则集、策略组与覆写功能 | 付费应用 | 习惯桌面端 Clash 规则、希望 iCloud 同步的用户 |
| **Quantumult X（圈 X）** | 强项在 HTTP 请求重写、去广告脚本与自定义 UI | 付费应用 | 喜欢折腾脚本与精细策略分流的进阶玩家 |
| **Surge 5** | 旗舰级网络调试、抓包分析、Ponte 组网与高性能引擎 | 免费下载 + 应用内购买 | 开发者、网络工程师与 Apple 生态重度用户 |
| **Karing / Clash Mi / Hiddify** | 基于 sing-box / Mihomo 的现代跨平台客户端 | 免费 / 开源发行 | 希望零软件购置成本、兼容多格式订阅的用户 |

---

## 二、海外 Apple ID 使用安全绝对红线（必读）

1. **严禁在“设置 → 顶部 iCloud”登录来历不明的共享 Apple ID**：一旦在系统 iCloud 登录陌生共享账号，对方可通过“查找我的 iPhone”将你的手机远程锁定勒索。
2. **正确切换姿势**：仅打开 **App Store 应用 → 点击右上角头像 → 滑到底部退出登录 → 登录海外区账号下载 App → 下载完成后立即退回自己的国区账号**。长期使用建议自己独立注册一个美区 Apple ID。

---

## 三、Shadowrocket（小火箭）日常必改 2 项设置

1. **全局路由设为“配置（Config）”**：千万不要长期挂在“代理（Proxy）”模式，否则国内微信、抖音、网银全部绕道海外既慢又费流量。
2. **开启“按延迟测速”与“订阅自动更新”**：在设置 → 订阅中开启“打开时更新”，节点维护变更时自动同步最新线路。

返回上级支柱：[第三方代理客户端知识库](/clients/) · 实操教程：[iOS 小火箭规则分流与 AI 锁区实战](/articles/shadowrocket-ai-rules.html) · 兼容品牌：[光速云 Shadowrocket 兼容详评](/brands/guangsuyun.html) · [客户端兼容查询](/tools/)
