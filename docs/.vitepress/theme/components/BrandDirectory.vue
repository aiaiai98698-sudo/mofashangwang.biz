<script setup lang="ts">
import { ref, computed } from 'vue';
import { BRANDS } from '../../data/brands';

const keyword = ref('');
const filterMode = ref<'all' | 'featured' | 'active' | 'historical' | 'clash' | 'onetime' | 'measured'>('all');
const sortMode = ref<'rank' | 'monthly' | 'annual' | 'year'>('rank');

const filteredBrands = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  let list = BRANDS.filter(b => {
    if (filterMode.value === 'featured' && !b.isFeatured) return false;
    if (filterMode.value === 'active' && b.archiveStatus === 'historical') return false;
    if (filterMode.value === 'historical' && b.archiveStatus !== 'historical') return false;
    if (filterMode.value === 'clash' && !b.supportsThirdParty) return false;
    if (filterMode.value === 'onetime' && !b.lowestOnetime) return false;
    if (filterMode.value === 'measured' && !b.measuredScreenshot) return false;
    if (kw) {
      const hay = `${b.name} ${b.slug} ${b.lineTypes.join(' ')} ${b.protocols.join(' ')} ${b.clientPolicy} ${b.promoCode || ''} ${b.basicSummary}`.toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return true;
  });

  if (sortMode.value === 'monthly') {
    list = [...list].sort((a, b) => (a.lowestMonthly?.priceCNY ?? 9999) - (b.lowestMonthly?.priceCNY ?? 9999));
  } else if (sortMode.value === 'annual') {
    list = [...list].sort((a, b) => (a.lowestAnnual?.priceCNY ?? 9999) - (b.lowestAnnual?.priceCNY ?? 9999));
  } else if (sortMode.value === 'year') {
    list = [...list].sort((a, b) => (a.sinceYear ?? 9999) - (b.sinceYear ?? 9999));
  } else {
    list = [...list].sort((a, b) => a.rank - b.rank);
  }
  return list;
});
</script>

