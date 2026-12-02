<script setup lang="ts">
import { ref, computed } from 'vue';
import KnowledgeGraphHero from './KnowledgeGraphHero.vue';
import LearningRoadmapSection from './LearningRoadmapSection.vue';
import GuangsuyunSpotlight from './GuangsuyunSpotlight.vue';
import PricingLeaderboardTriple from './PricingLeaderboardTriple.vue';
import ObservatoryPreview from './ObservatoryPreview.vue';
import { FEATURED_BRANDS, BRANDS } from '../../data/brands';
import { PLATFORMS, CLIENTS } from '../../data/clients';
import { SITE_META } from '../../data/site-meta';

const activePlatform = ref<'windows' | 'android' | 'ios' | 'macos' | 'linux' | 'openwrt'>('windows');
const platformClients = computed(() =>
  CLIENTS.filter(c => c.platforms.includes(activePlatform.value)).slice(0, 6)
);

const selectorCards = [
  { title: '按预算与流量匹配', desc: '输入月预算与预估流量，计算实付成本与月均折算价。', link: '/tools/', tag: '决策工具' },
  { title: 'Clash 第三方订阅兼容', desc: '筛选明确支持 Clash Verge Rev / Shadowrocket 的机场品牌。', link: '/recommend/clash.html', tag: '客户端偏好' },
  { title: '不限时一次性流量包', desc: '低频或备用网络按需扣费，比较总量单价与运营条件。', link: '/pricing/onetime.html', tag: '备用网络' },
  { title: 'AI 办公与流媒体环境', desc: '围绕 ChatGPT、Claude、Gemini、Netflix 分析节点与 IP 条件。', link: '/scenarios/', tag: '场景方案' }
];

const techTopics = [
  { title: '线路百科', desc: 'IEPL、IPLC、BGP 中转、直连线路与原生 IP 机制解析。', link: '/network/lines.html' },
  { title: '协议百科', desc: 'VLESS、VMess、Trojan、Shadowsocks 与 Hysteria 2 对比。', link: '/network/protocols.html' },
  { title: '节点知识', desc: '香港、台湾、日本、新加坡、美国节点延迟与路由规律。', link: '/network/nodes.html' },
  { title: '网络性能', desc: 'RTT 延迟、带宽吞吐、抖动、丢包与流量倍率定义。', link: '/network/performance.html' },
  { title: '网络基础', desc: 'DNS 解析、系统代理、TUN 虚拟网卡与分流路由原理。', link: '/network/basics.html' },
  { title: '术语字典', desc: '可检索的网络技术实体词典，贯通协议、客户端与排错。', link: '/network/glossary.html' }
];

const scenarios = [
  { title: 'AI 办公网络', desc: 'ChatGPT / Claude / Gemini 节点与风控环境指南', link: '/scenarios/ai-office.html' },
  { title: '流媒体解锁', desc: 'Netflix / YouTube / Disney+ / TikTok 地区与带宽要点', link: '/scenarios/streaming.html' },
  { title: '远程办公与多设备', desc: '多终端同时在线、软路由透明代理与稳定性配置', link: '/scenarios/remote-work.html' },
  { title: '低预算与备用网络', desc: '学生轻度使用、年付轻量包与不限时流量包选择', link: '/scenarios/budget-backup.html' }
];

const troubleshootItems = [
  { title: '网络连接不上 / 节点全部超时', link: '/troubleshooting/connection.html' },
  { title: '订阅链接更新失败与格式兼容排查', link: '/troubleshooting/subscription.html' },
  { title: 'DNS 异常、系统代理与 TUN 模式冲突', link: '/troubleshooting/dns-tun.html' },
  { title: '机场跑路风险、免费 VPN 隐患与隐私边界', link: '/security/' }
];
</script>

