<script setup lang="ts">
import { ref, computed } from 'vue';
import { ACTIVE_BRANDS, PRIMARY_BRAND, getActivePlansByCycle } from '../../data/brands';
import { CLIENTS, PLATFORMS } from '../../data/clients';

const activeTab = ref<'matcher' | 'calc' | 'onetime' | 'compare' | 'compat' | 'trouble'>('matcher');

/* 1. Matcher (strictly honest matching; never forces primary brand) */
const budgetMax = ref(30);
const minTraffic = ref(100);
const needThirdParty = ref(true);
const preferredCycle = ref<'monthly' | 'annual' | 'onetime'>('monthly');

const matchedResults = computed(() => {
  const pool = getActivePlansByCycle(preferredCycle.value);
  return pool
    .filter(row => {
      const b = ACTIVE_BRANDS.find(x => x.slug === row.brandSlug);
      if (!b) return false;
      if (needThirdParty.value && !b.supportsThirdParty) return false;
      const effectiveMonthly = preferredCycle.value === 'monthly' ? row.priceCNY : (row.monthlyEquivalent ?? row.priceCNY);
      if (preferredCycle.value !== 'onetime' && effectiveMonthly > budgetMax.value) return false;
      if (preferredCycle.value === 'onetime' && row.priceCNY > budgetMax.value * 10) return false;
      if (row.trafficGB !== null && row.trafficGB < minTraffic.value) return false;
      return true;
    })
    .sort((a, b) => a.priceCNY - b.priceCNY)
    .slice(0, 8);
});

/* 2. Plan Cost Calculator */
const calcPrice = ref(99);
const calcMonths = ref(12);
const calcTrafficPerPeriod = ref(69);
const calcIsTotalPool = ref(false);

const calcResult = computed(() => {
  const monthlyCost = calcMonths.value > 0 ? +(calcPrice.value / calcMonths.value).toFixed(2) : 0;
  const totalGB = calcIsTotalPool.value ? calcTrafficPerPeriod.value : calcTrafficPerPeriod.value * calcMonths.value;
  const perGB = totalGB > 0 ? +(calcPrice.value / totalGB).toFixed(4) : 0;
  return { monthlyCost, totalGB, perGB };
});

/* 3. Onetime Duration Estimator */
const onetimeMonthlyUsage = ref(20);
const onetimePlans = computed(() =>
  getActivePlansByCycle('onetime')
    .filter(p => p.trafficGB && p.trafficGB > 0)
    .map(p => ({
      ...p,
      estMonths: +(p.trafficGB! / Math.max(1, onetimeMonthlyUsage.value)).toFixed(1),
      estMonthlyCost: +(p.priceCNY / Math.max(0.1, p.trafficGB! / Math.max(1, onetimeMonthlyUsage.value))).toFixed(2)
    }))
    .sort((a, b) => a.estMonthlyCost - b.estMonthlyCost)
);

/* 4. Multi-brand Comparator */
const compareSlugs = ref<string[]>(['guangsuyun', 'muguangjiasu', 'feimaoyun', 'xiaoming-cloud']);
const comparedBrands = computed(() =>
  compareSlugs.value.map(s => ACTIVE_BRANDS.find(b => b.slug === s)).filter(Boolean) as typeof ACTIVE_BRANDS
);
function toggleCompare(slug: string) {
  if (compareSlugs.value.includes(slug)) {
    if (compareSlugs.value.length > 1) {
      compareSlugs.value = compareSlugs.value.filter(s => s !== slug);
    }
  } else if (compareSlugs.value.length < 4) {
    compareSlugs.value = [...compareSlugs.value, slug];
  }
}

/* 5. Client Compatibility Lookup */
const compatOS = ref<'windows' | 'android' | 'ios' | 'macos' | 'linux' | 'openwrt'>('windows');
const compatBrandSlug = ref('guangsuyun');
const compatBrand = computed(() => ACTIVE_BRANDS.find(b => b.slug === compatBrandSlug.value) || PRIMARY_BRAND);
const compatClients = computed(() => CLIENTS.filter(c => c.platforms.includes(compatOS.value)));

