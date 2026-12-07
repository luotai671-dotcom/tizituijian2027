<script setup lang="ts">
import { ref, computed } from 'vue'
import services from '../../../src/data/services.json'
import { AFFILIATE_LINKS } from '../../../src/data/affiliates'
import { SITE_CONFIG } from '../../../src/data/site'

const props = withDefaults(
  defineProps<{
    limit?: number
    showFilters?: boolean
  }>(),
  {
    limit: 23,
    showFilters: true,
  }
)

const lineFilter = ref<string>('ALL')
const maxPriceFilter = ref<number>(100)
const onlyPromo = ref<boolean>(false)
const searchQuery = ref<string>('')
const copiedSlug = ref<string>('')

const filteredList = computed(() => {
  return services
    .filter((item) => {
      if (lineFilter.value !== 'ALL' && item.lineCategory !== lineFilter.value) return false
      if (item.startingPrice > maxPriceFilter.value) return false
      if (onlyPromo.value && !item.promoCode) return false
      if (searchQuery.value.trim()) {
        const q = searchQuery.value.trim().toLowerCase()
        const hay = `${item.name} ${item.lineType} ${item.protocol} ${item.promoCode} ${item.summary}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
    .slice(0, props.limit)
})

function copyPromo(slug: string, code: string) {
  if (!code || typeof navigator === 'undefined') return
  navigator.clipboard?.writeText(code)
  copiedSlug.value = slug
  setTimeout(() => {
    if (copiedSlug.value === slug) copiedSlug.value = ''
  }, 1800)
}
</script>

<template>
  <div class="tz-leaderboard">
    <div v-if="showFilters" class="tz-filter-bar">
      <div class="tz-filter-group">
        <label class="tz-filter-label">线路架构</label>
        <div class="tz-pills">
          <button
            v-for="opt in [
              { label: '全部 (23)', value: 'ALL' },
              { label: 'IEPL 专线', value: 'IEPL' },
              { label: 'IPLC 专线', value: 'IPLC' },
              { label: '待核实', value: '待核实' },
            ]"
            :key="opt.value"
            type="button"
            :data-line-filter="opt.value"
            class="tz-pill"
            :class="{ active: lineFilter === opt.value }"
            @click="lineFilter = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>

      <div class="tz-filter-group">
        <label class="tz-filter-label">月付预算上限</label>
        <div class="tz-pills">
          <button
            v-for="p in [
              { label: '不限', value: 100 },
              { label: '≤ 10元', value: 10 },
              { label: '≤ 15元', value: 15 },
              { label: '≤ 20元', value: 20 },
            ]"
            :key="p.value"
            type="button"
            :data-price-filter="p.value"
            class="tz-pill"
            :class="{ active: maxPriceFilter === p.value }"
            @click="maxPriceFilter = p.value"
          >
            {{ p.label }}
          </button>
        </div>
      </div>

      <div class="tz-filter-actions">
        <input
          v-model="searchQuery"
          type="search"
          placeholder="搜索品牌、优惠码或线路..."
          class="tz-input"
        />
        <label class="tz-checkbox">
          <input v-model="onlyPromo" type="checkbox" />
          <span>仅看有优惠码</span>
        </label>
      </div>
    </div>

    <div class="tz-list-cards">
      <div
        v-for="item in filteredList"
        :key="item.id"
        :data-line="item.lineCategory"
        :data-price="item.startingPrice"
        :data-promo="item.promoCode ? '1' : '0'"
        :data-search="`${item.name} ${item.lineType} ${item.protocol} ${item.promoCode}`.toLowerCase()"
        class="tz-brand-row"
        :class="{ 'is-featured': item.isFeatured }"
      >
        <div class="tz-br-left">
          <div class="tz-br-head">
            <span class="tz-rank-badge" :class="{ top1: item.rank === 1, top7: item.rank <= 7 && item.rank > 1 }">
              #{{ item.rank }}
            </span>
            <a :href="`/brands/${item.slug}`" class="tz-brand-link">{{ item.name }}</a>
            <span v-if="item.isFeatured" class="tz-badge tz-badge-blue">主推</span>
            <span v-else-if="item.rank <= 7" class="tz-badge tz-badge-green">深度评测</span>
          </div>
          <div class="tz-br-specs">
            <span class="tz-price-tag"><strong>{{ item.startingPrice }}</strong> {{ item.priceUnit }}</span>
            <span class="tz-badge" :class="item.lineCategory === '待核实' ? 'tz-badge-amber' : 'tz-badge-slate'">
              {{ item.lineType }}
            </span>
            <code class="tz-proto-tag">{{ item.protocol }}</code>
          </div>
          <div class="tz-brand-sub">{{ item.dataStatus }}</div>
        </div>

        <div class="tz-br-right">
          <button
            v-if="item.promoCode"
            type="button"
            class="tz-promo-btn"
            @click="copyPromo(item.slug, item.promoCode)"
          >
            <span>{{ copiedSlug === item.slug ? '已复制!' : `码: ${item.promoCode}` }}</span>
          </button>
          <span v-else class="tz-muted">暂无公开码</span>

          <div class="tz-row-actions">
            <a :href="`/brands/${item.slug}`" class="tz-cta-secondary tz-btn-sm">评测档案</a>
            <a
              :href="`/go.html?id=${item.slug}`"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              class="tz-cta-primary tz-btn-sm"
              :title="SITE_CONFIG.affiliateNotice"
            >
              官网入口 ↗
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="tz-aff-caption">
      <span>※ {{ SITE_CONFIG.affiliateNotice }} 本站非品牌官方，不承诺任何品牌的退款、隐私、安全及服务质量。</span>
    </div>
    <p v-if="filteredList.length === 0" class="tz-empty">
      没有符合当前筛选条件的品牌，请放宽预算或线路筛选条件。
    </p>
  </div>
</template>

<style scoped>
.tz-leaderboard {
  margin: 1.25rem 0;
}
.tz-filter-bar {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  background: var(--vp-c-bg-alt);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1rem;
}
.tz-filter-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}
.tz-filter-label {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
  min-width: 84px;
}
.tz-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.tz-pill {
  padding: 0.25rem 0.7rem;
  border-radius: 9999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
}
.tz-pill.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
}
.tz-filter-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}
.tz-input {
  flex: 1;
  min-width: 200px;
  padding: 0.4rem 0.75rem;
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.875rem;
}
.tz-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
  cursor: pointer;
}
.tz-list-cards {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}
.tz-brand-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem 1rem;
  padding: 0.85rem 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.tz-brand-row:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 2px 10px rgba(30, 58, 138, 0.06);
}
.tz-brand-row.is-featured {
  background: rgba(30, 58, 138, 0.035);
  border-color: rgba(30, 58, 138, 0.35);
}
.tz-br-left {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 220px;
  flex: 1;
}
.tz-br-head {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
}
.tz-br-specs {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
  font-size: 0.84rem;
}
.tz-price-tag {
  color: var(--vp-c-text-1);
}
.tz-proto-tag {
  font-size: 0.76rem;
}
.tz-br-right {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
  justify-content: flex-end;
}
.tz-rank-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2rem;
  padding: 0.15rem 0.45rem;
  border-radius: 6px;
  font-weight: 700;
  font-size: 0.8rem;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
}
.tz-rank-badge.top1 {
  background: var(--vp-c-brand-1);
  color: #ffffff;
}
.tz-rank-badge.top7 {
  background: var(--tz-emerald-soft);
  color: var(--tz-emerald);
}
.tz-brand-cell {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-wrap: wrap;
}
.tz-brand-link {
  font-weight: 700;
  color: var(--vp-c-text-1);
  text-decoration: none;
}
.tz-brand-link:hover {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
}
.tz-brand-sub {
  font-size: 0.74rem;
  color: var(--vp-c-text-3);
  margin-top: 0.15rem;
}
.tz-muted {
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
}
.tz-row-actions {
  display: flex;
  gap: 0.4rem;
  flex-wrap: nowrap;
}
.tz-btn-sm {
  padding: 0.3rem 0.65rem !important;
  font-size: 0.78rem !important;
  white-space: nowrap;
}
.tz-empty {
  text-align: center;
  padding: 2rem;
  color: var(--vp-c-text-3);
}
</style>
