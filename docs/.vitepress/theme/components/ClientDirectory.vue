<script setup lang="ts">
import { ref, computed } from 'vue';
import { CLIENTS, PLATFORMS } from '../../data/clients';

const props = withDefaults(defineProps<{ initialPlatform?: string }>(), { initialPlatform: 'all' });
const activePlatform = ref(props.initialPlatform);
const keyword = ref('');

const filtered = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  return CLIENTS.filter(c => {
    if (activePlatform.value !== 'all' && !c.platforms.includes(activePlatform.value as any)) return false;
    if (kw) {
      const hay = `${c.name} ${c.aliases.join(' ')} ${c.core} ${c.protocols.join(' ')} ${c.summary}`.toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return true;
  });
});
</script>

<template>
  <div class="mn-cdir">
    <div class="mn-cdir-bar">
      <input v-model="keyword" type="search" placeholder="搜索客户端名称、内核（Mihomo/Xray/sing-box）或协议..." />
    </div>
    <div class="mn-cdir-tabs">
      <button type="button" :class="{ active: activePlatform === 'all' }" @click="activePlatform = 'all'">全部平台 ({{ CLIENTS.length }})</button>
      <button
        v-for="p in PLATFORMS"
        :key="p.id"
        type="button"
        :class="{ active: activePlatform === p.id }"
        @click="activePlatform = p.id"
      >
        {{ p.label }}
      </button>
    </div>

    <div class="mn-cdir-grid">
      <article v-for="c in filtered" :key="c.id" :id="c.slug" class="mn-card mn-cdir-card">
        <div class="mn-cdir-head">
          <div>
            <h3>{{ c.name }}</h3>
            <span class="mn-cdir-core">内核：{{ c.core }} · {{ c.priceModel }}</span>
          </div>
          <span
            class="mn-badge"
            :class="c.maintenanceStatus === 'active' ? 'mn-badge-emerald' : 'mn-badge-amber'"
          >
            {{ c.maintenanceStatus === 'active' ? '活跃维护' : c.maintenanceStatus === 'caution' ? '核实状态' : '维护有限' }}
          </span>
        </div>
        <p class="mn-cdir-desc">{{ c.summary }}</p>
        <div class="mn-cdir-meta">
          <div><strong>支持平台：</strong>{{ c.platforms.join(' / ') }}</div>
          <div><strong>支持协议：</strong>{{ c.protocols.join('、') }}</div>
          <div><strong>订阅格式：</strong>{{ c.subscriptionFormats.join(' / ') }}</div>
          <div><strong>维护说明：</strong>{{ c.maintenanceNote }}</div>
        </div>
        <div class="mn-cdir-foot">
          <a :href="c.officialUrl" target="_blank" rel="noopener noreferrer" class="mn-btn mn-btn-outline" style="padding: 6px 12px; font-size: 12.5px">
            官方项目 / 下载源 ({{ c.officialSource }}) →
          </a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.mn-cdir-bar input {
  width: 100%;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid var(--mn-border);
  background: var(--mn-surface);
  color: var(--mn-text);
  margin-bottom: 12px;
}
.mn-cdir-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}
.mn-cdir-tabs button {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--mn-border);
  background: var(--mn-bg);
  color: var(--mn-text-muted);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.mn-cdir-tabs button.active {
  background: var(--mn-primary);
  border-color: var(--mn-primary);
  color: #fff;
}
.mn-cdir-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.mn-cdir-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mn-cdir-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}
.mn-cdir-head h3 {
  margin: 0 !important;
  font-size: 17px !important;
  border: none !important;
  padding: 0 !important;
}
.mn-cdir-core {
  font-size: 12px;
  color: var(--mn-cyan);
  font-weight: 600;
}
.mn-cdir-desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--mn-text-muted);
}
.mn-cdir-meta {
  font-size: 12.5px;
  line-height: 1.65;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--mn-bg);
  color: var(--mn-text);
  flex: 1;
}
@media (max-width: 820px) {
  .mn-cdir-grid {
    grid-template-columns: 1fr;
  }
}
</style>
