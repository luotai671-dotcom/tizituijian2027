<script setup lang="ts">
import { ref, onMounted } from 'vue'
import services from '../../../src/data/services.json'
import { SITE_CONFIG } from '../../../src/data/site'

const openCols = ref<Record<string, boolean>>({
  col1: true,
  col2: true,
  col3: true,
  col4: true,
  col5: true,
})

onMounted(() => {
  if (typeof window !== 'undefined' && window.innerWidth < 640) {
    openCols.value = { col1: true, col2: false, col3: false, col4: false, col5: false }
  }
})

function toggleCol(key: string) {
  if (typeof window !== 'undefined' && window.innerWidth < 640) {
    openCols.value[key] = !openCols.value[key]
  }
}

const col1Links = [
  { text: '便宜机场推荐', href: '/tags/cheap-jichang.html' },
  { text: '性价比机场推荐', href: '/tags/cost-effective-jichang.html' },
  { text: '专线机场推荐', href: '/tags/iplc-iepl-jichang.html' },
  { text: '高端稳定机场推荐', href: '/tags/high-end-jichang.html' },
  { text: '大流量机场推荐', href: '/tags/high-traffic-jichang.html' },
  { text: '月付机场推荐', href: '/tags/monthly-jichang.html' },
  { text: '年付机场推荐', href: '/tags/yearly-jichang.html' },
  { text: '按量付费机场推荐', href: '/tags/pay-as-you-go-jichang.html' },
  { text: '新手入门机场推荐', href: '/tags/beginner-jichang.html' },
  { text: '备用机场推荐', href: '/tags/backup-jichang.html' },
  { text: 'Clash 专用机场推荐', href: '/tags/clash-jichang.html' },
  { text: 'iPhone 小火箭机场推荐', href: '/tags/shadowrocket-jichang.html' },
  { text: '不限设备数机场推荐', href: '/tags/unlimited-devices-jichang.html' },
  { text: 'AI 工具专用机场（ChatGPT/Claude/Gemini）', href: '/tags/ai-jichang.html' },
  { text: '流媒体解锁机场（Netflix/Disney+）', href: '/tags/streaming-jichang.html' },
  { text: 'TikTok 跨境运营机场推荐', href: '/tags/tiktok-jichang.html' },
  { text: '三网优化机场推荐', href: '/tags/cn-optimized-jichang.html' },
]

const topBrands = services.slice(0, 10).map((b) => ({
  text: `#${b.rank} ${b.name}（${b.startingPrice}元起）`,
  href: `/brands/${b.slug}.html`,
  isFeatured: b.isFeatured,
}))

const col3Links = [
  { text: '机场是什么与工作原理', href: '/guides/what-is-jichang.html' },
  { text: '机场怎么选不踩坑', href: '/guides/how-to-choose.html' },
  { text: '零基础新手上手教程', href: '/guides/quick-start.html' },
  { text: '专线、中转与直连的区别', href: '/guides/line-types-explained.html' },
  { text: '每月流量买多少合适', href: '/guides/how-much-data.html' },
  { text: '机场防跑路与避坑指南', href: '/guides/anti-scam-guide.html' },
]

const col4Links = [
  { text: '订阅链接是什么及如何转换', href: '/wiki/subscription-guide.html' },
  { text: '节点延迟、丢包与流量倍率解析', href: '/wiki/latency-and-multiplier.html' },
  { text: '主流代理协议对比（SS/Trojan/VLESS/Hy2）', href: '/wiki/protocols-comparison.html' },
  { text: 'IEPL 与 IPLC 内网专线科普', href: '/wiki/iepl-iplc-wiki.html' },
  { text: '原生 IP 与家宽 IP 区别', href: '/wiki/native-residential-ip.html' },
  { text: '规则分流与 TUN 模式配置原理', href: '/wiki/rules-and-tun-mode.html' },
  { text: 'Clash Verge Rev 安装与配置教程', href: '/wiki/clash-verge-tutorial.html' },
  { text: 'iOS 小火箭（Shadowrocket）配置教程', href: '/wiki/shadowrocket-tutorial.html' },
  { text: 'Windows v2rayN 配置教程', href: '/wiki/v2rayn-tutorial.html' },
  { text: 'Android v2rayNG / Clash Meta 教程', href: '/wiki/android-client-tutorial.html' },
  { text: 'sing-box 与 Stash 进阶教程', href: '/wiki/singbox-stash-tutorial.html' },
  { text: 'ChatGPT / Claude / Gemini 防风控设置', href: '/wiki/ai-network-setup.html' },
]