<template>
  <div class="mn-dir">
    <div class="mn-dir-controls">
      <input
        v-model="keyword"
        type="search"
        class="mn-dir-search"
        placeholder="搜索品牌名称、协议（VLESS/Trojan）、线路（IEPL/IPLC）或优惠码..."
      />
      <select v-model="sortMode" class="mn-dir-select" aria-label="排序方式">
        <option value="rank">按商业推荐顺序</option>
        <option value="monthly">按月付入门价从低到高</option>
        <option value="annual">按年付入门价从低到高</option>
        <option value="year">按运营年份从早到晚</option>
      </select>
    </div>

    <div class="mn-dir-filters">
      <button type="button" :class="{ active: filterMode === 'all' }" @click="filterMode = 'all'">全部 ({{ BRANDS.length }})</button>
      <button type="button" :class="{ active: filterMode === 'featured' }" @click="filterMode = 'featured'">重点推荐 (13)</button>
      <button type="button" :class="{ active: filterMode === 'active' }" @click="filterMode = 'active'">在售核实</button>
      <button type="button" :class="{ active: filterMode === 'clash' }" @click="filterMode = 'clash'">支持第三方订阅</button>
      <button type="button" :class="{ active: filterMode === 'onetime' }" @click="filterMode = 'onetime'">含不限时流量包</button>
      <button type="button" :class="{ active: filterMode === 'measured' }" @click="filterMode = 'measured'">含原始测速截图</button>
      <button type="button" :class="{ active: filterMode === 'historical' }" @click="filterMode = 'historical'">历史档案 (4)</button>
    </div>

    <div class="mn-dir-count">
      共匹配 <strong>{{ filteredBrands.length }}</strong> 家品牌档案 · 商业推广链接均已标注披露，历史档案不参与当前商业榜单。
    </div>

    <div v-if="filteredBrands.length === 0" class="mn-empty-state">
      未找到符合条件的品牌，请清除关键词或切换筛选条件。
    </div>

    <div v-else class="mn-dir-grid">
      <article v-for="b in filteredBrands" :key="b.id" class="mn-card mn-dir-card">
        <div class="mn-dir-card-top">
          <img v-if="b.logo" :src="b.logo" :alt="`${b.name} 标识`" width="42" height="42" class="mn-dir-logo" />
          <div v-else class="mn-dir-mono" :style="{ background: b.accentColor }">{{ b.name.slice(0, 2) }}</div>
          <div class="mn-dir-head-info">
            <div class="mn-dir-title-row">
              <h3><a :href="`/brands/${b.slug}.html`">{{ b.name }}</a></h3>
              <span
                class="mn-badge"
                :class="b.isPrimary ? 'mn-badge-emerald' : b.archiveStatus === 'historical' ? 'mn-badge-amber' : 'mn-badge-slate'"
              >
                {{ b.badge }}
              </span>
            </div>
            <div class="mn-dir-sub">
              #{{ b.rank }} · {{ b.sinceYear ? `${b.sinceYear}年` : '年份待核实' }} · {{ b.lineTypes.join(' / ') }}
            </div>
          </div>
        </div>

        <dl class="mn-dir-dl">
          <div><dt>入门参考</dt><dd>{{ b.entryHint }}</dd></div>
          <div><dt>协议支持</dt><dd>{{ b.protocols.join(' / ') }}</dd></div>
          <div><dt>客户端</dt><dd>{{ b.clientPolicy }}</dd></div>
          <div><dt>证据状态</dt><dd>{{ b.measuredScreenshot ? '含 2026-08-11 原始测速图' : b.speedtestText.length ? '含文字测速记录' : '仅基础资料' }}</dd></div>
        </dl>

        <div class="mn-dir-actions">
          <a :href="`/brands/${b.slug}.html`" class="mn-btn mn-btn-outline" style="padding: 7px 12px; font-size: 12.5px">
            完整档案评测
          </a>
          <a
            :href="b.affiliateUrl"
            target="_blank"
            rel="nofollow sponsored noopener"
            class="mn-btn"
            :class="b.archiveStatus === 'historical' ? 'mn-btn-outline' : 'mn-btn-primary'"
            style="padding: 7px 12px; font-size: 12.5px"
          >
            {{ b.archiveStatus === 'historical' ? '历史入口' : '前往官网' }}
          </a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.mn-dir-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 12px;
}
.mn-dir-search {
  flex: 1;
  min-width: 240px;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid var(--mn-border);
  background: var(--mn-surface);
  color: var(--mn-text);
  font-size: 14px;
}
.mn-dir-select {
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--mn-border);
  background: var(--mn-surface);
  color: var(--mn-text);
  font-size: 13.5px;
}
.mn-dir-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.mn-dir-filters button {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--mn-border);
  background: var(--mn-bg);
  color: var(--mn-text-muted);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.mn-dir-filters button.active {
  background: var(--mn-primary);
  border-color: var(--mn-primary);
  color: #fff;
}
.mn-dir-count {
  font-size: 13px;
  color: var(--mn-text-muted);
  margin-bottom: 16px;
}
.mn-empty-state {
  padding: 36px;
  text-align: center;
  border: 1px dashed var(--mn-border);
  border-radius: 12px;
  color: var(--mn-text-muted);
}
.mn-dir-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}
.mn-dir-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
}
.mn-dir-card-top {
  display: flex;
  gap: 12px;
  align-items: center;
}
.mn-dir-logo {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  object-fit: cover;
  border: 1px solid var(--mn-border);
  background: #fff;
  flex-shrink: 0;
}
.mn-dir-mono {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  color: #fff;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.mn-dir-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.mn-dir-title-row h3 {
  margin: 0;
  font-size: 16px;
}
.mn-dir-title-row h3 a {
  text-decoration: none;
  color: var(--mn-text);
}
.mn-dir-sub {
  font-size: 12px;
  color: var(--mn-text-muted);
  margin-top: 2px;
}
.mn-dir-dl {
  margin: 0;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--mn-bg);
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  flex: 1;
}
.mn-dir-dl > div {
  display: flex;
  justify-content: space-between;
  gap: 8px;
}
.mn-dir-dl dt {
  color: var(--mn-text-muted);
  flex-shrink: 0;
}
.mn-dir-dl dd {
  margin: 0;
  color: var(--mn-text);
  font-weight: 600;
  text-align: right;
}
.mn-dir-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
@media (max-width: 960px) {
  .mn-dir-grid {
    grid-template-columns: 1fr;
  }
}
</style>
