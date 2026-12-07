import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import './custom.css'

import BrandLeaderboard from './components/BrandLeaderboard.vue'
import BrandComparator from './components/BrandComparator.vue'
import DecisionWizard from './components/DecisionWizard.vue'
import ClientMatrix from './components/ClientMatrix.vue'
import BrandDetailHeader from './components/BrandDetailHeader.vue'
import PagefindSearch from './components/PagefindSearch.vue'
import GeoFaqBlock from './components/GeoFaqBlock.vue'
import FeaturedSpotlight from './components/FeaturedSpotlight.vue'
import SiteFooter from './components/SiteFooter.vue'
import HomeHotSidebar from './components/HomeHotSidebar.vue'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-before': () => h(PagefindSearch),
      'layout-bottom': () => h(SiteFooter),
    })
  },
  enhanceApp({ app }) {
    app.component('BrandLeaderboard', BrandLeaderboard)
    app.component('BrandComparator', BrandComparator)
    app.component('DecisionWizard', DecisionWizard)
    app.component('ClientMatrix', ClientMatrix)
    app.component('BrandDetailHeader', BrandDetailHeader)
    app.component('PagefindSearch', PagefindSearch)
    app.component('GeoFaqBlock', GeoFaqBlock)
    app.component('FeaturedSpotlight', FeaturedSpotlight)
    app.component('SiteFooter', SiteFooter)
    app.component('HomeHotSidebar', HomeHotSidebar)
  },
}
