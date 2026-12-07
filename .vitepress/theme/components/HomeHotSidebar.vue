<script setup lang="ts">
import { ref, computed } from 'vue'

type Category = 'ALL' | 'BUDGET' | 'AI_MEDIA' | 'TECH'

const activeTab = ref<Category>('ALL')

const tabs: Array<{ key: Category; label: string }> = [
  { key: 'ALL', label: '全部热搜' },
  { key: 'BUDGET', label: '低价/性价比' },
  { key: 'AI_MEDIA', label: 'AI与流媒体' },
  { key: 'TECH', label: '协议与线路' },
]

const articles = [
  {
    rank: 1,
    hot: 'HOT',
    cat: 'BUDGET' as const,
    tag: '8元入门',
    title: '2027 便宜机场推荐：8 元到 15 元低价梯子怎么挑？',
    summary: '闪电鼠(sd88)、大佬云(dly88)等 8–15 元低价专线避坑与场景实测。',
    href: '/articles/cheap-jichang-guide-2027.html',
  },
  {
    rank: 2,
    hot: 'TOP',
    cat: 'AI_MEDIA' as const,
    tag: 'AI防封号',
    title: '2027 AI 工具专用机场：ChatGPT / Claude / Gemini',
    summary: '避开香港 IP、锁定单节点与 Clash TUN 模式防封设置。',
    href: '/articles/ai-tools-jichang-2027.html',
  },
  {
    rank: 3,
    hot: 'HOT',
    cat: 'TECH' as const,
    tag: '专线科普',
    title: 'IEPL 与 IPLC 内网专线科普：为什么晚高峰不卡？',
    summary: '二层以太网专线 vs 点对点电路，绕开公网拥塞核心原理。',
    href: '/wiki/iepl-iplc-wiki.html',
  },
  {
    rank: 4,
    hot: 'TOP',
    cat: 'BUDGET' as const,
    tag: '防跑路',
    title: '2027 月付机场推荐：把试错风险锁死在单月内',
    summary: '拒绝大额年付资金盘，3 天晚高峰验收 SOP 与备用策略。',
    href: '/tags/monthly-jichang.html',
  },
  {
    rank: 5,
    hot: 'NEW',
    cat: 'AI_MEDIA' as const,
    tag: '4K解锁',
    title: '2027 流媒体与 TikTok 机场：Netflix / Disney+ 解锁',
    summary: '原生 IP 解锁逻辑、TikTok 环境隔离与 4K 带宽峰值方案。',
    href: '/articles/streaming-tiktok-2027.html',
  },
  {
    rank: 6,
    hot: 'HOT',
    cat: 'TECH' as const,
    tag: '客户端',
    title: '2027 Clash 与小火箭机场推荐：兼容与规则实测',
    summary: 'Clash Verge Rev(Mihomo) 与 iOS 小火箭订阅适配与策略组体验。',
    href: '/articles/clash-shadowrocket-2027.html',
  },
  {
    rank: 7,
    hot: 'TOP',
    cat: 'BUDGET' as const,
    tag: '高性价比',
    title: '2027 性价比机场推荐：IEPL 专线如何兼顾预算？',
    summary: '中等预算最优解，对比闪电鼠、云界线、神行加速、速界与极连云。',
    href: '/articles/cost-effective-iepl-2027.html',
  },
  {
    rank: 8,
    hot: 'NEW',
    cat: 'TECH' as const,
    tag: '协议演进',
    title: '主流代理协议对比：SS / Trojan / VLESS / Hy2',
    summary: '为什么 2027 年全库 23 家专线机场均已转向 VLESS。',
    href: '/wiki/protocols-comparison.html',
  },
  {
    rank: 9,
    hot: 'HOT',
    cat: 'AI_MEDIA' as const,
    tag: '苹果手机',
    title: 'iOS 小火箭（Shadowrocket）配置与防锁机指南',
    summary: '外区商店下载规范、全局路由选「配置」与省电技巧。',
    href: '/wiki/shadowrocket-tutorial.html',
  },
  {
    rank: 10,
    hot: 'TIP',
    cat: 'BUDGET' as const,
    tag: '排障避坑',
    title: '机场连不上 / 节点全部超时（Timeout）5步排查',
    summary: '系统时间同步、VLESS 内核核对与备用订阅 1 秒切换。',
    href: '/help/connection-timeout-fix.html',
  },
]

const filteredArticles = computed(() => {
  if (activeTab.value === 'ALL') return articles
  return articles.filter((a) => a.cat === activeTab.value)
})
</script>

