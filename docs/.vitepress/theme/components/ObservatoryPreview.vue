<script setup lang="ts">
import { ref, computed } from 'vue';
import { BRANDS, type BrandEntity } from '../../data/brands';

const brandsWithTextSpeed = computed(() => BRANDS.filter(b => b.speedtestText.length > 0));
const selectedSlug = ref('guangsuyun');

const activeBrand = computed<BrandEntity>(
  () => brandsWithTextSpeed.value.find(b => b.slug === selectedSlug.value) || brandsWithTextSpeed.value[0]
);

const maxMbps = computed(() => {
  const vals = activeBrand.value.speedtestText.map(s => s.downloadMbps);
  return Math.max(600, ...vals);
});

const services = ['ChatGPT', 'Claude', 'Gemini', 'Netflix', 'Disney+', 'YouTube', 'HBO Max', 'TikTok', 'Spotify'];

function getServiceStatus(brand: BrandEntity, svc: string): 'supported' | 'partial' | 'unknown' {
  if (brand.aiStreaming.supported.some(s => s.toLowerCase() === svc.toLowerCase())) return 'supported';
  if (brand.aiStreaming.nodeDependent.some(s => s.toLowerCase() === svc.toLowerCase())) return 'partial';
  return 'unknown';
}
</script>

<template>
  <section class="mn-section mn-section-lab">
    <div class="mn-container">
      <div class="mn-section-header">
        <div>
          <div class="mn-eyebrow">NETWORK OBSERVATORY · 网络实验室</div>
          <h2 class="mn-section-title">性能监控报告 · 服务可用性矩阵 · 线路拓扑观测</h2>
          <p class="mn-section-sub">
            深海军蓝网络观测面板统一呈现历史文字测速记录、AI 与流媒体可用性及 IEPL/IPLC 传输拓扑。所有数据均标注来源与日期，不伪装实时监控。
          </p>
        </div>
        <a href="/lab/" class="mn-btn mn-btn-ghost-dark">进入完整网络实验室 →</a>
      </div>

      <div class="mn-lab-selector">
        <span class="mn-sel-label">切换观测品牌：</span>
        <div class="mn-sel-pills">
          <button
            v-for="b in brandsWithTextSpeed.slice(0, 10)"
            :key="b.slug"
            type="button"
            class="mn-lab-pill"
            :class="{ active: b.slug === selectedSlug }"
            :style="b.slug === selectedSlug ? { borderColor: b.accentColor, background: `${b.accentColor}26` } : {}"
            @click="selectedSlug = b.slug"
          >
            {{ b.name }}
          </button>
        </div>
      </div>

      <div class="mn-obs-grid">
        <!-- 1. Performance Monitoring Report -->
        <div class="mn-obs-panel">
          <div class="mn-obs-head">
            <div>
              <span class="mn-obs-kicker">PERFORMANCE MONITORING REPORT</span>
              <h3>{{ activeBrand.name }} · 历史测速资料</h3>
            </div>
            <span class="mn-obs-tag" :style="{ borderColor: activeBrand.accentColor, color: '#e2e8f0' }">
              Vendor / User Record · 2026-10-19
            </span>
          </div>

          <div class="mn-speed-bars">
            <div v-for="pt in activeBrand.speedtestText" :key="pt.region" class="mn-bar-row">
              <div class="mn-bar-meta">
                <span class="mn-region">{{ pt.region }}</span>
                <span class="mn-metrics mn-num">
                  RTT <strong>{{ pt.latencyMs }}ms</strong> · DL <strong>{{ pt.downloadMbps }} Mbps</strong>
                </span>
              </div>
              <div class="mn-bar-track">
                <div
                  class="mn-bar-fill"
                  :style="{
                    width: `${Math.min(100, Math.round((pt.downloadMbps / maxMbps) * 100))}%`,
                    background: activeBrand.accentColor
                  }"
                ></div>
              </div>
            </div>
          </div>

          <div class="mn-obs-note">
            来源：2026-10-19 用户提供文字记录（原文标注非晚高峰），不作为本站独立实测性能排名依据。
            <a :href="`/brands/${activeBrand.slug}.html`">查看原始截图与完整档案 →</a>
          </div>
        </div>

        <!-- 2. Service Availability Matrix -->
        <div class="mn-obs-panel">
          <div class="mn-obs-head">
            <div>
              <span class="mn-obs-kicker">SERVICE AVAILABILITY MATRIX</span>
              <h3>{{ activeBrand.name }} · AI 与流媒体可用性</h3>
            </div>
            <span class="mn-obs-tag">Recorded Status</span>
          </div>

          <div class="mn-matrix-grid">
            <div v-for="svc in services" :key="svc" class="mn-matrix-cell">
              <span
                class="mn-status-dot"
                :class="{
                  'mn-dot-operational': getServiceStatus(activeBrand, svc) === 'supported',
                  'mn-dot-partial': getServiceStatus(activeBrand, svc) === 'partial',
                  'mn-dot-unknown': getServiceStatus(activeBrand, svc) === 'unknown'
                }"
              ></span>
              <div>
                <div class="mn-svc-name">{{ svc }}</div>
                <div class="mn-svc-state">
                  {{
                    getServiceStatus(activeBrand, svc) === 'supported'
                      ? 'Operational (资料支持)'
                      : getServiceStatus(activeBrand, svc) === 'partial'
                      ? 'Partial (视节点而定)'
                      : 'Not Tested'
                  }}
                </div>
              </div>
            </div>
          </div>

          <div class="mn-obs-note">
            注：AI 与流媒体可用性受出口 IP 声誉、平台风控与节点地区策略影响，不承诺永久不变。
          </div>
        </div>
      </div>

      <!-- 3. Network Path Observatory -->
      <div class="mn-obs-panel" style="margin-top: 18px">
        <div class="mn-obs-head">
          <div>
            <span class="mn-obs-kicker">NETWORK PATH OBSERVATORY</span>
            <h3>{{ activeBrand.name }} · 线路拓扑与传输路径参考</h3>
          </div>
          <span class="mn-obs-tag">{{ activeBrand.lineTypes.join(' / ') }} · {{ activeBrand.protocols.join(' / ') }}</span>
        </div>

        <div class="mn-topo-flow">
          <div class="mn-topo-node">
            <span class="mn-topo-step">01 · CLIENT</span>
            <strong>用户终端设备</strong>
            <small>{{ activeBrand.clientPolicy }}</small>
          </div>
          <div class="mn-topo-arrow">
            <span>{{ activeBrand.protocols[0] || '加密隧道' }}</span>
            <div class="mn-line-thin"></div>
          </div>
          <div class="mn-topo-node">
            <span class="mn-topo-step">02 · INGRESS</span>
            <strong>国内 BGP 中转入口</strong>
            <small>三网优化接入 · 降低公网波动</small>
          </div>
          <div class="mn-topo-arrow">
            <span>{{ activeBrand.lineTypes[0] || '跨境专线' }}</span>
            <div class="mn-line-thick" :style="{ background: activeBrand.accentColor }"></div>
          </div>
          <div class="mn-topo-node">
            <span class="mn-topo-step">03 · EGRESS</span>
            <strong>海外落地节点</strong>
            <small>香港 / 台湾 / 新加坡 / 日本 / 美国等</small>
          </div>
          <div class="mn-topo-arrow">
            <span>出口路由</span>
            <div class="mn-line-thin"></div>
          </div>
          <div class="mn-topo-node">
            <span class="mn-topo-step">04 · TARGET</span>
            <strong>目标网络服务</strong>
            <small>AI 工具 / 流媒体 / 跨境办公</small>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mn-lab-selector {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}
