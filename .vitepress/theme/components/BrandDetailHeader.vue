<script setup lang="ts">
import { ref, computed } from 'vue'
import services from '../../../src/data/services.json'
import { AFFILIATE_LINKS } from '../../../src/data/affiliates'
import { SITE_CONFIG } from '../../../src/data/site'

const props = defineProps<{
  slug: string
}>()

const brand = computed(() => services.find((s) => s.slug === props.slug))
const copied = ref(false)

function copyCode() {
  if (!brand.value?.promoCode || typeof navigator === 'undefined') return
  navigator.clipboard?.writeText(brand.value.promoCode)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1800)
}
</script>

<template>
  <div v-if="brand" class="tz-brand-header tz-card">
    <div class="tz-bh-top">
      <div>
        <div class="tz-bh-badges">
          <span class="tz-badge" :class="brand.isFeatured ? 'tz-badge-blue' : 'tz-badge-green'">
            2027 榜单第 #{{ brand.rank }} 名 · {{ brand.tier }}
          </span>
          <span class="tz-badge tz-badge-amber">{{ brand.dataStatus }}</span>
        </div>
        <p class="tz-bh-summary">{{ brand.summary }}</p>
      </div>
      <div class="tz-bh-cta">
        <a
          :href="`/go.html?id=${brand.slug}`"
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          class="tz-cta-primary"
        >
          前往 {{ brand.name }} 官网 ↗
        </a>
        <button v-if="brand.promoCode" type="button" class="tz-promo-btn" @click="copyCode">
          {{ copied ? '已复制优惠码!' : `复制优惠码：${brand.promoCode}` }}
        </button>
        <div class="tz-bh-aff-note">
          {{ SITE_CONFIG.affiliateNotice }}<br />
          非品牌官方，不承诺退款/隐私/安全及服务质量。
        </div>
      </div>
    </div>

    <div class="tz-bh-specs">
      <div class="tz-spec-item">
        <span class="tz-spec-k">起步价格</span>
        <strong class="tz-spec-v">{{ brand.startingPrice }} {{ brand.priceUnit }}</strong>
      </div>
      <div class="tz-spec-item">
        <span class="tz-spec-k">传输线路</span>
        <strong class="tz-spec-v">{{ brand.lineType }}</strong>
      </div>
      <div class="tz-spec-item">
        <span class="tz-spec-k">主力协议</span>
        <strong class="tz-spec-v">{{ brand.protocol }}</strong>
      </div>
      <div class="tz-spec-item">
        <span class="tz-spec-k">价格档位</span>
        <strong class="tz-spec-v">{{ brand.priceTier }}</strong>
      </div>
    </div>

    <div class="tz-bh-provenance">
      <div>
        <strong>已核实字段：</strong>{{ brand.verifiedFields.join('、') }}
      </div>
      <div>
        <strong>待实测/待补充：</strong>{{ brand.pendingFields.join('、') }}（绝不虚构未实测数据）
      </div>
    </div>
  </div>
</template>

<style scoped>
.tz-brand-header {
  margin: 1rem 0 1.5rem 0;
  background: var(--vp-c-bg-alt);
}
.tz-bh-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  align-items: flex-start;
}
.tz-bh-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.65rem;
}
.tz-bh-summary {
  margin: 0;
  max-width: 620px;
  font-size: 0.92rem;
  color: var(--vp-c-text-2);
  line-height: 1.6;
}
.tz-bh-cta {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 210px;
}
.tz-bh-specs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 0.75rem;
  margin-top: 1.15rem;
  padding-top: 1rem;
  border-top: 1px solid var(--vp-c-divider);
}
.tz-spec-item {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 0.6rem 0.75rem;
}
.tz-spec-k {
  display: block;
  font-size: 0.75rem;
  color: var(--vp-c-text-3);
}
.tz-spec-v {
  font-size: 0.95rem;
  color: var(--vp-c-text-1);
}
.tz-bh-provenance {
  margin-top: 0.9rem;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
</style>
