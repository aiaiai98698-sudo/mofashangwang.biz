import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type HeadConfig } from 'vitepress';
import brandsRaw from './data/brands.json';

const HOSTNAME = 'https://mofashangwang.biz';
const DOCS_DIR = path.resolve(process.cwd(), 'docs');

// 站长平台静态 HTML <head> 验证预留位（填写真实验证码或配置同名环境变量后自动输出，未填写时不输出）
const SITE_VERIFICATION = {
  google: process.env.GOOGLE_SITE_VERIFICATION || '',
  bing: process.env.BING_SITE_VERIFICATION || '',
  shenma: process.env.SHENMA_SITE_VERIFICATION || '',
  baidu: process.env.BAIDU_SITE_VERIFICATION || ''
};

const verificationHeads: HeadConfig[] = [];
if (SITE_VERIFICATION.google) {
  verificationHeads.push(['meta', { name: 'google-site-verification', content: SITE_VERIFICATION.google }]);
}
if (SITE_VERIFICATION.bing) {
  verificationHeads.push(['meta', { name: 'msvalidate.01', content: SITE_VERIFICATION.bing }]);
}
if (SITE_VERIFICATION.shenma) {
  verificationHeads.push(['meta', { name: 'shenma-site-verification', content: SITE_VERIFICATION.shenma }]);
}
if (SITE_VERIFICATION.baidu) {
  verificationHeads.push(['meta', { name: 'baidu-site-verification', content: SITE_VERIFICATION.baidu }]);
}

const SECTION_LABELS: Record<string, string> = {
  start: '入门指南与学习路线',
  clients: '客户端知识库',
  network: '网络技术百科',
  recommend: '机场推荐专题',
  brands: '机场品牌数据库',
  pricing: '价格与套餐数据库',
  scenarios: '使用场景方案',
  lab: '网络实验室 Observatory',
  troubleshooting: '故障诊断手册',
  security: '风险与安全边界',
  tools: '消费决策工具箱',
  articles: '实战教程与长尾文章',
  compare: '品牌横向比较中心',
  about: '关于与站点治理',
  sitemap: 'HTML 网站地图'
};

function stripMarkup(input: string): string {
  return input
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_>#~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractVisibleFaqs(relativePath: string): Array<{ question: string; answer: string }> {
  try {
    const filePath = path.join(DOCS_DIR, relativePath);
    if (!fs.existsSync(filePath)) return [];
    const md = fs.readFileSync(filePath, 'utf8');
    const matches = [...md.matchAll(/<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi)];
    const faqs: Array<{ question: string; answer: string }> = [];
    for (const m of matches) {
      const question = stripMarkup(m[1] || '');
      const answer = stripMarkup(m[2] || '');
      if (question && answer) {
        faqs.push({ question, answer });
      }
    }
    return faqs;
  } catch {
    return [];
  }
}

const featuredSidebar = brandsRaw
  .filter(b => b.isFeatured)
  .map(b => ({ text: `${String(b.rank).padStart(2, '0')} ${b.name}${b.isPrimary ? ' ★' : ''}`, link: `/brands/${b.slug}.html` }));

const otherActiveSidebar = brandsRaw
  .filter(b => !b.isFeatured && b.archiveStatus !== 'historical')
  .map(b => ({ text: `${String(b.rank).padStart(2, '0')} ${b.name}`, link: `/brands/${b.slug}.html` }));

const historicalSidebar = brandsRaw
  .filter(b => b.archiveStatus === 'historical')
  .map(b => ({ text: `${String(b.rank).padStart(2, '0')} ${b.name}（历史）`, link: `/brands/${b.slug}.html` }));

