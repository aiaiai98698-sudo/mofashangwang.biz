export interface ClientEntity {
  id: string;
  name: string;
  slug: string;
  aliases: string[];
  platforms: Array<'windows' | 'android' | 'ios' | 'macos' | 'linux' | 'openwrt'>;
  core: string;
  protocols: string[];
  subscriptionFormats: string[];
  priceModel: string;
  officialSource: string;
  officialUrl: string;
  maintenanceStatus: 'active' | 'caution' | 'limited';
  maintenanceNote: string;
  audience: string;
  summary: string;
  highlights: string[];
  platformNotes: Partial<Record<'windows' | 'android' | 'ios' | 'macos' | 'linux' | 'openwrt', string>>;
  commonIssues: string[];
}

export const PLATFORMS = [
  { id: 'windows', label: 'Windows', title: 'Windows 电脑客户端', desc: '覆盖 Mihomo、Xray 与 sing-box 内核的桌面图形客户端，支持系统代理与 TUN 模式。' },
  { id: 'android', label: 'Android', title: 'Android 安卓客户端', desc: '覆盖主流安卓代理工具，支持订阅导入、分应用代理与规则分流。' },
  { id: 'ios', label: 'iOS / iPadOS', title: 'iPhone / iPad 客户端', desc: '覆盖 App Store 付费与免费代理应用，需注意地区账号与付费政策。' },
  { id: 'macos', label: 'macOS', title: 'macOS 苹果电脑客户端', desc: '区分 Intel 与 Apple Silicon (M 系列) 芯片架构，支持系统代理与增强模式。' },
  { id: 'linux', label: 'Linux', title: 'Linux 客户端', desc: '覆盖 DEB、RPM、AppImage 桌面端及适合无桌面主机的 Web 控制端。' },
  { id: 'openwrt', label: 'OpenWrt / 软路由', title: 'OpenWrt / 软路由客户端', desc: '透明代理与全家设备共享，安装前需核对 OpenWrt 版本、CPU 架构与防火墙依赖。' }
] as const;

