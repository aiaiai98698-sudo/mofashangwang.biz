<script setup lang="ts">
import { ref, computed } from 'vue';
import { KNOWLEDGE_NODES, KNOWLEDGE_EDGES, type KnowledgeNode } from '../../data/knowledge-graph';

const activeId = ref<string>('kg-airport');
const activeNode = computed<KnowledgeNode>(
  () => KNOWLEDGE_NODES.find(n => n.id === activeId.value) || KNOWLEDGE_NODES[0]
);

const nodeMap = computed(() => {
  const m = new Map<string, KnowledgeNode>();
  for (const n of KNOWLEDGE_NODES) m.set(n.id, n);
  return m;
});

function isRelated(id: string) {
  return id === activeId.value || activeNode.value.relatedIds.includes(id);
}

function isEdgeActive(from: string, to: string) {
  return from === activeId.value || to === activeId.value;
}

function openSearch() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('mn-open-search'));
  }
}

function goToNode(link: string) {
  if (typeof window !== 'undefined') {
    window.location.href = link;
  }
}
</script>

<template>
  <section class="mn-hero">
    <div class="mn-container mn-hero-grid">
      <div class="mn-hero-copy">
        <div class="mn-eyebrow">MAGICNET ATLAS · 魔法网络知识图谱</div>
        <h1 class="mn-hero-title">魔法上网，从网络入门到专业选型</h1>
        <p class="mn-hero-sub">
          探索网络代理、VPN、机场推荐、客户端、线路协议及专业网络服务知识，找到适合自己设备、预算与使用场景的解决方案。
        </p>

        <div class="mn-hero-actions">
          <a href="/start/" class="mn-btn mn-btn-primary">开始学习</a>
          <a href="/recommend/" class="mn-btn mn-btn-emerald">查看机场推荐</a>
          <button type="button" class="mn-btn mn-btn-outline" @click="openSearch">搜索网络知识</button>
        </div>

        <div class="mn-hero-stats">
          <div class="mn-stat-item">
            <span class="mn-stat-num mn-num">33</span>
            <span class="mn-stat-label">收录机场品牌档案</span>
          </div>
          <div class="mn-stat-item">
            <span class="mn-stat-num mn-num">6</span>
            <span class="mn-stat-label">操作系统客户端库</span>
          </div>
          <div class="mn-stat-item">
            <span class="mn-stat-num mn-num">9</span>
            <span class="mn-stat-label">知识图谱核心节点</span>
          </div>
          <div class="mn-stat-item">
            <span class="mn-stat-num mn-num">18</span>
            <span class="mn-stat-label">实测测速截图证据</span>
          </div>
        </div>
      </div>

      <div class="mn-hero-graph-card">
        <div class="mn-graph-topbar">
          <span class="mn-status-dot mn-dot-operational"></span>
          <span>INTERACTIVE KNOWLEDGE GRAPH · 点击节点进入专题</span>
        </div>

        <svg class="mn-graph-svg" viewBox="0 0 580 430" role="img" aria-label="魔法上网交互式网络知识图谱">
          <defs>
            <pattern id="mn-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(99,102,241,0.12)" stroke-width="1" />
            </pattern>
          </defs>
          <rect width="580" height="430" fill="url(#mn-grid)" rx="12" />

          <!-- Edges -->
          <g v-for="(edge, idx) in KNOWLEDGE_EDGES" :key="idx">
            <line
              v-if="nodeMap.get(edge.from) && nodeMap.get(edge.to)"
              :x1="nodeMap.get(edge.from)!.x"
              :y1="nodeMap.get(edge.from)!.y"
              :x2="nodeMap.get(edge.to)!.x"
              :y2="nodeMap.get(edge.to)!.y"
              :stroke="isEdgeActive(edge.from, edge.to) ? '#6366f1' : '#334155'"
              :stroke-width="isEdgeActive(edge.from, edge.to) ? 2.4 : 1.3"
              :stroke-dasharray="isEdgeActive(edge.from, edge.to) ? 'none' : '4 4'"
              :opacity="isEdgeActive(edge.from, edge.to) ? 0.95 : 0.45"
            />
          </g>

          <!-- Nodes (use semantic interactive <g> inside SVG so VitePress HTMLAnchorElement prefetcher never reads undefined pathname on SVGAElement) -->
          <g
            v-for="node in KNOWLEDGE_NODES"
            :key="node.id"
            class="mn-svg-node"
            role="link"
            tabindex="0"
            :aria-label="`${node.label}：${node.description}`"
            :transform="`translate(${node.x}, ${node.y})`"
            @mouseenter="activeId = node.id"
            @focus="activeId = node.id"
            @click="goToNode(node.link)"
            @keydown.enter.prevent="goToNode(node.link)"
          >
            <circle
              v-if="node.id === activeId"
              r="34"
              :fill="node.color"
              opacity="0.18"
              class="mn-pulse-ring"
            />
            <circle
              r="24"
              :fill="node.id === activeId ? node.color : '#111b2e'"
              :stroke="isRelated(node.id) ? node.color : '#334155'"
              :stroke-width="node.id === activeId ? 2.8 : 1.8"
            />
            <circle r="5" :fill="node.id === activeId ? '#ffffff' : node.color" />
            <text
              y="40"
              text-anchor="middle"
              :fill="isRelated(node.id) ? '#f8fafc' : '#94a3b8'"
              font-size="12.5"
              font-weight="700"
            >
              {{ node.shortLabel }}
            </text>
          </g>
        </svg>

        <!-- Crawlable HTML quick-links for all 9 Knowledge Graph nodes -->
        <nav class="mn-graph-quicklinks" aria-label="知识图谱节点快捷入口">
          <a
            v-for="node in KNOWLEDGE_NODES"
            :key="node.id"
            :href="node.link"
            :class="{ active: node.id === activeId }"
            @mouseenter="activeId = node.id"
          >
            {{ node.shortLabel }}
          </a>
        </nav>

        <div class="mn-graph-inspector">
          <div class="mn-inspector-head">
            <strong>{{ activeNode.label }}</strong>
            <a :href="activeNode.link" class="mn-inspector-link">进入专题 →</a>
          </div>
          <p>{{ activeNode.description }}</p>
          <div class="mn-inspector-tags">
            <span v-for="t in activeNode.tags" :key="t">{{ t }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mn-hero {
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  border-bottom: 1px solid var(--mn-border);
  padding: 52px 0 56px;
}
.dark .mn-hero {
  background: linear-gradient(180deg, #0b1220 0%, #0f172a 100%);
}
.mn-hero-grid {
  display: grid;
  grid-template-columns: 1.02fr 1.08fr;
  gap: 36px;
  align-items: center;
}
.mn-hero-title {
  font-size: 42px;
  line-height: 1.18;
  font-weight: 800;
  color: var(--mn-text);
  margin: 0 0 18px;
  letter-spacing: -0.02em;
}
.mn-hero-sub {
  font-size: 16px;
  line-height: 1.75;
  color: var(--mn-text-muted);
  margin: 0 0 26px;
}
.mn-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 32px;
}
.mn-hero-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  padding-top: 22px;
  border-top: 1px solid var(--mn-border);
}
.mn-stat-num {
  display: block;
  font-size: 24px;
  font-weight: 800;
  color: var(--mn-primary);
  font-family: var(--vp-font-family-mono);
}
.mn-stat-label {
  font-size: 12px;
  color: var(--mn-text-muted);
}
.mn-hero-graph-card {
  background: #0b1220;
  border: 1px solid #1e293b;
  border-radius: 16px;
  padding: 16px;
  color: #f8fafc;
  box-shadow: 0 18px 44px rgba(11, 18, 32, 0.18);
}
.mn-graph-topbar {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #94a3b8;
  margin-bottom: 10px;
}
.mn-graph-svg {
  width: 100%;
  height: auto;
  display: block;
}
.mn-svg-node {
  cursor: pointer;
}
.mn-pulse-ring {
  animation: mnPulse 2.4s ease-in-out infinite;
}
@keyframes mnPulse {
  0%, 100% { opacity: 0.16; }
  50% { opacity: 0.34; }
}
.mn-graph-inspector {
  margin-top: 10px;
  padding: 12px 14px;
  border-radius: 10px;
  background: #111b2e;
  border: 1px solid #1e293b;
}
.mn-graph-quicklinks {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}
.mn-graph-quicklinks a {
  font-size: 11.5px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid #1e293b;
  background: #111b2e;
  color: #cbd5e1;
  text-decoration: none;
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
}
.mn-graph-quicklinks a:hover,
.mn-graph-quicklinks a.active {
  border-color: #6366f1;
  background: rgba(79, 70, 229, 0.25);
  color: #ffffff;
}
.mn-inspector-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}
.mn-inspector-head strong {
  font-size: 15px;
  color: #f8fafc;
}
.mn-inspector-link {
  font-size: 13px;
  font-weight: 600;
  color: #38bdf8;
  text-decoration: none;
}
.mn-graph-inspector p {
  margin: 0 0 8px;
  font-size: 13px;
  line-height: 1.55;
  color: #cbd5e1;
}
.mn-inspector-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.mn-inspector-tags span {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 6px;
  background: rgba(99, 102, 241, 0.18);
  color: #c7d2fe;
}
@media (max-width: 980px) {
  .mn-hero-grid {
    grid-template-columns: 1fr;
  }
  .mn-hero-title {
    font-size: 32px;
  }
  .mn-hero-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