export default defineConfig({
  lang: 'zh-CN',
  title: '魔法上网 · MagicNet Atlas',
  description: '魔法上网知识图谱、网络技术百科、33家机场品牌评测数据库、套餐价格对比与消费决策平台',
  cleanUrls: false,
  lastUpdated: true,
  sitemap: {
    hostname: HOSTNAME
  },
  head: [
    ['link', { rel: 'icon', type: 'image/webp', href: '/avatar.webp' }],
    ['meta', { name: 'theme-color', content: '#4F46E5' }],
    ['meta', { property: 'og:site_name', content: '魔法上网 · MagicNet Atlas' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: `${HOSTNAME}/og-cover.png` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${HOSTNAME}/og-cover.png` }],
    ...verificationHeads
  ],
  transformHead({ pageData }) {
    const heads: HeadConfig[] = [];
    const relPath = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html');
    const canonical = `${HOSTNAME}/${relPath}`.replace(/\/index\.html$/, '/');
    const title = pageData.frontmatter.title || pageData.title || '魔法上网 · MagicNet Atlas';
    const description =
      pageData.frontmatter.description ||
      pageData.description ||
      '魔法上网知识图谱、网络技术百科、33家机场品牌评测数据库与消费决策平台。';
    const robotsDirective = pageData.frontmatter.robots || 'index, follow';
    const isHome = relPath === '';
    const isSectionIndex = !isHome && relPath.endsWith('/');
    const isBrandPage = Boolean(pageData.frontmatter.brandSlug);
    const isCollectionPage = Boolean(pageData.frontmatter.pillarType) || isSectionIndex;
    const publishedTime = pageData.frontmatter.publishedAt || '2026-08-09';
    const modifiedTime = pageData.frontmatter.updatedAt || '2026-12-01';
    const authorName = pageData.frontmatter.author || '魔法上网编辑部';

    heads.push(['link', { rel: 'canonical', href: canonical }]);
    heads.push(['meta', { name: 'robots', content: robotsDirective }]);
    heads.push(['meta', { property: 'og:type', content: isHome || isCollectionPage ? 'website' : 'article' }]);
    heads.push(['meta', { property: 'og:title', content: title }]);
    heads.push(['meta', { property: 'og:description', content: description }]);
    heads.push(['meta', { property: 'og:url', content: canonical }]);
    heads.push(['meta', { name: 'twitter:title', content: title }]);
    heads.push(['meta', { name: 'twitter:description', content: description }]);
    if (!isHome && !isCollectionPage) {
      heads.push(['meta', { property: 'article:published_time', content: `${publishedTime}T00:00:00+08:00` }]);
      heads.push(['meta', { property: 'article:modified_time', content: `${modifiedTime}T00:00:00+08:00` }]);
      if (pageData.frontmatter.category) {
        heads.push(['meta', { property: 'article:section', content: String(pageData.frontmatter.category) }]);
      }
    }

    // Structured Data (JSON-LD) consistent with actual page type
    const ldGraph: Record<string, any>[] = [
      {
        '@type': 'Organization',
        '@id': `${HOSTNAME}/#organization`,
        name: '魔法上网 · MagicNet Atlas',
        url: HOSTNAME,
        logo: `${HOSTNAME}/avatar.webp`
      },
      {
        '@type': 'WebSite',
        '@id': `${HOSTNAME}/#website`,
        url: HOSTNAME,
        name: '魔法上网 · MagicNet Atlas',
        inLanguage: 'zh-CN',
        publisher: { '@id': `${HOSTNAME}/#organization` }
      }
    ];

    if (!isHome) {
      const pageSchemaType = isCollectionPage ? 'CollectionPage' : isBrandPage ? 'WebPage' : 'Article';
      const pageNode: Record<string, any> = {
        '@type': pageSchemaType,
        headline: title,
        name: title,
        description,
        url: canonical,
        inLanguage: 'zh-CN',
        datePublished: publishedTime,
        dateModified: modifiedTime,
        publisher: { '@id': `${HOSTNAME}/#organization` }
      };
      if (pageSchemaType === 'Article') {
        pageNode.author = {
          '@type': 'Organization',
          name: authorName,
          url: `${HOSTNAME}/about/`
        };
      }
      ldGraph.push(pageNode);

      const seg = relPath.split('/')[0];
      const crumbItems: Array<Record<string, any>> = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${HOSTNAME}/` }
      ];
      if (seg) {
        const isSectionIndex = relPath === `${seg}/` || relPath === `${seg}/index.html`;
        if (!isSectionIndex && SECTION_LABELS[seg]) {
          crumbItems.push({
            '@type': 'ListItem',
            position: 2,
            name: SECTION_LABELS[seg],
            item: `${HOSTNAME}/${seg}/`
          });
          crumbItems.push({ '@type': 'ListItem', position: 3, name: title, item: canonical });
        } else {
          crumbItems.push({ '@type': 'ListItem', position: 2, name: title, item: canonical });
        }
      }
      ldGraph.push({
        '@type': 'BreadcrumbList',
        itemListElement: crumbItems
      });

      const visibleFaqs = extractVisibleFaqs(pageData.relativePath);
      if (visibleFaqs.length > 0) {
        ldGraph.push({
          '@type': 'FAQPage',
          mainEntity: visibleFaqs.map(item => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer
            }
          }))
        });
      }
    }

    if (relPath === 'brands/') {
      ldGraph.push({
        '@type': 'ItemList',
        name: '魔法上网 33 家机场品牌数据库',
        numberOfItems: brandsRaw.length,
        itemListElement: brandsRaw.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          url: `${HOSTNAME}/brands/${b.slug}.html`
        }))
      });
    }

    heads.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({ '@context': 'https://schema.org', '@graph': ldGraph })
    ]);

    return heads;
  },
  themeConfig: {
    logo: { src: '/avatar.webp', alt: '魔法上网 MagicNet Atlas' },
    siteTitle: '魔法上网',
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: { text: '最近更新' },
    nav: [
      { text: '首页', link: '/' },
      { text: '入门指南', link: '/start/' },
      { text: '客户端', link: '/clients/' },
      { text: '网络百科', link: '/network/' },
      { text: '机场推荐', link: '/recommend/' },
      { text: '品牌库', link: '/brands/' },
      { text: '价格数据', link: '/pricing/' },
      {
        text: '实验室与工具',
        items: [
          { text: '实战教程与长尾文章', link: '/articles/' },
          { text: '品牌横向比较中心', link: '/compare/' },
          { text: '使用场景方案', link: '/scenarios/' },
          { text: '网络实验室 Observatory', link: '/lab/' },
          { text: '消费决策工具箱', link: '/tools/' },
          { text: '故障诊断中心', link: '/troubleshooting/' },
          { text: '风险与安全边界', link: '/security/' },
          { text: 'HTML 网站地图', link: '/sitemap/' },
          { text: '关于与披露政策', link: '/about/' }
        ]
      }
    ],
    sidebar: {
      '/start/': [
        {
          text: '入门指南与学习路线',
          items: [
            { text: '学习路线总览', link: '/start/' },
            { text: '魔法上网是什么意思', link: '/start/what-is-magicnet.html' },
            { text: 'VPN、机场与加速器区别', link: '/start/vpn-vs-airport.html' },
            { text: '节点、订阅与客户端协同', link: '/start/nodes-subscriptions-clients.html' },
            { text: '零基础选购与消费避坑', link: '/start/buying-basics.html' }
          ]
        }
      ],
      '/clients/': [
        {
          text: '六大平台客户端知识库',
          items: [
            { text: '客户端全库检索', link: '/clients/' },
            { text: 'Windows 电脑客户端', link: '/clients/windows.html' },
            { text: 'Android 安卓客户端', link: '/clients/android.html' },
            { text: 'iPhone / iPad (iOS)', link: '/clients/ios.html' },
            { text: 'macOS 苹果电脑', link: '/clients/macos.html' },
            { text: 'Linux 客户端', link: '/clients/linux.html' },
            { text: 'OpenWrt / 软路由', link: '/clients/openwrt.html' }
          ]
        }
      ],
      '/network/': [
        {
          text: '网络技术百科',
          items: [
            { text: '技术百科总览', link: '/network/' },
            { text: '线路百科（IEPL / IPLC / BGP）', link: '/network/lines.html' },
            { text: '协议百科（VLESS / Trojan / H2）', link: '/network/protocols.html' },
            { text: '节点知识（港台日新美）', link: '/network/nodes.html' },
            { text: '网络性能与测速方法', link: '/network/performance.html' },
            { text: '网络基础（DNS / TUN / 分流）', link: '/network/basics.html' },
            { text: '网络技术术语字典', link: '/network/glossary.html' }
          ]
        }
      ],
      '/recommend/': [
        {
          text: '机场推荐专题',
          items: [
            { text: '综合机场推荐指南', link: '/recommend/' },
            { text: 'Clash 第三方订阅兼容榜', link: '/recommend/clash.html' },
            { text: '低预算与性价比指南', link: '/recommend/budget.html' },
            { text: 'IEPL / IPLC 专线与老牌', link: '/recommend/iepl.html' }
          ]
        }
      ],
      '/brands/': [
        { text: '品牌数据库总览', items: [{ text: '全部 33 家筛选目录', link: '/brands/' }] },
        { text: '重点商业推荐（13 家）', items: featuredSidebar },
        { text: '其他收录品牌（16 家）', collapsed: true, items: otherActiveSidebar },
        { text: '历史归档品牌（4 家）', collapsed: true, items: historicalSidebar }
      ],
      '/pricing/': [
        {
          text: '价格与套餐数据库',
          items: [
            { text: '三大周期价格总榜', link: '/pricing/' },
            { text: '月付套餐排行榜', link: '/pricing/monthly.html' },
            { text: '年付套餐排行榜', link: '/pricing/annual.html' },
            { text: '一次性不限时流量包', link: '/pricing/onetime.html' }
          ]
        }
      ],
      '/scenarios/': [
        {
          text: '使用场景方案',
          items: [
            { text: '场景方案总览', link: '/scenarios/' },
            { text: 'AI 办公网络（ChatGPT/Claude/Gemini）', link: '/scenarios/ai-office.html' },
            { text: '流媒体网络（Netflix/YouTube/Disney+）', link: '/scenarios/streaming.html' },
            { text: '远程办公与多设备软路由', link: '/scenarios/remote-work.html' },
            { text: '低预算与备用网络方案', link: '/scenarios/budget-backup.html' }
          ]
        }
      ],
      '/lab/': [
        {
          text: '网络实验室 Observatory',
          items: [
            { text: '观测台与实测证据索引', link: '/lab/' },
            { text: '测试方法与数据治理规范', link: '/lab/methodology.html' }
          ]
        }
      ],
      '/troubleshooting/': [
        {
          text: '故障诊断手册',
          items: [
            { text: '排查总览', link: '/troubleshooting/' },
            { text: '连接不上 / 节点超时', link: '/troubleshooting/connection.html' },
            { text: '订阅更新失败与报错', link: '/troubleshooting/subscription.html' },
            { text: 'DNS 异常与 TUN 冲突', link: '/troubleshooting/dns-tun.html' }
          ]
        }
      ],
      '/security/': [
        {
          text: '风险与安全边界',
          items: [
            { text: '机场风险与长期订阅安全', link: '/security/' },
            { text: '免费 VPN 与免费机场隐患', link: '/security/free-vpn-risks.html' }
          ]
        }
      ],
      '/articles/': [
        {
          text: '三级长尾实战教程与测算',
          items: [
            { text: '实战文章总索引', link: '/articles/' },
            { text: '光速云 Clash Verge Rev 实战教程', link: '/articles/guangsuyun-clash-verge-guide.html' },
            { text: '光速云 ¥99/年 vs 小明 365天总量', link: '/articles/annual-99-vs-xiaoming-365.html' },
            { text: '247GB 不限时包真实成本测算', link: '/articles/onetime-247gb-cost-analysis.html' },
            { text: 'Claude 封号与风控规避实战', link: '/articles/claude-anti-ban-node-guide.html' },
            { text: 'Windows Clash Verge TUN 修复', link: '/articles/clash-verge-tun-fix.html' },
            { text: 'OpenWrt 24.10 迁移 Nikki 指南', link: '/articles/openwrt-nikki-migration.html' },
            { text: 'iOS 小火箭分流与 AI 锁区实战', link: '/articles/shadowrocket-ai-rules.html' },
            { text: '校园网 Hysteria 2 UDP 掉速修复', link: '/articles/hysteria2-udp-qos-fix.html' }
          ]
        }
      ],
      '/compare/': [
        {
          text: '品牌横向比较中心',
          items: [
            { text: '横向比较总览', link: '/compare/' },
            { text: '光速云 vs 暮光加速 vs 飞猫云', link: '/compare/guangsuyun-vs-muguang-vs-feimaoyun.html' },
            { text: '光速云 vs 星岛梦（2020老牌）', link: '/compare/guangsuyun-vs-xingdaomeng.html' },
            { text: '第三方订阅 vs 专属客户端机场', link: '/compare/clash-vs-proprietary-clients.html' }
          ]
        }
      ],
      '/about/': [
        {
          text: '关于与站点治理',
          items: [
            { text: '关于魔法上网', link: '/about/' },
            { text: '编辑与数据核实政策', link: '/about/editorial-policy.html' },
            { text: '商业推广披露说明', link: '/about/affiliate-disclosure.html' },
            { text: '隐私声明', link: '/about/privacy.html' }
          ]
        }
      ]
    }
  }
});
