import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const RAW_LIST = fs.readFileSync(path.join(ROOT, 'raw-data', '推广机场品牌清单.txt'), 'utf8');
const SPEEDTEST_MANIFEST = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'raw-data', 'speedtest-pack', 'speedtest-manifest.json'), 'utf8')
);

const SLUG_MAP = {
  '光速云': { slug: 'guangsuyun', accent: '#4F46E5', logo: '/images/brands/guangsuyun.png', speedImg: '/images/speedtests/guangsuyun-speedtest.png', gsyEvidence: ['/images/guangsuyun/gsy-evidence-1.jpg', '/images/guangsuyun/gsy-evidence-2.jpg', '/images/guangsuyun/gsy-evidence-3.jpg', '/images/guangsuyun/gsy-evidence-4.jpg', '/images/guangsuyun/gsy-evidence-5.jpg'] },
  '暮光加速': { slug: 'muguangjiasu', accent: '#7C3AED', logo: null, speedImg: null },
  '飞猫云': { slug: 'feimaoyun', accent: '#0891B2', logo: '/images/brands/feimaoyun.png', speedImg: '/images/speedtests/feimaoyun-speedtest.png' },
  '微风网络': { slug: 'weifengwangluo', accent: '#0D9488', logo: null, speedImg: '/images/speedtests/weifengwangluo-speedtest.png' },
  '大佬云': { slug: 'dalaoyun', accent: '#2563EB', logo: null, speedImg: null },
  '星岛梦': { slug: 'xingdaomeng', accent: '#6366F1', logo: '/images/brands/xingdaomeng.webp', speedImg: '/images/speedtests/xingdaomeng-speedtest.png' },
  '速界': { slug: 'sujie', accent: '#0284C7', logo: '/images/brands/sujie.webp', speedImg: '/images/speedtests/sujie-speedtest.png' },
  '隐形人': { slug: 'yinxingren', accent: '#475569', logo: '/images/brands/yinxingren.png', speedImg: null },
  'U1S1': { slug: 'u1s1', accent: '#059669', logo: '/images/brands/u1s1.png', speedImg: '/images/speedtests/u1s1-speedtest.png' },
  '唯兔云': { slug: 'weituyun', accent: '#DB2777', logo: '/images/brands/weituyun.png', speedImg: '/images/speedtests/weituyun-speedtest.png' },
  '小明 Cloud': { slug: 'xiaoming-cloud', accent: '#D97706', logo: null, speedImg: null },
  '二猫云': { slug: 'ermaoyun', accent: '#EA580C', logo: '/images/brands/ermaoyun.webp', speedImg: '/images/speedtests/ermaoyun-speedtest.png' },
  '快狸': { slug: 'kuaili', accent: '#DC2626', logo: '/images/brands/kuaili.png', speedImg: '/images/speedtests/kuaili-speedtest.png' },
  '无忧链接': { slug: 'wuyoulianjie', accent: '#10B981', logo: null, speedImg: '/images/speedtests/wuyoulianjie-speedtest-1.jpg' },
  'Firefly': { slug: 'firefly', accent: '#F59E0B', logo: null, speedImg: null },
  '宇宙云': { slug: 'yuzhouyun', accent: '#4338CA', logo: '/images/brands/yuzhouyun.webp', speedImg: '/images/speedtests/yuzhouyun-speedtest.png' },
  '灵猫网络': { slug: 'lingmaowangluo', accent: '#8B5CF6', logo: null, speedImg: '/images/speedtests/lingmaowangluo-speedtest.png' },
  '极连云': { slug: 'jilianyun', accent: '#0EA5E9', logo: '/images/brands/jilianyun.png', speedImg: '/images/speedtests/jilianyun-speedtest.png' },
  '光年梯': { slug: 'guangnianti', accent: '#3B82F6', logo: '/images/brands/guangnianti.png', speedImg: '/images/speedtests/guangnianti-speedtest.png' },
  '一翻云': { slug: 'yifanyun', accent: '#14B8A6', logo: '/images/brands/yifanyun.webp', speedImg: '/images/speedtests/yifanyun-speedtest.png' },
  'SOGO云': { slug: 'sogoyun', accent: '#06B6D4', logo: '/images/brands/sogoyun.webp', speedImg: '/images/speedtests/sogoyun-speedtest.png' },
  '可信云': { slug: 'kexinyun', accent: '#16A34A', logo: null, speedImg: '/images/speedtests/kexinyun-speedtest.png' },
  '闪跃': { slug: 'shanyue', accent: '#9333EA', logo: null, speedImg: null },
  '全球云': { slug: 'quanqiuyun', accent: '#1D4ED8', logo: '/images/brands/quanqiuyun.png', speedImg: '/images/speedtests/quanqiuyun-speedtest.png' },
  '闪电鼠': { slug: 'shandianshu', accent: '#CA8A04', logo: null, speedImg: null },
  '云界线': { slug: 'yunjiexian', accent: '#2563EB', logo: null, speedImg: null },
  '榴莲云': { slug: 'liulianyun', accent: '#65A30D', logo: null, speedImg: null },
  '神行加速': { slug: 'shenxingjiasu', accent: '#E11D48', logo: null, speedImg: null },
  '环球梯': { slug: 'huanqiuti', accent: '#0284C7', logo: null, speedImg: null },
  '梯子云': { slug: 'tiziyun', accent: '#4F46E5', logo: '/images/brands/tiziyun.png', speedImg: null },
  '灵动云': { slug: 'lingdongyun', accent: '#0891B2', logo: '/images/brands/lingdongyun.png', speedImg: null },
  '浪网': { slug: 'langwang', accent: '#0369A1', logo: null, speedImg: null },
  '边缘节点': { slug: 'bianyuanjiedian', accent: '#334155', logo: '/images/brands/bianyuanjiedian.webp', speedImg: null }
};

