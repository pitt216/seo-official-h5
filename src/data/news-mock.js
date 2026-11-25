/** Prototype mock data only — replace with CMS API later. */

export const newsCategoryKeys = [
  'company-news',
  'announcements',
  'product-updates',
  'industry-insights',
]

export const newsArticles = [
  {
    id: 'N1001',
    slug: 'bridyra-official-site-relaunch',
    category: 'company-news',
    publishedAt: '2026-10-01',
    featured: true,
    pin: true,
    views: 12840,
    heat: 15600,
    showViews: true,
    showHeat: true,
    cover: 0,
    en: {
      title: 'Bridyra Launches Its Global Official Website',
      summary: 'A clearer view of institutional debt orders, multi-tier capital, and digital settlement.',
      author: 'Bridyra Official',
      body: [
        'Bridyra has launched its refreshed global website to present how institutional debt orders connect with short-term liquidity and long-term capital.',
        'The site explains the platform architecture, compliance boundaries, and partnership model without changing the underlying institution-led operating approach.',
        'Teams evaluating institutional partnerships, capital cooperation, or ecosystem opportunities can review the public materials and contact Bridyra through the official channels listed on the site.',
      ],
    },
    zh: {
      title: 'Bridyra 正式发布全球官网新版',
      summary: '更清晰地呈现机构债务订单、多层次资本与数字结算能力。',
      author: 'Bridyra Official',
      body: [
        'Bridyra 已上线全球官网新版，用于介绍机构债务订单如何连接短期流动性与长期债权资本。',
        '网站说明了平台架构、合规边界与合作模式，并继续坚持机构主导的业务路径。',
        '关注机构合作、资本合作或生态机会的团队，可通过网站公示渠道查阅公开资料并联系 Bridyra。',
      ],
    },
  },
  {
    id: 'N1002',
    slug: 'service-availability-notice',
    category: 'announcements',
    publishedAt: '2026-10-05',
    featured: true,
    pin: false,
    views: 5320,
    heat: 6100,
    showViews: true,
    showHeat: true,
    cover: 1,
    en: {
      title: 'Platform Notice: Availability and Maintenance Windows',
      summary: 'An update on recent availability improvements and planned maintenance windows.',
      author: 'Bridyra Official',
      body: [
        'Bridyra continues to improve service availability across public website systems and related operational channels.',
        'Planned maintenance, when required, will be communicated in advance through official notices whenever practical.',
        'This notice is informational and does not change existing contractual, compliance, or partnership terms.',
      ],
    },
    zh: {
      title: '平台公告：服务可用性与维护窗口说明',
      summary: '关于近期可用性优化及计划维护窗口的说明。',
      author: 'Bridyra Official',
      body: [
        'Bridyra 持续优化官网及相关运营通道的服务可用性。',
        '如需进行计划维护，将在可行范围内通过官方公告提前告知。',
        '本公告仅供信息参考，不改变既有合同、合规或合作条款。',
      ],
    },
  },
  {
    id: 'N1003',
    slug: 'radar-scan-ux-update',
    category: 'product-updates',
    publishedAt: '2026-10-08',
    featured: true,
    pin: false,
    views: 8912,
    heat: 9400,
    showViews: true,
    showHeat: true,
    cover: 2,
    en: {
      title: 'Product Update: Scan Experience Improvements',
      summary: 'Clearer scan flow, result presentation, and fee explanations for product users.',
      author: 'Bridyra Official',
      body: [
        'Recent product work focuses on making scan matching easier to follow from initiation through result review.',
        'Fee explanations and status messaging have been refined so users can better understand what each step represents.',
        'Further product communication will continue through official News & Updates posts as capabilities evolve.',
      ],
    },
    zh: {
      title: '产品更新：扫描体验优化',
      summary: '优化扫描流程、结果展示与费用说明，提升产品使用清晰度。',
      author: 'Bridyra Official',
      body: [
        '近期产品优化重点是让扫描匹配从发起到结果查看的路径更清晰。',
        '费用说明与状态提示已进一步整理，帮助用户理解每一步的含义。',
        '后续能力变化将继续通过官方「新闻与动态」发布。',
      ],
    },
  },
  {
    id: 'N1004',
    slug: 'compliance-trends-2026',
    category: 'industry-insights',
    publishedAt: '2026-10-12',
    featured: false,
    pin: false,
    views: 2460,
    heat: 2800,
    showViews: true,
    showHeat: true,
    cover: 3,
    en: {
      title: 'Industry Insight: Compliance Trends in Digital Debt Collaboration',
      summary: 'A brief look at institutional onboarding, review standards, and disclosure expectations.',
      author: 'Bridyra Official',
      body: [
        'Digital debt collaboration continues to emphasize institutional qualification, authorization chains, and transparent disclosure.',
        'Order authenticity, source-of-funds review, and data protection remain core expectations across partner markets.',
        'Bridyra publishes industry notes for informational context only; they are not legal advice or jurisdictional guidance.',
      ],
    },
    zh: {
      title: '行业观点：数字债务协作中的合规趋势',
      summary: '简要梳理机构准入、复核标准与信息披露方面的常见关注点。',
      author: 'Bridyra Official',
      body: [
        '数字债务协作持续强调机构资质、授权链路与信息披露透明度。',
        '订单真实性、资金来源核查与数据保护，仍是合作市场的核心要求。',
        'Bridyra 发布的行业观察仅供信息参考，不构成法律意见或司法管辖区指引。',
      ],
    },
  },
  {
    id: 'N1005',
    slug: 'institutional-partnership-framework',
    category: 'company-news',
    publishedAt: '2026-09-20',
    featured: false,
    pin: false,
    views: 3188,
    heat: 3600,
    showViews: true,
    showHeat: false,
    cover: 4,
    en: {
      title: 'How Bridyra Works with Partner Institutions',
      summary: 'A plain-language overview of roles between partner institutions and Bridyra.',
      author: 'Bridyra Official',
      body: [
        'Partner institutions remain responsible for borrower outreach, preliminary review, and follow-up services under their own processes.',
        'Bridyra focuses on review, standardization, risk stratification, intelligent matching, and digital settlement within the partnership framework.',
        'Clear role separation helps keep accounting boundaries and operating responsibilities understandable for counterparties.',
      ],
    },
    zh: {
      title: 'Bridyra 如何与合作机构协同',
      summary: '用简明语言说明合作机构与 Bridyra 的职责边界。',
      author: 'Bridyra Official',
      body: [
        '合作机构继续按其自身流程负责客户触达、初步审核与后续服务。',
        'Bridyra 在合作框架内聚焦复核、标准化、风险分层、智能匹配与数字结算。',
        '清晰的角色分离有助于合作方理解账务边界与运营职责。',
      ],
    },
  },
  {
    id: 'N1006',
    slug: 'settlement-rails-overview',
    category: 'product-updates',
    publishedAt: '2026-09-08',
    featured: false,
    pin: false,
    views: 1720,
    heat: 1900,
    showViews: true,
    showHeat: true,
    cover: 5,
    en: {
      title: 'Product Note: Digital Settlement Visibility',
      summary: 'Why settlement tracking and status clarity matter in multi-party workflows.',
      author: 'Bridyra Official',
      body: [
        'Multi-party debt workflows benefit when settlement status is visible to the teams that need to act next.',
        'Bridyra continues to refine product messaging around settlement progress without presenting settlement as risk-free.',
        'Operational details for partners remain subject to the applicable agreements and onboarding requirements.',
      ],
    },
    zh: {
      title: '产品说明：数字结算可见性',
      summary: '说明多方协作流程中结算状态清晰度的价值。',
      author: 'Bridyra Official',
      body: [
        '在多方债务协作中，结算状态对需要执行下一步的团队应当足够可见。',
        'Bridyra 持续完善结算进度相关的产品表达，同时不会将结算表述为无风险。',
        '面向合作方的运营细节仍以适用协议与准入要求为准。',
      ],
    },
  },
]

