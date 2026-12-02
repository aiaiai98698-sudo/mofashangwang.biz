---
title: DNS 异常、系统代理残留与 TUN 模式冲突排查指南｜Windows/macOS/OpenWrt 修复
description: 系统解决开启 Clash TUN 模式后全机断网、Windows Service Mode 未安装、客户端异常退出后断网、浏览器 DoH 冲突与 OpenWrt AdGuardHome 53 端口冲突。
updatedAt: 2026-12-01
---

# DNS 异常、系统代理与 TUN 模式故障排查

> **核心答案（Answer-First）**：遇到“客户端能测出节点延迟但浏览器提示域名无法解析”，优先排查 **浏览器自带安全 DNS（DoH）与客户端 Fake-IP 冲突**；遇到“关闭代理软件后整个电脑彻底上不了网”，几乎 100% 是 **系统代理端口残留**；遇到“Windows 开启 TUN 后全机断网”，多半是未安装 **Service Mode 服务模式**、订阅缺失 `dns` 配置或与 WSL2/公司 VPN 虚拟网卡路由打架。

## 一、四大高频冲突现象速查表

| 故障症状 | 典型报错特征 | 底层原因 | 一键排查方向 |
|---|---|---|---|
| 退出代理软件后全机断网 | `ERR_PROXY_CONNECTION_FAILED` | 系统代理仍指向已关闭的 `127.0.0.1:7897` | 关闭系统设置里的“手动代理服务器”开关 |
| 能测延迟但网页打不开 | `DNS_PROBE_FINISHED_NXDOMAIN` | 浏览器 DoH 绕过了代理客户端的 Fake-IP DNS | 暂时关闭 Chrome/Edge“使用安全 DNS” |
| Windows 开 TUN 后无网 | 全机丢包、终端 curl 超时 | 未安装 Service Mode 或与公司 VPN 路由冲突 | 管理员重装服务模式 + 关闭其他 VPN |
| 软路由全屋断网或解析极慢 | 局域网设备频繁 DNS 超时 | OpenClash / Nikki 与 AdGuardHome 争抢 53 端口 | 统一单一上游链，严禁双服务监听 53 端口 |

---

## 二、分场景标准化修复步骤

### 1. 客户端异常退出后电脑上不了网（系统代理残留）
当代理软件遭遇崩溃、强行结束进程或系统异常关机时，程序来不及将操作系统里的代理端口恢复为空，导致浏览器继续把请求发往已经没人监听的本地端口（如 `127.0.0.1:7890` 或 `7897`）：

- **Windows 10/11 修复**：打开 `设置 → 网络和 Internet → 代理 → 手动设置代理 → 编辑`，将 **“使用代理服务器”** 切换为关闭并保存；也可打开 PowerShell 执行 `netsh winhttp reset proxy` 一键清理 WinHTTP 代理残留。
- **macOS 修复**：打开 `系统设置 → 网络 → 当前连接的 Wi-Fi 或以太网 → 详细信息 → 代理`，取消勾选所有 HTTP、HTTPS 与 SOCKS 代理开关并点击“好”。

### 2. Windows 开启 TUN 模式失效、灰显或断网
- 必须先退出托盘主程序，**右键以管理员身份运行** Clash Verge Rev，在 `设置 → 服务模式（Service Mode）` 中完成服务安装并确保状态为绿色运行中。
- 检查当前激活的订阅 YAML 是否包含 `dns.enable: true` 与 `enhanced-mode: fake-ip`；若缺失，可通过全局扩展配置（Merge）强制补齐。
- 严禁同时运行两款三层虚拟网卡软件（例如 Clash TUN + 公司 EasyConnect / Cisco AnyConnect / WireGuard / 游戏加速器）。详细图文命令行排错请参阅专项教程：[Windows Clash Verge Rev 服务模式与 TUN 断网修复手册](/articles/clash-verge-tun-fix.html)。

### 3. 节点正常但 Chrome/Edge 提示 `DNS_PROBE_FINISHED_NXDOMAIN`
现代浏览器默认会尝试启用加密 DNS（DoH），如果浏览器直接向海外 DoH 服务器发起请求而绕开了本地 Mihomo / sing-box 的 Fake-IP 模块，就会在规则分流时出现域名匹配失败或海外解析超时：

1. 打开 Chrome / Edge 的 `设置 → 隐私和安全 → 安全 → 使用安全 DNS`，暂时关闭该开关，让所有域名解析统一交由代理客户端接管。
2. 在 Windows PowerShell 中执行 `ipconfig /flushdns` 刷新本地 DNS 缓存，重新打开网页测试。

### 4. OpenWrt 软路由中 OpenClash / Nikki 与 AdGuardHome 冲突
很多软路由玩家同时启用了透明代理插件与 AdGuardHome 广告过滤，如果两者都试图劫持局域网 `53` 端口，就会形成解析死循环：

- **推荐单向链条**：由 `dnsmasq`（53 端口）接收局域网请求 → 转发至 AdGuardHome（如 5353 端口）过滤广告 → 上游统一指向 OpenClash / Nikki 的本地 DNS 端口（如 7874 / 1053）。
- **快速隔离排查法**：遇到全屋断网时，先暂停 AdGuardHome 观察透明代理是否恢复正常；若立刻恢复，即可确认是端口监听或上游回环配置有误。新版固件迁移细节见 [OpenWrt 24.10 迁移 Nikki 指南](/articles/openwrt-nikki-migration.html)。

---

## 三、常见问题（FAQ）

<details>
<summary>Fake-IP 模式和 Redir-Host 模式有什么区别？新手应该选哪个？</summary>

**Fake-IP** 会在本地瞬间返回一个 `198.18.0.0/16` 保留段虚假 IP 给应用，省去了等待远程真实 DNS 解析的时间，响应更快且能彻底规避 DNS 污染，是 95% 新手与日常用户的首选；仅在极少数内网软件、BT 工具或特定游戏对保留 IP 段不兼容时，才需要切回 Redir-Host 或将对应域名加入 `fake-ip-filter`。
</details>

<details>
<summary>怎么判断自己电脑的 DNS 到底有没有生效或发生泄露？</summary>

在开启代理后，可在终端运行 `nslookup www.google.com`：如果开启了 Fake-IP，返回的 IP 应位于 `198.18.x.x` 段内；同时可访问主流 DNS Leak Test 网站检查解析出口是否与所选节点地区一致，避免国内运营商 DNS 泄露。
</details>

<details>
<summary>开启 TUN 模式后，国内微信或局域网打印机/NAS 连不上怎么办？</summary>

这通常是 `Strict Route`（严格路由）或规则未放行私有网段引起。请先在 TUN 设置中尝试关闭 `Strict Route`，并确认 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12` 等局域网网段已在直连规则或 `route-exclude-address` 中放行。
</details>

返回上级支柱：[故障诊断中心](/troubleshooting/) · 原理科普：[DNS、系统代理与 TUN 基础](/network/basics.html)
