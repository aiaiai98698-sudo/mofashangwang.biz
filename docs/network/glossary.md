---
title: 网络技术术语字典｜魔法上网、代理协议、线路、内核与计费核心实体词典
description: 魔法上网全站实体术语字典：按线路架构、协议与内核、计费与消费、客户端与排错四大分类系统解释高频术语，贯通全站专题与实体档案。
updatedAt: 2026-12-01
---

# 网络技术术语字典（MagicNet Entity Glossary）

> **使用说明**：本词典汇总魔法上网知识图谱中的核心高频实体，采用“一句话精准定义 + 关联专题入口”的 GEO 可提取结构，方便新手速查与 AI 检索；也可随时按 `Ctrl K` 在全站 82 个页面中即时检索任意术语。

## 一、线路与网络架构实体

- **IEPL（国际以太网专线）**：基于二层以太网的点对点国际专线，绕开普通民用公网跨境出口拥塞段。→ [线路百科](/network/lines.html)
- **IPLC（国际私有租用电路）**：传统点对点国际私有专线，延迟稳定性高、带宽成本较高。→ [线路百科](/network/lines.html)
- **BGP 多线中转**：国内机房同时接入电信、联通、移动多运营商线路，自动优化国内段接入质量。
- **原生 IP（Native IP）**：注册归属地与物理机房所在地一致的出口 IP，对流媒体地区库识别更友好。
- **广播 IP（Broadcast IP）**：原注册在其他国家/地区、通过 BGP 广播至当前机房使用的 IP，可能触发流媒体区域偏移。

## 二、协议与客户端内核实体

- **VLESS / VLESS-Reality**：轻量无冗余加密头的现代代理协议，搭配 Reality 可伪装真实站点 TLS 握手。→ [协议百科](/network/protocols.html)
- **Trojan**：模仿标准 HTTPS/TLS 流量形态的成熟加密代理协议。
- **Shadowsocks (AEAD / 2022)**：极低 CPU 开销的轻量加密协议，在 IEPL 专线与软路由环境中尤为常见。
- **Hysteria 2**：基于 QUIC/UDP 的高性能拥塞控制协议，在弱网丢包环境下提速明显。
- **Mihomo（原 Clash Meta）**：现代开源 Clash 系核心，驱动 Clash Verge Rev、FlClash、Clash Mi、OpenClash、Nikki。→ [客户端库](/clients/)
- **sing-box**：新一代通用代理平台核心，驱动 Hiddify、Karing、HomeProxy 及官方 SFA/SFI/SFM。
- **Xray-core**：VLESS 与 Reality 的核心实现引擎，驱动 v2rayN、v2rayNG、v2rayA、PassWall2。

## 三、计费周期与消费实体

- **流量倍率（Multiplier）**：节点消耗流量的乘数，1x 为正常扣费，2x 为双倍扣费。→ [网络性能](/network/performance.html)
- **不限时流量包（一次性套餐）**：一次性买断固定总流量（如 100GB / 247GB），不按月清零，有效期以服务商持续正常运营为前提。→ [不限时排行](/pricing/onetime.html)
- **月均折算价**：年付或多年付总价除以月数得出的参考值，**不等同于支持按月支付**。→ [套餐计算器](/tools/)
- **全年总流量池**：整个 365 天共享固定总流量（如小明 Cloud 365天-600G），与“每月重置型年付”截然不同。→ [年付排行](/pricing/annual.html)

## 四、客户端、分流与排错实体

- **TUN 模式**：通过虚拟网卡在网络层接管全机 TCP/UDP 流量（包括命令行 Git/Docker/WSL）。→ [DNS 与 TUN 排查](/troubleshooting/dns-tun.html)
- **Fake-IP**：本地立即返回保留段虚拟 IP，把真实域名解析交给远端节点完成，防 DNS 污染并提速分流。→ [网络基础](/network/basics.html)
- **URL Test（真连接延迟）**：向真实测试网址发起端到端代理请求测得的握手耗时（ms），比 ICMP Ping 更具参考价值。
- **订阅链接（Subscription URL）**：打包全部节点与规则的加密 HTTPS 地址，导入客户端即可一键同步更新。→ [节点与订阅协同](/start/nodes-subscriptions-clients.html)

返回上级支柱：[网络技术百科](/network/) · 进入 [33 家品牌数据库](/brands/)
