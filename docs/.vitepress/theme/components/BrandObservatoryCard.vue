<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug } from '../../data/brands';

const props = defineProps<{ slug: string }>();
const brand = computed(() => getBrandBySlug(props.slug));

const services = ['ChatGPT', 'Claude', 'Gemini', 'Netflix', 'Disney+', 'YouTube', 'HBO Max', 'TikTok', 'Spotify'];

function getSvcStatus(svc: string) {
  if (!brand.value) return 'unknown';
  if (brand.value.aiStreaming.supported.some(s => s.toLowerCase() === svc.toLowerCase())) return 'supported';
  if (brand.value.aiStreaming.nodeDependent.some(s => s.toLowerCase() === svc.toLowerCase())) return 'partial';
  return 'unknown';
}

const maxMbps = computed(() => {
  if (!brand.value || !brand.value.speedtestText.length) return 600;
  return Math.max(600, ...brand.value.speedtestText.map(s => s.downloadMbps));
});
</script>

<template>
  <div v-if="brand" class="mn-brand-obs">
    <!-- Infrastructure Service Snapshot -->
    <div class="mn-obs-panel" :style="{ borderTop: `3px solid ${brand.accentColor}` }">
      <div class="mn-snap-head">
        <div class="mn-snap-ident">
          <img v-if="brand.logo" :src="brand.logo" :alt="`${brand.name} 品牌图标`" width="48" height="48" class="mn-snap-logo" />
          <div v-else class="mn-snap-mono" :style="{ background: brand.accentColor }">{{ brand.name.slice(0, 2) }}</div>
          <div>
            <span class="mn-obs-kicker">INFRASTRUCTURE SERVICE SNAPSHOT</span>
            <h3>{{ brand.name }} · 品牌技术与服务概览</h3>
          </div>
        </div>
        <div class="mn-snap-actions">
          <a
            :href="brand.affiliateUrl"
            target="_blank"
            rel="nofollow sponsored noopener"
            class="mn-btn mn-btn-emerald"
            style="padding: 8px 14px; font-size: 13px"
          >
            {{ brand.archiveStatus === 'historical' ? '历史注册入口' : `前往 ${brand.name} 官网` }}
          </a>
        </div>
      </div>

      <div class="mn-snap-grid">
        <div class="mn-snap-cell">
          <span>商业位次 / 状态</span>
          <strong>#{{ brand.rank }} · {{ brand.badge }}</strong>
        </div>
        <div class="mn-snap-cell">
          <span>运营资料年份</span>
          <strong class="mn-num">{{ brand.sinceYear ? `${brand.sinceYear} 年` : '待核实' }}</strong>
        </div>
        <div class="mn-snap-cell">
          <span>线路与协议</span>
          <strong>{{ brand.lineTypes.join(' / ') }} · {{ brand.protocols.join(' / ') }}</strong>
        </div>
        <div class="mn-snap-cell">
          <span>优惠码参考</span>
          <strong class="mn-num">{{ brand.promoCode || '暂无记录' }}</strong>
        </div>
      </div>

      <div class="mn-obs-footnote">
        商业披露：含推广链接，通过链接注册可能为本站带来佣金。数据状态：{{ brand.archiveStatus === 'historical' ? 'Historical（历史档案，不默认当前有效）' : 'User Verified / Vendor Data' }} · 更新日期：{{ brand.updatedAt }}
      </div>
    </div>

    <!-- Performance Monitoring Report (2026-10-19 text record) -->
    <div v-if="brand.speedtestText.length > 0" class="mn-obs-panel" style="margin-top: 16px">
      <div class="mn-snap-head">
        <div>
          <span class="mn-obs-kicker">PERFORMANCE MONITORING REPORT</span>
          <h3>{{ brand.name }} · 历史测速文字记录（2026-10-19 非晚高峰）</h3>
        </div>
        <span class="mn-obs-pill">User Provided Text Record</span>
      </div>
      <div class="mn-bars">
        <div v-for="pt in brand.speedtestText" :key="pt.region" class="mn-bar-item">
          <div class="mn-bar-top">
            <span>{{ pt.region }}</span>
            <span class="mn-num">延迟 {{ pt.latencyMs }}ms · 下载 {{ pt.downloadMbps }} Mbps</span>
          </div>
          <div class="mn-bar-bg">
            <div
              class="mn-bar-val"
              :style="{ width: `${Math.min(100, Math.round((pt.downloadMbps / maxMbps) * 100))}%`, background: brand.accentColor }"
            ></div>
          </div>
        </div>
      </div>
      <div class="mn-obs-footnote">{{ brand.speedtestNote }}</div>
    </div>

    <!-- Service Availability Matrix -->
    <div v-if="brand.aiStreaming.supported.length > 0 || brand.aiStreaming.nodeDependent.length > 0" class="mn-obs-panel" style="margin-top: 16px">
      <div class="mn-snap-head">
        <div>
          <span class="mn-obs-kicker">SERVICE AVAILABILITY MATRIX</span>
          <h3>{{ brand.name }} · AI 与流媒体可用性矩阵</h3>
        </div>
        <span class="mn-obs-pill">Recorded Matrix</span>
      </div>
      <div class="mn-mat-grid">
        <div v-for="svc in services" :key="svc" class="mn-mat-cell">
          <span
            class="mn-status-dot"
            :class="{
              'mn-dot-operational': getSvcStatus(svc) === 'supported',
              'mn-dot-partial': getSvcStatus(svc) === 'partial',
              'mn-dot-unknown': getSvcStatus(svc) === 'unknown'
            }"
          ></span>
          <div>
            <strong>{{ svc }}</strong>
            <small>{{ getSvcStatus(svc) === 'supported' ? '资料支持' : getSvcStatus(svc) === 'partial' ? '视节点而定' : '未测试' }}</small>
          </div>
        </div>
      </div>
    </div>

    <!-- Measured Original PNG Evidence (2026-08-11) -->
    <div v-if="brand.measuredScreenshot" class="mn-obs-panel" style="margin-top: 16px">
      <div class="mn-snap-head">
        <div>
          <span class="mn-obs-kicker">MEASURED SCREENSHOT EVIDENCE · 原始只读证据</span>
          <h3>{{ brand.name }} · 节点测速原始截图（{{ brand.measuredScreenshot.testedAt.slice(0, 10) }}）</h3>
        </div>
        <span class="mn-obs-pill">dataStatus: measured · {{ brand.measuredScreenshot.protocolDisplayed }}</span>
      </div>
      <figure class="mn-evidence-fig">
        <img
          :src="brand.measuredScreenshot.image"
          :alt="`${brand.name} 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。`"
          loading="lazy"
        />
        <figcaption>{{ brand.measuredScreenshot.caption }}</figcaption>
      </figure>
    </div>
  </div>
