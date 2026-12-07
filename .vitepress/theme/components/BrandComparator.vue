<script setup lang="ts">
import { ref, computed } from 'vue'
import services from '../../../src/data/services.json'
import { AFFILIATE_LINKS } from '../../../src/data/affiliates'
import { SITE_CONFIG } from '../../../src/data/site'

const selectedSlugs = ref<string[]>(['shandianshu', 'dalaoyun', 'huanqiuti'])

const selectedBrands = computed(() =>
  selectedSlugs.value
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((x): x is (typeof services)[number] => Boolean(x))
)

function toggleBrand(slug: string) {
  const idx = selectedSlugs.value.indexOf(slug)
  if (idx >= 0) {
    if (selectedSlugs.value.length > 2) {
      selectedSlugs.value.splice(idx, 1)
    }
  } else if (selectedSlugs.value.length < 4) {
    selectedSlugs.value.push(slug)
  }
}
</script>

<template>
  <div class="tz-comparator">
    <div class="tz-comp-picker">
      <div class="tz-comp-hint">选择 2 至 4 个品牌进行横向参数对比（当前已选 {{ selectedSlugs.length }} 个）：</div>
      <div class="tz-comp-chips">
        <button
          v-for="s in services"
          :key="s.slug"
          type="button"
          class="tz-chip"
          :class="{ active: selectedSlugs.includes(s.slug) }"
          @click="toggleBrand(s.slug)"
        >
          #{{ s.rank }} {{ s.name }}
        </button>
      </div>
    </div>

    <div class="tz-table-wrap">
      <table class="tz-comp-table">
        <thead>
          <tr>
            <th>对比维度</th>
            <th v-for="b in selectedBrands" :key="b.id">
              <a :href="`/brands/${b.slug}`">#{{ b.rank }} {{ b.name }}</a>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>推荐定位</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">
              <span class="tz-badge" :class="b.isFeatured ? 'tz-badge-blue' : 'tz-badge-slate'">{{ b.tier }}</span>
            </td>
          </tr>
          <tr>
            <td><strong>起步月付</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">
              <strong>{{ b.startingPrice }}</strong> {{ b.priceUnit }}（{{ b.priceTier }}）
            </td>
          </tr>
          <tr>
            <td><strong>传输线路</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.lineType }}</td>
          </tr>
          <tr>
            <td><strong>主力协议</strong></td>
            <td v-for="b in selectedBrands" :key="b.id"><code>{{ b.protocol }}</code></td>
          </tr>
          <tr>
            <td><strong>专属优惠码</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">
              <code v-if="b.promoCode">{{ b.promoCode }}</code>
              <span v-else class="tz-muted">暂无公开码</span>
            </td>
          </tr>
          <tr>
            <td><strong>适用人群</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.bestFor.join(' / ') }}</td>
          </tr>
          <tr>
            <td><strong>数据核实状态</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">
              <span class="tz-status-note">{{ b.dataStatus }}</span>
            </td>
          </tr>
          <tr>
            <td><strong>官网与评测</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">
              <div class="tz-comp-cta">
                <a
                  :href="`/go.html?id=${b.slug}`"
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  class="tz-cta-primary tz-btn-sm"
                >
                  直达官网 ↗
                </a>
                <a :href="`/brands/${b.slug}`" class="tz-cta-secondary tz-btn-sm">查看档案</a>
              </div>
              <div class="tz-aff-micro">{{ SITE_CONFIG.affiliateNotice }}</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.tz-comp-picker {
  background: var(--vp-c-bg-alt);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1rem;
}
.tz-comp-hint {
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 0.65rem;
  color: var(--vp-c-text-2);
}
.tz-comp-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.tz-chip {
  padding: 0.25rem 0.65rem;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.78rem;
  cursor: pointer;
}
.tz-chip.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
  font-weight: 600;
}
.tz-table-wrap {
  overflow-x: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
}
.tz-comp-table {
  width: 100%;
  border-collapse: collapse;
  margin: 0 !important;
  display: table !important;
  font-size: 0.875rem;
}
.tz-comp-table th,
.tz-comp-table td {
  padding: 0.75rem 0.9rem;
  border-bottom: 1px solid var(--vp-c-divider);
  vertical-align: top;
}
.tz-comp-table th {
  background: var(--vp-c-bg-alt);
  text-align: left;
}
.tz-comp-cta {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}
.tz-btn-sm {
  padding: 0.3rem 0.65rem !important;
  font-size: 0.78rem !important;
}
.tz-status-note {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}
.tz-muted {
  color: var(--vp-c-text-3);
  font-size: 0.8rem;
}
</style>
