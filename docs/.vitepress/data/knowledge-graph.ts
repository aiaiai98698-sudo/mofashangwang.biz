export interface KnowledgeNode {
  id: string;
  label: string;
  shortLabel: string;
  category: 'foundation' | 'service' | 'client' | 'network' | 'scenario' | 'decision' | 'troubleshoot';
  description: string;
  link: string;
  x: number;
  y: number;
  color: string;
  relatedIds: string[];
  tags: string[];
}

export interface KnowledgeEdge {
  from: string;
  to: string;
  relation: string;
}

export const KNOWLEDGE_NODES: KnowledgeNode[] = [
  {
    id: 'kg-basics',
    label: '网络基础',
    shortLabel: '网络基础',
    category: 'foundation',
    description: '理解魔法上网、DNS、TCP/IP、系统代理、TUN 与分流路由的底层概念。',
    link: '/start/',
    x: 110,
    y: 95,
    color: '#4F46E5',
    relatedIds: ['kg-vpn', 'kg-protocols', 'kg-troubleshoot'],
    tags: ['新手入门', 'DNS', 'TUN', '分流']
  },
  {
    id: 'kg-vpn',
    label: 'VPN 与代理',
    shortLabel: 'VPN',
    category: 'foundation',
    description: '厘清传统 VPN、机场代理与游戏加速器在原理、计费与场景上的本质区别。',
    link: '/start/vpn-vs-airport.html',
    x: 270,
    y: 60,
    color: '#6366F1',
    relatedIds: ['kg-basics', 'kg-airport', 'kg-pricing'],
    tags: ['VPN区别', '加速器', '代理原理']
  },
  {
    id: 'kg-airport',
    label: '机场订阅',
    shortLabel: '机场订阅',
    category: 'service',
    description: '认识节点订阅链接、33家品牌档案、商业主推与客观选型维度。',
    link: '/brands/',
    x: 430,
    y: 110,
    color: '#059669',
    relatedIds: ['kg-vpn', 'kg-clients', 'kg-lines', 'kg-pricing'],
    tags: ['33家品牌', '光速云', '订阅导入']
  },
  {
    id: 'kg-clients',
    label: '代理客户端',
    shortLabel: '客户端',
    category: 'client',
    description: '覆盖 Windows、Android、iOS、macOS、Linux 与 OpenWrt 六大平台客户端档案。',
    link: '/clients/',
    x: 155,
    y: 225,
    color: '#0891B2',
    relatedIds: ['kg-airport', 'kg-protocols', 'kg-troubleshoot'],
    tags: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'sing-box']
  },
  {
    id: 'kg-lines',
    label: '节点与线路',
    shortLabel: '节点与线路',
    category: 'network',
    description: '深入解析 IEPL、IPLC、BGP 中转、直连线路与港日新台美节点延迟规律。',
    link: '/network/lines.html',
    x: 340,
    y: 205,
    color: '#0284C7',
    relatedIds: ['kg-airport', 'kg-protocols', 'kg-scenarios'],
    tags: ['IEPL', 'IPLC', 'BGP', '原生IP']
  },
  {
    id: 'kg-protocols',
    label: '网络协议',
    shortLabel: '网络协议',
    category: 'network',
    description: '对比 VLESS、VMess、Trojan、Shadowsocks 与 Hysteria 2 的加密与传输特性。',
    link: '/network/protocols.html',
    x: 255,
    y: 335,
    color: '#4F46E5',
    relatedIds: ['kg-basics', 'kg-clients', 'kg-lines'],
    tags: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2']
  },
  {
    id: 'kg-scenarios',
    label: 'AI 与流媒体',
    shortLabel: 'AI与流媒体',
    category: 'scenario',
    description: '围绕 ChatGPT、Claude、Gemini、Netflix、YouTube 与远程办公分析网络条件。',
    link: '/scenarios/',
    x: 475,
    y: 255,
    color: '#7C3AED',
    relatedIds: ['kg-lines', 'kg-pricing', 'kg-airport'],
    tags: ['ChatGPT', 'Claude', 'Netflix', '远程办公']
  },
  {
    id: 'kg-pricing',
    label: '套餐选择',
    shortLabel: '套餐选择',
    category: 'decision',
    description: '按月付、年付、一次性流量对比实付金额、重置周期与单位流量成本。',
    link: '/pricing/',
    x: 420,
    y: 375,
    color: '#059669',
    relatedIds: ['kg-airport', 'kg-scenarios', 'kg-vpn'],
    tags: ['月付排行', '年付排行', '一次性流量', '预算计算']
  },
  {
    id: 'kg-troubleshoot',
    label: '故障诊断',
    shortLabel: '故障诊断',
    category: 'troubleshoot',
    description: '系统排查节点超时、订阅失败、DNS 污染、TUN 冲突与隐私风险。',
    link: '/troubleshooting/',
    x: 115,
    y: 365,
    color: '#D97706',
    relatedIds: ['kg-basics', 'kg-clients', 'kg-protocols'],
    tags: ['连接异常', 'DNS修复', 'TUN排错', '风险预警']
  }
];

export const KNOWLEDGE_EDGES: KnowledgeEdge[] = [
  { from: 'kg-basics', to: 'kg-vpn', relation: '概念区分' },
  { from: 'kg-vpn', to: 'kg-airport', relation: '服务形态' },
  { from: 'kg-airport', to: 'kg-clients', relation: '订阅导入' },
  { from: 'kg-airport', to: 'kg-lines', relation: '线路承载' },
  { from: 'kg-clients', to: 'kg-protocols', relation: '内核支持' },
  { from: 'kg-lines', to: 'kg-protocols', relation: '传输协议' },
  { from: 'kg-lines', to: 'kg-scenarios', relation: '决定体验' },
  { from: 'kg-airport', to: 'kg-pricing', relation: '套餐计费' },
  { from: 'kg-scenarios', to: 'kg-pricing', relation: '流量匹配' },
  { from: 'kg-basics', to: 'kg-troubleshoot', relation: '原理排错' },
  { from: 'kg-clients', to: 'kg-troubleshoot', relation: '软件故障' }
];
