<script setup lang="ts">
import { computed } from 'vue';
import DefaultTheme from 'vitepress/theme';
import { useRoute, useData } from 'vitepress';
import PagefindSearch from './components/PagefindSearch.vue';
import RelatedKnowledge from './components/RelatedKnowledge.vue';
import { SITE_META } from '../data/site-meta';

const { Layout } = DefaultTheme;
const route = useRoute();
const { frontmatter } = useData();

const SECTION_LABELS: Record<string, string> = {
  start: '入门指南',
  clients: '客户端知识库',
  network: '网络技术百科',
  recommend: '机场推荐',
  brands: '品牌数据库',
  pricing: '价格与套餐',
  scenarios: '使用场景',
  lab: '网络实验室',
  troubleshooting: '故障诊断',
  security: '风险与安全',
  tools: '消费决策工具',
  articles: '实战与长尾文章',
  compare: '品牌横向比较',
  sitemap: '网站地图',
  about: '关于本站'
};

const breadcrumbs = computed(() => {
  const path = route.path || '/';
  if (path === '/' || path === '/index.html') return [];
  const segs = path.replace(/^\/|\/$/g, '').split('/');
  const items: Array<{ label: string; link: string }> = [{ label: '首页', link: '/' }];
  if (segs[0] && SECTION_LABELS[segs[0]]) {
    items.push({ label: SECTION_LABELS[segs[0]], link: `/${segs[0]}/` });
  }
  if (segs.length > 1 && segs[1] && segs[1] !== 'index.html') {
    items.push({ label: frontmatter.value.title || segs[1].replace(/\.html$/, ''), link: path });
  }
  return items;
});
</script>

<template>
  <Layout>
    <template #nav-bar-content-before>
      <PagefindSearch />
    </template>

    <template #doc-before>
      <nav v-if="breadcrumbs.length" class="mn-breadcrumb" aria-label="面包屑导航" data-pagefind-ignore>
        <template v-for="(item, idx) in breadcrumbs" :key="item.link">
          <a v-if="idx < breadcrumbs.length - 1" :href="item.link">{{ item.label }}</a>
          <span v-else>{{ item.label }}</span>
          <span v-if="idx < breadcrumbs.length - 1">/</span>
        </template>
      </nav>
    </template>

    <template #doc-after>
      <RelatedKnowledge />
    </template>

    <template #aside-outline-after>
      <div class="mn-aside-card" data-pagefind-ignore>
        <span class="mn-badge mn-badge-emerald" style="margin-bottom: 8px">主推商业资源</span>
        <h4>光速云（2020年运营）</h4>
        <p>年付 ¥99（69GB/月）· 月付 ¥25（168GB/月）· 一次性 ¥147（247GB总量）· 优惠码 <code>AMM</code></p>
        <a
          :href="SITE_META.primaryBrand.affiliateUrl"
          target="_blank"
          rel="nofollow sponsored noopener"
          class="mn-btn mn-btn-emerald"
          style="width: 100%; padding: 8px 12px; font-size: 12.5px"
        >
          前往光速云注册
        </a>
        <p style="margin-top: 8px; margin-bottom: 0; font-size: 11px">
          含推广链接，通过链接注册可能为本站带来佣金。
        </p>
      </div>
    </template>
  </Layout>
</template>
