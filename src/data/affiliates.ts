import services from './services.json'
import { SITE_CONFIG } from './site'

export interface AffiliateLinkConfig {
  slug: string
  name: string
  rank: number
  url: string
  promoCode: string
  target: '_blank'
  rel: 'nofollow sponsored noopener'
  notice: string
}

/**
 * 统一商业推广链接配置：
 * 1. 严格保留原始 URL、Hash (#/?code=... / #/register?code=...)、推广代码及大小写；
 * 2. 统一默认属性 target="_blank" 与 rel="nofollow sponsored noopener"；
 * 3. 统一附带推广佣金披露提示。
 */
export const AFFILIATE_LINKS: Record<string, AffiliateLinkConfig> = Object.fromEntries(
  services.map((s) => [
    s.slug,
    {
      slug: s.slug,
      name: s.name,
      rank: s.rank,
      url: s.inviteUrl,
      promoCode: s.promoCode,
      target: '_blank' as const,
      rel: 'nofollow sponsored noopener' as const,
      notice: SITE_CONFIG.affiliateNotice,
    },
  ])
)

export function getAffiliateLink(slug: string): AffiliateLinkConfig | undefined {
  return AFFILIATE_LINKS[slug]
}
