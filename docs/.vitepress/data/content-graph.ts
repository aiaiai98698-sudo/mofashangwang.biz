export interface RelatedLinkItem {
  title: string;
  url: string;
  reason: string;
}

export interface PageRelationConfig {
  parent?: { title: string; url: string };
  related: RelatedLinkItem[];
}

export const SECTION_DEFAULTS: Record<string, PageRelationConfig> = {
  start: {
    parent: { title: '魔法上网入门指南（一级支柱）', url: '/start/' },
    related: [
      { title: '六大操作系统代理客户端库', url: '/clients/', reason: '下一步：安装客户端' },
      { title: '2026 机场推荐综合指南', url: '/recommend/', reason: '服务选型入口' },
      { title: '第三方订阅 vs 专属客户端对比', url: '/compare/clash-vs-proprietary-clients.html', reason: '关键选型分水岭' },
      { title: '消费决策工具箱（6合1）', url: '/tools/', reason: '互动核算与匹配' }
    ]
  },
  clients: {
    parent: { title: '第三方代理客户端知识库（一级支柱）', url: '/clients/' },
    related: [
      { title: 'Clash 第三方订阅兼容机场专题', url: '/recommend/clash.html', reason: '匹配兼容机场' },
      { title: '光速云 Clash Verge Rev 实战教程', url: '/articles/guangsuyun-clash-verge-guide.html', reason: '配套实战教程' },
      { title: '订阅更新失败与报错排查', url: '/troubleshooting/subscription.html', reason: '常见导入排错' },
      { title: '客户端与品牌兼容性查询工具', url: '/tools/', reason: '实时兼容查询' }
    ]
  },
  network: {
    parent: { title: '网络技术百科（一级支柱）', url: '/network/' },
    related: [
      { title: '网络实验室 Observatory', url: '/lab/', reason: '对照真实测速证据' },
      { title: 'IEPL/IPLC 专线与老牌机场指南', url: '/recommend/iepl.html', reason: '技术落地方案' },
      { title: '校园网 Hysteria 2 掉速与 UDP QoS 修复', url: '/articles/hysteria2-udp-qos-fix.html', reason: '协议排错实战' },
      { title: 'DNS 与 TUN 模式冲突排查', url: '/troubleshooting/dns-tun.html', reason: '本地网络排错' }
    ]
  },
  recommend: {
    parent: { title: '2026 机场推荐综合指南（一级支柱）', url: '/recommend/' },
    related: [
      { title: '光速云 vs 暮光加速 vs 飞猫云对比', url: '/compare/guangsuyun-vs-muguang-vs-feimaoyun.html', reason: '主力档同口径对比' },
      { title: '光速云 vs 星岛梦（2020老牌对比）', url: '/compare/guangsuyun-vs-xingdaomeng.html', reason: '老牌专线对比' },
      { title: '三大周期套餐价格排行榜', url: '/pricing/', reason: '按实付价格客观排序' },
      { title: '光速云旗舰深度评测（第一主推）', url: '/brands/guangsuyun.html', reason: '主推品牌详评' }
    ]
  },
  pricing: {
    parent: { title: '机场套餐价格数据库（一级支柱）', url: '/pricing/' },
    related: [
      { title: '光速云 ¥99/年 vs 小明 365天总量档', url: '/articles/annual-99-vs-xiaoming-365.html', reason: '年付口径实测对比' },
      { title: '247GB 一次性不限时包成本测算', url: '/articles/onetime-247gb-cost-analysis.html', reason: '不限时数学模型' },
      { title: '套餐成本与不限时时长计算器', url: '/tools/', reason: '互动成本测算' },
      { title: '长期订阅财务风控指南', url: '/security/', reason: '预付风险边界' }
    ]
  },
  scenarios: {
    parent: { title: '使用场景解决方案中心（一级支柱）', url: '/scenarios/' },
    related: [
      { title: 'Claude 封号与风控规避实战', url: '/articles/claude-anti-ban-node-guide.html', reason: 'AI 锁区防封实战' },
      { title: 'iOS 小火箭规则分流与 AI 锁区', url: '/articles/shadowrocket-ai-rules.html', reason: '移动端分流配置' },
      { title: '网络实验室 AI/流媒体可用性矩阵', url: '/lab/', reason: '查验平台支持记录' },
      { title: '全部 33 家机场品牌数据库', url: '/brands/', reason: '按场景筛选品牌' }
    ]
  },
  lab: {
    parent: { title: '网络实验室 Observatory（一级支柱）', url: '/lab/' },
    related: [
      { title: '网络性能指标与客观测速方法', url: '/network/performance.html', reason: '读懂延迟与带宽单位' },
      { title: '全部 33 家机场品牌数据库', url: '/brands/', reason: '查阅单品牌原图证据' },
      { title: '光速云旗舰评测（含 5 张解锁证据）', url: '/brands/guangsuyun.html', reason: '主推实证档案' },
      { title: '编辑与数据核实政策', url: '/about/editorial-policy.html', reason: '数据透明度说明' }
    ]
  },
  troubleshooting: {
    parent: { title: '故障诊断与帮助中心（一级支柱）', url: '/troubleshooting/' },
    related: [
      { title: 'Windows Clash Verge TUN 断网修复', url: '/articles/clash-verge-tun-fix.html', reason: '桌面 TUN 专修' },
      { title: '校园网 Hysteria 2 UDP 掉速修复', url: '/articles/hysteria2-udp-qos-fix.html', reason: '弱网协议排查' },
      { title: '交互式故障诊断决策树', url: '/tools/', reason: '按症状逐步定位' },
      { title: '风险识别与理性替代方案', url: '/security/', reason: '服务商异常甄别' }
    ]
  },
  security: {
    parent: { title: '风险与安全指南（一级支柱）', url: '/security/' },
    related: [
      { title: '免费 VPN 与免费机场真实风险', url: '/security/free-vpn-risks.html', reason: '免费服务隐患分析' },
      { title: '一次性不限时流量包热备方案', url: '/pricing/onetime.html', reason: '双订阅容灾替代' },
      { title: '低预算透明付费替代指南', url: '/recommend/budget.html', reason: '平价安全替代' },
      { title: '商业推广披露与编辑政策', url: '/about/affiliate-disclosure.html', reason: '利益关系透明说明' }
    ]
  },
  brands: {
    parent: { title: '全部 33 家机场品牌数据库（一级支柱）', url: '/brands/' },
    related: [
      { title: '光速云 vs 暮光加速 vs 飞猫云', url: '/compare/guangsuyun-vs-muguang-vs-feimaoyun.html', reason: '主力档横向对比' },
      { title: '三大周期套餐价格排行榜', url: '/pricing/', reason: '同口径实付比价' },
      { title: '多品牌横向对比与兼容查询工具', url: '/tools/', reason: '自定义并排对比' },
      { title: '网络实验室原始测速证据索引', url: '/lab/', reason: '查验测速截图口径' }
    ]
  },
  articles: {
    parent: { title: '三级长尾实战教程中心', url: '/articles/' },
    related: [
      { title: '品牌横向比较中心', url: '/compare/', reason: '同口径商业对比' },
      { title: '六大操作系统代理客户端库', url: '/clients/', reason: '官方客户端源' },
      { title: '三大周期套餐价格排行榜', url: '/pricing/', reason: '全站价格基准' },
      { title: '光速云旗舰深度评测', url: '/brands/guangsuyun.html', reason: '第一主推档案' }
    ]
  },
  compare: {
    parent: { title: '机场品牌横向比较中心', url: '/compare/' },
    related: [
      { title: '2026 机场推荐综合指南', url: '/recommend/', reason: '五维选型方法论' },
      { title: '全部 33 家机场品牌数据库', url: '/brands/', reason: '自由筛选全部品牌' },
      { title: '多品牌横向对比交互工具', url: '/tools/', reason: '自选 4 家实时对比' },
      { title: '三大周期套餐价格排行榜', url: '/pricing/', reason: '按月/年/一次性排序' }
    ]
  }
};

export function getRelatedForPath(routePath: string): PageRelationConfig | null {
  const clean = (routePath || '/').replace(/\/index\.html$/, '/');
  if (clean === '/' || clean.startsWith('/about/') || clean === '/sitemap/' || clean === '/tools/') {
    return null;
  }
  const seg = clean.replace(/^\//, '').split('/')[0];
  const cfg = SECTION_DEFAULTS[seg];
  if (!cfg) return null;
  return {
    parent: cfg.parent && cfg.parent.url !== clean ? cfg.parent : undefined,
    related: cfg.related.filter(item => item.url !== clean)
  };
}
