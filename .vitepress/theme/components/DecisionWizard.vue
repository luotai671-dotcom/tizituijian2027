<script setup lang="ts">
import { ref, computed } from 'vue'
import services from '../../../src/data/services.json'
import clients from '../../../src/data/clients.json'
import { AFFILIATE_LINKS } from '../../../src/data/affiliates'
import { SITE_CONFIG } from '../../../src/data/site'

const budget = ref<number>(15)
const linePref = ref<'ANY' | 'IEPL' | 'IPLC'>('ANY')
const os = ref<string>('Windows')
const dailyHours = ref<number>(2)
const video4kHours = ref<number>(5)
const aiHeavy = ref<boolean>(true)

const estimatedMonthlyGB = computed(() => {
  const webGB = dailyHours.value * 30 * 0.35
  const videoGB = video4kHours.value * 4 * 2.5
  const aiGB = aiHeavy.value ? 15 : 3
  return Math.round(webGB + videoGB + aiGB)
})

const matchedBrands = computed(() => {
  return services
    .filter((s) => {
      if (s.startingPrice > budget.value) return false
      if (linePref.value !== 'ANY' && s.lineCategory !== linePref.value) return false
      return true
    })
    .slice(0, 5)
})

const recommendedClient = computed(() => {
  return clients.find((c) => c.platforms.includes(os.value)) || clients[0]
})
</script>

<template>
  <div class="tz-wizard tz-card">
    <div class="tz-wizard-grid">
      <div class="tz-wizard-panel">
        <h4>1. 预算与线路偏好</h4>
        <label class="tz-field">
          <span>月付预算上限：<strong>{{ budget }} 元/月</strong></span>
          <input v-model.number="budget" type="range" min="8" max="30" step="1" />
        </label>

        <label class="tz-field">
          <span>专线类型偏好</span>
          <select v-model="linePref" class="tz-select">
            <option value="ANY">不限（IEPL / IPLC 均可）</option>
            <option value="IEPL">优先 IEPL / 内网专线</option>
            <option value="IPLC">优先 IPLC 专线</option>
          </select>
        </label>

        <label class="tz-field">
          <span>主力使用设备</span>
          <select v-model="os" class="tz-select">
            <option value="Windows">Windows 电脑</option>
            <option value="macOS">macOS 电脑</option>
            <option value="iOS">iPhone / iPad</option>
            <option value="Android">Android 手机</option>
            <option value="OpenWrt 路由器">OpenWrt 软路由</option>
          </select>
        </label>
      </div>

      <div class="tz-wizard-panel">
        <h4>2. 月流量需求估算</h4>
        <label class="tz-field">
          <span>日均网页 / 办公时长：<strong>{{ dailyHours }} 小时/天</strong></span>
          <input v-model.number="dailyHours" type="range" min="0" max="12" step="1" />
        </label>

        <label class="tz-field">
          <span>每周高清流媒体（1080P/4K）：<strong>{{ video4kHours }} 小时/周</strong></span>
          <input v-model.number="video4kHours" type="range" min="0" max="30" step="1" />
        </label>

        <label class="tz-checkbox">
          <input v-model="aiHeavy" type="checkbox" />
          <span>高频使用 ChatGPT / Claude / 代码助手</span>
        </label>

        <div class="tz-calc-result">
          预计月流量需求：<strong>约 {{ estimatedMonthlyGB }} GB / 月</strong>
          <div class="tz-calc-tip">
            建议选择月流量 ≥ {{ Math.max(100, Math.ceil(estimatedMonthlyGB / 50) * 50) }} GB 的月付套餐，并注意节点倍率。
          </div>
        </div>
      </div>
    </div>

    <div class="tz-wizard-output">
      <h4>3. 智能匹配结果（基于已核实数据）</h4>
      <div class="tz-match-meta">
        推荐 {{ os }} 客户端：<strong>{{ recommendedClient.name }}</strong>（{{ recommendedClient.core }} · 原生支持 VLESS）
      </div>

      <div v-if="matchedBrands.length" class="tz-match-list">
        <div class="tz-aff-micro" style="margin-bottom:0.25rem;">※ {{ SITE_CONFIG.affiliateNotice }}</div>
        <div v-for="m in matchedBrands" :key="m.id" class="tz-match-card">
          <div>
            <div class="tz-match-title">
              <span>#{{ m.rank }} {{ m.name }}</span>
              <span v-if="m.isFeatured" class="tz-badge tz-badge-blue">主推</span>
              <span class="tz-badge tz-badge-slate">{{ m.lineType }}</span>
            </div>
            <div class="tz-match-sub">
              起步 {{ m.startingPrice }} 元/月 · 协议 {{ m.protocol }}
              <template v-if="m.promoCode"> · 优惠码 <code>{{ m.promoCode }}</code></template>
            </div>
          </div>
          <div class="tz-match-actions">
            <a :href="`/brands/${m.slug}`" class="tz-cta-secondary tz-btn-sm">评测详情</a>
            <a
              :href="`/go.html?id=${m.slug}`"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              class="tz-cta-primary tz-btn-sm"
            >
              前往官网 ↗
            </a>
          </div>
        </div>
      </div>
      <p v-else class="tz-empty">当前筛选无匹配品牌，请调高月付预算或将专线偏好设为「不限」。</p>
    </div>
  </div>
</template>

<style scoped>
.tz-wizard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
}
.tz-wizard-panel h4,
.tz-wizard-output h4 {
  margin-top: 0;
  margin-bottom: 0.75rem;
  font-size: 0.95rem;
  font-weight: 700;
}
.tz-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 0.85rem;
  font-size: 0.85rem;
}
.tz-select {
  padding: 0.45rem 0.65rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
.tz-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.85rem;
  margin-bottom: 0.85rem;
}
.tz-calc-result {
  background: var(--vp-c-bg-alt);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 0.75rem;
  font-size: 0.88rem;
}
.tz-calc-tip {
  font-size: 0.78rem;
  color: var(--vp-c-text-3);
  margin-top: 0.25rem;
}
.tz-wizard-output {
  margin-top: 1.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--vp-c-divider);
}
.tz-match-meta {
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0.85rem;
}
.tz-match-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}
.tz-match-card {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding: 0.8rem 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-alt);
}
.tz-match-title {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-weight: 700;
  font-size: 0.95rem;
}
.tz-match-sub {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  margin-top: 0.2rem;
}
.tz-match-actions {
  display: flex;
  gap: 0.4rem;
}
.tz-btn-sm {
  padding: 0.3rem 0.65rem !important;
  font-size: 0.78rem !important;
}
.tz-empty {
  color: var(--vp-c-text-3);
  font-size: 0.85rem;
}
</style>
