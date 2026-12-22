import { officialMessages, supportedOfficialLocales } from '../i18n/messages.js'
import legalMessages from '../i18n/legal.local.json' with { type: 'json' }
import { getCachedNewsBySlug, getNewsByNoticeId, newsSlugsByLocale } from '../data/news.js'

function getNewsBySlug(slug, locale) {
  return getCachedNewsBySlug(slug, locale)
}

export const siteOrigin = (
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_APP_SITE_ORIGIN
    ? String(import.meta.env.VITE_APP_SITE_ORIGIN).replace(/\/+$/, '')
    : typeof process !== 'undefined' ? String(process.env.VITE_APP_SITE_ORIGIN || '').replace(/\/+$/, '') : ''
) || 'https://bridyra.com'
export const pageKeys = ['home', 'news', 'about', 'contact', 'privacy', 'terms']
export const footerPageKeys = ['about', 'contact', 'privacy', 'terms']
export const localePrefixes = {
  'en-US': '',
  'de-DE': 'de',
  'ar-SA': 'ar',
  'fr-FR': 'fr',
  'pt-BR': 'pt-br',
  'es-ES': 'es',
  'ru-RU': 'ru',
  'zh-CN': 'zh',
}
export const locales = supportedOfficialLocales.filter((locale) => Object.hasOwn(localePrefixes, locale))
export const newsContentLocales = locales.filter((locale) => (newsSlugsByLocale[locale] || []).length > 0)
const prefixLocales = Object.fromEntries(Object.entries(localePrefixes).filter(([, prefix]) => prefix).map(([locale, prefix]) => [prefix, locale]))
const notFoundLabels = {
  'en-US': 'Page Not Found',
  'de-DE': 'Seite nicht gefunden',
  'ar-SA': 'الصفحة غير موجودة',
  'fr-FR': 'Page introuvable',
  'pt-BR': 'Página não encontrada',
  'es-ES': 'Página no encontrada',
  'ru-RU': 'Страница не найдена',
  'zh-CN': '页面不存在',
}
const organizationSameAs = [
  'https://x.com/Bridyra',
  'https://www.youtube.com/@Bridyra',
  'https://www.tiktok.com/@bridyra',
  'https://www.instagram.com/bridyra',
  'https://t.me/Bridyra',
]

export function pagePath(page = 'home', locale = 'en-US') {
  const segment = localePrefixes[locale] || ''
  const prefix = segment ? `/${segment}` : ''
  if (page === 'news') return `${prefix}/news/`
  return page === 'home' ? `${prefix}/` : `${prefix}/${page}`
}

export function newsDetailPath(slug, locale = 'en-US') {
  return `${pagePath('news', locale)}${slug}`
}

export function experienceDetailPath(slug, locale = 'en-US') {
  return `${pagePath('experiences', locale)}/${slug}`
}

export function withUiLocale(path, locale) {
  return !locale || !locales.includes(locale) ? path : localizedPath(path, locale)
}

export const publishedPaths = [
  ...locales.flatMap((locale) => pageKeys.map((page) => pagePath(page, locale))),
  ...newsContentLocales.flatMap((locale) => (
    newsSlugsByLocale[locale].map((slug) => newsDetailPath(slug, locale))
  )),
]

export function pageContext(pathname) {
  const parts = String(pathname || '/').split('/').filter(Boolean)
  if (parts[0] === '404.html') return { locale: 'en-US', page: 'notFound' }
  const locale = prefixLocales[parts[0]] || 'en-US'
  if (locale !== 'en-US') parts.shift()
  if (parts[0] === '404.html') return { locale, page: 'notFound' }
  if (parts.length === 0) return { locale, page: 'home' }
  if (parts[0] === 'news' && parts.length === 1) return { locale, page: 'news' }
  if (parts[0] === 'news' && parts.length === 2) return { locale, page: 'news-detail', slug: parts[1] }
  const page = parts.length === 1 && pageKeys.includes(parts[0]) ? parts[0] : 'notFound'
  return { locale, page }
}

export function localizedPath(pathname, locale) {
  if (!locales.includes(locale)) return pathname
  const context = pageContext(pathname)
  if (context.page === 'news-detail') {
    const source = getNewsBySlug(context.slug, context.locale)
    const translated = source ? getNewsByNoticeId(source.noticesId, locale) : null
    return translated ? newsDetailPath(translated.slug, locale) : pagePath('news', locale)
  }
  if (pageKeys.includes(context.page)) return pagePath(context.page, locale)
  return pagePath('home', locale)
}

