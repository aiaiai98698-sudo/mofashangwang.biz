<script setup lang="ts">
import { ref, computed } from 'vue';
import { getActivePlansByCycle, type FlattenedPlanRow } from '../../data/brands';

const props = withDefaults(defineProps<{ limit?: number }>(), { limit: 7 });

const monthlySort = ref<'price' | 'unit' | 'commercial'>('price');
const annualSort = ref<'price' | 'unit' | 'commercial'>('price');
const onetimeSort = ref<'price' | 'unit' | 'commercial'>('price');

const allMonthly = getActivePlansByCycle('monthly');
const allAnnual = getActivePlansByCycle('annual');
const allOnetime = getActivePlansByCycle('onetime');

function sortPlans(list: FlattenedPlanRow[], mode: 'price' | 'unit' | 'commercial') {
  // Keep one representative entry per brand for clean overview
  const bestByBrand = new Map<string, FlattenedPlanRow>();
  for (const row of list) {
    const existing = bestByBrand.get(row.brandSlug);
    if (!existing) {
      bestByBrand.set(row.brandSlug, row);
    } else if (mode === 'unit') {
      if ((row.cnyPerGB ?? 999) < (existing.cnyPerGB ?? 999)) bestByBrand.set(row.brandSlug, row);
    } else {
      if (row.priceCNY < existing.priceCNY) bestByBrand.set(row.brandSlug, row);
    }
  }
  const arr = [...bestByBrand.values()];
  if (mode === 'commercial') {
    arr.sort((a, b) => a.brandRank - b.brandRank);
  } else if (mode === 'unit') {
    arr.sort((a, b) => (a.cnyPerGB ?? 999) - (b.cnyPerGB ?? 999));
  } else {
    arr.sort((a, b) => a.priceCNY - b.priceCNY);
  }
  return arr.slice(0, props.limit);
}

const monthlyList = computed(() => sortPlans(allMonthly, monthlySort.value));
const annualList = computed(() => sortPlans(allAnnual, annualSort.value));
const onetimeList = computed(() => sortPlans(allOnetime, onetimeSort.value));
</script>