const col5Links = [
  { text: '机场连不上/节点全部超时排查', href: '/help/connection-timeout-fix.html' },
  { text: '订阅更新失败解决方法', href: '/help/subscription-update-fix.html' },
  { text: '晚高峰速度慢卡顿优化', href: '/help/slow-speed-fix.html' },
  { text: '客户端已开启但软件不走代理', href: '/help/proxy-not-working-fix.html' },
  { text: '机场官网打不开/最新防失联地址', href: '/help/official-site-access.html' },
  { text: '流量异常消耗过快原因', href: '/help/high-data-usage-fix.html' },
  { text: '机场品牌库与排行榜', href: '/about/rankings.html' },
  { text: '机场核心参数横向对比工具', href: '/about/compare.html' },
  { text: '评测评分标准与数据来源', href: '/about/methodology.html' },
  { text: '站点更新日志', href: '/about/changelog.html' },
  { text: '关于本站、免责声明与隐私政策', href: '/about/about-disclaimer.html' },
]
</script>

<template>
  <footer class="tz-matrix-footer" aria-label="全站导航与 SEO 专题矩阵">
    <div class="tz-mf-inner">
      <div class="tz-mf-grid">
        <!-- 栏目 1：场景与预算选型 -->
        <div class="tz-mf-col">
          <button type="button" class="tz-mf-head" @click="toggleCol('col1')">
            <span class="tz-mf-title">
              <svg class="tz-mf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M4 6h16M4 12h10M4 18h6" stroke-linecap="round" />
                <circle cx="18" cy="15" r="3" />
              </svg>
              场景与预算选型
            </span>
            <span class="tz-mf-chevron">{{ openCols.col1 ? '−' : '+' }}</span>
          </button>
          <ul v-show="openCols.col1" class="tz-mf-list">
            <li v-for="l in col1Links" :key="l.href">
              <a :href="l.href">{{ l.text }}</a>
            </li>
          </ul>
          <a href="/ranking/" class="tz-mf-more">查看全部场景榜单 →</a>
        </div>

        <!-- 栏目 2：热门品牌实测 -->
        <div class="tz-mf-col">
          <button type="button" class="tz-mf-head" @click="toggleCol('col2')">
            <span class="tz-mf-title">
              <svg class="tz-mf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M12 3l2.6 5.3 5.9.8-4.2 4.1 1 5.8L12 16.2 6.7 19l1-5.8-4.2-4.1 5.9-.8L12 3z" stroke-linejoin="round" />
              </svg>
              热门品牌实测
            </span>
            <span class="tz-mf-chevron">{{ openCols.col2 ? '−' : '+' }}</span>
          </button>
          <ul v-show="openCols.col2" class="tz-mf-list">
            <li v-for="b in topBrands" :key="b.href">
              <a :href="b.href" :class="{ 'is-hot': b.isFeatured }">{{ b.text }}</a>
            </li>
            <li><a href="/brands/index.html"><strong>全部 23 家品牌数据库</strong></a></li>
            <li><a href="/ranking/index.html">2027 梯子推荐总排行榜</a></li>
            <li><a href="/tools/compare.html">品牌核心参数横向对比</a></li>
          </ul>
          <a href="/brands/" class="tz-mf-more">查看全部 23 家品牌 →</a>
        </div>

        <!-- 栏目 3：新手避坑与选购指南 -->
        <div class="tz-mf-col">
          <button type="button" class="tz-mf-head" @click="toggleCol('col3')">
            <span class="tz-mf-title">
              <svg class="tz-mf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M12 3l8 4v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4z" stroke-linejoin="round" />
                <path d="M9.5 12l1.8 1.8 3.5-3.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              新手避坑与选购指南
            </span>
            <span class="tz-mf-chevron">{{ openCols.col3 ? '−' : '+' }}</span>
          </button>
          <ul v-show="openCols.col3" class="tz-mf-list">
            <li v-for="l in col3Links" :key="l.href">
              <a :href="l.href">{{ l.text }}</a>
            </li>
          </ul>
          <a href="/guides/" class="tz-mf-more">进入新手教程中心 →</a>
        </div>

        <!-- 栏目 4：协议、线路与客户端教程 -->
        <div class="tz-mf-col">
          <button type="button" class="tz-mf-head" @click="toggleCol('col4')">
            <span class="tz-mf-title">
              <svg class="tz-mf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <rect x="3" y="4" width="18" height="12" rx="2" />
                <path d="M8 20h8M12 16v4" stroke-linecap="round" />
              </svg>
              协议、线路与客户端教程
            </span>
            <span class="tz-mf-chevron">{{ openCols.col4 ? '−' : '+' }}</span>
          </button>
          <ul v-show="openCols.col4" class="tz-mf-list">
            <li v-for="l in col4Links" :key="l.href">
              <a :href="l.href">{{ l.text }}</a>
            </li>
          </ul>
          <a href="/tech/" class="tz-mf-more">浏览技术百科与客户端 →</a>
        </div>

        <!-- 栏目 5：故障排查与站点服务 -->
        <div class="tz-mf-col">
          <button type="button" class="tz-mf-head" @click="toggleCol('col5')">
            <span class="tz-mf-title">
              <svg class="tz-mf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="12" cy="12" r="9" />
                <path d="M9.5 9.5a2.5 2.5 0 014.5 1.5c0 1.5-2 2-2 3.5M12 17.5h.01" stroke-linecap="round" />
              </svg>
              故障排查与站点服务
            </span>
            <span class="tz-mf-chevron">{{ openCols.col5 ? '−' : '+' }}</span>
          </button>
          <ul v-show="openCols.col5" class="tz-mf-list">
            <li v-for="l in col5Links" :key="l.href">
              <a :href="l.href">{{ l.text }}</a>
            </li>
          </ul>
          <a href="/sitemap.html" class="tz-mf-more">查看 HTML 全站地图 →</a>
        </div>
      </div>

      <div class="tz-mf-bottom">
        <div class="tz-mf-compliance">
          <strong>{{ SITE_CONFIG.brandName }}</strong>（数据核实口径：{{ SITE_CONFIG.lastUpdated }}）·
          本站非任何被推广品牌官方，不擅自承诺退款、隐私、安全及服务质量。所有推广外链均经站内网关 <code>/go.html</code> 并标注
          <code>rel="nofollow sponsored noopener noreferrer"</code>，含推广链接，通过链接注册可能为本站带来佣金。
        </div>
        <div class="tz-mf-meta">
          <span>TG 勘误与商务：<a :href="SITE_CONFIG.telegramUrl" target="_blank" rel="noopener">{{ SITE_CONFIG.telegram }}</a></span>
          <span>·</span>
          <a href="/sitemap.xml" target="_blank">XML Sitemap</a>
          <span>·</span>
          <a href="/robots.txt" target="_blank">Robots.txt</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.tz-matrix-footer {
  position: relative;
  z-index: 30;
  background: var(--vp-c-bg-alt);
  border-top: 1px solid var(--vp-c-divider);
  padding: 2.25rem 1.5rem 2rem;
  margin-top: 2rem;
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  box-sizing: border-box;
  width: 100%;
  overflow-x: hidden;
}

