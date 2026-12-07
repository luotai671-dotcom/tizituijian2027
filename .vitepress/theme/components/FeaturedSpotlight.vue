<script setup lang="ts">
import { ref } from 'vue'
import services from '../../../src/data/services.json'
import { SITE_CONFIG } from '../../../src/data/site'

const featured = services[0]
const copied = ref(false)

function copyPromo() {
  if (typeof navigator !== 'undefined' && featured.promoCode) {
    navigator.clipboard?.writeText(featured.promoCode)
  }
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}
</script>

<template>
  <div class="tz-spotlight">
    <div class="tz-sp-top">
      <div class="tz-sp-badges">
        <span class="tz-badge tz-badge-blue">编辑部严选 · Rank #1</span>
        <span class="tz-badge tz-badge-green">2027 年度主推</span>
        <span class="tz-badge tz-badge-slate">数据核实：{{ SITE_CONFIG.lastUpdated }}</span>
      </div>
      <h2 class="tz-sp-title">{{ featured.name }}：8 元/月低门槛切入 IEPL+内网专线</h2>
      <p class="tz-sp-desc">
        {{ featured.summary }}
      </p>
      <div class="tz-sp-tags">
        <span class="tz-sp-pill">线路：{{ featured.lineType }}</span>
        <span class="tz-sp-pill">协议：{{ featured.protocol }}</span>
        <span class="tz-sp-pill">起步价：{{ featured.startingPrice }} {{ featured.priceUnit }}</span>
        <span class="tz-sp-pill">适用：新手入门 / AI 办公 / 备用容灾</span>
      </div>
    </div>

    <div class="tz-sp-actions">
      <button type="button" class="tz-promo-btn" @click="copyPromo">
        {{ copied ? '✓ 已复制优惠码：' + featured.promoCode : '一键复制优惠码：' + featured.promoCode }}
      </button>
      <div class="tz-sp-btns">
        <a
          :href="`/go.html?id=${featured.slug}`"
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          class="tz-cta-primary"
        >
          前往 {{ featured.name }} 官网 ↗
        </a>
        <a :href="`/brands/${featured.slug}`" class="tz-cta-secondary">
          查看万字深度评测 →
        </a>
      </div>
      <div class="tz-aff-micro">
        ※ {{ SITE_CONFIG.affiliateNotice }} 本站非品牌官方，不承诺退款、隐私、安全及服务质量。
      </div>
    </div>
  </div>
</template>

<style scoped>
.tz-spotlight {
  background: linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%);
  border: 1px solid var(--vp-c-divider);
  border-left: 4px solid #1e3a8a;
  border-radius: 14px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.dark .tz-spotlight {
  background: linear-gradient(135deg, #0f172a 0%, #172554 100%);
}
.tz-sp-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.6rem;
}
.tz-sp-title {
  margin: 0 0 0.5rem 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--vp-c-text-1);
}
.tz-sp-desc {
  margin: 0 0 0.8rem 0;
  font-size: 0.92rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}
.tz-sp-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.tz-sp-pill {
  padding: 0.22rem 0.65rem;
  border-radius: 9999px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}
.tz-sp-actions {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--vp-c-divider);
}
.tz-sp-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}
</style>
