---
title: Windows Clash Verge Rev 服务模式安装失败与 TUN 断网修复手册
description: 针对 Windows 10/11 使用 Clash Verge Rev 开启 TUN 虚拟网卡模式后无网络、Service Mode 安装报错、或与 WSL/Docker/公司 VPN 路由冲突的系统修复步骤。
updatedAt: 2026-12-01
---

# Windows Clash Verge Rev 服务模式与 TUN 断网修复手册

> **核心答案（Answer-First）**：Windows 10/11 上开启 Clash Verge Rev 的 **TUN 虚拟网卡模式** 出现开关灰显、Service Mode 安装失败或开启后全机断网，90% 以上源于四类原因：**① 未以管理员权限安装服务模式；② 杀毒软件（360 / 火绒 / Windows Defender）拦截了 `clash-verge-service.exe`；③ 订阅配置中缺失 `dns.enable: true` 或 Fake-IP 冲突；④ 与公司 VPN、游戏加速器或 WSL2 虚拟网卡发生三层路由打架**。

## 一、故障现象速查对照表

在动手排查前，先根据你的报错表现定位对应的根因与首选动作，避免盲目重装客户端：

| 故障现象 | 最常见根因 | 首选修复动作 | 预计耗时 |
|---|---|---|---|
| 点击“服务模式”无反应或提示 `Install Service Failed` | 普通用户权限启动，或旧版服务残留占用 | 彻底退出 → 管理员运行 → 卸载旧服务 → 重装 | 2 分钟 |
| 服务模式安装成功，重启电脑后 TUN 自动失效 | 安全软件将 `clash-verge-service.exe` 移入隔离区 | 放行安装目录白名单并设 Windows 服务为自动启动 | 3 分钟 |
| TUN 开关已打开，但浏览器和终端全部无法上网 | 订阅未启用 `dns` 块，或 `Strict Route` 与内网冲突 | 覆写开启 `dns.enable: true` + 关闭/测试 `Strict Route` | 3 分钟 |
| 宿主机正常，仅 WSL2 / Docker 容器内断网 | WSL2 NAT 虚拟网桥未走宿主机 TUN 路由 | `.wslconfig` 升级为 `networkingMode=mirrored` | 5 分钟 |
| 开启 TUN 后企业内网/OA/SSH 掉线 | 路由表劫持了公司私有网段或双 VPN 冲突 | 停用双虚拟网卡，或将内网 CIDR 加入 `route-exclude-address` | 5 分钟 |

---

## 二、分步排查与系统修复流程

### 1. 服务模式（Service Mode）安装失败或开关变灰

Clash Verge Rev 的 TUN 模式依赖底层 Wintun 驱动创建三层虚拟网卡，Windows 默认禁止普通权限进程修改系统网络适配器，因此必须通过后台系统服务（`clash-verge-service`）提权运行：

1. **彻底结束主程序与残留内核**：右键右下角系统托盘中的 Clash Verge 图标点击“退出”（切勿仅点击窗口右上角 `×`，那只是最小化到托盘）。如有必要，打开任务管理器确认 `clash-verge.exe` 与 `verge-mihomo.exe` 均已结束。
2. **管理员身份重新启动**：右键桌面 Clash Verge Rev 快捷方式，选择 **“以管理员身份运行”**。
3. **清理残留并重新注册服务**：进入 `设置 → 服务模式`，如果界面显示状态异常，先点击 **“卸载”** 清理旧版注册表项，等待 5 秒后再点击 **“安装”**，直至状态变为绿色 **“运行中（Active）”**。
4. **排查安全软件拦截**：打开 Windows 安全中心（病毒和威胁防护 → 保护历史记录）、火绒或 360 隔离区，检查是否误删或阻止了 `clash-verge-service.exe` 与 `wintun.dll`。将 Clash Verge Rev 安装目录加入排除项后重试。
5. **命令行验证服务状态**：打开 PowerShell（管理员）执行以下查询命令：

```powershell
Get-Service -Name "*clash*"
```

若 `Status` 显示为 `Running`，说明系统服务已经正常接管，随后即可关闭管理员窗口、以普通用户权限正常打开界面切换 TUN 开关。

### 2. TUN 开关已打开，但全机断网或 DNS 解析超时

如果虚拟网卡已经建立但网页打不开，核心排查点集中在 **DNS 模块、路由栈与网卡优先级**：

