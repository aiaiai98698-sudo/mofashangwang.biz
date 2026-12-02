---
title: iOS Shadowrocket（小火箭）规则分流实战：国内直连与 ChatGPT/Claude 锁区配置
description: 面向 iPhone 与 iPad 用户的 Shadowrocket（小火箭）配置实战教程，解决全局路由误开变慢、国内 App 绕路与 ChatGPT/Claude 锁区非港节点问题。
updatedAt: 2026-12-01
---

# iOS Shadowrocket（小火箭）规则分流与 AI 锁区实战

> **核心结论（Answer-First）**：很多 iPhone / iPad 用户购买 **Shadowrocket（小火箭）** 导入机场订阅后，遇到“开着开关连微信、淘宝、支付宝都变卡”或“ChatGPT / Claude 提示当前地区不支持”，根源几乎都是两点：**① 首页的“全局路由”误选成了“代理（Proxy）”导致国内流量全部绕路海外；② 未对 OpenAI / Anthropic / Gemini 域名做策略分流，AI 请求错误走到了香港节点**。只需按本文 4 步将全局路由设为 **配置（Config）**、配置带 AI 分流的规则并将测速改为 **CONNECT**，即可一次彻底解决。

## 一、全局路由 4 种模式对比（别再选错）

Shadowrocket 首页的“全局路由”决定了你手机上每一个 App 的流量去向，90% 的卡顿与耗电异常都源于选错了这一项：

| 全局路由模式 | 流量走向逻辑 | 适用场景 | 是否推荐日常常驻 |
|---|---|---|---|
| **配置（Config）** | 按规则文件自动判断：国内直连、海外走节点、广告拦截 | 日常全天候挂机使用（最省流量、最快） | **强烈推荐（默认首选）** |
| **代理（Proxy）** | 手机所有流量（含微信、淘宝、网银、国内视频）全部走节点 | 临时测试某个 App 是否被规则漏判 | 不推荐（极易卡顿且浪费流量） |
| **直连（Direct）** | 所有流量不经过代理，仅保留本地统计 | 临时暂停代理但不想断 VPN 图标 | 仅临时调试使用 |
| **场景（Scene）** | 根据不同 Wi-Fi SSID 或蜂窝网络自动切换策略 | 家里有软路由自动直连、出门自动开启代理 | 进阶用户极佳选择 |

---

## 二、核心 4 步配置实战指南

### 1. 导入机场订阅并开启自动后台更新
1. 登录支持第三方订阅的机场用户中心（例如 [光速云](/brands/guangsuyun.html)、[小明 Cloud](/brands/xiaoming-cloud.html)、[二猫云](/brands/ermaoyun.html) 等，完整清单见 [Clash/小火箭兼容专题](/recommend/clash.html)），点击“一键导入 Shadowrocket”，或复制通用订阅链接。
2. 打开小火箭，点击右上角 `+` → 类型选择 **Subscribe（订阅）** → 粘贴 URL 并填写备注后保存。
3. 进入右下角 `设置 → 订阅`，打开 **“打开时更新”** 与 **“自动后台更新”**，避免机场更换节点域名或端口后手机端仍停留在过期列表。

### 2. 锁定全局路由为“配置（Config）”
回到小火箭首页，点击 **全局路由**，确认勾选 **配置（Config）**。切换完成后，国内抖音、微信、支付宝、高德地图和银行 App 将全部直连本地运营商，不仅加载速度与未开代理完全一致，也不会触发银行 App 的异地 IP 异常风控。

### 3. 配置 ChatGPT / Claude / Gemini 锁区非港节点
OpenAI、Anthropic（Claude）与 Google Gemini 对 **香港 IP** 长期实施严格区域封锁。如果你日常习惯连延迟最低的香港节点浏览网页，又希望打开 ChatGPT 或 Claude 时自动切换至新加坡、日本或美国节点，有两种稳妥方案：

