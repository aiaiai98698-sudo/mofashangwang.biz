<script setup lang="ts">
import { ref } from 'vue';
import { PRIMARY_BRAND } from '../../data/brands';

const copied = ref(false);

function copyCode() {
  if (typeof navigator !== 'undefined' && navigator.clipboard && PRIMARY_BRAND.promoCode) {
    navigator.clipboard.writeText(PRIMARY_BRAND.promoCode).then(() => {
      copied.value = true;
      setTimeout(() => (copied.value = false), 2000);
    });
  }
}
</script>

<template>
  <section class="mn-section">
    <div class="mn-container">
      <div class="mn-gsy-box">
        <div class="mn-gsy-top">
          <div class="mn-gsy-brand">
            <img
              v-if="PRIMARY_BRAND.logo"
              :src="PRIMARY_BRAND.logo"
              alt="光速云品牌标识"
              width="56"
              height="56"
              class="mn-gsy-logo"
            />
            <div>
              <div class="mn-gsy-badges">
                <span class="mn-badge mn-badge-emerald">本站第一商业主推</span>
                <span class="mn-badge mn-badge-primary">2020年运营（资料记载）</span>
                <span class="mn-badge mn-badge-cyan">IEPL / IPLC 专线 · VLESS</span>
              </div>
              <h2 class="mn-gsy-title">光速云（GuangSuYun）综合型专线机场</h2>
            </div>
          </div>

          <div class="mn-gsy-promo">
            <span class="mn-promo-label">新人优惠码</span>
            <div class="mn-promo-row">
              <code class="mn-promo-code">{{ PRIMARY_BRAND.promoCode }}</code>
              <button type="button" class="mn-copy-btn" @click="copyCode">
                {{ copied ? '已复制' : '复制' }}
              </button>
            </div>
            <span class="mn-promo-tip">适用范围以服务商实际活动为准</span>
          </div>
        </div>

        <p class="mn-gsy-desc">
          资料记载自 2020 年运营，采用 IEPL 专线与企业级内网专线架构，同时提供自研客户端与 Clash / Shadowrocket 第三方订阅导入，兼顾新手一键上手与进阶用户自定义分流需求。套餐覆盖轻量年付、常规月付、一次性总流量包与定制专线。
        </p>

        <div class="mn-gsy-tiers">
          <div class="mn-tier">
            <span class="mn-tier-tag">年付入门 · 轻量版</span>
            <div class="mn-tier-price mn-num">¥99 <span>/ 年</span></div>
            <div class="mn-tier-meta">69GB/月（折合 ¥8.25/月）· 不打折 · 不限设备</div>
          </div>
          <div class="mn-tier mn-tier-focus">
            <span class="mn-tier-tag">月付主力 · 极速版</span>
            <div class="mn-tier-price mn-num">¥25 <span>/ 月</span></div>
            <div class="mn-tier-meta">168GB/月 · 1倍流量 · 半年9折/年付8折/两年75折/三年7折</div>
          </div>
          <div class="mn-tier">
            <span class="mn-tier-tag">一次性永久包 · 致敬斯诺克147</span>
            <div class="mn-tier-price mn-num">¥147 <span>/ 一次性</span></div>
            <div class="mn-tier-meta">247GB 总流量（非每月重置）· 不打折 · 不限设备</div>
          </div>
        </div>

        <div class="mn-gsy-footer">
          <div class="mn-gsy-actions">
            <a
              :href="PRIMARY_BRAND.affiliateUrl"
              target="_blank"
              rel="nofollow sponsored noopener"
              class="mn-btn mn-btn-emerald"
            >
              前往光速云注册（含推广链接）
            </a>
            <a href="/brands/guangsuyun.html" class="mn-btn mn-btn-primary">查看光速云完整评测</a>
            <a href="/pricing/" class="mn-btn mn-btn-outline">对比全部品牌套餐</a>
          </div>
          <div class="mn-disclosure">
            <strong>商业披露：</strong>光速云为本站第一商业主推品牌，页面含推广链接，通过链接注册可能为本站带来佣金。商业主推位置不代表独立实测性能排名第一，具体速度与 AI/流媒体可用性受节点与网络环境影响。
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mn-gsy-box {
  background: linear-gradient(135deg, rgba(79, 70, 229, 0.05) 0%, rgba(5, 150, 105, 0.05) 100%);
  border: 1.5px solid rgba(79, 70, 229, 0.32);
  border-radius: 18px;
  padding: 28px;
}
.mn-gsy-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 16px;
}
.mn-gsy-brand {
  display: flex;
  align-items: center;
  gap: 16px;
}
.mn-gsy-logo {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  object-fit: cover;
  border: 1px solid var(--mn-border);
  background: #fff;
}
.mn-gsy-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
}
.mn-gsy-title {
  margin: 0;
  font-size: 24px;
  font-weight: 800;
  color: var(--mn-text);
}
.mn-gsy-promo {
  background: var(--mn-surface);
  border: 1px solid var(--mn-border);
  border-radius: 12px;
  padding: 10px 14px;
  min-width: 190px;
}
.mn-promo-label {
  display: block;
  font-size: 11px;
  color: var(--mn-text-muted);
  margin-bottom: 4px;
}
.mn-promo-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.mn-promo-code {
  font-size: 18px;
  font-weight: 800;
  color: var(--mn-primary);
  letter-spacing: 0.08em;
}
.mn-copy-btn {
  padding: 3px 10px;
  font-size: 12px;
  font-weight: 600;
  border-radius: 6px;
  border: 1px solid var(--mn-border);
  background: var(--mn-bg);
  color: var(--mn-text);
  cursor: pointer;
}
.mn-promo-tip {
  display: block;
  font-size: 11px;
  color: var(--mn-text-muted);
  margin-top: 4px;
}
.mn-gsy-desc {
  margin: 0 0 20px;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--mn-text-muted);
}
.mn-gsy-tiers {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 22px;
}
.mn-tier {
  background: var(--mn-surface);
  border: 1px solid var(--mn-border);
  border-radius: 12px;
  padding: 16px;
}
.mn-tier-focus {
  border-color: var(--mn-primary);
  box-shadow: 0 6px 20px rgba(79, 70, 229, 0.08);
}
.mn-tier-tag {
  font-size: 12px;
  font-weight: 700;
  color: var(--mn-primary);
}
.mn-tier-price {
  font-size: 26px;
  font-weight: 800;
  color: var(--mn-text);
  margin: 6px 0;
  font-family: var(--vp-font-family-mono);
}
.mn-tier-price span {
  font-size: 13px;
  font-weight: 500;
  color: var(--mn-text-muted);
}
.mn-tier-meta {
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--mn-text-muted);
}
.mn-gsy-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 14px;
}
@media (max-width: 900px) {
  .mn-gsy-tiers {
    grid-template-columns: 1fr;
  }
}
</style>