export const newsSlugs = newsArticles.map((item) => item.slug)

function localeField(article, locale) {
  return locale === 'zh-CN' ? article.zh : article.en
}

export function localizeNews(article, locale = 'en-US') {
  if (!article) return null
  const copy = localeField(article, locale)
  return {
    id: article.id,
    slug: article.slug,
    category: article.category,
    publishedAt: article.publishedAt,
    featured: article.featured,
    pin: article.pin,
    views: article.views,
    heat: article.heat,
    showViews: article.showViews !== false,
    showHeat: article.showHeat !== false,
    cover: article.cover,
    title: copy.title,
    summary: copy.summary,
    author: copy.author,
    body: copy.body,
  }
}

export function listNews({ locale = 'en-US', category = '', featuredOnly = false } = {}) {
  return newsArticles
    .filter((item) => (!category || item.category === category) && (!featuredOnly || item.featured || item.pin))
    .map((item) => localizeNews(item, locale))
    .sort((a, b) => {
      if (a.pin !== b.pin) return a.pin ? -1 : 1
      if (a.featured !== b.featured) return a.featured ? -1 : 1
      return String(b.publishedAt).localeCompare(String(a.publishedAt))
    })
}

export function getNewsBySlug(slug, locale = 'en-US') {
  const article = newsArticles.find((item) => item.slug === slug)
  return localizeNews(article, locale)
}

export function relatedNews(slug, locale = 'en-US', limit = 3) {
  const current = newsArticles.find((item) => item.slug === slug)
  if (!current) return listNews({ locale }).slice(0, limit)
  return newsArticles
    .filter((item) => item.slug !== slug)
    .sort((a, b) => {
      const sameCategory = (b.category === current.category) - (a.category === current.category)
      if (sameCategory) return sameCategory
      return String(b.publishedAt).localeCompare(String(a.publishedAt))
    })
    .slice(0, limit)
    .map((item) => localizeNews(item, locale))
}
