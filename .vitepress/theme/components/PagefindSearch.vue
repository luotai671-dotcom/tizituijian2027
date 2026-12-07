<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isOpen = ref(false)
const query = ref('')
const results = ref<Array<{ url: string; title: string; excerpt: string; category: string }>>([])
const loading = ref(false)
const activeCategory = ref('ALL')
let pagefind: any = null

async function initPagefind() {
  if (pagefind || typeof window === 'undefined') return
  try {
    // Loaded dynamically at runtime after Pagefind builds /pagefind/pagefind.js
    const pfUrl = '/pagefind/pagefind.js'
    pagefind = await import(/* @vite-ignore */ pfUrl)
    await pagefind.init()
  } catch {
    pagefind = null
  }
}

function inferCategory(url: string): string {
  if (url.includes('/brands/')) return '品牌评测'
  if (url.includes('/guides/') || url.includes('/clients/')) return '教程与客户端'
  if (url.includes('/tech/') || url.includes('/risks/')) return '技术与风控'
  return '榜单与工具'
}

async function runSearch() {
  const q = query.value.trim()
  if (!q) {
    results.value = []
    return
  }
  loading.value = true
  await initPagefind()
  if (!pagefind) {
    loading.value = false
    return
  }
  try {
    const search = await pagefind.search(q)
    const top = await Promise.all(search.results.slice(0, 12).map((r: any) => r.data()))
    results.value = top.map((d: any) => ({
      url: d.url,
      title: d.meta?.title || d.url,
      excerpt: d.excerpt,
      category: inferCategory(d.url),
    }))
  } finally {
    loading.value = false
  }
}

function openModal() {
  isOpen.value = true
  initPagefind()
}

function onKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    openModal()
  } else if (e.key === 'Escape') {
    isOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="tz-search-trigger-wrap">
    <button type="button" class="tz-search-trigger" @click="openModal">
      <span class="tz-search-icon">🔍</span>
      <span class="tz-search-placeholder">全站搜索 (Pagefind)</span>
      <kbd class="tz-kbd">Ctrl K</kbd>
    </button>

    <Teleport to="body">
      <div v-if="isOpen" class="tz-modal-backdrop" @click.self="isOpen = false">
        <div class="tz-modal">
          <div class="tz-modal-header">
            <input
              v-model="query"
              type="search"
              autofocus
              placeholder="输入品牌名、优惠码、VLESS、IEPL、Clash 或问题..."
              class="tz-modal-input"
              @input="runSearch"
            />
            <button type="button" class="tz-modal-close" @click="isOpen = false">ESC</button>
          </div>

          <div class="tz-modal-cats">
            <button
              v-for="cat in ['ALL', '品牌评测', '榜单与工具', '教程与客户端', '技术与风控']"
              :key="cat"
              type="button"
              class="tz-pill"
              :class="{ active: activeCategory === cat }"
              @click="activeCategory = cat"
            >
              {{ cat === 'ALL' ? '全部结果' : cat }}
            </button>
          </div>

          <div class="tz-modal-body">
            <div v-if="!query.trim()" class="tz-modal-hint">
              支持 Pagefind 全文检索：可搜 <code>闪电鼠</code>、<code>sd88</code>、<code>IEPL</code>、<code>VLESS</code>、<code>Clash Verge</code> 等。
            </div>
            <div v-else-if="loading" class="tz-modal-hint">正在检索索引...</div>
            <div v-else-if="results.length === 0" class="tz-modal-hint">
              未找到匹配结果（注：本地开发模式需先执行 <code>npm run build</code> 生成 Pagefind 索引）。
            </div>
            <div v-else class="tz-result-list">
              <a
                v-for="r in results.filter((x) => activeCategory === 'ALL' || x.category === activeCategory)"
                :key="r.url"
                :href="r.url"
                class="tz-result-item"
                @click="isOpen = false"
              >
                <div class="tz-result-top">
                  <strong>{{ r.title }}</strong>
                  <span class="tz-badge tz-badge-slate">{{ r.category }}</span>
                </div>
                <div class="tz-result-excerpt" v-html="r.excerpt"></div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.tz-search-trigger-wrap {
  display: flex;
  align-items: center;
  margin-right: 0.75rem;
}
.tz-search-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  cursor: pointer;
}
.tz-search-trigger:hover {
  border-color: var(--vp-c-brand-1);
}
.tz-kbd {
  font-size: 0.7rem;
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
}
@media (max-width: 768px) {
  .tz-search-placeholder,
  .tz-kbd {
    display: none;
  }
}
.tz-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 8vh 1rem 1rem;
}
.tz-modal {
  width: 100%;
  max-width: 640px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.2);
  overflow: hidden;
}
.tz-modal-header {
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--vp-c-divider);
  gap: 0.5rem;
}
.tz-modal-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: var(--vp-c-text-1);
  font-size: 0.95rem;
}
.tz-modal-close {
  font-size: 0.75rem;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
  cursor: pointer;
}
.tz-modal-cats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  padding: 0.6rem 1rem;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-alt);
}
.tz-pill {
  padding: 0.2rem 0.6rem;
  border-radius: 9999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.75rem;
  cursor: pointer;
}
.tz-pill.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
}
.tz-modal-body {
  max-height: 55vh;
  overflow-y: auto;
  padding: 0.75rem 1rem;
}
.tz-modal-hint {
  font-size: 0.85rem;
  color: var(--vp-c-text-3);
  padding: 1rem 0;
}
.tz-result-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.tz-result-item {
  display: block;
  padding: 0.7rem 0.85rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  text-decoration: none;
  color: inherit;
}
.tz-result-item:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-alt);
}
.tz-result-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
}
.tz-result-excerpt {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  line-height: 1.5;
}
</style>