- **方案 A（推荐 · 策略组分流）**：在底部 **“配置”** 标签页导入支持多策略组的规则配置（或选用原生支持 Clash 策略组的 [Stash](/clients/ios.html#stash)），将 `OpenAI` / `Claude` / `Gemini` 规则组单独指向 **新加坡 / 日本 / 美国** 节点，日常主节点仍保留香港低延迟线路。
- **方案 B（最省心 · 手动固定洁净节点）**：若使用小火箭默认简洁规则，打开 AI App 前直接在首页节点列表中勾选机场标注为 **新加坡 / 日本 / 美国原生或 AI 专用节点**，并尽量长期固定同一国家与同一节点，避免频繁跨国切换 IP 触发 Claude 账号风控（详见 [Claude 封号与风控规避实战](/articles/claude-anti-ban-node-guide.html)）。

### 4. 把延迟测试改为真连接（CONNECT）
小火箭默认的 TCP Ping 只能测出“手机到国内中转入口”的延迟，无法反映海外落地节点是否真的通畅。进入右下角 `设置 → 延迟测试方法`，将其改为 **CONNECT**（真实 HTTP 连通性测试），回到首页点击“连通性测试”后，显示绿字毫秒数的才是真正能稳定打开海外网页的可用节点。

---

## 三、场景（Scene）进阶技巧：家里软路由与出门自动切换

如果你家里已经部署了 OpenWrt 软路由（如运行 Nikki 或 OpenClash），回家后手机继续开着小火箭会形成“双重代理”导致掉速。可在小火箭首页进入 **全局路由 → 场景（Scene）**，新增一条规则：当连接家里 Wi-Fi 的 SSID 时自动切换为 **直连（Direct）**，离开家切换 5G 或外部 Wi-Fi 时自动恢复 **配置（Config）**，从此彻底告别手动开关。

---

## 四、海外 Apple ID 安全底线重申

Shadowrocket 仅在海外区 App Store 付费上架（$2.99 一次性买断）。下载或更新时务必恪守一条安全铁律：**只允许在 App Store 应用商店内退出并登录海外区 Apple ID，绝对严禁在手机“设置 → iCloud”登录任何共享或他人提供的 Apple ID**，以免遭遇远程锁机勒索。完整安全指南请参阅 [iOS 代理客户端知识库](/clients/ios.html)。

---

## 五、常见问题（FAQ）

<details>
<summary>为什么开了 Shadowrocket 后，手机左上角有 VPN 图标但所有网页都打不开？</summary>

常见原因有三类：① 节点订阅过期未更新，请在首页向左滑动订阅名点击“更新”；② 延迟测试方法为 Ping 导致误选了已失效节点，请改为 CONNECT 重测；③ 此前开启了其他 VPN App 残留系统配置，进入 iPhone `设置 → 通用 → VPN 与设备管理` 删除旧配置后重连。
</details>

<details>
<summary>iPhone 锁屏待机一晚，Shadowrocket 会不会非常耗电？</summary>

在“配置（Config）”模式下正常待机耗电极低；如果感觉明显掉电，通常是某些后台 App 反复请求被屏蔽域名导致高频重连，或开启了不必要的“日志记录”。建议关闭非排查状态的详细日志，并保持规则文件精简。
</details>

<details>
<summary>Shadowrocket 和 Stash、Quantumult X 应该怎么选？</summary>

绝大多数 iPhone 用户买 **Shadowrocket（$2.99）** 即可覆盖 95% 的订阅导入、分流与 AI 使用场景；如果你希望在 iOS 上直接 100% 复用电脑端 Clash YAML 配置和策略组，可以选择 **Stash**；如果热衷深度自定义重写脚本与去广告复写，则可考虑 **Quantumult X**。
</details>

所属二级专题：[iOS 代理客户端指南](/clients/ios.html) · 兼容机场参考：[光速云评测](/brands/guangsuyun.html) · [Clash/小火箭兼容榜](/recommend/clash.html)
