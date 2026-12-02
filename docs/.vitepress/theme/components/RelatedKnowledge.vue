<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vitepress';
import { getRelatedForPath } from '../../data/content-graph';

const route = useRoute();
const config = computed(() => getRelatedForPath(route.path));
</script>

<template>
  <aside v-if="config && (config.parent || config.related.length)" class="mn-related-box" aria-label="相关知识与专题延伸">
    <div class="mn-related-head">
      <div>
        <span class="mn-related-eyebrow">KNOWLEDGE GRAPH · 语义关联与延伸阅读</span>
        <h2>继续探索相关专题与实战教程</h2>
      </div>
      <a v-if="config.parent" :href="config.parent.url" class="mn-parent-pill">
        ↑ 返回 {{ config.parent.title }}
      </a>
    </div>

    <div class="mn-related-grid">
      <a v-for="item in config.related" :key="item.url" :href="item.url" class="mn-related-card">
        <span class="mn-rel-reason">{{ item.reason }}</span>
        <strong>{{ item.title }}</strong>
        <span class="mn-rel-go">阅读详情 →</span>
      </a>
    </div>
  </aside>
</template>

<style scoped>
.mn-related-box {
  margin-top: 40px;
  padding: 22px;
  border-radius: 14px;
  border: 1px solid var(--mn-border);
  background: var(--mn-bg);
}
.mn-related-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.mn-related-eyebrow {
  display: block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--mn-primary);
  margin-bottom: 4px;
}
.mn-related-head h2 {
  margin: 0 !important;
  border: none !important;
  padding: 0 !important;
  font-size: 17px !important;
  font-weight: 800;
  color: var(--mn-text);
}
.mn-parent-pill {
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--mn-border);
  background: var(--mn-surface);
  color: var(--mn-primary);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
}
.mn-parent-pill:hover {
  border-color: var(--mn-primary);
}
.mn-related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 12px;
}
.mn-related-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px;
  border-radius: 10px;
  border: 1px solid var(--mn-border);
  background: var(--mn-surface);
  text-decoration: none;
  transition: border-color 0.16s ease, transform 0.16s ease;
}
.mn-related-card:hover {
  border-color: var(--mn-primary);
  transform: translateY(-1px);
}
.mn-rel-reason {
  font-size: 11px;
  font-weight: 700;
  color: var(--mn-cyan);
}
.mn-related-card strong {
  font-size: 13.5px;
  line-height: 1.45;
  color: var(--mn-text);
  flex: 1;
}
.mn-rel-go {
  font-size: 12px;
  font-weight: 600;
  color: var(--mn-primary);
}
</style>