<template>
  <div class="mn-home">
    <!-- 1. Hero + Interactive SVG Knowledge Graph -->
    <KnowledgeGraphHero />

    <!-- 2. Three-stage Learning Roadmap -->
    <LearningRoadmapSection />

    <!-- 3. Network Service Selection Center -->
    <section class="mn-section">
      <div class="mn-container">
        <div class="mn-section-header">
          <div>
            <div class="mn-eyebrow">DECISION CENTER · 网络服务选择中心</div>
            <h2 class="mn-section-title">按设备、预算、流量与使用场景快速切入</h2>
            <p class="mn-section-sub">
              直接进入结构化选型工具、专题榜单或客户端兼容矩阵，减少盲目试错成本。
            </p>
          </div>
          <a href="/tools/" class="mn-btn mn-btn-primary">打开消费决策工具箱 →</a>
        </div>
        <div class="mn-grid-4">
          <a v-for="card in selectorCards" :key="card.title" :href="card.link" class="mn-card mn-link-card">
            <span class="mn-badge mn-badge-primary">{{ card.tag }}</span>
            <h3>{{ card.title }}</h3>
            <p>{{ card.desc }}</p>
            <span class="mn-more">立即进入 →</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 4. Guangsuyun Core Commercial Spotlight -->
    <GuangsuyunSpotlight />

    <!-- 5. Triple Pricing Leaderboards (Monthly -> Annual -> Onetime) -->
    <PricingLeaderboardTriple :limit="7" />

    <!-- 6. Client Knowledge Graph -->
    <section class="mn-section">
      <div class="mn-container">
        <div class="mn-section-header">
          <div>
            <div class="mn-eyebrow">CLIENT KNOWLEDGE GRAPH · 客户端知识图谱</div>
            <h2 class="mn-section-title">六大操作系统代理客户端与内核档案</h2>
            <p class="mn-section-sub">
              区分第三方通用客户端与机场专属客户端，标注内核、支持协议、官方仓库与维护状态。
            </p>
          </div>
          <a href="/clients/" class="mn-btn mn-btn-outline">浏览完整客户端库 →</a>
        </div>

        <div class="mn-os-tabs" role="tablist">
          <button
            v-for="p in PLATFORMS"
            :key="p.id"
            type="button"
            role="tab"
            :aria-selected="activePlatform === p.id"
            class="mn-os-tab"
            :class="{ active: activePlatform === p.id }"
            @click="activePlatform = p.id"
          >
            {{ p.label }}
          </button>
        </div>

        <div class="mn-grid-3">
          <a
            v-for="client in platformClients"
            :key="client.id"
            :href="`/clients/${activePlatform}.html#${client.slug}`"
            class="mn-card mn-link-card"
          >
            <div class="mn-client-top">
              <strong>{{ client.name }}</strong>
              <span
                class="mn-badge"
                :class="client.maintenanceStatus === 'active' ? 'mn-badge-emerald' : 'mn-badge-amber'"
              >
                {{ client.maintenanceStatus === 'active' ? '活跃维护' : '注意维护状态' }}
              </span>
            </div>
            <div class="mn-client-core">内核：{{ client.core }} · {{ client.priceModel }}</div>
            <p>{{ client.summary }}</p>
          </a>
        </div>
      </div>
    </section>

    <!-- 7. Brand Encyclopedia (13 Featured + All 33 Entry) -->
    <section class="mn-section mn-section-alt">
      <div class="mn-container">
        <div class="mn-section-header">
          <div>
            <div class="mn-eyebrow">BRAND ENCYCLOPEDIA · 品牌百科数据库</div>
            <h2 class="mn-section-title">13 家重点商业推荐品牌 & 全部 {{ BRANDS.length }} 家品牌档案</h2>
            <p class="mn-section-sub">
              所有品牌卡片共享统一数据源，严格区分用户核实资料、品牌宣传、历史记录与原始测速证据。
            </p>
          </div>
          <a href="/brands/" class="mn-btn mn-btn-primary">浏览全部 {{ BRANDS.length }} 家品牌 →</a>
        </div>

        <div class="mn-grid-3">
          <div v-for="b in FEATURED_BRANDS" :key="b.id" class="mn-card mn-brand-card">
            <div class="mn-brand-head">
              <div class="mn-brand-ident">
                <img v-if="b.logo" :src="b.logo" :alt="`${b.name} 标识`" width="40" height="40" class="mn-brand-logo" />
                <div v-else class="mn-brand-monogram" :style="{ background: b.accentColor }">
                  {{ b.name.slice(0, 2) }}
                </div>
                <div>
                  <div class="mn-brand-name-row">
                    <h3>{{ b.name }}</h3>
                    <span class="mn-badge" :class="b.isPrimary ? 'mn-badge-emerald' : 'mn-badge-slate'">
                      #{{ b.rank }} {{ b.isPrimary ? '第一主推' : '重点推荐' }}
                    </span>
                  </div>
                  <div class="mn-brand-sub">{{ b.sinceYear ? `${b.sinceYear}年运营` : '运营年份待核实' }} · {{ b.lineTypes.join(' / ') }}</div>
                </div>
              </div>
            </div>

            <div class="mn-brand-specs">
              <div><span>入门规格</span><strong>{{ b.entryHint }}</strong></div>
              <div><span>客户端政策</span><strong>{{ b.clientPolicy }}</strong></div>
              <div v-if="b.promoCode"><span>优惠码</span><strong class="mn-num">{{ b.promoCode }}</strong></div>
            </div>

            <div class="mn-brand-actions">
              <a :href="`/brands/${b.slug}.html`" class="mn-btn mn-btn-outline mn-btn-sm">查看档案评测</a>
              <a
                :href="b.affiliateUrl"
                target="_blank"
                rel="nofollow sponsored noopener"
                class="mn-btn mn-btn-primary mn-btn-sm"
              >
                前往官网
              </a>
            </div>
          </div>
        </div>
        <div class="mn-disclosure" style="margin-top: 16px">
          商业说明：以上 13 家按本站商业推荐顺序展示，含推广链接（通过链接注册可能为本站带来佣金）。点击“浏览全部 33 家品牌”可按价格、协议、客户端兼容性与数据状态自由筛选。
        </div>
      </div>
    </section>

    <!-- 8. Network Observatory (Dark Navy Lab) -->
    <ObservatoryPreview />

    <!-- 9. Network Technology Encyclopedia -->
    <section class="mn-section">
      <div class="mn-container">
        <div class="mn-section-header">
          <div>
            <div class="mn-eyebrow">NETWORK ENCYCLOPEDIA · 网络技术百科</div>
            <h2 class="mn-section-title">线路 · 协议 · 节点 · 性能 · DNS · 术语词典</h2>
            <p class="mn-section-sub">建立扎实网络底层理解，不再被商家营销术语误导。</p>
          </div>
          <a href="/network/" class="mn-btn mn-btn-outline">进入网络技术百科 →</a>
        </div>
        <div class="mn-grid-3">
          <a v-for="t in techTopics" :key="t.title" :href="t.link" class="mn-card mn-link-card">
            <h3>{{ t.title }}</h3>
            <p>{{ t.desc }}</p>
            <span class="mn-more">阅读专题 →</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 10 & 11. Scenarios + Troubleshooting & Risk -->
    <section class="mn-section mn-section-alt">
      <div class="mn-container mn-split-2">
        <div>
          <div class="mn-eyebrow">SCENARIO SOLUTIONS · 使用场景</div>
          <h2 class="mn-section-title" style="margin-bottom: 16px">按真实场景匹配网络方案</h2>
          <div class="mn-stack">
            <a v-for="s in scenarios" :key="s.title" :href="s.link" class="mn-card mn-link-card">
              <h3>{{ s.title }}</h3>
              <p>{{ s.desc }}</p>
            </a>
          </div>
        </div>

        <div>
          <div class="mn-eyebrow">TROUBLESHOOTING & RISK · 故障诊断与风险</div>
          <h2 class="mn-section-title" style="margin-bottom: 16px">连接排错与长期订阅安全边界</h2>
          <div class="mn-stack">
            <a v-for="item in troubleshootItems" :key="item.title" :href="item.link" class="mn-card mn-link-card">
              <h3>{{ item.title }}</h3>
              <span class="mn-more">查看检查步骤 →</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 12. Footer & Governance -->
    <footer class="mn-footer">
      <div class="mn-container">
        <div class="mn-footer-grid">
          <div>
            <div class="mn-footer-brand">
              <img src="/avatar.webp" alt="魔法上网头像" width="32" height="32" class="mn-avatar-round" />
              <strong>{{ SITE_META.brandCn }} · {{ SITE_META.brandEn }}</strong>
            </div>
            <p class="mn-footer-desc">
              {{ SITE_META.tagline }}。本站独立整理网络技术知识与品牌公开资料，明确区分商业推广、用户核实记录与实测证据，不冒充任何服务商官方主体。
            </p>
            <p class="mn-footer-tg">
              Telegram 联系：<a :href="SITE_META.telegramUrl" target="_blank" rel="noopener">{{ SITE_META.telegram }}</a> · 最近更新：{{ SITE_META.updatedAt }}
            </p>
          </div>
          <div>
            <h4>知识体系</h4>
            <ul>
              <li><a href="/start/">入门指南与学习路线</a></li>
              <li><a href="/clients/">六大平台客户端百科</a></li>
              <li><a href="/network/">网络线路与协议百科</a></li>
              <li><a href="/troubleshooting/">故障诊断手册</a></li>
              <li><a href="/security/">风险与隐私边界</a></li>
            </ul>
          </div>
          <div>
            <h4>数据与选型</h4>
            <ul>
              <li><a href="/recommend/">机场综合推荐专题</a></li>
              <li><a href="/brands/">全部 33 家品牌数据库</a></li>
              <li><a href="/brands/guangsuyun.html">光速云核心专题</a></li>
              <li><a href="/pricing/">套餐价格与历史库</a></li>
              <li><a href="/lab/">网络实验室观测台</a></li>
              <li><a href="/tools/">消费决策工具箱</a></li>
            </ul>
          </div>
          <div>
            <h4>站点治理</h4>
            <ul>
              <li><a href="/about/">关于魔法上网</a></li>
              <li><a href="/about/editorial-policy.html">编辑与数据核实政策</a></li>
              <li><a href="/about/affiliate-disclosure.html">商业推广披露说明</a></li>
              <li><a href="/about/privacy.html">隐私声明</a></li>
              <li><a href="/sitemap/">HTML 网站地图</a></li>
              <li><a href="/sitemap.xml" target="_blank">XML Sitemap</a></li>
            </ul>
          </div>
        </div>
        <div class="mn-footer-bottom">
          <span>© 2026 {{ SITE_META.brandCn }} ({{ SITE_META.domain }}) · MagicNet Atlas</span>
          <span>含商业推广链接，通过链接注册可能为本站带来佣金</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.mn-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}