export function isPublishedPath(pathname) {
  const path = String(pathname || '/').replace(/\/index\.html$/, '/').replace(/index\.html$/, '/')
  const canonical = path === '/en' || path === '/en/' ? '/' : path.startsWith('/en/') ? path.slice(3) || '/' : path
  const comparable = (value) => value === '/' ? '/' : value.replace(/\/+$/, '')
  return publishedPaths.some((publishedPath) => comparable(publishedPath) === comparable(canonical))
}

export function pageLabel(page, locale) {
  const language = locales.includes(locale) ? locale : 'en-US'
  const messages = officialMessages[language] || officialMessages['en-US']
  const fallback = officialMessages['en-US']
  const official = messages.official
  const drilldown = messages.drilldown
  const labels = {
    home: [official.hero.title, official.hero.accent].filter(Boolean).join(' '),
    news: official.news.title,
    'news-detail': official.news.title,
    about: drilldown.pages.about,
    contact: drilldown.pages.contact,
    privacy: drilldown.pages.privacy.title,
    terms: drilldown.pages.terms.title,
    notFound: notFoundLabels[language],
    back: drilldown.pages.back,
  }
  return labels[page] || labels.notFound
}

export function faqItems(locale) {
  const copy = officialMessages[locale]?.official?.faq || officialMessages['en-US'].official.faq
  return [1, 2, 3, 4, 5].map((index) => ({ name: copy[`q${index}`], text: copy[`a${index}`] }))
}

export function metadata(page, locale, options = {}) {
  const language = locales.includes(locale) ? locale : 'en-US'
  const slug = options.slug
  if (page === 'news-detail') {
    const article = getNewsBySlug(slug, language)
    if (!article) {
      return {
        title: `${pageLabel('news-detail', language)} | Bridyra`,
        description: pageLabel('news-detail', language),
        canonical: slug ? `${siteOrigin}${newsDetailPath(slug, language)}` : `${siteOrigin}${pagePath('news', language)}`,
        robots: 'noindex, follow',
        locale: language,
      }
    }
    return {
      title: `${article.title} | Bridyra`,
      description: article.summary,
      canonical: `${siteOrigin}${newsDetailPath(article.slug, language)}`,
      robots: 'index, follow',
      locale: language,
      article,
    }
  }
  const messages = officialMessages[language] || officialMessages['en-US']
  const legal = legalMessages[language] || legalMessages['en-US']
  const descriptions = {
    home: messages.official.hero.description,
    news: messages.official.news.description,
    about: messages.official.platform.description,
    contact: messages.official.contact.intro,
    privacy: legal.privacy.intro,
    terms: legal.terms.intro,
  }
  descriptions.notFound = pageLabel('notFound', language)
  return { title: `${options.title || pageLabel(page, language)} | Bridyra`, description: descriptions[page], canonical: `${siteOrigin}${pagePath(page, language)}`, robots: page === 'notFound' || !locales.includes(locale) ? 'noindex, follow' : 'index, follow', locale: language }
}

