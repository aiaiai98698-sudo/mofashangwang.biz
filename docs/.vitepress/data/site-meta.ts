export const SITE_META = {
  domain: 'https://mofashangwang.biz',
  brandCn: '魔法上网',
  brandEn: 'MagicNet Atlas',
  tagline: '魔法上网知识图谱、网络技术百科、33家机场品牌库与消费决策平台',
  telegram: '@XXFF555333',
  telegramUrl: 'https://t.me/XXFF555333',
  primaryBrand: {
    name: '光速云',
    slug: 'guangsuyun',
    affiliateUrl: 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y',
    promoCode: 'AMM',
    sinceYear: 2020,
    disclosure: '本站第一商业主推品牌（含推广链接，通过链接注册可能为本站带来佣金；商业主推不等于独立性能实测第一）。'
  },
  updatedAt: '2026-12-01',
  algolia: {
    enabled: Boolean(process.env.VITE_ALGOLIA_APP_ID && process.env.VITE_ALGOLIA_API_KEY && process.env.VITE_ALGOLIA_INDEX_NAME),
    appId: process.env.VITE_ALGOLIA_APP_ID || '',
    apiKey: process.env.VITE_ALGOLIA_API_KEY || '',
    indexName: process.env.VITE_ALGOLIA_INDEX_NAME || ''
  }
} as const;

export const LEARNING_ROADMAP = [
  {
    level: 'Level 01',
    id: 'level-1',
    title: '新手入门：建立网络代理认知',
    summary: '从零理解魔法上网、VPN、机场、节点、订阅链接与客户端的关系，避免盲目下单。',
    estimatedTime: '约 15 分钟',
    accent: '#4F46E5',
    lessons: [
      { id: 'l1-1', title: '魔法上网是什么意思？与科学上网的关系', link: '/start/what-is-magicnet.html' },
      { id: 'l1-2', title: 'VPN、机场、代理与加速器的核心区别', link: '/start/vpn-vs-airport.html' },
      { id: 'l1-3', title: '节点、订阅链接与客户端如何协同工作', link: '/start/nodes-subscriptions-clients.html' },
      { id: 'l1-4', title: '零基础选服务：免费与付费、自研与第三方客户端', link: '/start/buying-basics.html' }
    ]
  },
  {
    level: 'Level 02',
    id: 'level-2',
    title: '实用进阶：设备适配与套餐决策',
    summary: '按 Windows / Android / iOS / macOS / 软路由选择正确客户端，看懂月付、年付、不限时流量与常见故障处理。',
    estimatedTime: '约 25 分钟',
    accent: '#0891B2',
    lessons: [
      { id: 'l2-1', title: '六大操作系统代理客户端选型指南', link: '/clients/' },
      { id: 'l2-2', title: '机场套餐怎么看：月付、年付、不限时流量避坑', link: '/pricing/' },
      { id: 'l2-3', title: 'AI 办公与流媒体场景网络环境配置要点', link: '/scenarios/' },
      { id: 'l2-4', title: '高频连接异常、订阅更新失败与 TUN 故障排查', link: '/troubleshooting/' }
    ]
  },
  {
    level: 'Level 03',
    id: 'level-3',
    title: '专业技术：线路、协议与数据实验室',
    summary: '深入理解 IEPL / IPLC / BGP 线路、VLESS / Hysteria 2 协议、DNS 路由、测速方法与风险审计。',
    estimatedTime: '约 35 分钟',
    accent: '#059669',
    lessons: [
      { id: 'l3-1', title: '线路百科：IEPL、IPLC、BGP 中转与原生 IP', link: '/network/lines.html' },
      { id: 'l3-2', title: '协议百科：VLESS、VMess、Trojan、Shadowsocks 与 Hysteria 2', link: '/network/protocols.html' },
      { id: 'l3-3', title: '网络实验室：如何客观解读测速图与性能指标', link: '/lab/' },
      { id: 'l3-4', title: '风险与安全：隐私边界、长期订阅风险与替代方案', link: '/security/' }
    ]
  }
];