.mn-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.mn-split-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
}
.mn-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.mn-link-card {
  display: flex;
  flex-direction: column;
  text-decoration: none !important;
  color: inherit;
}
.mn-link-card h3 {
  margin: 10px 0 6px;
  font-size: 16.5px;
  font-weight: 700;
  color: var(--mn-text);
}
.mn-link-card p {
  margin: 0 0 10px;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--mn-text-muted);
  flex: 1;
}
.mn-more {
  font-size: 13px;
  font-weight: 600;
  color: var(--mn-primary);
}
.mn-os-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}
.mn-os-tab {
  padding: 8px 16px;
  border-radius: 10px;
  border: 1px solid var(--mn-border);
  background: var(--mn-surface);
  color: var(--mn-text-muted);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}
.mn-os-tab.active {
  background: var(--mn-primary);
  border-color: var(--mn-primary);
  color: #ffffff;
}
.mn-client-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.mn-client-core {
  font-size: 12px;
  color: var(--mn-cyan);
  margin: 6px 0 8px;
  font-weight: 600;
}
.mn-brand-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.mn-brand-ident {
  display: flex;
  align-items: center;
  gap: 12px;
}
.mn-brand-logo {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  object-fit: cover;
  border: 1px solid var(--mn-border);
  background: #fff;
  flex-shrink: 0;
}
.mn-brand-monogram {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  color: #fff;
  font-weight: 800;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.mn-brand-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.mn-brand-name-row h3 {
  margin: 0;
  font-size: 16.5px;
  font-weight: 800;
  color: var(--mn-text);
}
.mn-brand-sub {
  font-size: 12px;
  color: var(--mn-text-muted);
  margin-top: 2px;
}
.mn-brand-specs {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--mn-bg);
  font-size: 12.5px;
  flex: 1;
}
.mn-brand-specs > div {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}
.mn-brand-specs span {
  color: var(--mn-text-muted);
  flex-shrink: 0;
}
.mn-brand-specs strong {
  color: var(--mn-text);
  text-align: right;
  font-weight: 600;
}
.mn-brand-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.mn-btn-sm {
  padding: 8px 12px;
  font-size: 13px;
}
.mn-footer {
  background: #0b1220;
  color: #cbd5e1;
  padding: 52px 0 28px;
}
.mn-footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 28px;
  padding-bottom: 32px;
  border-bottom: 1px solid #1e293b;
}
.mn-footer-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  color: #f8fafc;
  margin-bottom: 12px;
}
.mn-footer-desc,
.mn-footer-tg {
  font-size: 13px;
  line-height: 1.65;
  color: #94a3b8;
  margin: 0 0 10px;
}
.mn-footer-tg a {
  color: #38bdf8;
  text-decoration: none;
}
.mn-footer h4 {
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 700;
  color: #f8fafc;
}
.mn-footer ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mn-footer ul a {
  font-size: 13px;
  color: #94a3b8;
  text-decoration: none;
}
.mn-footer ul a:hover {
  color: #ffffff;
}
.mn-footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  padding-top: 20px;
  font-size: 12px;
  color: #64748b;
}
@media (max-width: 1024px) {
  .mn-grid-4,
  .mn-grid-3,
  .mn-split-2,
  .mn-footer-grid {
    grid-template-columns: 1fr;
  }
}
</style>