</template>

<style scoped>
.mn-brand-obs {
  margin: 20px 0 28px;
}
.mn-obs-kicker {
  display: block;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #38bdf8;
  margin-bottom: 4px;
}
.mn-snap-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.mn-snap-head h3 {
  margin: 0 !important;
  font-size: 17px !important;
  color: #f8fafc !important;
  border: none !important;
  padding: 0 !important;
}
.mn-snap-ident {
  display: flex;
  align-items: center;
  gap: 12px;
}
.mn-snap-logo {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  object-fit: cover;
  background: #fff;
}
.mn-snap-mono {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  color: #fff;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.mn-snap-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}
.mn-snap-cell {
  background: rgba(15, 23, 42, 0.75);
  border: 1px solid #1e293b;
  border-radius: 10px;
  padding: 10px 12px;
}
.mn-snap-cell span {
  display: block;
  font-size: 11px;
  color: #94a3b8;
  margin-bottom: 4px;
}
.mn-snap-cell strong {
  font-size: 13px;
  color: #f8fafc;
}
.mn-obs-pill {
  font-size: 11px;
  padding: 3px 9px;
  border-radius: 6px;
  border: 1px solid #334155;
  color: #cbd5e1;
  font-family: var(--vp-font-family-mono);
}
.mn-obs-footnote {
  margin-top: 14px;
  padding-top: 10px;
  border-top: 1px solid #1e293b;
  font-size: 12px;
  color: #94a3b8;
}
.mn-bars {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mn-bar-top {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 4px;
  color: #e2e8f0;
}
.mn-bar-bg {
  height: 8px;
  border-radius: 999px;
  background: #1e293b;
  overflow: hidden;
}
.mn-bar-val {
  height: 100%;
  border-radius: 999px;
}
.mn-mat-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.mn-mat-cell {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 9px 10px;
  border-radius: 9px;
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid #1e293b;
}
.mn-mat-cell .mn-status-dot {
  margin-top: 5px;
  flex-shrink: 0;
}
.mn-mat-cell strong {
  display: block;
  font-size: 13px;
  color: #f8fafc;
}
.mn-mat-cell small {
  font-size: 11px;
  color: #94a3b8;
}
.mn-evidence-fig {
  margin: 0;
}
.mn-evidence-fig img {
  width: 100%;
  max-height: 680px;
  object-fit: contain;
  border-radius: 10px;
  border: 1px solid #334155;
  background: #020617;
}
.mn-evidence-fig figcaption {
  margin-top: 10px;
  font-size: 12px;
  line-height: 1.6;
  color: #94a3b8;
}
@media (max-width: 820px) {
  .mn-snap-grid,
  .mn-mat-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