<template>
  <section class="mn-section mn-section-alt">
    <div class="mn-container">
      <div class="mn-section-header">
        <div>
          <div class="mn-eyebrow">PRICING LEADERBOARDS · 三大套餐价格排行榜</div>
          <h2 class="mn-section-title">月付 · 年付 · 一次性套餐独立对比</h2>
          <p class="mn-section-sub">
            默认按真实实付价格从低到高排序，支持切换“每 GB 单价”或“商业推荐顺序”。严格区分实际付款金额、月均折算价与流量重置周期；历史档案品牌不混入当前榜单。
          </p>
        </div>
        <a href="/pricing/" class="mn-btn mn-btn-outline">进入完整价格数据库 →</a>
      </div>

      <div class="mn-triple-grid">
        <!-- Monthly -->
        <div class="mn-card mn-board">
          <div class="mn-board-head">
            <div>
              <span class="mn-badge mn-badge-primary">周期 01</span>
              <h3>月付套餐排行</h3>
            </div>
            <select v-model="monthlySort" aria-label="月付排序方式">
              <option value="price">实付从低到高</option>
              <option value="unit">每GB单价最低</option>
              <option value="commercial">商业推荐顺序</option>
            </select>
          </div>
          <div class="mn-board-list">
            <div v-for="(item, i) in monthlyList" :key="item.brandSlug + item.planName" class="mn-board-row">
              <div class="mn-row-main">
                <span class="mn-rank mn-num">{{ i + 1 }}</span>
                <div>
                  <a :href="`/brands/${item.brandSlug}.html`" class="mn-brand-link">
                    {{ item.brandName }}
                    <span v-if="item.isPrimary" class="mn-mini-tag">主推</span>
                  </a>
                  <div class="mn-plan-meta">{{ item.planName }} · {{ item.trafficRaw }}/月</div>
                </div>
              </div>
              <div class="mn-row-price">
                <strong class="mn-num">¥{{ item.priceCNY }}</strong>
                <span class="mn-num">{{ item.cnyPerGB ? `¥${item.cnyPerGB}/GB` : '月付' }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Annual -->
        <div class="mn-card mn-board">
          <div class="mn-board-head">
            <div>
              <span class="mn-badge mn-badge-cyan">周期 02</span>
              <h3>年付套餐排行</h3>
            </div>
            <select v-model="annualSort" aria-label="年付排序方式">
              <option value="price">实付年费从低到高</option>
              <option value="unit">每GB单价最低</option>
              <option value="commercial">商业推荐顺序</option>
            </select>
          </div>
          <div class="mn-board-list">
            <div v-for="(item, i) in annualList" :key="item.brandSlug + item.planName" class="mn-board-row">
              <div class="mn-row-main">
                <span class="mn-rank mn-num">{{ i + 1 }}</span>
                <div>
                  <a :href="`/brands/${item.brandSlug}.html`" class="mn-brand-link">
                    {{ item.brandName }}
                    <span v-if="item.isPrimary" class="mn-mini-tag">主推</span>
                  </a>
                  <div class="mn-plan-meta">
                    {{ item.planName }} · {{ item.trafficRaw }}{{ item.isAnnualTotalPool ? '（全年总流量）' : '/月' }}
                  </div>
                </div>
              </div>
              <div class="mn-row-price">
                <strong class="mn-num">¥{{ item.priceCNY }}/年</strong>
                <span class="mn-num">折 ¥{{ item.monthlyEquivalent }}/月</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Onetime -->
        <div class="mn-card mn-board">
          <div class="mn-board-head">
            <div>
              <span class="mn-badge mn-badge-emerald">周期 03</span>
              <h3>一次性不限时排行</h3>
            </div>
            <select v-model="onetimeSort" aria-label="一次性排序方式">
              <option value="price">实付金额从低到高</option>
              <option value="unit">每GB单价最低</option>
              <option value="commercial">商业推荐顺序</option>
            </select>
          </div>
          <div class="mn-board-list">
            <div v-for="(item, i) in onetimeList" :key="item.brandSlug + item.planName" class="mn-board-row">
              <div class="mn-row-main">
                <span class="mn-rank mn-num">{{ i + 1 }}</span>
                <div>
                  <a :href="`/brands/${item.brandSlug}.html`" class="mn-brand-link">
                    {{ item.brandName }}
                    <span v-if="item.isPrimary" class="mn-mini-tag">主推</span>
                  </a>
                  <div class="mn-plan-meta">{{ item.planName }} · {{ item.trafficRaw }} 总流量</div>
                </div>
              </div>
              <div class="mn-row-price">
                <strong class="mn-num">¥{{ item.priceCNY }}</strong>
                <span class="mn-num">{{ item.cnyPerGB ? `¥${item.cnyPerGB}/GB` : '一次性' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mn-disclosure" style="margin-top: 16px">
        说明：仅纳入已提供完整公开套餐表的在售核实品牌；年付如小明 Cloud（365天总量）已明确标注“全年总流量”以区分每月重置型年付；一次性套餐均按总量展示，非每月重置。
      </div>
    </div>
  </section>
</template>

<style scoped>
.mn-triple-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 18px;
}
.mn-board {
  padding: 18px;
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
}
.mn-board-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-bottom: 12px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--mn-border);
}
.mn-board-head h3 {
  margin: 6px 0 0;
  font-size: 16.5px;
  font-weight: 800;
  color: var(--mn-text);
  white-space: nowrap;
}
.mn-board-head select {
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid var(--mn-border);
  background: var(--mn-bg);
  color: var(--mn-text);
  max-width: 100%;
  flex-shrink: 0;
}
.mn-board-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}
.mn-board-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 9px 10px;
  border-radius: 10px;
  background: var(--mn-bg);
  min-width: 0;
  overflow: hidden;
}
.mn-row-main {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  min-width: 0;
}
.mn-row-main > div {
  flex: 1;
  min-width: 0;
}
.mn-rank {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--mn-surface);
  border: 1px solid var(--mn-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: var(--mn-text-muted);
  flex-shrink: 0;
}
.mn-brand-link {
  font-size: 14px;
  font-weight: 700;
  color: var(--mn-text);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
}
.mn-brand-link:hover {
  color: var(--mn-primary);
}
.mn-mini-tag {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(5, 150, 105, 0.14);
  color: #059669;
  flex-shrink: 0;
}
.mn-plan-meta {
  font-size: 11.5px;
  color: var(--mn-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}
.mn-row-price {
  text-align: right;
  flex-shrink: 0;
  white-space: nowrap;
}
.mn-row-price strong {
  display: block;
  font-size: 14.5px;
  color: var(--mn-primary);
  font-family: var(--vp-font-family-mono);
}
.mn-row-price span {
  font-size: 11px;
  color: var(--mn-text-muted);
}
@media (max-width: 640px) {
  .mn-triple-grid {
    grid-template-columns: 1fr;
  }
  .mn-board {
    padding: 14px;
  }
}
</style>
