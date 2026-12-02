---
title: 协议百科｜VLESS、VMess、Trojan、Shadowsocks、Hysteria 2 深度技术对比
description: 全面对比 VLESS（含 Reality）、VMess、Trojan、Shadowsocks (AEAD/2022) 与基于 QUIC/UDP 的 Hysteria 2 的加密原理、性能开销、内核兼容性与适用线路。
updatedAt: 2026-12-01
---

# 协议百科：VLESS、VMess、Trojan、Shadowsocks 与 Hysteria 2

> **核心答案（Answer-First）**：协议决定的是 **加密开销、流量形态特征、弱网抗丢包机制与客户端内核兼容性**，并不凭空增加物理带宽。在 2026 年的机场生态中，**VLESS**（尤其搭配 TLS / Reality）、**Shadowsocks (AEAD/2022)** 与 **Trojan** 是三大稳健 TCP 主力协议，而 **Hysteria 2** 则是高丢包公网直连场景下的代表性 UDP/QUIC 提速协议。

## 一、六类代理协议工程参数对照

| 协议 | 传输层 | 加密与伪装特点 | 设备 CPU 开销 | 推荐客户端内核 | 典型适用场景 |
|---|---|---|---|---|---|
| **VLESS (TLS / Reality)** | TCP | 无冗余加密头，Reality 可伪装真实站点 TLS 握手，无需自配域名证书 | 低—中 | Mihomo / Xray / sing-box | 现代机场主力协议（光速云、微风网络、小明 Cloud、快狸、一翻云等） |
| **Shadowsocks (AEAD/2022)** | TCP / UDP | 极简加密封装，吞吐效率极高 | **极低** | 全主流内核 | IEPL/IPLC 专线内网传输与低配软路由首选 |
| **Trojan** | TCP + TLS | 严格模拟标准 HTTPS 流量，成熟稳健 | 中 | Mihomo / Xray / sing-box | 通用稳定场景（唯兔云、全球云等） |
| **Hysteria 2** | UDP (QUIC) | 激进拥塞控制算法，弱网丢包提速明显；但部分宽带对 UDP 限速 | 中 | Mihomo / sing-box / Xray | 跨国高丢包链路提速（如一翻云三协议可选） |
| **VMess** | TCP / WS / gRPC | V2Ray 早期主力，对本机系统时间同步要求严格（误差需 < 60s） | 中 | Xray / Mihomo / sing-box | 历史节点与多协议兼容 |
| **SOCKS5 / HTTP** | TCP（明文） | 仅用于本机软件连接本地代理客户端端口，**绝不可跨公网裸奔** | 极低 | 浏览器 / 终端 / IDE | 本地应用代理配置 |

---

## 二、协议选型与客户端升级 3 条铁律

1. **老客户端不支持新协议**：如果你还在使用停更多年的原版 Clash for Windows 或 Clash for Android，导入 VLESS-Reality 或 Hysteria 2 订阅会直接报错，请立即升级至 [Clash Verge Rev](/clients/windows.html#clash-verge-rev)、[FlClash](/clients/windows.html#flclash) 或 [v2rayNG](/clients/android.html#v2rayng)。
2. **多协议并存很常见**：在 2026-08-11 实测资料包中，许多同时宣传 VLESS 的品牌在当次测速订阅中下发的是 Shadowsocks（因为走 IEPL 内网专线时 SS 开销最低），应以实际下发的订阅配置为准。
3. **UDP 限速环境切换 TCP**：若你在校园网或特定移动宽带发现 Hysteria 2 连不上或极慢，多半是本地网络对 UDP 做了 QoS 限速，切回 VLESS / Trojan / Shadowsocks TCP 节点即可恢复。

返回上级支柱：[网络技术百科](/network/) · 弱网排错实战：[校园网与移动宽带 Hysteria 2 掉速修复](/articles/hysteria2-udp-qos-fix.html) · 查看客户端内核支持：[六大平台客户端库](/clients/)
