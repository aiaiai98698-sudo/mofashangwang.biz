<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { BRANDS } from '../../data/brands';
import { CLIENTS } from '../../data/clients';
import { KNOWLEDGE_NODES } from '../../data/knowledge-graph';

const isOpen = ref(false);
const query = ref('');
const loading = ref(false);
const pagefindReady = ref(false);
const results = ref<Array<{ title: string; url: string; excerpt: string; category: string }>>([]);
const inputRef = ref<HTMLInputElement | null>(null);

let pagefindApi: any = null;

function openModal() {
  isOpen.value = true;
  nextTick(() => inputRef.value?.focus());
}

function closeModal() {
  isOpen.value = false;
}

function onKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    isOpen.value ? closeModal() : openModal();
  } else if (e.key === 'Escape' && isOpen.value) {
    closeModal();
  }
}

function onCustomOpen() {
  openModal();
}

async function initPagefind() {
  if (typeof window === 'undefined' || pagefindApi) return;
  try {
    const pfUrl = '/pagefind/pagefind.js';
    pagefindApi = await import(/* @vite-ignore */ pfUrl);
    if (pagefindApi && pagefindApi.init) {
      await pagefindApi.init();
    }
    pagefindReady.value = true;
  } catch {
    // Dev mode fallback: instant local index across brands, clients & knowledge nodes
    pagefindReady.value = false;
  }
}

function runFallbackSearch(q: string) {
  const kw = q.trim().toLowerCase();
  if (!kw) return [];
  const hits: Array<{ title: string; url: string; excerpt: string; category: string }> = [];

  for (const b of BRANDS) {
    const hay = `${b.name} ${b.slug} ${b.basicSummary} ${b.lineTypes.join(' ')} ${b.protocols.join(' ')} ${b.promoCode || ''}`.toLowerCase();
    if (hay.includes(kw)) {
      hits.push({
        title: `${b.name} — ${b.badge}`,
        url: `/brands/${b.slug}.html`,
        excerpt: `${b.entryHint} · ${b.lineTypes.join(' / ')} · ${b.clientPolicy}`,
        category: '品牌库'
      });
    }
  }
  for (const c of CLIENTS) {
    const hay = `${c.name} ${c.aliases.join(' ')} ${c.core} ${c.platforms.join(' ')} ${c.summary}`.toLowerCase();
    if (hay.includes(kw)) {
      hits.push({
        title: `${c.name}（${c.core}）`,
        url: `/clients/#${c.slug}`,
        excerpt: c.summary,
        category: '客户端'
      });
    }
  }
  for (const k of KNOWLEDGE_NODES) {
    const hay = `${k.label} ${k.description} ${k.tags.join(' ')}`.toLowerCase();
    if (hay.includes(kw)) {
      hits.push({
        title: k.label,
        url: k.link,
        excerpt: k.description,
        category: '知识图谱'
      });
    }
  }
  return hits.slice(0, 15);
}

let timer: any = null;
async function handleInput() {
  clearTimeout(timer);
  const q = query.value.trim();
  if (!q) {
    results.value = [];
    return;
  }
  timer = setTimeout(async () => {
    loading.value = true;
    await initPagefind();
    if (pagefindApi && pagefindApi.search) {
      try {
        const search = await pagefindApi.search(q);
        const sliced = search.results.slice(0, 15);
        const loaded = await Promise.all(sliced.map((r: any) => r.data()));
        results.value = loaded.map((item: any) => ({
          title: item.meta?.title || item.url,
          url: item.url,
          excerpt: item.excerpt || '',
          category: item.url.startsWith('/brands/')
            ? '品牌库'
            : item.url.startsWith('/clients/')
            ? '客户端'
            : item.url.startsWith('/network/')
            ? '网络百科'
            : item.url.startsWith('/pricing/')
            ? '价格数据'
            : '知识文档'
        }));
      } catch {
        results.value = runFallbackSearch(q);
      }
    } else {
      results.value = runFallbackSearch(q);
    }
    loading.value = false;
  }, 160);
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('mn-open-search', onCustomOpen);
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('mn-open-search', onCustomOpen);
});
</script>

