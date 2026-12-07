<script setup lang="ts">
import { ref, computed } from 'vue'
import clients from '../../../src/data/clients.json'

const platform = ref<string>('ALL')
const difficulty = ref<string>('ALL')

const platforms = ['ALL', 'Windows', 'macOS', 'iOS', 'Android', 'Linux', 'OpenWrt 路由器']

const filtered = computed(() => {
  return clients.filter((c) => {
    if (platform.value !== 'ALL' && !c.platforms.includes(platform.value)) return false
    if (difficulty.value !== 'ALL' && c.difficulty !== difficulty.value) return false
    return true
  })
})
</script>

<template>
  <div class="tz-client-matrix">
    <div class="tz-cm-controls">
      <div class="tz-pills">
        <button
          v-for="p in platforms"
          :key="p"
          type="button"
          class="tz-pill"
          :class="{ active: platform === p }"
          @click="platform = p"
        >
          {{ p === 'ALL' ? '全部系统' : p }}
        </button>
      </div>
      <select v-model="difficulty" class="tz-select">
        <option value="ALL">全部难度</option>
        <option value="新手友好">新手友好</option>
        <option value="进阶推荐">进阶推荐</option>
        <option value="极客/家庭网关">极客/家庭网关</option>
      </select>
    </div>

    <div class="tz-cm-grid">
      <div v-for="c in filtered" :key="c.id" class="tz-card">
        <div class="tz-cm-head">
          <strong>{{ c.name }}</strong>
          <span class="tz-badge tz-badge-blue">{{ c.recommendation }}</span>
        </div>
        <div class="tz-cm-meta">
          内核：<code>{{ c.core }}</code> · {{ c.price }} · {{ c.difficulty }}
        </div>
        <div class="tz-cm-platforms">
          <span v-for="pl in c.platforms" :key="pl" class="tz-badge tz-badge-slate">{{ pl }}</span>
          <span v-if="c.vlessSupport" class="tz-badge tz-badge-green">VLESS ✓</span>
        </div>
        <p class="tz-cm-notes">{{ c.notes }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tz-cm-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}
.tz-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}
.tz-pill {
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.78rem;
  cursor: pointer;
}
.tz-pill.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
}
.tz-select {
  padding: 0.35rem 0.65rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
}
.tz-cm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 0.9rem;
}
.tz-cm-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.4rem;
}
.tz-cm-meta {
  font-size: 0.78rem;
  color: var(--vp-c-text-3);
  margin-bottom: 0.5rem;
}
.tz-cm-platforms {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-bottom: 0.6rem;
}
.tz-cm-notes {
  font-size: 0.84rem;
  color: var(--vp-c-text-2);
  margin: 0;
  line-height: 1.55;
}
</style>