.mn-sel-label {
  font-size: 13px;
  color: #94a3b8;
  font-weight: 600;
}
.mn-sel-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.mn-lab-pill {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid #1e293b;
  background: #111b2e;
  color: #cbd5e1;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.mn-lab-pill.active {
  color: #ffffff;
}
.mn-obs-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 18px;
}
.mn-obs-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 18px;
}
.mn-obs-kicker {
  display: block;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #38bdf8;
  margin-bottom: 4px;
}
.mn-obs-head h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  color: #f8fafc;
}
.mn-obs-tag {
  font-size: 11px;
  padding: 3px 9px;
  border-radius: 6px;
  border: 1px solid #334155;
  background: rgba(15, 23, 42, 0.7);
  color: #cbd5e1;
  font-family: var(--vp-font-family-mono);
}
.mn-speed-bars {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.mn-bar-meta {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 5px;
}
.mn-region {
  font-weight: 700;
  color: #f8fafc;
}
.mn-metrics {
  color: #94a3b8;
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
}
.mn-metrics strong {
  color: #f8fafc;
}
.mn-bar-track {
  height: 8px;
  border-radius: 999px;
  background: #1e293b;
  overflow: hidden;
}
.mn-bar-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.35s ease;
}
.mn-matrix-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.mn-matrix-cell {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px;
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.65);
  border: 1px solid #1e293b;
}
.mn-matrix-cell .mn-status-dot {
  margin-top: 5px;
  flex-shrink: 0;
}
.mn-svc-name {
  font-size: 13px;
  font-weight: 700;
  color: #f8fafc;
}
.mn-svc-state {
  font-size: 11px;
  color: #94a3b8;
  margin-top: 2px;
}
.mn-obs-note {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid #1e293b;
  font-size: 12px;
  color: #94a3b8;
}
.mn-obs-note a {
  color: #38bdf8;
  margin-left: 8px;
  text-decoration: none;
}
.mn-topo-flow {
  display: grid;
  grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr;
  align-items: center;
  gap: 10px;
}
.mn-topo-node {
  padding: 12px 14px;
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid #334155;
}
.mn-topo-step {
  display: block;
  font-size: 10px;
  font-weight: 700;
  color: #38bdf8;
  letter-spacing: 0.08em;
}
.mn-topo-node strong {
  display: block;
  font-size: 13.5px;
  color: #f8fafc;
  margin: 4px 0;
}
.mn-topo-node small {
  display: block;
  font-size: 11.5px;
  color: #94a3b8;
  line-height: 1.4;
}
.mn-topo-arrow {
  text-align: center;
  min-width: 72px;
}
.mn-topo-arrow span {
  display: block;
  font-size: 10.5px;
  color: #cbd5e1;
  margin-bottom: 5px;
}
.mn-line-thin {
  height: 2px;
  background: #475569;
  border-radius: 2px;
}
.mn-line-thick {
  height: 4px;
  border-radius: 2px;
  box-shadow: 0 0 10px rgba(99, 102, 241, 0.5);
}
@media (max-width: 960px) {
  .mn-obs-grid,
  .mn-topo-flow {
    grid-template-columns: 1fr;
  }
  .mn-matrix-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
