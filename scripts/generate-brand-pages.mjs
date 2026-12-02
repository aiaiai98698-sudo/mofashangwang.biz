import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/.vitepress/data/brands.json'), 'utf8'));
const outDir = path.join(ROOT, 'docs/brands');
fs.mkdirSync(outDir, { recursive: true });

// Preserve manually authored flagship brand deep-dive pages
const MANUAL_SLUGS = new Set([
  'guangsuyun',
  'muguangjiasu',
  'feimaoyun',
  'weifengwangluo',
  'xingdaomeng'
]);

function sanitizeRawUrls(text) {
  if (!text) return '';
  return text.replace(/https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+/g, url => `\`${url}\``);
}

function fmtPlanTable(plans) {
  const header = '| 套餐名称 | 计费方式 | 实付价格 (CNY) | 标称流量 | 流量重置周期 | 折合月均 |\n|---|---|---:|---|---|---:|';
  const rows = plans.map(p => {
    const price = p.priceCNY !== null ? `¥${p.priceCNY}` : '待核实';
    const eq = p.monthlyEquivalent !== null ? `¥${p.monthlyEquivalent}/月` : '一次性总量';
    const periodNote = p.isAnnualTotalPool ? `${p.trafficPeriod}（全年总量，非每月重置）` : p.trafficPeriod;
    return `| ${p.name} | ${p.cycleLabel} | ${price} | ${p.trafficRaw} | ${periodNote} | ${eq} |`;
  });
  return [header, ...rows].join('\n');
}

function fmtSpeedTable(points) {
  const header = '| 节点地区 | 延迟 (RTT) | 下载速度 |\n|---|---:|---:|';
  const rows = points.map(pt => `| ${pt.region} | ${pt.latencyMs}ms | ${pt.downloadMbps} Mbps |`);
  return [header, ...rows].join('\n');
}

function getArchetype(b) {
  if (b.archiveStatus === 'historical') return 'historical';
  if (b.isFeatured && b.supportsThirdParty) return 'featured-thirdparty';
  if (b.isFeatured && !b.supportsThirdParty) return 'featured-proprietary';
  if (b.plans && b.plans.length > 0) return 'regular-detailed-plans';
  if (b.supportsThirdParty) return 'regular-summary-thirdparty';
  return 'regular-summary-proprietary';
}

function buildFaqBlock(b, cleanPromoNote, archetype) {
  const q1 = archetype === 'historical'
    ? `${b.name} 目前还能直接购买或长期续费吗？`
    : `${b.name} 是否支持 Clash Verge Rev 或 Shadowrocket 第三方客户端？`;
  const a1 = archetype === 'historical'
    ? `${b.name} 在本站标记为历史归档品牌（archived），仅保留 2026-08-09 历史资料供行业价格与线路溯源。下单前请务必先核实服务商最新可用状态，或优先参考本站当前在售品牌。`
    : `${b.clientPolicy}。${b.supportsThirdParty ? '若您在 Windows/macOS 使用 Clash Verge Rev、iOS 使用 Shadowrocket 或在 OpenWrt 软路由运行 Nikki，可直接导入订阅并自定义分流规则。' : '如果您强依赖 OpenWrt 软路由或自定义 Clash 规则，建议改选明确开放第三方订阅的品牌。'}`;

  const q2 = `${b.name} 有哪些公开优惠码或付费周期注意事项？`;
  const a2 = cleanPromoNote
    ? `${cleanPromoNote}。新用户首次测试建议优先选择月付或低金额入门档，确认本地电信/联通/移动晚高峰路由匹配后再考虑季付或年付。`
    : b.promoCode
      ? `资料记录优惠码为 \`${b.promoCode}\`，实际适用套餐与折扣以服务商结算页为准。建议先月付实测再决定长周期续费。`
      : `当前档案未收录 ${b.name} 的公开优惠码。下单时请留意实付金额与“每月重置流量”或“一次性总流量”的口径差异。`;

  const q3 = `${b.name} 的测速或 AI 解锁记录能代表长期晚高峰体验吗？`;
  const a3 = `不能。文字测速记录均标注为非晚高峰快照，截图亦仅反映当次测试环境结果。实际延迟与速度受本地运营商、晚高峰拥塞以及目标平台（如 ChatGPT、Claude、Netflix）IP 风控策略影响，应以本地实测为准。`;

  return [
    `<details>`,
    `<summary>${q1}</summary>`,
    ``,
    `${a1}`,
    `</details>`,
    ``,
    `<details>`,
    `<summary>${q2}</summary>`,
    ``,
    `${a2}`,
    `</details>`,
    ``,
    `<details>`,
    `<summary>${q3}</summary>`,
    ``,
    `${a3}`,
    `</details>`
  ].join('\n');
}