<template>
  <button class="mn-search-trigger" type="button" @click="openModal" aria-label="站内全文搜索">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
    <span class="mn-search-label">搜索知识 / 品牌 / 客户端</span>
    <kbd>Ctrl K</kbd>
  </button>

  <Teleport to="body">
    <div v-if="isOpen" class="mn-search-backdrop" @click.self="closeModal" role="dialog" aria-modal="true" aria-label="全站搜索">
      <div class="mn-search-modal">
        <div class="mn-search-top">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2.2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref="inputRef"
            v-model="query"
            type="search"
            placeholder="搜索：光速云、Clash Verge Rev、IEPL、年付套餐、ChatGPT、节点超时..."
            @input="handleInput"
          />
          <button class="mn-search-close" type="button" @click="closeModal">ESC</button>
        </div>

        <div class="mn-search-body">
          <div v-if="!query.trim()" class="mn-search-hints">
            <div class="mn-hint-title">热门检索入口</div>
            <div class="mn-hint-chips">
              <button type="button" @click="query = '光速云'; handleInput()">光速云</button>
              <button type="button" @click="query = 'Clash Verge Rev'; handleInput()">Clash Verge Rev</button>
              <button type="button" @click="query = 'IEPL'; handleInput()">IEPL 专线</button>
              <button type="button" @click="query = 'VLESS'; handleInput()">VLESS 协议</button>
              <button type="button" @click="query = '不限时'; handleInput()">不限时套餐</button>
              <button type="button" @click="query = 'Shadowrocket'; handleInput()">Shadowrocket</button>
            </div>
          </div>

          <div v-else-if="loading" class="mn-search-empty">正在检索知识库...</div>
          <div v-else-if="results.length === 0" class="mn-search-empty">
            未找到与“{{ query }}”匹配的页面，请尝试更简短的关键词（如品牌名、协议名或客户端名）。
          </div>
          <ul v-else class="mn-search-list">
            <li v-for="item in results" :key="item.url">
              <a :href="item.url" @click="closeModal">
                <div class="mn-res-head">
                  <span class="mn-res-cat">{{ item.category }}</span>
                  <span class="mn-res-title">{{ item.title }}</span>
                </div>
                <p class="mn-res-excerpt" v-html="item.excerpt"></p>
              </a>
            </li>
          </ul>
        </div>

        <div class="mn-search-foot">
          <span>搜索引擎：{{ pagefindReady ? 'Pagefind 本地静态全文索引' : '本地实体即时索引（构建后自动启用 Pagefind 全文检索）' }}</span>
          <a href="/sitemap/" @click="closeModal">站点地图 →</a>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.mn-search-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 12px;
  margin-left: 12px;
  border-radius: 9px;
  border: 1px solid var(--mn-border);
  background: var(--mn-bg);
  color: var(--mn-text-muted);
  font-size: 13px;
  cursor: pointer;
  transition: border-color 0.16s ease, color 0.16s ease;
}
.mn-search-trigger:hover {
  border-color: var(--mn-primary);
  color: var(--mn-text);
}
.mn-search-trigger kbd {
  font-size: 11px;
  padding: 2px 5px;
  border-radius: 5px;
  border: 1px solid var(--mn-border);
  background: var(--mn-surface);
  font-family: var(--vp-font-family-mono);
}
@media (max-width: 960px) {
  .mn-search-label,
  .mn-search-trigger kbd {
    display: none;
  }
}
.mn-search-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(11, 18, 32, 0.65);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 72px 16px 24px;
}
.mn-search-modal {
  width: 100%;
  max-width: 660px;
  background: var(--mn-surface);
  border: 1px solid var(--mn-border);
  border-radius: 16px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25);
  overflow: hidden;
}
.mn-search-top {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--mn-border);
}
.mn-search-top input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 15px;
  color: var(--mn-text);
}
.mn-search-close {
  font-size: 11px;
  padding: 3px 7px;
  border-radius: 6px;
  border: 1px solid var(--mn-border);
  background: var(--mn-bg);
  color: var(--mn-text-muted);
  cursor: pointer;
}
.mn-search-body {
  max-height: 420px;
  overflow-y: auto;
  padding: 16px 18px;
}
.mn-hint-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--mn-text-muted);
  margin-bottom: 10px;
}
.mn-hint-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.mn-hint-chips button {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--mn-border);
  background: var(--mn-bg);
  color: var(--mn-text);
  font-size: 13px;
  cursor: pointer;
}
.mn-hint-chips button:hover {
  border-color: var(--mn-primary);
  color: var(--mn-primary);
}
.mn-search-empty {
  text-align: center;
  padding: 28px 12px;
  color: var(--mn-text-muted);
  font-size: 14px;
}
.mn-search-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mn-search-list li a {
  display: block;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--mn-border);
  text-decoration: none;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}
.mn-search-list li a:hover {
  border-color: var(--mn-primary);
  background: var(--mn-bg);
}
.mn-res-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}
.mn-res-cat {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 6px;
  background: rgba(79, 70, 229, 0.12);
  color: #4f46e5;
}
.mn-res-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--mn-text);
}
.mn-res-excerpt {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--mn-text-muted);
}
.mn-search-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 18px;
  border-top: 1px solid var(--mn-border);
  background: var(--mn-bg);
  font-size: 12px;
  color: var(--mn-text-muted);
}
.mn-search-foot a {
  color: var(--mn-primary);
  font-weight: 600;
  text-decoration: none;
}
</style>