function parseTrafficGB(str) {
  if (!str) return null;
  const s = str.replace(/\/月/g, '').trim();
  const tb = s.match(/([\d.]+)\s*T/i);
  if (tb) return Math.round(parseFloat(tb[1]) * 1000);
  const gb = s.match(/([\d.]+)\s*G/i);
  if (gb) return parseFloat(gb[1]);
  return null;
}

function parsePrice(str) {
  if (!str) return null;
  const m = str.match(/[\d.]+/);
  return m ? parseFloat(m[0]) : null;
}

function extractSections(text) {
  const parts = text.split(/\r?\n---\r?\n/);
  const blocks = [];
  for (const p of parts) {
    const trimmed = p.trim();
    if (/^##\s+\d+\.\s+/.test(trimmed)) {
      blocks.push(trimmed);
    }
  }
  return blocks;
}

function parseTable(lines, startIdx) {
  const rows = [];
  let i = startIdx;
  while (i < lines.length && !lines[i].trim().startsWith('|')) i++;
  if (i >= lines.length) return { headers: [], rows: [], nextIdx: i };
  const headers = lines[i].split('|').map(s => s.trim()).filter(Boolean);
  i += 2; // skip separator
  while (i < lines.length && lines[i].trim().startsWith('|')) {
    const rawCells = lines[i].split('|').slice(1, -1).map(s => s.trim());
    if (rawCells.length > 0) rows.push(rawCells);
    i++;
  }
  return { headers, rows, nextIdx: i };
}

const manifestByBrand = new Map();
for (const a of SPEEDTEST_MANIFEST.assets) {
  manifestByBrand.set(a.brand, a);
}

const blocks = extractSections(RAW_LIST);
const brands = [];
const affiliates = [];