<template>
  <aside class="tz-hot-sidebar" aria-label="2027 机场热搜与高权重推荐侧栏">
    <div class="tz-hs-card">
      <div class="tz-hs-header">
        <div class="tz-hs-title-row">
          <svg class="tz-hs-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span class="tz-hs-title">2027 机场热搜推荐</span>
        </div>
        <span class="tz-badge tz-badge-blue">TOP 10</span>
      </div>

      <div class="tz-hs-tabs" role="tablist">
        <button
          v-for="t in tabs"
          :key="t.key"
          type="button"
          role="tab"
          :aria-selected="activeTab === t.key"
          :data-tab="t.key"
          class="tz-hs-tab"
          :class="{ active: activeTab === t.key }"
          @click="activeTab = t.key"
        >
          {{ t.label }}
        </button>
      </div>

      <ul class="tz-hs-list">
        <li v-for="item in filteredArticles" :key="item.rank" :data-cat="item.cat" class="tz-hs-item">
          <a :href="item.href" class="tz-hs-link">
            <div class="tz-hs-item-top">
              <span class="tz-hs-rank" :class="{ top3: item.rank <= 3 }">{{ item.rank }}</span>
              <span class="tz-hs-hot" :class="item.hot.toLowerCase()">{{ item.hot }}</span>
              <span class="tz-hs-tag">{{ item.tag }}</span>
            </div>
            <div class="tz-hs-item-title">{{ item.title }}</div>
            <div class="tz-hs-item-desc">{{ item.summary }}</div>
          </a>
        </li>
      </ul>

      <div class="tz-hs-footer">
        <a href="/about/rankings.html" class="tz-hs-more">查看全部专题与 23 家榜单 →</a>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.tz-hot-sidebar {
  width: 100%;
}

@media (min-width: 1100px) {
  .tz-hot-sidebar {
    position: sticky;
    top: calc(var(--vp-nav-height, 64px) + 18px);
    max-height: calc(100vh - var(--vp-nav-height, 64px) - 34px);
    overflow-y: auto;
    scrollbar-width: thin;
  }
}

.tz-hs-card {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  padding: 1rem;
  box-shadow: var(--tz-card-shadow);
}

.tz-hs-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.tz-hs-title-row {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.tz-hs-icon {
  width: 17px;
  height: 17px;
  color: var(--vp-c-brand-1);
}

.tz-hs-title {
  font-size: 0.96rem;
  font-weight: 800;
  color: var(--vp-c-text-1);
}

.tz-hs-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-bottom: 0.75rem;
  padding-bottom: 0.65rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.tz-hs-tab {
  padding: 0.2rem 0.52rem;
  border-radius: 9999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.tz-hs-tab.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
}

.tz-hs-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.tz-hs-item {
  margin: 0;
  padding: 0;
}

.tz-hs-link {
  display: block;
  padding: 0.55rem 0.65rem;
  border-radius: 10px;
  border: 1px solid transparent;
  background: var(--vp-c-bg-alt);
  text-decoration: none !important;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.tz-hs-link:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg);
}

.tz-hs-item-top {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin-bottom: 0.25rem;
}

.tz-hs-rank {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.15rem;
  height: 1.15rem;
  border-radius: 4px;
  font-size: 0.68rem;
  font-weight: 800;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
}

.tz-hs-rank.top3 {
  background: var(--vp-c-brand-1);
  color: #ffffff;
}

.tz-hs-hot {
  font-size: 0.64rem;
  font-weight: 800;
  padding: 0.05rem 0.35rem;
  border-radius: 4px;
}

.tz-hs-hot.hot {
  background: #fef2f2;
  color: #dc2626;
}

.tz-hs-hot.top {
  background: #eff6ff;
  color: #1e3a8a;
}

.tz-hs-hot.new {
  background: #ecfdf5;
  color: #059669;
}

.tz-hs-hot.tip {
  background: #fffbeb;
  color: #d97706;
}

.tz-hs-tag {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--vp-c-text-3);
}

.tz-hs-item-title {
  font-size: 0.82rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--vp-c-text-1);
}

.tz-hs-item-desc {
  font-size: 0.73rem;
  line-height: 1.4;
  color: var(--vp-c-text-3);
  margin-top: 0.18rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tz-hs-footer {
  margin-top: 0.75rem;
  padding-top: 0.65rem;
  border-top: 1px solid var(--vp-c-divider);
  text-align: center;
}

.tz-hs-more {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--vp-c-brand-3);
  text-decoration: none;
}

.tz-hs-more:hover {
  text-decoration: underline;
}
</style>