/* 6. Troubleshooting Decision Tree */
const symptom = ref<'no-conn' | 'sub-fail' | 'slow' | 'dns-tun'>('no-conn');
const troubleMap = {
  'no-conn': {
    title: '所有节点超时 / 无法建立连接',
    steps: [
      '检查本机系统时间是否与标准北京时间误差超过 60 秒（VMess/TLS 握手对时间敏感）。',
      '确认套餐未到期且剩余流量大于 0，尝试在客户端重新拉取一次最新订阅。',
      '切换测试不同地区节点（如香港、新加坡、日本）与不同协议，排查单节点临时维护。',
      '关闭浏览器插件代理（如 SwitchyOmega 冲突）及其他同时运行的 VPN/加速器软件。'
    ],
    link: '/troubleshooting/connection.html'
  },
  'sub-fail': {
    title: '订阅链接更新失败 / 导入报错',
    steps: [
      '检查当前是否开启了失效的旧系统代理，先关闭代理后直连更新订阅，或开启“通过代理更新”。',
      '核对机场是否仅提供专属客户端（例如隐形人、灵猫网络、飞猫云等未提供通用订阅链接）。',
      '确认客户端内核版本支持机场使用的协议（如 VLESS-Reality 或 Hysteria 2 需 Mihomo / sing-box / 新版 Xray）。',
      '检查订阅链接是否完整复制，避免前后多出空格或换行。'
    ],
    link: '/troubleshooting/subscription.html'
  },
  'slow': {
    title: '连接成功但网速很慢 / 晚高峰卡顿',
    steps: [
      '用真连接测试（URL Test）替代单纯 ICMP Ping，优先选择地理距离更近的港/台/日/新节点。',
      '排查是否处于全局模式（Global）导致国内流量绕路海外，改为规则分流模式（Rule）。',
      '检查是否误选了高倍率或绕路美欧节点，或本地宽带存在跨网 QoS 限制。'
    ],
    link: '/troubleshooting/connection.html'
  },
  'dns-tun': {
    title: 'DNS 异常 / 开启 TUN 后部分软件断网',
    steps: [
      'Windows 开启 TUN 模式前，确认已在 Clash Verge Rev 等客户端安装 Service Mode 服务模式。',
      '检查系统网卡 DNS 是否被手动锁定为不可达地址，或与 AdGuardHome / 软路由 DNS 劫持冲突。',
      '浏览器若开启了自定义 DoH（安全 DNS），可临时切换测试是否与 Fake-IP 分流冲突。'
    ],
    link: '/troubleshooting/dns-tun.html'
  }
};
</script>

