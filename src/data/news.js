/**
 * Build-time news snapshot. Run `npm run news:sync` before a production build.
 * No browser or SSR request is made to the news API.
 */
import snapshot from './news.generated.json' with { type: 'json' }
import { newsCategoryKeys, slugifyNewsTitle } from './news-normalize.js'

export { newsCategoryKeys, slugifyNewsTitle }

const localeEntries = snapshot?.locales && typeof snapshot.locales === 'object'
  ? snapshot.locales
  : {}

export const newsSlugsByLocale = Object.freeze(Object.fromEntries(
  Object.entries(localeEntries).map(([locale, articles]) => [
    locale,
    Array.isArray(articles) ? articles.map((article) => article.slug) : [],
  ]),
))

export const newsSlugs = [...new Set(Object.values(newsSlugsByLocale).flat())]

export function loadNews(locale = 'en-US') {
  const articles = localeEntries[locale]
  return Array.isArray(articles) ? articles : []
}

export function clearNewsCache() {}

export function getCachedNewsBySlug(slug, locale = 'en-US') {
  const target = String(slug || '')
  return loadNews(locale).find((item) => (
    item.slug === target || item.noticesId === target || item.id === target
  )) || null
}

export function listNews({ locale = 'en-US', category = '', featuredOnly = false } = {}) {
  return loadNews(locale).filter((item) => {
    if (category && item.category !== category) return false
    if (featuredOnly && !(item.featured || item.pin)) return false
    return true
  })
}

export function getNewsBySlug(slug, locale = 'en-US') {
  return getCachedNewsBySlug(slug, locale)
}

export function getNewsByNoticeId(noticesId, locale = 'en-US') {
  const target = String(noticesId || '')
  if (!target) return null
  return loadNews(locale).find((item) => item.noticesId === target) || null
}

export function relatedNews(slug, locale = 'en-US', limit = 3) {
  const all = loadNews(locale)
  const current = getCachedNewsBySlug(slug, locale)
  if (!current) return all.slice(0, limit)
  return all
    .filter((item) => item.slug !== current.slug)
    .sort((a, b) => {
      const sameCategory = Number(b.category === current.category) - Number(a.category === current.category)
      if (sameCategory) return sameCategory
      return String(b.publishedAt || '').localeCompare(String(a.publishedAt || ''))
    })
    .slice(0, limit)
}

export function getNewsSlugs(locale = 'en-US') {
  return newsSlugsByLocale[locale] || []
}