export function structuredData(page, locale, logo, options = {}) {
  const data = metadata(page, locale, options)
  const organization = {
    '@type': 'Organization',
    '@id': `${siteOrigin}/#organization`,
    name: 'Bridyra',
    legalName: 'BRIDYRA PTY LTD',
    url: siteOrigin,
    logo,
    email: 'business@bridyra.com',
    foundingDate: '2026-08-11',
    identifier: [
      { '@type': 'PropertyValue', propertyID: 'ACN', value: '701 263 907' },
      { '@type': 'PropertyValue', propertyID: 'FinCEN Money Services Business (MSB) registration number', value: '31000340602259' },
    ],
    address: { '@type': 'PostalAddress', streetAddress: '120 Collins St', addressLocality: 'Melbourne', addressRegion: 'VIC', postalCode: '3000', addressCountry: 'AU' },
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: 'business@bridyra.com', url: `${siteOrigin}${pagePath('contact', 'en-US')}` },
  }
  if (organizationSameAs.length) organization.sameAs = organizationSameAs
  const graph = [organization, { '@type': 'WebSite', '@id': `${siteOrigin}/#website`, url: siteOrigin, name: 'Bridyra', publisher: { '@id': organization['@id'] }, inLanguage: locales }]
  if (page !== 'notFound') graph.push({ '@type': 'WebPage', '@id': data.canonical, url: data.canonical, name: data.title, description: data.description, inLanguage: locale, isPartOf: { '@id': `${siteOrigin}/#website` } })
  if (page === 'home') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${data.canonical}#faq`,
      url: data.canonical,
      inLanguage: locale,
      mainEntity: faqItems(locale).map((item) => ({ '@type': 'Question', name: item.name, acceptedAnswer: { '@type': 'Answer', text: item.text } })),
    })
  }
  if (page === 'home') {
    const platform = (officialMessages[locale] || officialMessages['en-US']).official.platform
    graph.push({
      '@type': 'Service',
      '@id': `${data.canonical}#service`,
      name: platform.title,
      description: platform.description,
      url: data.canonical,
      inLanguage: locale,
      provider: { '@id': organization['@id'] },
    })
  }
  if (page === 'news-detail' && data.article) {
    graph.push({
      '@type': 'NewsArticle',
      '@id': `${data.canonical}#article`,
      headline: data.article.title,
      description: data.article.summary,
      datePublished: data.article.publishedAt,
      ...(data.article.modifiedAt ? { dateModified: data.article.modifiedAt } : {}),
      ...(data.article.coverUrl ? { image: new URL(data.article.coverUrl, siteOrigin).href } : {}),
      author: { '@type': 'Organization', name: data.article.author || 'Bridyra Official' },
      publisher: { '@id': organization['@id'] },
      mainEntityOfPage: data.canonical,
      inLanguage: locale,
    })
  }
  if (page !== 'notFound') {
    const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Bridyra', item: `${siteOrigin}${pagePath('home', locale)}` }]
    if (page === 'news-detail' && data.article) {
      crumbs.push({ '@type': 'ListItem', position: 2, name: pageLabel('news', locale), item: `${siteOrigin}${pagePath('news', locale)}` })
      crumbs.push({ '@type': 'ListItem', position: 3, name: data.article.title, item: data.canonical })
    } else if (page !== 'home') {
      crumbs.push({ '@type': 'ListItem', position: 2, name: pageLabel(page, locale), item: data.canonical })
    }
    graph.push({ '@type': 'BreadcrumbList', '@id': `${data.canonical}#breadcrumb`, itemListElement: crumbs })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}

export function applyDocumentLocale(locale) {
  if (typeof document === 'undefined') return
  document.documentElement.lang = locales.includes(locale) ? locale : 'en-US'
  document.documentElement.dir = locale === 'ar-SA' ? 'rtl' : 'ltr'
}

export function renderHead(page, locale, image, logo, options = {}) {
  const data = metadata(page, locale, options)
  const socialImage = page === 'news-detail' && data.article?.coverUrl
    ? new URL(data.article.coverUrl, siteOrigin).href
    : image
  const verification = typeof import.meta !== 'undefined' && import.meta.env?.VITE_GSC_VERIFICATION
  const meta = (name, content, property = false) => `<meta ${property ? 'property' : 'name'}="${name}" content="${escapeHtml(content)}">`
  const alternateHref = (language) => {
    if (page === 'news-detail' && data.article) {
      const translated = getNewsByNoticeId(data.article.noticesId, language)
      return translated ? `${siteOrigin}${newsDetailPath(translated.slug, language)}` : ''
    }
    const listPage = page === 'news-detail' ? 'news' : page
    return `${siteOrigin}${pagePath(listPage, language)}`
  }
  const alternateLanguages = page === 'news-detail' && data.article
    ? newsContentLocales.filter((language) => alternateHref(language))
    : locales
  return [
    `<title>${escapeHtml(data.title)}</title>`, meta('description', data.description), meta('robots', data.robots), ...(page === 'notFound' ? [] : [`<link rel="canonical" href="${data.canonical}">`]),
    ...(page === 'notFound' ? [] : [...alternateLanguages.map((language) => `<link rel="alternate" hreflang="${language}" href="${alternateHref(language)}">`), `<link rel="alternate" hreflang="x-default" href="${alternateHref('en-US') || data.canonical}">`]),
    meta('og:type', page === 'news-detail' ? 'article' : 'website', true), meta('og:site_name', 'Bridyra', true), meta('og:title', data.title, true), meta('og:description', data.description, true), meta('og:url', data.canonical, true), meta('og:image', socialImage, true), meta('og:image:alt', page === 'news-detail' && data.article ? data.article.title : 'Bridyra global debt management network', true), meta('og:locale', locale.replace('-', '_'), true),
    meta('twitter:card', 'summary_large_image'), meta('twitter:title', data.title), meta('twitter:description', data.description), meta('twitter:image', socialImage),
    ...(verification ? [meta('google-site-verification', verification)] : []),
    `<script type="application/ld+json">${JSON.stringify(structuredData(page, locale, logo, options)).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n    ')
}