<template>
  <div class="mn-tools">
    <div class="mn-tool-tabs">
      <button type="button" :class="{ active: activeTab === 'matcher' }" @click="activeTab = 'matcher'">需求匹配器</button>
      <button type="button" :class="{ active: activeTab === 'calc' }" @click="activeTab = 'calc'">套餐成本计算器</button>
      <button type="button" :class="{ active: activeTab === 'onetime' }" @click="activeTab = 'onetime'">不限时时长估算</button>
      <button type="button" :class="{ active: activeTab === 'compare' }" @click="activeTab = 'compare'">多品牌横向对比</button>
      <button type="button" :class="{ active: activeTab === 'compat' }" @click="activeTab = 'compat'">客户端兼容查询</button>
      <button type="button" :class="{ active: activeTab === 'trouble' }" @click="activeTab = 'trouble'">故障诊断树</button>
    </div>

    <!-- 1. Matcher -->
    <div v-if="activeTab === 'matcher'" class="mn-card mn-tool-panel">
      <h2>网络需求客观匹配器</h2>
      <p class="mn-tool-sub">严格按您输入的预算、流量与客户端偏好筛选在售公开套餐，不强制绑定单一品牌。</p>
      <div class="mn-form-grid">
        <label>
          <span>计费周期</span>
          <select v-model="preferredCycle">
            <option value="monthly">月付套餐</option>
            <option value="annual">年付套餐（按月均折算筛选）</option>
            <option value="onetime">一次性不限时流量包</option>
          </select>
        </label>
        <label>
          <span>{{ preferredCycle === 'onetime' ? `总预算上限：¥${budgetMax * 10}` : `月均预算上限：¥${budgetMax}/月` }}</span>
          <input v-model.number="budgetMax" type="range" min="5" max="150" step="5" />
        </label>
        <label>
          <span>最低流量需求：{{ minTraffic }} GB</span>
          <input v-model.number="minTraffic" type="range" min="30" max="1000" step="10" />
        </label>
        <label class="mn-checkbox-row">
          <input v-model="needThirdParty" type="checkbox" />
          <span>必须支持第三方客户端订阅（Clash / Shadowrocket 等）</span>
        </label>
      </div>

      <div v-if="matchedResults.length === 0" class="mn-empty">当前筛选条件下暂无公开在售套餐，建议放宽预算或取消第三方订阅限制。</div>
      <div v-else class="mn-result-table">
        <table>
          <thead>
            <tr><th>品牌</th><th>套餐名称</th><th>实付金额</th><th>流量与周期</th><th>每GB成本</th><th>操作</th></tr>
          </thead>
          <tbody>
            <tr v-for="r in matchedResults" :key="r.brandSlug + r.planName">
              <td><a :href="`/brands/${r.brandSlug}.html`"><strong>{{ r.brandName }}</strong></a></td>
              <td>{{ r.planName }}</td>
              <td class="mn-num"><strong>¥{{ r.priceCNY }}</strong> <small v-if="r.cycle === 'annual'">(折 ¥{{ r.monthlyEquivalent }}/月)</small></td>
              <td>{{ r.trafficRaw }} / {{ r.trafficPeriod }}</td>
              <td class="mn-num">{{ r.cnyPerGB ? `¥${r.cnyPerGB}` : '—' }}</td>
              <td><a :href="r.affiliateUrl" target="_blank" rel="nofollow sponsored noopener">官网</a></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="mn-commercial-side">
        <strong>商业推荐参考位（独立标注）：</strong>
        本站第一主推 <a href="/brands/guangsuyun.html">光速云</a> 提供年付 ¥99（69GB/月）、月付 ¥25（168GB/月）与一次性 ¥147（247GB 总量），优惠码 <code>AMM</code>。
        <a :href="PRIMARY_BRAND.affiliateUrl" target="_blank" rel="nofollow sponsored noopener">前往官网 →</a>（含推广链接，可能带来佣金）
      </div>
    </div>

    <!-- 2. Calculator -->
    <div v-if="activeTab === 'calc'" class="mn-card mn-tool-panel">
      <h2>套餐实际成本与单位流量计算器</h2>
      <div class="mn-form-grid">
        <label><span>实际付款金额（CNY）</span><input v-model.number="calcPrice" type="number" min="1" /></label>
        <label><span>计费总月数（月付填1，年付填12）</span><input v-model.number="calcMonths" type="number" min="1" /></label>
        <label><span>标称流量数值（GB）</span><input v-model.number="calcTrafficPerPeriod" type="number" min="1" /></label>
        <label class="mn-checkbox-row">
          <input v-model="calcIsTotalPool" type="checkbox" />
          <span>该流量为整个周期的总流量（而非每月重置）</span>
        </label>
      </div>
      <div class="mn-calc-out">
        <div><span>折合月均费用</span><strong class="mn-num">¥{{ calcResult.monthlyCost }} / 月</strong></div>
        <div><span>周期内可用总流量</span><strong class="mn-num">{{ calcResult.totalGB }} GB</strong></div>
        <div><span>单位流量成本</span><strong class="mn-num">¥{{ calcResult.perGB }} / GB</strong></div>
      </div>
    </div>

    <!-- 3. Onetime Estimator -->
    <div v-if="activeTab === 'onetime'" class="mn-card mn-tool-panel">
      <h2>不限时一次性流量包使用时长估算器</h2>
      <label class="mn-range-single">
        <span>预估您的月均实际用量：<strong>{{ onetimeMonthlyUsage }} GB / 月</strong></span>
        <input v-model.number="onetimeMonthlyUsage" type="range" min="5" max="150" step="5" />
      </label>
      <div class="mn-result-table">
        <table>
          <thead><tr><th>品牌</th><th>套餐</th><th>实付</th><th>总流量</th><th>预计可用时长</th><th>折合月均</th></tr></thead>
          <tbody>
            <tr v-for="p in onetimePlans.slice(0, 10)" :key="p.brandSlug + p.planName">
              <td><a :href="`/brands/${p.brandSlug}.html`"><strong>{{ p.brandName }}</strong></a></td>
              <td>{{ p.planName }}</td>
              <td class="mn-num">¥{{ p.priceCNY }}</td>
              <td class="mn-num">{{ p.trafficGB }} GB</td>
              <td class="mn-num">约 {{ p.estMonths }} 个月</td>
              <td class="mn-num">约 ¥{{ p.estMonthlyCost }}/月</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="mn-disclosure" style="margin-top: 12px">
        风险提示：不限时流量包的“永久/不过期”以服务商持续正常运营为前提，建议按 6–18 个月内可消化完的容量理性选购，避免一次性囤积过大金额。
      </div>
    </div>

    <!-- 4. Comparator -->
    <div v-if="activeTab === 'compare'" class="mn-card mn-tool-panel">
      <h2>多品牌横向对比（最多同时勾选 4 家）</h2>
      <div class="mn-chip-bar">
        <button
          v-for="b in ACTIVE_BRANDS.slice(0, 18)"
          :key="b.slug"
          type="button"
          :class="{ active: compareSlugs.includes(b.slug) }"
          @click="toggleCompare(b.slug)"
        >
          {{ b.name }}
        </button>
      </div>
      <div class="mn-result-table">
        <table>
          <thead>
            <tr>
              <th>对比维度</th>
              <th v-for="b in comparedBrands" :key="b.slug">{{ b.name }}</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>运营年份</td><td v-for="b in comparedBrands" :key="b.slug">{{ b.sinceYear ? `${b.sinceYear}年` : '待核实' }}</td></tr>
            <tr><td>线路架构</td><td v-for="b in comparedBrands" :key="b.slug">{{ b.lineTypes.join(' / ') }}</td></tr>
            <tr><td>支持协议</td><td v-for="b in comparedBrands" :key="b.slug">{{ b.protocols.join(' / ') }}</td></tr>
            <tr><td>客户端政策</td><td v-for="b in comparedBrands" :key="b.slug">{{ b.clientPolicy }}</td></tr>
            <tr><td>月付入门</td><td v-for="b in comparedBrands" :key="b.slug" class="mn-num">{{ b.lowestMonthly ? `¥${b.lowestMonthly.priceCNY} / ${b.lowestMonthly.trafficRaw}` : '见档案' }}</td></tr>
            <tr><td>年付入门</td><td v-for="b in comparedBrands" :key="b.slug" class="mn-num">{{ b.lowestAnnual ? `¥${b.lowestAnnual.priceCNY} / ${b.lowestAnnual.trafficRaw}` : '见档案' }}</td></tr>
            <tr><td>一次性包</td><td v-for="b in comparedBrands" :key="b.slug" class="mn-num">{{ b.lowestOnetime ? `¥${b.lowestOnetime.priceCNY} / ${b.lowestOnetime.trafficRaw}` : '未记录' }}</td></tr>
            <tr><td>优惠码</td><td v-for="b in comparedBrands" :key="b.slug" class="mn-num">{{ b.promoCode || '无' }}</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 5. Client Compatibility -->
    <div v-if="activeTab === 'compat'" class="mn-card mn-tool-panel">
      <h2>客户端与品牌兼容性查询</h2>
      <div class="mn-form-grid">
        <label>
          <span>选择操作系统</span>
          <select v-model="compatOS">
            <option v-for="p in PLATFORMS" :key="p.id" :value="p.id">{{ p.title }}</option>
          </select>
        </label>
        <label>
          <span>选择机场品牌</span>
          <select v-model="compatBrandSlug">
            <option v-for="b in ACTIVE_BRANDS" :key="b.slug" :value="b.slug">#{{ b.rank }} {{ b.name }}</option>
          </select>
        </label>
      </div>
      <div class="mn-compat-box">
        <strong>{{ compatBrand.name }} 客户端政策：</strong>{{ compatBrand.clientPolicy }}
        <p v-if="!compatBrand.supportsThirdParty" style="color: #b45309; margin: 8px 0 0">
          提示：现有资料显示该品牌主打专属客户端或未明确提供通用第三方订阅链接，若必须使用 Clash / Shadowrocket / OpenClash，建议在下单前核实或改选明确支持第三方订阅的品牌（如光速云、小明 Cloud、大佬云、速界等）。
        </p>
        <p v-else style="color: #059669; margin: 8px 0 0">
          已记录支持第三方订阅导入，可在 {{ compatOS.toUpperCase() }} 平台配合以下通用客户端使用：
        </p>
        <ul v-if="compatBrand.supportsThirdParty" class="mn-compat-list">
          <li v-for="c in compatClients" :key="c.id">
            <strong>{{ c.name }}</strong>（{{ c.core }}）— 支持 {{ c.subscriptionFormats.join(' / ') }}
          </li>
        </ul>
      </div>
    </div>

    <!-- 6. Troubleshooting Decision Tree -->
    <div v-if="activeTab === 'trouble'" class="mn-card mn-tool-panel">
      <h2>交互式故障诊断决策树</h2>
      <div class="mn-chip-bar">
        <button type="button" :class="{ active: symptom === 'no-conn' }" @click="symptom = 'no-conn'">所有节点超时 / 连不上</button>
        <button type="button" :class="{ active: symptom === 'sub-fail' }" @click="symptom = 'sub-fail'">订阅更新失败 / 导入报错</button>
        <button type="button" :class="{ active: symptom === 'slow' }" @click="symptom = 'slow'">连得上但速度慢 / 卡顿</button>
        <button type="button" :class="{ active: symptom === 'dns-tun' }" @click="symptom = 'dns-tun'">DNS 异常 / TUN 冲突</button>
      </div>
      <div class="mn-compat-box">
        <h4>{{ troubleMap[symptom].title }} — 建议排查顺序</h4>
        <ol class="mn-trouble-ol">
          <li v-for="(step, idx) in troubleMap[symptom].steps" :key="idx">{{ step }}</li>
        </ol>
        <a :href="troubleMap[symptom].link" class="mn-btn mn-btn-primary" style="margin-top: 10px">查看完整排查手册 →</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mn-tool-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}