1. **核查订阅是否开启 DNS**：Mihomo 内核在 TUN 模式下必须启用内置 DNS 模块才能将域名解析映射回代理链。打开 `订阅 → 右键当前订阅 → 编辑规则/全局扩展配置（Merge）`，确认包含以下最小可用 DNS 配置：

```yaml
dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  nameserver:
    - 223.5.5.5
    - 119.29.29.29
```

2. **排查 `Strict Route` 与栈类型（Stack）**：在 `设置 → TUN 模式` 中，将 Stack 优先设为 `mixed`（兼顾 TCP 系统栈稳定与 UDP 转发效率）；如果连接校园网、企业内网或存在多网卡环境，先尝试 **关闭 `严格路由（Strict Route）`**，测试能否恢复连通。
3. **核查虚拟网卡适配器状态**：按下 `Win + R` 输入 `ncpa.cpl` 打开网络连接面板，确认存在名为 `Mihomo`（或 `Meta`）的虚拟网卡且状态为已启用。若手动配置过静态 IP/DNS，请改回“自动获取”。
4. **严禁双三层虚拟网卡并存**：检查是否同时运行着 EasyConnect、Cisco AnyConnect、WireGuard、Tailscale 或 UU/雷神游戏加速器。两套三层代理同时修改 Windows 路由表会导致默认网关死循环，排查时请先彻底关闭其他 VPN 工具。

### 3. 开启 TUN 后 WSL2 / Docker 无法联网

Windows 11 默认的 WSL2 使用独立的 NAT 虚拟交换机，宿主机开启 TUN 后容易出现跨网段 DNS 失灵或回包丢失：

1. 在 `C:\Users\<你的用户名>\.wslconfig` 中写入（或修改为）镜像网络模式（需 Windows 11 22H2 及以上版本）：

```ini
[wsl2]
networkingMode=mirrored
dnsTunneling=true
autoProxy=true
```

2. 在 PowerShell 中执行 `wsl --shutdown` 完全重启 WSL2 实例，再次在 Linux 终端运行 `curl -I https://www.google.com` 验证连通性。

---

## 三、命令行快速验收清单

完成修复后，建议按以下 3 步做闭环验收，确认不仅浏览器可用，终端与直连流量也全部正常：

1. **验证国内直连不绕路**：在 PowerShell 执行 `curl.exe -I https://www.baidu.com`，确认响应迅速且不消耗机场流量。
2. **验证终端已走 TUN 代理**：执行 `curl.exe -I https://api.github.com`，确认无需额外设置 `HTTP_PROXY` 环境变量也能直接返回 `200 OK`。
3. **验证 Fake-IP 解析生效**：执行 `nslookup www.google.com`，如果返回的 IP 落在 `198.18.x.x` 段内，说明 TUN + Fake-IP 分流已完整接管。

---

## 四、常见问题（FAQ）

<details>
<summary>日常只用浏览器上网，一定要开 Clash Verge Rev 的 TUN 模式吗？</summary>

不一定。如果只是 Chrome/Edge 浏览网页，开启普通的“系统代理”即可满足 90% 的需求且对路由零侵入；只有在需要代理命令行工具（git、npm、pip、curl）、桌面游戏、UWP 应用或不遵循系统代理的桌面软件时，才需要开启 TUN 模式。
</details>

<details>
<summary>为什么每次电脑睡眠唤醒后，TUN 模式会短暂断网？</summary>

Windows 现代待机（Modern Standby）唤醒时会重建物理网卡的 DHCP 租约，可能导致 Wintun 虚拟路由表短暂失效。解决办法是在 Clash Verge Rev 设置中保持“自动重载内核/网络变化重置连接”，或手动开关一次 TUN 开关即可在 2 秒内恢复。
</details>

<details>
<summary>使用光速云或其他 Clash 机场订阅时，需要手动改 TUN 配置吗？</summary>

支持标准 Mihomo/Clash 订阅的机场（如光速云、小明 Cloud、速界等）通常已在订阅中预置了 DNS 与分流规则，直接开启服务模式与 TUN 即可使用；仅当订阅精简掉了 `dns` 字段或存在公司内网网段冲突时，才需通过全局扩展配置（Merge）补充覆写。
</details>

所属二级专题：[Windows 客户端指南](/clients/windows.html) · [DNS 与 TUN 冲突排查](/troubleshooting/dns-tun.html) · 兼容机场参考：[Clash 第三方订阅兼容榜](/recommend/clash.html)