function buildBenchmarkComparison(b) {
  const lineStr = b.lineTypes.join(' / ');
  const protoStr = b.protocols.join(' / ');
  return [
    `| 对比维度 | ${b.name}（本页对象） | 光速云（本站主推基准） |`,
    `|---|---|---|`,
    `| 品牌定位与状态 | ${b.badge}（\`${b.archiveStatus}\`） | 重点商业主推 #01（\`user-verified\`） |`,
    `| 运营资料年份 | ${b.sinceYear ? `${b.sinceYear} 年` : '待核实'} | 2020 年（资料记载） |`,
    `| 线路架构 | ${lineStr} | IEPL / IPLC 专线 |`,
    `| 协议支持 | ${protoStr} | Shadowsocks / 多协议支持 |`,
    `| 客户端政策 | ${b.clientPolicy} | 自研客户端 + Clash / Shadowrocket 第三方订阅 |`,
    `| 入门与参考价格 | ${b.entryHint} | 年付 ¥99/年（69GB/月）· 月付 ¥25/月（168GB/月） |`
  ].join('\n');
}

let generatedCount = 0;

for (const b of brands) {
  if (MANUAL_SLUGS.has(b.slug)) {
    continue;
  }

  const archetype = getArchetype(b);
  const peers = brands
    .filter(x => x.slug !== b.slug && x.archiveStatus === b.archiveStatus)
    .slice(0, 4);

  const title = `${b.name}品牌档案与评测｜套餐价格、线路协议、客户端兼容与数据核实`;
  const desc = `${b.name}（${b.badge}）完整资料档案：${b.entryHint}，线路 ${b.lineTypes.join('/')}，客户端政策与历史测速证据汇总。`;
  const cleanPromoNote = (b.promoNote || '').replace(/\*\*/g, '');
  const safeAuditNote = sanitizeRawUrls(b.auditNote);
  const primaryLine = b.lineTypes[0] || '代理线路';

  const lines = [];
  lines.push('---');
  lines.push(`title: "${title.replace(/"/g, '\\"')}"`);
  lines.push(`description: "${desc.replace(/"/g, '\\"')}"`);
  lines.push(`pageClass: mn-wide-page`);
  lines.push(`brandSlug: ${b.slug}`);
  lines.push(`updatedAt: ${b.updatedAt}`);
  lines.push('---');
  lines.push('');
  lines.push(`# ${b.name}｜${b.badge}深度档案与数据评测`);
  lines.push('');

  const fallbackSummary = archetype === 'historical'
    ? `${b.name}为 2026-08-09 历史品牌档案，资料标注${b.lineTypes.join(' / ')}，保留历史套餐与推广入口供行业溯源参考，不默认作为当前在售推荐。`
    : `${b.name}（${b.badge}），${b.entryHint}，线路架构标注${b.lineTypes.join(' / ')}，客户端政策：${b.clientPolicy}。`;

  lines.push(`> **核心结论（Answer-First）**：${b.description || b.basicSummary || fallbackSummary}`);
  lines.push('');
  lines.push(`> **商业与数据披露**：本页含推广链接（通过链接注册可能为本站带来佣金）。数据状态：\`${b.archiveStatus}\`，最近核实与更新日期：\`${b.updatedAt}\`。`);
  lines.push('');
  lines.push(`<BrandObservatoryCard slug="${b.slug}" />`);
  lines.push('');

  // Archetype-specific section structure to avoid identical 7-heading template fingerprints
  if (archetype === 'historical') {
    lines.push(`## 一、${b.name}历史归档背景与状态说明`);
    lines.push('');
    lines.push(`${b.name}（实体 ID：\`${b.id}\`，档案编号 #${b.rank}）属于本站 2026-08-09 批次归档的历史品牌记录。本站保留历史档案的目的在于方便用户检索旧品牌历史定价、协议路线与入口变更记录，避免因信息断层产生误判，**不构成当前在售推荐**。`);
    lines.push('');
    lines.push(`- **历史线路记录**：${b.lineTypes.join(' / ')}`);
    lines.push(`- **历史协议支持**：${b.protocols.join(' / ')}`);
    lines.push(`- **历史客户端政策**：${b.clientPolicy}`);
    lines.push(`- **历史推广入口（仅供参考）**：<a href="${b.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener">${b.name} 历史入口记录（含推广链接）</a>`);
    if (b.altAffiliateUrls && b.altAffiliateUrls.length > 0) {
      lines.push(`- **其他历史入口追溯**：${b.altAffiliateUrls.map(u => `\`${u}\``).join('、')}`);
    }
    lines.push('');

    lines.push(`## 二、历史套餐快照与口径核对`);
    lines.push('');
    if (b.plans.length > 0) {
      lines.push(fmtPlanTable(b.plans));
      lines.push('');
    } else if (b.historicalPlans && b.historicalPlans.length > 0) {
      lines.push(fmtPlanTable(b.historicalPlans));
      lines.push('');
    } else {
      lines.push(`历史档案仅记录基础摘要：**${b.basicSummary || b.entryHint}**，未保留完整分档表。`);
      lines.push('');
    }

    lines.push(`## 三、历史档案与当前在售基准对比`);
    lines.push('');
    lines.push(buildBenchmarkComparison(b));
    lines.push('');
    if (safeAuditNote) {
      lines.push(`- **数据复核备忘**：${safeAuditNote}`);
      lines.push('');
    }

    lines.push(`## 四、${b.name}历史档案常见问题`);
    lines.push('');
    lines.push(buildFaqBlock(b, cleanPromoNote, archetype));
    lines.push('');

    lines.push(`## 五、当前在售替代参考与站内导航`);
    lines.push('');
    lines.push('- 优先查看 [光速云深度评测](/brands/guangsuyun.html) · [综合机场推荐指南](/recommend/) · [全部 33 家机场品牌数据库](/brands/)');
    for (const peer of peers) {
      lines.push(`- 同批次历史档案：[${peer.name} 档案记录](/brands/${peer.slug}.html)（${peer.entryHint}）`);
    }
    lines.push('');
  } else if (archetype === 'featured-thirdparty') {
    lines.push(`## 一、${b.name}商业定位与 ${primaryLine} 架构解析`);
    lines.push('');
    lines.push(`${b.name}（实体 ID：\`${b.id}\` · 商业位次 #${b.rank}）属于本站重点收录并支持第三方订阅生态的商业品牌。对于已经习惯在电脑、手机或软路由端统一管理分流规则的用户，${b.name} 提供的 ${b.protocols.join(' / ')} 协议与 ${b.lineTypes.join(' / ')} 架构可纳入同价位候选清单进行横向核对。`);
    lines.push('');
    lines.push(`- **运营资料年份**：${b.sinceYear ? `${b.sinceYear} 年（资料记载）` : '待核实'}`);
    lines.push(`- **线路与协议栈**：${b.lineTypes.join(' / ')} · ${b.protocols.join(' / ')}`);
    lines.push(`- **订阅与客户端政策**：${b.clientPolicy}`);
    lines.push(`- **优惠码与折扣**：${cleanPromoNote || (b.promoCode ? `\`${b.promoCode}\`` : '暂无公开优惠码记录')}`);
    lines.push(`- **官方推广入口**：<a href="${b.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener">${b.name} 注册入口（含推广链接）</a>`);
    if (b.altAffiliateUrls && b.altAffiliateUrls.length > 0) {
      lines.push(`- **历史/候选入口记录**：${b.altAffiliateUrls.map(u => `\`${u}\``).join('、')}`);
    }
    lines.push('');
    if (b.features.length > 0) {
      lines.push('### 核心卖点与配置特征');
      lines.push('');
      for (const f of b.features) lines.push(`- ${f}`);
      lines.push('');
    }

    lines.push(`## 二、${b.name}套餐价格与流量重置口径`);
    lines.push('');
    if (b.plans.length > 0) {
      lines.push('以下表格按原始资料核对整理，明确区分实付价格、每月重置流量与一次性总流量：');
      lines.push('');
      lines.push(fmtPlanTable(b.plans));
      lines.push('');
    } else {
      lines.push(`当前资料仅记录基础参考档位：**${b.basicSummary || b.entryHint}**。本站坚持不凭折算单价反推未核实的整年实付总额，下单前请以服务商官网结算页为准。`);
      lines.push('');
    }
    if (b.historicalPlans && b.historicalPlans.length > 0) {
      lines.push('### 2026-08-09 历史套餐快照（仅作追溯）');
      lines.push('');
      lines.push(fmtPlanTable(b.historicalPlans));
      lines.push('');
    }

    lines.push(`## 三、Clash / Shadowrocket 接入与多端配置建议`);
    lines.push('');
    lines.push(`- **Windows / macOS 桌面端**：优先使用 [Clash Verge Rev](/clients/windows.html#clash-verge-rev) 或 [FlClash](/clients/windows.html#flclash) 导入订阅，开启规则分流并按需启用 TUN 模式。`);
    lines.push(`- **Android / iOS 移动端**：安卓可选 [FlClash](/clients/android.html#flclash) 或 [v2rayNG](/clients/android.html#v2rayng)；苹果端可选 [Shadowrocket](/clients/ios.html#shadowrocket) 或 [Stash](/clients/ios.html#stash)。`);
    lines.push(`- **OpenWrt 软路由**：如需全屋终端共享代理，可参考 [OpenWrt 软路由客户端指南](/clients/openwrt.html) 与 [Nikki 迁移教程](/articles/openwrt-nikki-migration.html)。`);
    lines.push('');

    lines.push(`## 四、${b.name}与光速云基准横向对照`);
    lines.push('');
    lines.push(buildBenchmarkComparison(b));
    lines.push('');

    lines.push(`## 五、历史测速快照、AI 解锁与风险边界`);
    lines.push('');
    if (b.speedtestText.length > 0) {
      lines.push(fmtSpeedTable(b.speedtestText));
      lines.push('');
      lines.push(`> ${b.speedtestNote}`);
      lines.push('');
    } else {
      lines.push(`> 测速说明：${b.speedtestNote}`);
      lines.push('');
    }
    if (b.aiStreaming.supported.length > 0 || b.aiStreaming.nodeDependent.length > 0) {
      lines.push(`- **资料记载支持平台**：${b.aiStreaming.supported.join('、') || '无'}`);
      lines.push(`- **资料记载视节点而定**：${b.aiStreaming.nodeDependent.join('、') || '无'}`);
    } else {
      lines.push(`- **AI 与流媒体状态**：${b.aiStreaming.note || '当前缺乏统一逐项实测数据，标记为待核实（Not Tested）。'}`);
    }
    lines.push(`- **选购与风控建议**：建议新用户首月使用低金额月付档验证本地宽带晚高峰表现，避免首次即锁定多年期套餐。`);
    if (safeAuditNote) {
      lines.push(`- **数据复核备忘**：${safeAuditNote}`);
    }
    lines.push('');

    lines.push(`## 六、${b.name}高频问题解答（FAQ）`);
    lines.push('');
    lines.push(buildFaqBlock(b, cleanPromoNote, archetype));
    lines.push('');
    lines.push('### 延伸对比与数据库入口');
    lines.push('');
    lines.push('- 返回 [全部 33 家机场品牌数据库](/brands/) · [三大周期价格排行](/pricing/) · [多品牌实时对比工具](/tools/)');
    for (const peer of peers) {
      lines.push(`- 同梯队参考：[${peer.name} 品牌档案](/brands/${peer.slug}.html)（${peer.entryHint}）`);
    }
    lines.push('');
  } else if (archetype === 'featured-proprietary') {
    lines.push(`## 一、${b.name}专属客户端定位与上手体验分析`);
    lines.push('');
    lines.push(`${b.name}（实体 ID：\`${b.id}\` · 商业位次 #${b.rank}）属于主打“下载登录即用”体验的重点推荐品牌。相比需要手动寻找客户端并复制订阅链接的传统 Clash 机场，此类方案大幅降低了新手首次配置的学习门槛，但在软路由与高度自定义规则场景下存在明确边界。`);
    lines.push('');
    lines.push(`- **客户端模式**：${b.clientPolicy}`);
    lines.push(`- **运营资料年份**：${b.sinceYear ? `${b.sinceYear} 年（资料记载）` : '待核实'}`);
    lines.push(`- **线路与协议**：${b.lineTypes.join(' / ')} · ${b.protocols.join(' / ')}`);
    lines.push(`- **优惠信息**：${cleanPromoNote || (b.promoCode ? `\`${b.promoCode}\`` : '暂无公开优惠码记录')}`);
    lines.push(`- **官方推广入口**：<a href="${b.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener">${b.name} 注册入口（含推广链接）</a>`);
    lines.push('');
    if (b.features.length > 0) {
      for (const f of b.features) lines.push(`- ${f}`);
      lines.push('');
    }

    lines.push(`## 二、${b.name}套餐价位与适用周期核算`);
    lines.push('');
    if (b.plans.length > 0) {
      lines.push(fmtPlanTable(b.plans));
      lines.push('');
    } else {
      lines.push(`当前档案记录的基础价位为：**${b.basicSummary || b.entryHint}**。购买前请确认客户端支持的操作系统版本（Windows / macOS / Android / iOS）以及同时在线设备数限制。`);
      lines.push('');
    }
    if (b.historicalPlans && b.historicalPlans.length > 0) {
      lines.push('### 历史套餐记录（2026-08-09）');
      lines.push('');
      lines.push(fmtPlanTable(b.historicalPlans));
      lines.push('');
    }

    lines.push(`## 三、专属客户端 vs 第三方订阅路线权衡`);
    lines.push('');
    lines.push(`如果您希望零配置直接登录使用，${b.name} 的专属客户端路线更省心；但如果您需要在 OpenWrt 软路由、Linux 终端或 Clash Verge Rev 中精细编写 AI/流媒体分流规则，建议优先阅读 [第三方订阅 vs 专属客户端选型对比](/compare/clash-vs-proprietary-clients.html) 并对比支持第三方订阅的品牌。`);
    lines.push('');
    lines.push(buildBenchmarkComparison(b));
    lines.push('');

    lines.push(`## 四、测速资料、流媒体解锁与复核备忘`);
    lines.push('');
    if (b.speedtestText.length > 0) {
      lines.push(fmtSpeedTable(b.speedtestText));
      lines.push('');
      lines.push(`> ${b.speedtestNote}`);
      lines.push('');
    } else {
      lines.push(`> 测速说明：${b.speedtestNote}`);
      lines.push('');
    }
    if (b.aiStreaming.supported.length > 0 || b.aiStreaming.nodeDependent.length > 0) {
      lines.push(`- **资料记载支持平台**：${b.aiStreaming.supported.join('、') || '无'}`);
      lines.push(`- **资料记载视节点而定**：${b.aiStreaming.nodeDependent.join('、') || '无'}`);
    } else {
      lines.push(`- **AI 与流媒体状态**：${b.aiStreaming.note || '当前缺乏统一逐项实测数据，标记为待核实（Not Tested）。'}`);
    }
    if (safeAuditNote) {
      lines.push(`- **数据复核备忘**：${safeAuditNote}`);
    }
    lines.push('');

    lines.push(`## 五、${b.name}常见选型问答`);
    lines.push('');
    lines.push(buildFaqBlock(b, cleanPromoNote, archetype));
    lines.push('');
    lines.push('- 更多对比：[全部 33 家机场品牌库](/brands/) · [Clash 兼容专题](/recommend/clash.html) · [价格总榜](/pricing/)');
    for (const peer of peers) {
      lines.push(`- 相关品牌：[${peer.name} 品牌评测](/brands/${peer.slug}.html)（${peer.entryHint}）`);
    }
    lines.push('');
  } else if (archetype === 'regular-detailed-plans') {
    lines.push(`## 一、${b.name}完整套餐矩阵与周期成本`);
    lines.push('');
    lines.push(`${b.name}（实体 ID：\`${b.id}\` · 数据库编号 #${b.rank}）在原始资料中保留了完整的分档价格表，便于直接进行跨周期单位流量成本核算。`);
    lines.push('');
    lines.push(fmtPlanTable(b.plans));
    lines.push('');
    if (b.historicalPlans && b.historicalPlans.length > 0) {
      lines.push('### 历史套餐快照（2026-08-09 历史记录，不作为当前在售依据）');
      lines.push('');
      lines.push(fmtPlanTable(b.historicalPlans));
      lines.push('');
    }

    lines.push(`## 二、线路协议、客户端政策与官方入口`);
    lines.push('');
    lines.push(`- **运营资料年份**：${b.sinceYear ? `${b.sinceYear} 年（资料记载）` : '待核实'}`);
    lines.push(`- **线路架构**：${b.lineTypes.join(' / ')}`);
    lines.push(`- **协议支持**：${b.protocols.join(' / ')}`);
    lines.push(`- **客户端与订阅政策**：${b.clientPolicy}`);
    lines.push(`- **优惠码与折扣**：${cleanPromoNote || (b.promoCode ? `\`${b.promoCode}\`` : '暂无公开优惠码记录')}`);
    lines.push(`- **官方推广入口**：<a href="${b.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener">${b.name} 注册入口（含推广链接）</a>`);
    if (b.altAffiliateUrls && b.altAffiliateUrls.length > 0) {
      lines.push(`- **历史/候选入口记录**：${b.altAffiliateUrls.map(u => `\`${u}\``).join('、')}`);
    }
    if (b.features.length > 0) {
      lines.push('');
      for (const f of b.features) lines.push(`- ${f}`);
    }
    lines.push('');

    lines.push(`## 三、历史测速数据与流媒体/AI 记录`);
    lines.push('');
    if (b.speedtestText.length > 0) {
      lines.push(fmtSpeedTable(b.speedtestText));
      lines.push('');
      lines.push(`> ${b.speedtestNote}`);
      lines.push('');
    } else {
      lines.push(`> 测速说明：${b.speedtestNote}`);
      lines.push('');
    }
    if (b.aiStreaming.supported.length > 0 || b.aiStreaming.nodeDependent.length > 0) {
      lines.push(`- **资料记载支持平台**：${b.aiStreaming.supported.join('、') || '无'}`);
      lines.push(`- **资料记载视节点而定**：${b.aiStreaming.nodeDependent.join('、') || '无'}`);
    } else {
      lines.push(`- **AI 与流媒体状态**：${b.aiStreaming.note || '待核实（Not Tested）'}`);
    }
    lines.push('');

    lines.push(`## 四、横向基准对照与数据复核备忘`);
    lines.push('');
    lines.push(buildBenchmarkComparison(b));
    lines.push('');
    lines.push('- **风险提示**：请留意服务商结算页最新价格与流量重置规则；优先采用月付档验证本地运营商晚高峰表现。');
    if (safeAuditNote) {
      lines.push(`- **数据复核备忘**：${safeAuditNote}`);
    }
    lines.push('');

    lines.push(`## 五、${b.name}常见问题与同类检索`);
    lines.push('');
    lines.push(buildFaqBlock(b, cleanPromoNote, archetype));
    lines.push('');
    lines.push('- 延伸入口：[全部 33 家机场品牌数据库](/brands/) · [三大周期价格排行](/pricing/) · [多品牌横向对比工具](/tools/)');
    for (const peer of peers) {
      lines.push(`- 同类档案：[${peer.name} 评测档案](/brands/${peer.slug}.html)（${peer.entryHint}）`);
    }
    lines.push('');
  } else {
    // regular-summary-thirdparty & regular-summary-proprietary
    const isTP = archetype === 'regular-summary-thirdparty';
    lines.push(`## 一、${b.name}基础资料与${isTP ? '第三方订阅生态' : '客户端边界'}摘要`);
    lines.push('');
    lines.push(`${b.name}（实体 ID：\`${b.id}\` · 收录位次 #${b.rank}）属于本站扩展品牌库收录对象。当前公开资料聚焦于核心入门价位（${b.entryHint}）与 ${b.lineTypes.join(' / ')} 线路标注，适合在预算筛选与横向排查时作为补充样本参考。`);
    lines.push('');
    lines.push(`- **运营资料年份**：${b.sinceYear ? `${b.sinceYear} 年（资料记载）` : '待核实'}`);
    lines.push(`- **线路与协议**：${b.lineTypes.join(' / ')} · ${b.protocols.join(' / ')}`);
    lines.push(`- **客户端与订阅政策**：${b.clientPolicy}`);
    lines.push(`- **参考价位摘要**：${b.basicSummary || b.entryHint}`);
    lines.push(`- **优惠码与折扣**：${cleanPromoNote || (b.promoCode ? `\`${b.promoCode}\`` : '暂无公开优惠码记录')}`);
    lines.push(`- **官方推广入口**：<a href="${b.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener">${b.name} 注册入口（含推广链接）</a>`);
    if (b.altAffiliateUrls && b.altAffiliateUrls.length > 0) {
      lines.push(`- **历史/候选入口记录**：${b.altAffiliateUrls.map(u => `\`${u}\``).join('、')}`);
    }
    lines.push('');
    if (b.features.length > 0) {
      lines.push('### 资料记载要点');
      lines.push('');
      for (const f of b.features) lines.push(`- ${f}`);
      lines.push('');
    }

    lines.push(`## 二、${b.name}与透明价位基准对照`);
    lines.push('');
    lines.push('由于该品牌当前档案尚未包含完整多档公开套餐表，下表将其已知规格与本站数据最完整的基准品牌（光速云）进行并排对照，方便您评估信息透明度：');
    lines.push('');
    lines.push(buildBenchmarkComparison(b));
    lines.push('');

    lines.push(`## 三、${isTP ? '第三方客户端配置与' : '客户端兼容、'}测速及核实状态`);
    lines.push('');
    if (isTP) {
      lines.push('- **第三方客户端兼容**：桌面端推荐 [Clash Verge Rev](/clients/windows.html#clash-verge-rev) / [FlClash](/clients/windows.html#flclash)，移动端推荐 [Shadowrocket](/clients/ios.html#shadowrocket) / [v2rayNG](/clients/android.html#v2rayng)。');
    } else {
      lines.push('- **客户端限制提醒**：资料显示该品牌偏向专属客户端或未明确开放通用第三方订阅；若您需要 Clash / OpenWrt 自定义分流，请优先查阅 [Clash 兼容机场专题](/recommend/clash.html)。');
    }
    lines.push(`- **测速状态**：${b.speedtestNote}`);
    lines.push(`- **AI / 流媒体状态**：${b.aiStreaming.note || (b.aiStreaming.supported.length > 0 ? `资料记载支持 ${b.aiStreaming.supported.join('、')}` : '当前缺乏统一逐项实测数据，标记为待核实（Not Tested）。')}`);
    if (safeAuditNote) {
      lines.push(`- **数据复核备忘**：${safeAuditNote}`);
    }
    lines.push('');

    lines.push(`## 四、${b.name}选购常见疑问（FAQ）`);
    lines.push('');
    lines.push(buildFaqBlock(b, cleanPromoNote, archetype));
    lines.push('');
    lines.push('- 相关导航：[全部 33 家机场品牌数据库](/brands/) · [低预算与性价比指南](/recommend/budget.html) · [三大周期价格排行](/pricing/)');
    for (const peer of peers) {
      lines.push(`- 同类参考：[${peer.name} 品牌档案](/brands/${peer.slug}.html)（${peer.entryHint}）`);
    }
    lines.push('');
  }

  fs.writeFileSync(path.join(outDir, `${b.slug}.md`), lines.join('\n'), 'utf8');
  generatedCount++;
}

console.log(`Generated ${generatedCount} de-templatized brand pages (preserved ${MANUAL_SLUGS.size} manual flagship pages).`);
