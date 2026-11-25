export const newsCategoryKeys = [
  'company-news',
  'announcements',
  'product-updates',
  'industry-insights',
]

export function stripNewsHtml(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function slugifyNewsTitle(title) {
  return String(title || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
}

function normalizeCategory(raw) {
  const value = String(raw || '').trim()
  return newsCategoryKeys.includes(value) ? value : 'company-news'
}

function summarize(item, title) {
  const text = stripNewsHtml(item?.summary || item?.content)
  if (!text) return title || ''
  return text.length > 160 ? `${text.slice(0, 160)}…` : text
}

function coverTone(seed) {
  const n = Number(String(seed || '').replace(/\D/g, '').slice(-2) || 0)
  return n % 6
}

export function normalizeNewsItem(item, index = 0, locale = 'en-US') {
  const noticesId = item?.noticesId != null ? String(item.noticesId) : ''
  const id = item?.id != null ? String(item.id) : noticesId || `news-${index}`
  const title = String(item?.title || '').trim()
  const slug = String(item?.urlSlug || '').trim() || slugifyNewsTitle(title) || noticesId || id
  const content = String(item?.content || '')
  return {
    id,
    noticesId,
    locale,
    slug,
    category: normalizeCategory(item?.subcategory),
    publishedAt: String(item?.releaseDate || '').slice(0, 10),
    modifiedAt: String(item?.modifyTime || item?.createTime || item?.releaseDate || '').slice(0, 10),
    featured: index < 3,
    pin: false,
    views: 0,
    heat: 0,
    showViews: false,
    showHeat: false,
    cover: coverTone(noticesId || id),
    coverUrl: String(item?.titlePageUrl || ''),
    title,
    summary: summarize(item, title),
    author: 'Bridyra Official',
    bodyHtml: content,
    body: stripNewsHtml(content)
      .split(/(?<=[.!?。！？])\s+/)
      .map((part) => part.trim())
      .filter(Boolean)
      .slice(0, 12),
  }
}
