---
title: OpenWrt / 软路由代理客户端指南｜OpenClash、PassWall2、Nikki、HomeProxy 架构对比
description: OpenWrt 与 ImmortalWrt 软路由透明代理专题：系统对比 OpenClash、PassWall2、Nikki（OpenWrt 24.10+）、HomeProxy 与 v2rayA，详解硬件内存、nftables 依赖与机场订阅要求。
pageClass: mn-wide-page
aside: false
updatedAt: 2026-12-01
---

# OpenWrt / 软路由代理客户端专题指南

> **核心提示（Answer-First）**：路由器透明代理与电脑、手机安装软件有本质区别。动手前必须先核实 **5 项硬件与固件参数**：① OpenWrt / ImmortalWrt 固件版本号；② 路由器 CPU 架构（`x86_64` / `aarch64` / `mips`）；③ 包管理器（`opkg` 或新版 `apk`）；④ 可用闪存与内存（RAM）；⑤ 防火墙架构（旧版 `iptables` vs 新版 `nftables`）。例如 **Nikki** 明确要求 **OpenWrt 24.10 及以上版本**。

<ClientDirectory initialPlatform="openwrt" />

## 一、五大软路由透明代理插件工程对比

| 插件名称 | 核心引擎 | 最低固件与防火墙要求 | 硬件内存建议 | 优势与适用人群 |
|---|---|---|---|---|
| **OpenClash** | Mihomo | 兼容新旧 OpenWrt（iptables / nftables） | 建议 256MB+ RAM | 社区资料最全、支持标准 Clash YAML 与精细策略组 |
| **PassWall2** | Xray / sing-box | 常见 OpenWrt 固件 | 128MB+ RAM 可流畅运行 | 轻量高效、支持按局域网设备 IP 独立控制分流策略 |
| **Nikki** | Mihomo | **明确要求 OpenWrt 24.10+**（nftables） | 建议 256MB+ RAM | 现代架构、配置清爽，无老旧历史兼容包袱 |
| **HomeProxy** | sing-box | ImmortalWrt / 较新 OpenWrt（nftables） | 128MB–256MB+ RAM | 原生 sing-box 高性能透明代理，界面简洁 |
| **v2rayA** | Xray / v2ray | x86 软路由 / Debian 旁路由 | 512MB+ RAM | WebUI 友好，适合性能充裕的 x86 网关 |

---

## 二、软路由部署最常见的 3 个坑

1. **买了不支持第三方订阅的机场**：软路由插件**完全无法运行**机场专属客户端。下单前必须确认服务商提供 Clash YAML 或通用订阅（参考 [Clash 兼容机场专题](/recommend/clash.html)，如第一主推 [光速云](/brands/guangsuyun.html)）。
2. **DNS 劫持与 AdGuardHome 冲突**：如果软路由同时装了 AdGuardHome 和 OpenClash，切忌让两者同时接管 53 端口；应明确划分“dnsmasq → AdGuardHome → OpenClash”或反向唯一上游链路。
3. **低配硬路由内存溢出（OOM）**：在仅 64MB/128MB 内存的硬路由上加载超大 Clash 规则集极易导致内核反复崩溃重启，低配设备优先选 PassWall2 或精简规则集。

返回上级支柱：[第三方代理客户端知识库](/clients/) · 迁移实战：[OpenWrt 24.10 安装 Nikki 替代 OpenClash 指南](/articles/openwrt-nikki-migration.html) · 排错参考：[DNS 与 TUN 冲突排查](/troubleshooting/dns-tun.html)
