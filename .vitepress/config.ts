import { defineConfig } from 'vitepress'
import { SITE_CONFIG } from '../src/data/site'
import services from '../src/data/services.json'
import faqList from '../src/data/faq.json'

const top7Sidebar = services.slice(0, 7).map((s) => ({
  text: `${s.rank}. ${s.name}${s.isFeatured ? ' ★主推' : ''}`,
  link: `/brands/${s.slug}`,
}))

const restSidebar = services.slice(7).map((s) => ({
  text: `${s.rank}. ${s.name}`,
  link: `/brands/${s.slug}`,
}))

export default defineConfig({
  srcDir: 'src',
  lang: 'zh-CN',
  title: SITE_CONFIG.brandName,
  titleTemplate: ':title',
  description: SITE_CONFIG.description,
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: false,

  sitemap: {
    hostname: SITE_CONFIG.domain,
  },

  head: [
    ['meta', { name: 'theme-color', content: '#2563EB' }],
    ['meta', { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_CONFIG.brandName }],
    [
      'link',
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="%232563EB"/><path d="M17.5 6L9 18h6.5l-1 8L23 14h-6.5l1-8z" fill="%23FFFFFF"/></svg>',
      },
    ],
  ],

  transformHead({ pageData }) {
    const relPath = pageData.relativePath
      .replace(/index\.md$/, '')
      .replace(/\.md$/, '')
    const canonicalUrl = `${SITE_CONFIG.domain}/${relPath}`.replace(/([^:]\/)\/+/g, '$1')
    const title = pageData.title
      ? `${pageData.title} | ${SITE_CONFIG.brandName}`
      : `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`
    const description = pageData.description || SITE_CONFIG.description

    const head: any[] = [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
    ]

    if (relPath === '') {
      const ldJson = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            name: SITE_CONFIG.brandName,
            url: SITE_CONFIG.domain,
            description: SITE_CONFIG.description,
            inLanguage: 'zh-CN',
          },
          {
            '@type': 'FAQPage',
            mainEntity: faqList.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.a,
              },
            })),
          },
        ],
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(ldJson)])
    } else {
      const segments = relPath.split('/').filter(Boolean)
      const breadcrumbItems = [
        { '@type': 'ListItem', position: 1, name: '首页', item: SITE_CONFIG.domain },
        ...segments.map((seg, idx) => ({
          '@type': 'ListItem',
          position: idx + 2,
          name: idx === segments.length - 1 ? pageData.title || seg : seg,
          item: `${SITE_CONFIG.domain}/${segments.slice(0, idx + 1).join('/')}`,
        })),
      ]
      const graph: any[] = [
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems,
        },
        {
          '@type': 'Article',
          headline: pageData.title || SITE_CONFIG.brandName,
          description,
          url: canonicalUrl,
          dateModified: SITE_CONFIG.lastUpdated,
          publisher: {
            '@type': 'Organization',
            name: SITE_CONFIG.brandName,
          },
        },
      ]

      if (Array.isArray(pageData.frontmatter?.itemList) && pageData.frontmatter.itemList.length > 0) {
        graph.push({
          '@type': 'ItemList',
          name: pageData.title,
          itemListElement: pageData.frontmatter.itemList.map((item: any, idx: number) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.name,
            url: item.url.startsWith('http') ? item.url : `${SITE_CONFIG.domain}${item.url}`,
          })),
        })
      }

      if (Array.isArray(pageData.frontmatter?.howTo) && pageData.frontmatter.howTo.length > 0) {
        graph.push({
          '@type': 'HowTo',
          name: pageData.title,
          description,
          step: pageData.frontmatter.howTo.map((s: any, idx: number) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            name: s.name,
            text: s.text,
          })),
        })
      }

      if (Array.isArray(pageData.frontmatter?.faq) && pageData.frontmatter.faq.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: pageData.frontmatter.faq.map((f: any) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.a,
            },
          })),
        })
      }

      const ldJson = {
        '@context': 'https://schema.org',
        '@graph': graph,
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(ldJson)])
    }

    return head
  },

  themeConfig: {
    siteTitle: SITE_CONFIG.brandName,
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    lastUpdated: {
      text: '数据核实与更新',
    },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '左侧导航',
    darkModeSwitchLabel: '明暗切换',

    nav: [
      { text: '首页', link: '/' },
      { text: '2027排行榜', link: '/ranking/' },
      { text: '主推 · 闪电鼠', link: '/brands/shandianshu' },
      {
        text: '决策工具',
        items: [
          { text: '决策工具总览', link: '/tools/' },
          { text: '品牌横向对比器', link: '/tools/compare' },
          { text: '预算匹配与流量计算', link: '/tools/calculator' },
          { text: '8–15元高性价比榜', link: '/ranking/cheap' },
          { text: 'IEPL / IPLC 专线榜', link: '/ranking/iepl-iplc' },
          { text: '一元机场与低价真相', link: '/ranking/one-yuan' },
        ],
      },
      {
        text: '教程与百科',
        items: [
          { text: '教程与知识中心', link: '/guides/' },
          { text: 'AI 工具全指南 (ChatGPT/Claude/Cursor)', link: '/guides/ai-streaming' },
          { text: '小火箭 Shadowrocket (iOS) 教程', link: '/guides/shadowrocket' },
          { text: 'Clash Verge Rev (PC) 教程', link: '/guides/clash-verge' },
          { text: 'Windows / macOS PC 端大全', link: '/clients/pc' },
          { text: 'iOS / Android 手机端大全', link: '/clients/mobile' },
          { text: '全平台客户端矩阵', link: '/clients/' },
          { text: '新手入门全教程', link: '/guides/beginner' },
          { text: '订阅失败与故障排查', link: '/guides/troubleshooting' },
          { text: '技术百科中心', link: '/tech/' },
        ],
      },
      { text: '品牌库', link: '/brands/' },
      { text: '避坑与风控', link: '/risks/' },
    ],

    footer: {
      message:
        '本站非任何被推广品牌官方，不承诺退款、隐私、安全及服务质量。部分入口含推广链接，通过链接注册可能为本站带来佣金。商务/勘误联系 TG：<a href="https://t.me/ace668811" target="_blank" rel="noopener">@ace668811</a>',
      copyright: '© 2027 2027梯子推荐 · 数据核实口径：2026-12-07',
    },

    sidebar: [
      {
        text: '核心榜单与消费决策',
        collapsed: false,
        items: [
          { text: '首页 · 2027梯子推荐总览', link: '/' },
          { text: '2027 全部 23 家完整排行榜', link: '/ranking/' },
          { text: '8–15元高性价比专题榜', link: '/ranking/cheap' },
          { text: 'IEPL 与 IPLC 专线专题榜', link: '/ranking/iepl-iplc' },
          { text: '一元机场与低价陷阱真相', link: '/ranking/one-yuan' },
          { text: '决策工具箱总览', link: '/tools/' },
          { text: '品牌横向对比工具', link: '/tools/compare' },
          { text: '预算匹配与流量计算器', link: '/tools/calculator' },
        ],
      },
      {
        text: '主推与前七深度评测',
        collapsed: false,
        items: [{ text: '23 家品牌数据库总览', link: '/brands/' }, ...top7Sidebar],
      },
      {
        text: '第 8–23 名品牌档案库',
        collapsed: true,
        items: restSidebar,
      },
      {
        text: '教程、客户端与故障排查',
        collapsed: false,
        items: [
          { text: '教程与知识中心首页', link: '/guides/' },
          { text: 'AI 工具全指南 (ChatGPT/Claude/Cursor)', link: '/guides/ai-streaming' },
          { text: '小火箭 Shadowrocket (iOS) 教程', link: '/guides/shadowrocket' },
          { text: 'Clash Verge Rev (PC) 配置与分流', link: '/guides/clash-verge' },
          { text: 'Windows / macOS PC 端客户端大全', link: '/clients/pc' },
          { text: 'iOS / Android 手机端客户端大全', link: '/clients/mobile' },
          { text: '全平台代理客户端兼容性库', link: '/clients/' },
          { text: '新手科学上网入门全教程', link: '/guides/beginner' },
          { text: '手机与电脑端客户端选型指南', link: '/guides/mobile-vpn' },
          { text: '订阅失败与网络故障排查', link: '/guides/troubleshooting' },
        ],
      },
      {
        text: '技术百科、风控与站点资产',
        collapsed: false,
        items: [
          { text: '技术百科中心首页', link: '/tech/' },
          { text: 'IEPL / IPLC 与 VLESS 协议百科', link: '/tech/lines-and-protocols' },
          { text: '机场代理 vs VPN vs 加速器', link: '/tech/vpn-vs-airport' },
          { text: '机场跑路预警与月付风控', link: '/risks/' },
          { text: '评测方法论与推广披露', link: '/about/methodology' },
          { text: 'SEO/GEO 关键词矩阵规划', link: '/seo/keywords-matrix' },
          { text: 'HTML 全站地图', link: '/sitemap' },
        ],
      },
    ],
  },
})