.tz-mf-inner {
  max-width: 1320px;
  margin: 0 auto;
}

.tz-mf-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 1.25rem 1rem;
}

@media (max-width: 1100px) {
  .tz-mf-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .tz-mf-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  .tz-mf-grid {
    grid-template-columns: 1fr;
    gap: 0.65rem;
  }
}

.tz-mf-col {
  display: flex;
  flex-direction: column;
}

.tz-mf-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 0 0.6rem 0;
  margin-bottom: 0.6rem;
  border: none;
  border-bottom: 1px solid var(--vp-c-divider);
  background: transparent;
  color: var(--vp-c-text-1);
  font-weight: 700;
  font-size: 0.9rem;
  cursor: pointer;
  text-align: left;
}

.tz-mf-title {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.tz-mf-icon {
  width: 16px;
  height: 16px;
  color: var(--vp-c-brand-1);
  flex-shrink: 0;
}

.tz-mf-chevron {
  display: none;
  font-size: 1rem;
  color: var(--vp-c-text-3);
}

@media (max-width: 639px) {
  .tz-mf-chevron {
    display: inline-block;
  }
}

.tz-mf-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.36rem;
}

.tz-mf-list a {
  color: var(--vp-c-text-2);
  text-decoration: none;
  line-height: 1.45;
  transition: color 0.15s ease;
}

.tz-mf-list a:hover {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
}

.tz-mf-list a.is-hot {
  color: var(--vp-c-brand-1);
  font-weight: 700;
}

.tz-mf-more {
  display: inline-block;
  margin-top: 0.75rem;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--vp-c-brand-3);
  text-decoration: none;
}

.tz-mf-more:hover {
  text-decoration: underline;
}

.tz-mf-bottom {
  margin-top: 2rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--vp-c-divider);
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 0.78rem;
  color: var(--vp-c-text-3);
  line-height: 1.6;
}

.tz-mf-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}

.tz-mf-meta a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.tz-mf-meta a:hover {
  text-decoration: underline;
}
</style>