for (const block of blocks) {
  const lines = block.split(/\r?\n/);
  const headerLine = lines[0];
  const hm = headerLine.match(/^##\s+(\d+)\.\s+([^｜|]+)(?:[｜|](.*))?$/);
  if (!hm) continue;
  const rank = parseInt(hm[1], 10);
  const name = hm[2].trim();
  const badgeRaw = (hm[3] || '').trim();
  const meta = SLUG_MAP[name];
  if (!meta) {
    console.warn('Unmapped brand:', name);
    continue;
  }

  const isPrimary = rank === 1;
  const isFeatured = rank <= 13;
  const isHistorical = /档案状态：historical|历史品牌档案|2026-08-09历史档案|历史注册链接/.test(block);
  const archiveStatus = isHistorical ? 'historical' : 'user-verified';

  // Extract affiliate URL(s)
  const urlMatch = block.match(/\*\*(?:注册链接|推广入口A|历史注册链接)：\*\*\s*`([^`]+)`/);
  const affiliateUrl = urlMatch ? urlMatch[1].trim() : '';
  const altUrlMatches = [...block.matchAll(/(?:推广链接候选B|推广链接)：\s*(https?:\/\/\S+)/g)].map(m => m[1].replace(/[；;。]+$/, ''));

  // Extract operating year
  const yearMatch = block.match(/(20\d{2})\s*年(?:运营|开业|起运营)/);
  const sinceYear = yearMatch ? parseInt(yearMatch[1], 10) : null;

  // Extract promo code
  let promoCode = null;
  let promoNote = '';
  const promoBacktick = block.match(/优惠码\s*`([^`]+)`/);
  if (promoBacktick) {
    promoCode = promoBacktick[1].trim();
  } else {
    const promoPlain = block.match(/优惠码(?:候选)?[：:]\s*([A-Za-z0-9_-]+)/);
    if (promoPlain && promoPlain[1] !== '未提供') {
      promoCode = promoPlain[1].trim();
    }
  }
  const promoLine = lines.find(l => /优惠码|优惠规则/.test(l) && !l.startsWith('###'));
  if (promoLine) promoNote = promoLine.replace(/^[-*\s]+/, '').trim();
  if (name === '快狸') {
    promoCode = 'kl888';
    promoNote = 'kl888（8折）；kuaili101（三年付6折）';
  }
  if (name === '光速云') {
    promoCode = 'AMM';
    promoNote = '新人优惠码 AMM（轻量版与一次性套餐不打折；极速版与定制版半年9折/年付8折/两年75折/三年7折）';
  }

  // Extract basic summary
  const basicLine = lines.find(l => l.startsWith('**基础数据**'));
  const basicSummary = basicLine ? basicLine.replace(/^\*\*基础数据\*\*[：:]\s*/, '').trim() : '';

  // Extract features
  const features = [];
  const featStart = lines.findIndex(l => /^###\s+(?:品牌特征|核心特色)/.test(l));
  if (featStart !== -1) {
    for (let i = featStart + 1; i < lines.length; i++) {
      if (lines[i].startsWith('###')) break;
      if (lines[i].trim().startsWith('- ')) {
        features.push(lines[i].trim().replace(/^-\s+/, '').replace(/\*\*/g, ''));
      }
    }
  }

  // Extract protocols
  const protocols = [];
  if (/VLESS-Reality/i.test(block)) protocols.push('VLESS-Reality');
  else if (/VLESS/i.test(block)) protocols.push('VLESS');
  if (/Hysteria\s*2/i.test(block)) protocols.push('Hysteria 2');
  if (/Trojan/i.test(block)) protocols.push('Trojan');
  if (/Shadowsocks/i.test(block)) protocols.push('Shadowsocks');

  // Extract line types
  const lineTypes = [];
  if (/IEPL/i.test(block)) lineTypes.push('IEPL专线');
  if (/IPLC/i.test(block)) lineTypes.push('IPLC专线');
  if (/BGP/i.test(block)) lineTypes.push('BGP优化');
  if (/内网穿透专线|企业级内网专线/.test(block)) lineTypes.push('内网专线');
  if (/高速直连/.test(block)) lineTypes.push('高速直连');

  // Client support
  const supportsThirdParty = /支持第三方|第三方订阅|通用订阅|Clash/.test(block) && !/不提供订阅链接/.test(block);
  const hasProprietaryClient = /自研客户端|专属客户端|独家定制客户端|自带客户端|自研全平台客户端/.test(block);
  let clientPolicy = '待核实';
  if (name === '快狸') {
    clientPolicy = '自研客户端；Clash/Shadowrocket 仅限一次性订阅';
  } else if (hasProprietaryClient && supportsThirdParty) {
    clientPolicy = '自研客户端 + 第三方订阅（Clash / Shadowrocket 等）';
  } else if (hasProprietaryClient && /不提供订阅链接/.test(block)) {
    clientPolicy = '专属客户端下载登录即用（不提供第三方订阅链接）';
  } else if (hasProprietaryClient) {
    clientPolicy = '专属客户端下载登录即用（第三方订阅政策未明确）';
  } else if (supportsThirdParty) {
    clientPolicy = '支持第三方订阅导入（Clash / Shadowrocket 等）';
  }

  // Extract current plans table
  const plans = [];
  const historicalPlans = [];
  const planIdx = lines.findIndex(l => /^###\s+套餐价格/.test(l));
  if (planIdx !== -1) {
    const isHistTable = /2026-08-09历史记录/.test(lines[planIdx]);
    const nextH3 = lines.findIndex((l, idx) => idx > planIdx && l.startsWith('###'));
    const sliceEnd = nextH3 === -1 ? lines.length : nextH3;
    const subLines = lines.slice(planIdx + 1, sliceEnd);
    const hasTable = subLines.some(l => l.trim().startsWith('|'));
    if (hasTable) {
      const { rows } = parseTable(subLines, 0);
      for (const r of rows) {
        if (r.length < 4) continue;
        const planName = r[0];
        const cycleRaw = r[1];
        const price = parsePrice(r[2]);
        const trafficRaw = r[3] || '';
        const periodRaw = r[4] || (r.length === 4 ? r[3] : '');
        const trafficGB = parseTrafficGB(trafficRaw);
        let cycle = 'other';
        if (/月付/.test(cycleRaw)) cycle = 'monthly';
        else if (/季付/.test(cycleRaw)) cycle = 'quarterly';
        else if (/半年付/.test(cycleRaw)) cycle = 'semiannual';
        else if (/两年付/.test(cycleRaw)) cycle = 'biennial';
        else if (/三年付/.test(cycleRaw)) cycle = 'triennial';
        else if (/年付|1年/.test(cycleRaw)) cycle = 'annual';
        else if (/一次性/.test(cycleRaw)) cycle = 'onetime';

        const isAnnualTotalPool = cycle === 'annual' && /1年/.test(periodRaw);
        let monthlyEquivalent = null;
        if (price !== null) {
          if (cycle === 'monthly') monthlyEquivalent = price;
          else if (cycle === 'quarterly') monthlyEquivalent = +(price / 3).toFixed(2);
          else if (cycle === 'semiannual') monthlyEquivalent = +(price / 6).toFixed(2);
          else if (cycle === 'annual') monthlyEquivalent = +(price / 12).toFixed(2);
          else if (cycle === 'biennial') monthlyEquivalent = +(price / 24).toFixed(2);
          else if (cycle === 'triennial') monthlyEquivalent = +(price / 36).toFixed(2);
        }

        const item = {
          name: planName,
          cycle,
          cycleLabel: cycleRaw,
          priceCNY: price,
          trafficRaw: trafficRaw || '未注明',
          trafficGB,
          trafficPeriod: periodRaw || '未注明',
          isAnnualTotalPool,
          monthlyEquivalent,
          isHistorical: isHistTable
        };
        if (isHistTable) historicalPlans.push(item);
        else plans.push(item);
      }
    }
  }

  // Extract historical supplement plans if present (e.g. Firefly)
  const histPlanIdx = lines.findIndex(l => /^###\s+历史补充套餐/.test(l));
  if (histPlanIdx !== -1) {
    const subLines = lines.slice(histPlanIdx + 1);
    const { rows } = parseTable(subLines, 0);
    for (const r of rows) {
      if (r.length < 4) continue;
      historicalPlans.push({
        name: r[0],
        cycle: /季付/.test(r[1]) ? 'quarterly' : /半年付/.test(r[1]) ? 'semiannual' : /两年付/.test(r[1]) ? 'biennial' : /三年付/.test(r[1]) ? 'triennial' : 'annual',
        cycleLabel: r[1],
        priceCNY: parsePrice(r[2]),
        trafficRaw: r[3],
        trafficGB: parseTrafficGB(r[3]),
        trafficPeriod: r[4] || '每月',
        isAnnualTotalPool: false,
        monthlyEquivalent: null,
        isHistorical: true
      });
    }
  }

  // Extract 2026-10-19 text speedtest records
  const speedtestText = [];
  const stIdx = lines.findIndex(l => /^###\s+历史测速资料/.test(l));
  let speedtestNote = '未提供逐地区测速文字记录';
  if (stIdx !== -1) {
    const nextH3 = lines.findIndex((l, idx) => idx > stIdx && l.startsWith('###'));
    const subLines = lines.slice(stIdx + 1, nextH3 === -1 ? lines.length : nextH3);
    const hasTable = subLines.some(l => l.trim().startsWith('|'));
    if (hasTable) {
      const { rows } = parseTable(subLines, 0);
      for (const r of rows) {
        if (r.length >= 3 && r[0] && r[0] !== '暂无测速数据' && r[1] !== '—') {
          const lat = parseInt(r[1].replace(/[^\d]/g, ''), 10);
          const dl = parseInt(r[2].replace(/[^\d]/g, ''), 10);
          if (!Number.isNaN(lat) && !Number.isNaN(dl)) {
            speedtestText.push({ region: r[0], latencyMs: lat, downloadMbps: dl });
          }
        }
      }
      if (speedtestText.length > 0) {
        speedtestNote = '2026-10-19 原文标注（非晚高峰），属于用户提供的历史文字记录，不作为本站独立实测性能排名依据。';
      }
    } else {
      const noteText = subLines.map(s => s.trim()).filter(Boolean).join(' ');
      if (noteText) speedtestNote = noteText;
    }
  }

  // Extract AI & streaming
  const aiStreaming = { supported: [], nodeDependent: [], note: '' };
  const aiIdx = lines.findIndex(l => /^###\s+AI\s*与流媒体/.test(l));
  if (aiIdx !== -1) {
    const nextH3 = lines.findIndex((l, idx) => idx > aiIdx && l.startsWith('###'));
    const subLines = lines.slice(aiIdx + 1, nextH3 === -1 ? lines.length : nextH3);
    for (const l of subLines) {
      const supM = l.match(/资料记载支持[：:]\s*(.+)/);
      if (supM) {
        aiStreaming.supported = supM[1].split(/[、,，/]/).map(s => s.trim()).filter(Boolean);
      }
      const depM = l.match(/资料记载视节点而定[：:]\s*(.+)/);
      if (depM) {
        aiStreaming.nodeDependent = depM[1].split(/[、,，/]/).map(s => s.trim()).filter(Boolean);
      }
    }
    if (aiStreaming.supported.length === 0 && aiStreaming.nodeDependent.length === 0) {
      aiStreaming.note = subLines.map(s => s.replace(/^-\s*/, '').trim()).filter(Boolean).join(' ');
    }
  }

  // Extract description
  let description = '';
  const descIdx = lines.findIndex(l => /^###\s+介绍说明/.test(l));
  if (descIdx !== -1) {
    const nextH3 = lines.findIndex((l, idx) => idx > descIdx && l.startsWith('###'));
    description = lines
      .slice(descIdx + 1, nextH3 === -1 ? lines.length : nextH3)
      .map(s => s.trim())
      .filter(Boolean)
      .filter(s => !s.startsWith('主推定位：'))
      .join('\n\n');
  }

  // Extract audit / review notes
  let auditNote = '';
  const revIdx = lines.findIndex(l => /^###\s+数据说明与复核/.test(l));
  if (revIdx !== -1) {
    const nextH3 = lines.findIndex((l, idx) => idx > revIdx && l.startsWith('###'));
    auditNote = lines
      .slice(revIdx + 1, nextH3 === -1 ? lines.length : nextH3)
      .map(s => s.trim())
      .filter(Boolean)
      .join(' ');
  }

  // Attach measured 2026-08-11 screenshot metadata if present
  const mAsset = manifestByBrand.get(name);
  const measuredScreenshot = meta.speedImg
    ? {
        image: meta.speedImg,
        testedAt: mAsset ? mAsset.testedAt : '2026-08-11',
        protocolDisplayed: mAsset ? mAsset.protocolDisplayed : '待复核',
        toolFamily: mAsset ? mAsset.toolFamily : '原始截图证据',
        dataStatus: 'measured',
        reviewStatus: 'review-required',
        caption: mAsset
          ? `测试时间：${mAsset.testedAt.replace('T', ' ').replace('+08:00', ' CST')}。本图记录当次测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路，不代表长期表现或所有用户体验。`
          : '本站保留的原始测速截图，仅代表单次测试结果，不代表长期稳定性。'
      }
    : null;

  // Derive entry price summaries
  const monthlyPlans = plans.filter(p => p.cycle === 'monthly' && p.priceCNY !== null);
  const annualPlans = plans.filter(p => p.cycle === 'annual' && p.priceCNY !== null);
  const onetimePlans = plans.filter(p => p.cycle === 'onetime' && p.priceCNY !== null);

  const lowestMonthly = monthlyPlans.length ? monthlyPlans.reduce((a, b) => (a.priceCNY < b.priceCNY ? a : b)) : null;
  const lowestAnnual = annualPlans.length ? annualPlans.reduce((a, b) => (a.priceCNY < b.priceCNY ? a : b)) : null;
  const lowestOnetime = onetimePlans.length ? onetimePlans.reduce((a, b) => (a.priceCNY < b.priceCNY ? a : b)) : null;

  // Fallback entry hint from basicSummary if full table is missing
  let entryHint = '';
  if (lowestAnnual) {
    entryHint = `年付 ¥${lowestAnnual.priceCNY}/年（${lowestAnnual.trafficRaw}${lowestAnnual.isAnnualTotalPool ? '全年总量' : '/月'}）`;
  } else if (lowestMonthly) {
    entryHint = `月付 ¥${lowestMonthly.priceCNY}/月（${lowestMonthly.trafficRaw}）`;
  } else {
    const mHint = basicSummary.match(/((?:年付约|月付入门)?[\d.]+元\/月[^|；;]*)/);
    entryHint = mHint ? mHint[1].trim() : '详见品牌档案';
  }

  brands.push({
    id: `brand-${meta.slug}`,
    rank,
    name,
    slug: meta.slug,
    badge: isPrimary ? '本站第一主推' : isFeatured ? '重点商业推荐' : isHistorical ? '历史档案' : '收录品牌',
    isPrimary,
    isFeatured,
    archiveStatus,
    accentColor: meta.accent,
    logo: meta.logo,
    gsyEvidence: meta.gsyEvidence || [],
    sinceYear,
    affiliateUrl,
    altAffiliateUrls: altUrlMatches,
    promoCode,
    promoNote,
    basicSummary,
    entryHint,
    features,
    protocols: protocols.length ? protocols : ['待核实'],
    lineTypes: lineTypes.length ? lineTypes : ['待核实'],
    clientPolicy,
    supportsThirdParty,
    hasProprietaryClient,
    plans,
    historicalPlans,
    hasFullPlanTable: plans.length > 0,
    lowestMonthly,
    lowestAnnual,
    lowestOnetime,
    speedtestText,
    speedtestNote,
    measuredScreenshot,
    aiStreaming,
    description,
    auditNote,
    updatedAt: '2026-12-01'
  });

  affiliates.push({
    id: `brand-${meta.slug}`,
    rank,
    name,
    slug: meta.slug,
    isPrimary,
    isFeatured,
    archiveStatus,
    url: affiliateUrl,
    altUrls: altUrlMatches,
    promoCode,
    promoNote,
    rel: 'nofollow sponsored noopener',
    target: '_blank',
    disclosure: '含推广链接，通过链接注册可能为本站带来佣金。'
  });
}

const outDir = path.join(ROOT, 'docs', '.vitepress', 'data');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'brands.json'), JSON.stringify(brands, null, 2), 'utf8');
fs.writeFileSync(path.join(outDir, 'affiliates.json'), JSON.stringify(affiliates, null, 2), 'utf8');

console.log(`Generated ${brands.length} brands -> docs/.vitepress/data/brands.json`);
console.log(`Featured: ${brands.filter(b => b.isFeatured).length}, Historical: ${brands.filter(b => b.archiveStatus === 'historical').length}`);
console.log(`Brands with full plans: ${brands.filter(b => b.hasFullPlanTable).length}`);
console.log(`Brands with 2026-10-19 text speedtest: ${brands.filter(b => b.speedtestText.length > 0).length}`);
console.log(`Brands with 2026-08-11 measured PNG: ${brands.filter(b => b.measuredScreenshot).length}`);