export const CLIENTS: ClientEntity[] = [
  {
    id: 'client-clash-verge-rev',
    name: 'Clash Verge Rev',
    slug: 'clash-verge-rev',
    aliases: ['Clash Verge', 'CVR'],
    platforms: ['windows', 'macos', 'linux'],
    core: 'Mihomo (Clash Meta)',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC'],
    subscriptionFormats: ['Clash YAML', 'Mihomo YAML'],
    priceModel: '开源免费',
    officialSource: 'GitHub',
    officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
    maintenanceStatus: 'active',
    maintenanceNote: '跨平台活跃维护，社区文档与版本发布可核实。',
    audience: '新手及进阶桌面用户',
    summary: '基于 Tauri 与 Mihomo 内核的跨平台桌面代理客户端，具备订阅管理、规则分流、脚本覆写与 TUN 虚拟网卡模式。',
    highlights: ['内置 Mihomo 内核支持现代协议', '支持 TUN 模式接管非系统代理应用', '支持订阅定时更新与策略组测速', '提供 Windows/macOS/Linux 多架构安装包'],
    platformNotes: {
      windows: '开启 TUN 模式需安装服务模式（Service Mode）并以管理员权限授权。',
      macos: '下载时请区分 Apple Silicon (aarch64) 与 Intel (x64) 安装包。',
      linux: '官方提供 DEB、RPM 与 AppImage 安装包，安装前请确认系统架构（amd64/arm64）。'
    },
    commonIssues: ['TUN 模式开启后无法上网需检查虚拟网卡驱动与系统 DNS', '订阅拉取失败可尝试关闭旧代理或检查系统时间同步']
  },
  {
    id: 'client-v2rayn',
    name: 'v2rayN',
    slug: 'v2rayn',
    aliases: ['V2RayN'],
    platforms: ['windows', 'macos', 'linux'],
    core: 'Xray / sing-box / Mihomo 多核心',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'SOCKS', 'HTTP'],
    subscriptionFormats: ['Base64 通用订阅', '单节点链接', 'sing-box JSON'],
    priceModel: '开源免费',
    officialSource: 'GitHub',
    officialUrl: 'https://github.com/2dust/v2rayN',
    maintenanceStatus: 'active',
    maintenanceNote: '长期活跃维护的多核心桌面客户端。',
    audience: '多协议用户与技术进阶用户',
    summary: '经典开源多核心代理客户端，支持 Xray-core、sing-box 等多种内核切换，适合精细化节点管理与多协议混用。',
    highlights: ['支持多内核按需切换', '兼容 Base64 订阅与单节点分享链接', '支持批量真连接延迟测试与测速', '支持系统代理与 TUN 路由模式'],
    platformNotes: {
      windows: '推荐使用带核心的完整压缩包（SelfContained）避免缺少 .NET 运行库。',
      macos: '新版已跨平台支持 macOS，需区分 arm64 与 x64 版本。',
      linux: '提供 DEB/RPM 等跨平台构建包，适合桌面 Linux 用户。'
    },
    commonIssues: ['内核版本过旧导致 VLESS Reality 或 Hysteria 2 无法连接', '端口被其他代理软件占用导致启动报错']
  },
  {
    id: 'client-flclash',
    name: 'FlClash',
    slug: 'flclash',
    aliases: ['Flutter Clash'],
    platforms: ['windows', 'android', 'macos', 'linux'],
    core: 'Mihomo (Clash Meta)',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
    subscriptionFormats: ['Clash YAML'],
    priceModel: '开源免费',
    officialSource: 'GitHub',
    officialUrl: 'https://github.com/chen08209/FlClash',
    maintenanceStatus: 'active',
    maintenanceNote: '多平台统一界面，持续迭代。',
    audience: '追求简洁界面与全平台一致体验的用户',
    summary: '基于 Flutter 与 Mihomo 内核的多端代理客户端，界面现代简洁，在桌面端与安卓端保持一致操作逻辑。',
    highlights: ['基于 Flutter 构建，界面轻快现代', '原生 Mihomo 内核兼容 Clash 订阅', '支持 Windows、Android、macOS、Linux'],
    platformNotes: {
      windows: '安装简洁，支持系统代理与虚拟网卡模式。',
      android: '适合替代老旧 Clash for Android，支持分应用代理。',
      macos: '提供 Intel 与 Apple Silicon 对应 DMG 安装包。',
      linux: '提供 DEB、RPM、AppImage 等多种 Linux 发行格式。'
    },
    commonIssues: ['部分机场旧版 Clash 配置文件含废弃字段时需开启兼容选项或更新订阅']
  },
  {
    id: 'client-clash-nyanpasu',
    name: 'Clash Nyanpasu',
    slug: 'clash-nyanpasu',
    aliases: ['Nyanpasu'],
    platforms: ['windows', 'macos', 'linux'],
    core: 'Mihomo / Clash RS 多内核',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
    subscriptionFormats: ['Clash YAML'],
    priceModel: '开源免费',
    officialSource: 'GitHub',
    officialUrl: 'https://github.com/libnyanpasu/clash-nyanpasu',
    maintenanceStatus: 'active',
    maintenanceNote: '社区维护的多内核图形客户端。',
    audience: '注重配置增强与多内核切换的桌面用户',
    summary: '支持多内核切换与链式配置增强（Merge / JavaScript / Lua）的 Clash 图形桌面客户端。',
    highlights: ['支持 Mihomo 等多内核在线切换', '强大的配置合并与脚本覆写能力', '跨 Windows/macOS/Linux 桌面端'],
    platformNotes: {
      windows: '支持便携模式与系统服务模式。',
      macos: '需按芯片架构选择对应版本。',
      linux: '支持主流桌面发行版安装包。'
    },
    commonIssues: ['自定义覆写脚本语法错误会导致配置加载失败']
  },
  {
    id: 'client-clash-mi',
    name: 'Clash Mi',
    slug: 'clash-mi',
    aliases: ['ClashMi'],
    platforms: ['windows', 'android', 'ios', 'macos', 'linux'],
    core: 'Mihomo (Clash Meta)',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
    subscriptionFormats: ['Clash YAML'],
    priceModel: '免费 / App Store 发行',
    officialSource: 'GitHub / App Store',
    officialUrl: 'https://github.com/KaringX/clashmi',
    maintenanceStatus: 'active',
    maintenanceNote: '全平台覆盖，包含 iOS App Store 版本。',
    audience: '希望在手机与电脑统一使用 Clash YAML 的用户',
    summary: '基于 Mihomo 内核的全平台客户端，覆盖桌面与移动端（含 iOS），主打轻量与直接导入 Clash YAML 配置。',
    highlights: ['少有的同时覆盖五大主流系统的 Mihomo 客户端', '直接兼容标准 Clash YAML 订阅', '界面轻量化，上手门槛低'],
    platformNotes: {
      ios: '需通过对应地区 App Store 获取，上架状态以所在区为准。'
    },
    commonIssues: ['iOS 端内存限制较严格，超大规则集可能导致插件重启']
  },
  {
    id: 'client-hiddify',
    name: 'Hiddify',
    slug: 'hiddify',
    aliases: ['Hiddify App', 'Hiddify Next'],
    platforms: ['windows', 'android', 'ios', 'macos', 'linux'],
    core: 'sing-box',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'WireGuard'],
    subscriptionFormats: ['Base64 通用订阅', 'Clash YAML', 'sing-box JSON'],
    priceModel: '开源免费',
    officialSource: 'GitHub',
    officialUrl: 'https://github.com/hiddify/hiddify-app',
    maintenanceStatus: 'active',
    maintenanceNote: '活跃维护的跨平台 sing-box 客户端。',
    audience: '新手用户与跨设备多协议用户',
    summary: '基于 sing-box 内核的全平台开源客户端，支持自动识别多种订阅格式、自动节点选择与远程配置。',
    highlights: ['自动兼容多种订阅格式', '内置自动选点与分流预设', '全平台覆盖，界面新手友好'],
    platformNotes: {
      ios: '需核对所在地区 App Store 上架状态或开源构建说明。',
      android: '支持直接从 GitHub Releases 下载 APK。'
    },
    commonIssues: ['部分默认地区分流预设与中文环境不同，需在设置中将区域调整为 China']
  },
  {
    id: 'client-karing',
    name: 'Karing',
    slug: 'karing',
    aliases: ['Karing App'],
    platforms: ['windows', 'android', 'ios', 'macos', 'linux'],
    core: 'sing-box',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC'],
    subscriptionFormats: ['Clash YAML', 'Base64 通用订阅', 'sing-box JSON', 'Shadowrocket'],
    priceModel: '免费（部分平台含 App Store 分发）',
    officialSource: 'GitHub / App Store',
    officialUrl: 'https://github.com/KaringX/karing',
    maintenanceStatus: 'active',
    maintenanceNote: '跨平台活跃更新。',
    audience: '多订阅整合与新手跨平台用户',
    summary: '基于 sing-box 内核的跨平台客户端，突出多订阅合并管理、兼容 Clash/V2ray/sing-box 格式与向导式新手配置。',
    highlights: ['一套规则整合多家机场订阅', '兼容几乎全部主流订阅链接格式', '覆盖五大桌面与移动操作系统'],
    platformNotes: {
      ios: '可在非国区 App Store 获取，支持 iCloud 配置同步。'
    },
    commonIssues: ['多订阅合并时若节点重名，建议开启按订阅分组显示']
  },
  {
    id: 'client-v2rayng',
    name: 'v2rayNG',
    slug: 'v2rayng',
    aliases: ['V2RayNG'],
    platforms: ['android'],
    core: 'Xray-core',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'WireGuard'],
    subscriptionFormats: ['Base64 通用订阅', '单节点链接'],
    priceModel: '开源免费',
    officialSource: 'GitHub',
    officialUrl: 'https://github.com/2dust/v2rayNG',
    maintenanceStatus: 'active',
    maintenanceNote: '安卓端最经典且持续维护的开源客户端。',
    audience: '所有 Android 用户',
    summary: 'Android 平台主流 Xray 系代理客户端，轻量稳定，支持剪贴板导入、扫码导入与订阅分组管理。',
    highlights: ['原生支持 Xray 最新协议特性（如 VLESS Reality）', '资源占用低，兼容旧款安卓设备', '支持分应用代理与自定义路由规则'],
    platformNotes: {
      android: 'GitHub Releases 提供 arm64-v8a、armeabi-v7a 等多架构 APK，主流手机选 arm64-v8a 或 universal 包。'
    },
    commonIssues: ['后台被国产 ROM 杀进程导致断流，需关闭电池优化并锁定后台']
  },
  {
    id: 'client-shadowrocket',
    name: 'Shadowrocket（小火箭）',
    slug: 'shadowrocket',
    aliases: ['小火箭'],
    platforms: ['ios'],
    core: '自研核心',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'WireGuard'],
    subscriptionFormats: ['Base64 通用订阅', 'Shadowrocket 配置', '单节点链接'],
    priceModel: '付费应用（美区 App Store 约 $2.99，实际以地区为准）',
    officialSource: 'App Store',
    officialUrl: 'https://apps.apple.com/app/shadowrocket/id932747118',
    maintenanceStatus: 'active',
    maintenanceNote: 'iOS 生态装机量最高、机场适配最广泛的商业客户端。',
    audience: 'iPhone / iPad 新手及进阶用户',
    summary: 'iOS / iPadOS 平台最普及的规则代理应用，支持几乎所有机场订阅、流量统计、规则分流与节点连通性测试。',
    highlights: ['机场一键导入兼容度最高', '支持几乎全部主流加密与传输协议', '内置延迟测试、流量统计与模块重写'],
    platformNotes: {
      ios: '中国大陆 App Store 未上架，需使用美区等海外 Apple ID 购买下载；请勿使用来历不明的共享账号登录 iCloud。'
    },
    commonIssues: ['全局路由模式选错导致国内网站变慢，日常建议选“配置”模式']
  },
  {
    id: 'client-stash',
    name: 'Stash',
    slug: 'stash',
    aliases: ['Stash for iOS'],
    platforms: ['ios', 'macos'],
    core: 'Clash 兼容核心',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC'],
    subscriptionFormats: ['Clash YAML'],
    priceModel: '付费应用（以 App Store 地区定价为准）',
    officialSource: 'App Store',
    officialUrl: 'https://stash.wiki/',
    maintenanceStatus: 'active',
    maintenanceNote: '持续更新的 iOS 端 Clash 生态应用。',
    audience: '习惯 Clash 规则与策略组的 iOS 用户',
    summary: '专为 Apple 生态设计的 Clash 规则兼容代理工具，支持策略组、覆写（Override）、脚本与流量分析。',
    highlights: ['完整兼容 Clash 规则配置与策略组', '支持覆写功能精细定制分流', '支持 iCloud 跨设备同步'],
    platformNotes: {
      ios: '在海外 App Store 显示为付费应用，具体售价与上架情况以地区为准。'
    },
    commonIssues: ['部分旧版机场未下发 Clash 规则集时需手动指定覆写配置']
  },
  {
    id: 'client-quantumult-x',
    name: 'Quantumult X（圈 X）',
    slug: 'quantumult-x',
    aliases: ['圈X', 'QX'],
    platforms: ['ios'],
    core: '自研核心',
    protocols: ['VMess', 'Trojan', 'Shadowsocks', 'VLESS（部分版本支持）'],
    subscriptionFormats: ['QX 订阅格式', '需转换的机场订阅'],
    priceModel: '付费应用（以 App Store 地区定价为准）',
    officialSource: 'App Store',
    officialUrl: 'https://apps.apple.com/app/quantumult-x/id1443988620',
    maintenanceStatus: 'active',
    maintenanceNote: '成熟稳定的 iOS 高级网络工具。',
    audience: '需要请求重写、脚本与深度自定义分流的 iOS 进阶用户',
    summary: '面向 iOS 进阶用户的网络工具，除规则分流外，强项在于 HTTP 请求重写、MITM 调试与定时脚本任务。',
    highlights: ['强大的分流策略与图标自定义', '支持请求重写与自定义脚本', '支持自定义 DNS 与策略组'],
    platformNotes: {
      ios: '海外 App Store 付费应用，对新手而言上手曲线高于 Shadowrocket。'
    },
    commonIssues: ['部分纯 VLESS/Hysteria 2 机场需确认当前版本协议支持情况']
  },
  {
    id: 'client-surge',
    name: 'Surge',
    slug: 'surge',
    aliases: ['Surge 5', 'Surge Mac'],
    platforms: ['ios', 'macos'],
    core: '自研网络引擎',
    protocols: ['Trojan', 'VMess', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'WireGuard'],
    subscriptionFormats: ['Surge 配置', '托管配置'],
    priceModel: '付费授权 / 应用内购买',
    officialSource: 'App Store / 官网',
    officialUrl: 'https://nssurge.com/',
    maintenanceStatus: 'active',
    maintenanceNote: 'Apple 生态旗舰级网络调试与代理工具。',
    audience: '开发者、网络工程师与 Apple 生态重度用户',
    summary: '专业级 Apple 生态网络代理与流量调试工具，提供抓包分析、网关模式（Ponte）、精细策略组与高性能内核。',
    highlights: ['专业级 HTTP/HTTPS 流量抓包与性能诊断', 'macOS 端支持作为局域网透明网关', '极高的长期运行稳定性'],
    platformNotes: {
      ios: 'App Store 免费下载，核心功能通过应用内购买解锁。',
      macos: '通过官方网站购买独立授权。'
    },
    commonIssues: ['授权价格较高，且部分机场不直接提供原生 Surge 托管配置']
  },
  {
    id: 'client-sing-box',
    name: 'sing-box 官方客户端',
    slug: 'sing-box',
    aliases: ['SFA', 'SFI', 'SFM'],
    platforms: ['android', 'ios', 'macos', 'linux'],
    core: 'sing-box',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'WireGuard'],
    subscriptionFormats: ['sing-box JSON'],
    priceModel: '开源免费',
    officialSource: '官方文档',
    officialUrl: 'https://sing-box.sagernet.org/',
    maintenanceStatus: 'active',
    maintenanceNote: '下一代通用代理平台核心及官方多端应用。',
    audience: '熟悉 JSON 配置或使用原生 sing-box 订阅的进阶用户',
    summary: '由 SagerNet 推出的现代通用代理平台，官方提供 Android (SFA)、iOS (SFI)、macOS (SFM) 与桌面端方向。',
    highlights: ['高性能现代代理内核，协议覆盖最全', '官方维护，无第三方魔改风险', '规则集（Rule-set）架构清晰'],
    platformNotes: {
      android: '简称 SFA，支持原生 sing-box JSON 配置。',
      ios: '简称 SFI，需海外 App Store 获取。',
      macos: '简称 SFM，支持系统扩展与 TUN。'
    },
    commonIssues: ['原生仅接受 sing-box JSON 格式，传统机场订阅需转换或选用 Hiddify/Karing']
  },
  {
    id: 'client-openclash',
    name: 'OpenClash',
    slug: 'openclash',
    aliases: ['LuCI App OpenClash'],
    platforms: ['openwrt'],
    core: 'Mihomo (Clash Meta)',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
    subscriptionFormats: ['Clash YAML'],
    priceModel: '开源免费',
    officialSource: 'GitHub',
    officialUrl: 'https://github.com/vernesong/OpenClash',
    maintenanceStatus: 'active',
    maintenanceNote: 'OpenWrt 生态用户基数最大的图形化透明代理插件。',
    audience: 'OpenWrt 软路由与家庭全屋代理用户',
    summary: '运行在 OpenWrt 路由器上的 Clash/Mihomo 透明代理客户端，支持订阅自动更新、规则分流、Fake-IP 与 Redir-Host 模式。',
    highlights: ['局域网全设备无感透明代理', '直接导入标准 Clash 订阅与覆写规则', '完善的可视化面板与日志排查'],
    platformNotes: {
      openwrt: '安装前需核对 OpenWrt 版本、CPU 架构（x86_64/aarch64/mips）及 iptables/nftables 防火墙依赖。'
    },
    commonIssues: ['DNS 劫持与 AdGuardHome 冲突导致域名解析失败', '低配路由器内存不足导致内核 OOM 重启']
  },
  {
    id: 'client-passwall2',
    name: 'PassWall2',
    slug: 'passwall2',
    aliases: ['LuCI App PassWall2'],
    platforms: ['openwrt'],
    core: 'Xray / sing-box',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
    subscriptionFormats: ['Base64 通用订阅', '单节点链接'],
    priceModel: '开源免费',
    officialSource: 'GitHub',
    officialUrl: 'https://github.com/xiaorouji/openwrt-passwall2',
    maintenanceStatus: 'active',
    maintenanceNote: '活跃维护的 OpenWrt 透明代理插件。',
    audience: '偏好 Xray/sing-box 分流与轻量占用的软路由用户',
    summary: '基于 Xray 与 sing-box 核心的 OpenWrt 路由代理插件，支持细粒度分流规则、节点订阅与局域网设备访问控制。',
    highlights: ['原生支持 Xray/sing-box 分流引擎', '内存占用通常低于复杂 Clash 规则集', '支持按局域网 IP 精细控制代理策略'],
    platformNotes: {
      openwrt: '依赖对应架构的 Xray/sing-box 二进制包与防火墙组件。'
    },
    commonIssues: ['GeoIP/GeoSite 规则文件未更新导致部分新域名分流不准']
  },
  {
    id: 'client-nikki',
    name: 'Nikki',
    slug: 'nikki',
    aliases: ['luci-app-nikki'],
    platforms: ['openwrt'],
    core: 'Mihomo',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
    subscriptionFormats: ['Clash YAML'],
    priceModel: '开源免费',
    officialSource: 'GitHub',
    officialUrl: 'https://github.com/nikkinikki-org/OpenWrt-nikki',
    maintenanceStatus: 'active',
    maintenanceNote: '面向新版 OpenWrt（24.10+）的现代 Mihomo 透明代理方案。',
    audience: '使用 OpenWrt 24.10 及以上版本的新架构软路由用户',
    summary: '专为新版 OpenWrt 设计的 Mihomo 透明代理与策略管理插件，架构简洁，适配 nftables。',
    highlights: ['原生适配 nftables 与新版 OpenWrt', '配置结构清晰，减少历史兼容包袱', '完整支持 Mihomo 规则策略'],
    platformNotes: {
      openwrt: '项目明确要求 OpenWrt 24.10 及以上版本，旧版固件不适用。'
    },
    commonIssues: ['在低于 24.10 的旧版 OpenWrt 上会出现依赖不兼容']
  },
  {
    id: 'client-homeproxy',
    name: 'HomeProxy',
    slug: 'homeproxy',
    aliases: ['luci-app-homeproxy'],
    platforms: ['openwrt'],
    core: 'sing-box',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC'],
    subscriptionFormats: ['sing-box JSON', '通用订阅转换'],
    priceModel: '开源免费',
    officialSource: 'GitHub',
    officialUrl: 'https://github.com/immortalwrt/homeproxy',
    maintenanceStatus: 'active',
    maintenanceNote: 'ImmortalWrt 生态主推的现代 sing-box 路由插件。',
    audience: 'ImmortalWrt / OpenWrt sing-box 生态用户',
    summary: '基于 sing-box 的现代 OpenWrt 路由代理管理界面，架构轻量，原生面向 nftables 与现代规则集。',
    highlights: ['原生 sing-box 架构，性能优异', '与 ImmortalWrt 固件高度契合', '界面简洁直观'],
    platformNotes: {
      openwrt: '推荐在 ImmortalWrt 或支持 nftables 的较新 OpenWrt 版本中使用。'
    },
    commonIssues: ['需确认系统 sing-box 版本与插件要求的最低版本匹配']
  },
  {
    id: 'client-v2raya',
    name: 'v2rayA',
    slug: 'v2raya',
    aliases: ['v2rayA WebUI'],
    platforms: ['linux', 'openwrt'],
    core: 'Xray / v2ray-core',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'SSR'],
    subscriptionFormats: ['Base64 通用订阅', '单节点链接'],
    priceModel: '开源免费',
    officialSource: 'GitHub',
    officialUrl: 'https://github.com/v2rayA/v2rayA',
    maintenanceStatus: 'active',
    maintenanceNote: '适合 Linux 服务器、无桌面主机及部分网关环境。',
    audience: 'Linux 主机、服务器、NAS 与旁路由用户',
    summary: '支持 Web 浏览器图形化控制的 Linux 透明代理客户端，适合没有传统桌面环境的 Linux 设备与网关主机。',
    highlights: ['通过浏览器访问 WebUI 管理节点与分流', '支持系统级透明代理', '适合无头 Linux 主机与开发服务器'],
    platformNotes: {
      linux: '支持通过包管理器、DEB/RPM 或 Docker 部署。',
      openwrt: '可用于部分性能充裕的 Linux 路由与网关环境。'
    },
    commonIssues: ['透明代理模式与宿主机 Docker 网络或防火墙规则冲突时需排查 nftables/iptables 链']
  },
  {
    id: 'client-mihomo-party',
    name: 'Mihomo Party',
    slug: 'mihomo-party',
    aliases: ['Clash Party'],
    platforms: ['windows', 'macos', 'linux'],
    core: 'Mihomo',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
    subscriptionFormats: ['Clash YAML'],
    priceModel: '开源免费',
    officialSource: 'GitHub',
    officialUrl: 'https://github.com/mihomo-party-org/clash-party',
    maintenanceStatus: 'caution',
    maintenanceNote: '资料提示：需单独关注项目维护状态与仓库迁移情况，不宜未经核实就标为持续更新的首选客户端。',
    audience: '历史教程查阅与配置迁移场景',
    summary: '基于 Electron 与 Mihomo 内核的桌面代理客户端，适合历史配置参考与迁移对比，新用户优先考虑 Clash Verge Rev 或 FlClash。',
    highlights: ['内置覆写与配置可视化编辑', '兼容标准 Mihomo 配置'],
    platformNotes: {
      windows: '使用前建议先核对当前官方仓库维护状态与签名安全。'
    },
    commonIssues: ['关注项目更名与镜像站仿冒风险，务必核实官方发布源']
  },
  {
    id: 'client-nekobox-android',
    name: 'NekoBox for Android',
    slug: 'nekobox-android',
    aliases: ['NekoBox'],
    platforms: ['android'],
    core: 'sing-box',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC'],
    subscriptionFormats: ['Base64 通用订阅', '单节点链接', 'sing-box JSON'],
    priceModel: '开源免费',
    officialSource: 'GitHub',
    officialUrl: 'https://github.com/MatsuriDayo/NekoBoxForAndroid',
    maintenanceStatus: 'limited',
    maintenanceNote: '官方项目已提示维护资源有限，且特别警告不要使用其名称下已被第三方控制的 Google Play 版本。',
    audience: '有一定基础的 Android 进阶用户',
    summary: '安卓端 sing-box 系客户端，协议支持丰富，但因维护资源有限与 Play 商店同名仿冒警告，新用户更推荐 v2rayNG、FlClash 或 Hiddify。',
    highlights: ['协议支持广泛', '支持自定义路由与链式代理'],
    platformNotes: {
      android: '严禁从 Google Play 下载同名第三方控制版本，仅限核实官方 GitHub Releases。'
    },
    commonIssues: ['维护节奏放缓，新协议特性可能更新滞后']
  }
];