.mn-tool-tabs button {
  padding: 8px 14px;
  border-radius: 10px;
  border: 1px solid var(--mn-border);
  background: var(--mn-bg);
  color: var(--mn-text-muted);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}
.mn-tool-tabs button.active {
  background: var(--mn-primary);
  border-color: var(--mn-primary);
  color: #fff;
}
.mn-tool-panel h2 {
  margin: 0 0 6px !important;
  border: none !important;
  padding: 0 !important;
  font-size: 20px !important;
}
.mn-result-table th,
.mn-result-table td:first-child,
.mn-result-table td:last-child {
  white-space: nowrap;
}
.mn-tool-sub {
  margin: 0 0 16px;
  font-size: 13.5px;
  color: var(--mn-text-muted);
}
.mn-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 18px;
}
.mn-form-grid label,
.mn-range-single {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--mn-text);
}
.mn-form-grid input[type="number"],
.mn-form-grid select {
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid var(--mn-border);
  background: var(--mn-bg);
  color: var(--mn-text);
}
.mn-checkbox-row {
  flex-direction: row !important;
  align-items: center;
}
.mn-result-table {
  overflow-x: auto;
  margin-top: 12px;
}
.mn-calc-out {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.mn-calc-out > div {
  padding: 14px;
  border-radius: 10px;
  background: var(--mn-bg);
  border: 1px solid var(--mn-border);
}
.mn-calc-out span {
  display: block;
  font-size: 12px;
  color: var(--mn-text-muted);
}
.mn-calc-out strong {
  font-size: 22px;
  color: var(--mn-primary);
}
.mn-chip-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.mn-chip-bar button {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--mn-border);
  background: var(--mn-bg);
  color: var(--mn-text-muted);
  font-size: 12.5px;
  cursor: pointer;
}
.mn-chip-bar button.active {
  background: var(--mn-primary);
  border-color: var(--mn-primary);
  color: #fff;
}
.mn-compat-box {
  padding: 16px;
  border-radius: 10px;
  background: var(--mn-bg);
  border: 1px solid var(--mn-border);
  font-size: 13.5px;
  line-height: 1.65;
}
.mn-compat-box h4 {
  margin: 0 0 10px;
}
.mn-compat-list,
.mn-trouble-ol {
  margin: 8px 0 0;
  padding-left: 20px;
}
.mn-commercial-side {
  margin-top: 16px;
  padding: 12px 14px;
  border-radius: 10px;
  background: rgba(5, 150, 105, 0.08);
  border: 1px solid rgba(5, 150, 105, 0.3);
  font-size: 13px;
  line-height: 1.6;
}
.mn-empty {
  padding: 20px;
  text-align: center;
  color: var(--mn-text-muted);
  border: 1px dashed var(--mn-border);
  border-radius: 10px;
}
@media (max-width: 768px) {
  .mn-form-grid,
  .mn-calc-out {
    grid-template-columns: 1fr;
  }
}
</style>
