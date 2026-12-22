// Build-time generators for robots.txt, sitemap.xml and llms.txt.
// Shared by scripts/prerender.mjs (writes the files) and scripts/check-seo.mjs (verifies them).
import { officialMessages } from '../i18n/messages.js'
import { getNewsByNoticeId, loadNews } from '../data/news.js'
import { locales, newsContentLocales, newsDetailPath, pageContext, pagePath, siteOrigin } from './site.js'

// Search and AI crawlers that are named explicitly so CDN or bot-management rules
// can be audited against this list. Every group allows the whole public site.
export const allowedCrawlers = [
  'Googlebot',
  'Bingbot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
]

export function robotsTxt(origin = siteOrigin) {
  const groups = [...allowedCrawlers, '*'].map((agent) => `User-agent: ${agent}\nAllow: /\n`)
  return `${groups.join('\n')}\nSitemap: ${origin}/sitemap.xml\n`
}

const isoDate = (value) => (/^\d{4}-\d{2}-\d{2}/.test(String(value || '')) ? String(value).slice(0, 10) : '')

// lastmod is only emitted where a real content date exists (news articles and news indexes).
export function lastModified(path) {
  const context = pageContext(path)
  if (context.page === 'news-detail') {
    const article = loadNews(context.locale).find((item) => item.slug === context.slug)
    return article ? isoDate(article.modifiedAt) || isoDate(article.publishedAt) : ''
  }
  if (context.page === 'news') {
    return loadNews(context.locale)
      .map((article) => isoDate(article.modifiedAt) || isoDate(article.publishedAt))
      .filter(Boolean)
      .sort()
      .pop() || ''
  }
  return ''
}

// Same alternate-language rule as the <link rel="alternate" hreflang> tags rendered in <head> (renderHead in site.js).
export function alternateLinks(path, origin = siteOrigin) {
  const context = pageContext(path)
  let links
  if (context.page === 'news-detail') {
    const article = loadNews(context.locale).find((item) => item.slug === context.slug)
    if (!article) return []
    links = newsContentLocales.flatMap((hreflang) => {
      const translated = getNewsByNoticeId(article.noticesId, hreflang)
      return translated ? [{ hreflang, href: `${origin}${newsDetailPath(translated.slug, hreflang)}` }] : []
    })
  } else {
    links = locales.map((hreflang) => ({ hreflang, href: `${origin}${pagePath(context.page, hreflang)}` }))
  }
  const english = links.find((link) => link.hreflang === 'en-US')
  return [...links, { hreflang: 'x-default', href: english ? english.href : `${origin}${path}` }]
}

export function sitemapXml(paths, origin = siteOrigin) {
  const entries = paths.map((path) => {
    const lastmod = lastModified(path)
    const alternates = alternateLinks(path, origin).map((link) => `<xhtml:link rel="alternate" hreflang="${link.hreflang}" href="${link.href}"/>`).join('')
    return `  <url><loc>${origin}${path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}${alternates}</url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`
}

const oneLine = (value) => String(value || '').replace(/\s+/g, ' ').trim()

// llms.txt (https://llmstxt.org): a plain Markdown map of the site for AI assistants.
// All wording comes from the published site copy so the file never states anything the site does not.
export function llmsTxt(origin = siteOrigin) {
  const en = officialMessages['en-US']
  const copy = en.official
  const pages = en.drilldown.pages
  const link = (label, path, note) => `- [${oneLine(label)}](${origin}${path})${note ? `: ${oneLine(note)}` : ''}`
  const languageNames = { 'en-US': 'English', 'zh-CN': 'Chinese', 'de-DE': 'German', 'ar-SA': 'Arabic', 'fr-FR': 'French', 'pt-BR': 'Portuguese (Brazil)', 'es-ES': 'Spanish', 'ru-RU': 'Russian' }
  const news = loadNews('en-US').slice(0, 10)
  const faq = [1, 2, 3, 4, 5].map((index) => ({ q: copy.faq[`q${index}`], a: copy.faq[`a${index}`] })).filter((item) => item.q && item.a)
  return [
    '# Bridyra',
    '',
    `> ${oneLine(copy.hero.description)}`,
    '',
    '## Company',
    '',
    '- Legal name: BRIDYRA PTY LTD',
    '- Australian Company Number (ACN): 701 263 907',
    '- Registered in Victoria, Australia',
    '- Contact: business@bridyra.com',
    '',
    '## Main pages',
    '',
    link('Home', pagePath('home', 'en-US'), `${copy.hero.title} ${copy.hero.accent}`),
    link(pages.about, pagePath('about', 'en-US'), copy.platform.description),
    link(copy.news.title, pagePath('news', 'en-US'), copy.news.description),
    link(pages.contact, pagePath('contact', 'en-US'), copy.contact.intro),
    '',
    ...(news.length ? ['## Latest news', '', ...news.map((article) => link(article.title, newsDetailPath(article.slug, 'en-US'), article.summary)), ''] : []),
    ...(faq.length ? ['## FAQ', '', ...faq.flatMap((item) => [`### ${oneLine(item.q)}`, '', oneLine(item.a), '']) ] : []),
    '## Other languages',
    '',
    ...locales.filter((locale) => locale !== 'en-US').map((locale) => link(languageNames[locale] || locale, pagePath('home', locale))),
    '',
    '## Optional',
    '',
    link(pages.privacy.title, pagePath('privacy', 'en-US')),
    link(pages.terms.title, pagePath('terms', 'en-US')),
    link('Sitemap', '/sitemap.xml'),
    '',
  ].join('\n')
}
