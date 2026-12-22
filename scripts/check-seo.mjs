import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import { resolve } from 'node:path'
import { parse, parseFragment } from 'parse5'
import { loadNews } from '../src/data/news.js'
import { localePrefixes, locales, newsDetailPath, pageContext, pageKeys, pagePath, publishedPaths, siteOrigin, withUiLocale } from '../src/seo/site.js'
import { alternateLinks, lastModified, llmsTxt, robotsTxt } from '../src/seo/crawl-files.js'

function elements(node, predicate) {
  return [...(predicate(node) ? [node] : []), ...(node.childNodes || []).flatMap((child) => elements(child, predicate))]
}
const attr = (node, name) => node.attrs?.find((item) => item.name === name)?.value
const text = (node) => node.nodeName === '#text' ? node.value : (node.childNodes || []).map(text).join('')
const prerenderContext = (doc) => JSON.parse(decodeURIComponent(attr(elements(doc, (node) => attr(node, 'id') === 'app')[0], 'data-prerender-context')))
const paths = locales.flatMap((locale) => pageKeys.map((page) => ({ path: pagePath(page, locale), locale })))
const titles = new Set()
const descriptions = new Set()
assert.equal(withUiLocale('/zh/news/example', 'fr-FR'), '/fr/news/')
assert.equal(withUiLocale('/news/example', 'en-US'), '/news/')
const sourceArticle = loadNews('zh-CN')[0]
assert.ok(sourceArticle, 'source-language news fixture')
const translatedArticle = loadNews('fr-FR').find((article) => article.noticesId === sourceArticle.noticesId)
assert.ok(translatedArticle, 'cross-language news fixture')
assert.equal(
  withUiLocale(newsDetailPath(sourceArticle.slug, 'zh-CN'), 'fr-FR'),
  newsDetailPath(translatedArticle.slug, 'fr-FR'),
)
assert.equal(pagePath('news', 'en-US'), '/news/')
assert.equal(pagePath('news', 'zh-CN'), '/zh/news/')
assert.equal(pagePath('news', 'de-DE'), '/de/news/')
assert.equal(pagePath('home', 'pt-BR'), '/pt-br/')
for (const { path, locale } of paths) {
  const html = await readFile(resolve('dist', `.${path}`, 'index.html'), 'utf8')
  const doc = parse(html)
  assert.deepEqual(prerenderContext(doc), { ...pageContext(path), slug: pageContext(path).slug || '' }, `${path}: prerender context`)
  const one = (tag, key, value) => {
    const found = elements(doc, (node) => node.tagName === tag && (!key || attr(node, key) === value))
    assert.equal(found.length, 1, `${path}: exactly one ${tag} ${key || ''}=${value || ''}`)
    return found[0]
  }
  assert.equal(attr(one('html'), 'lang'), locale)
  assert.equal(attr(one('html'), 'dir'), locale === 'ar-SA' ? 'rtl' : 'ltr')
  const title = text(one('title'))
  const description = attr(one('meta', 'name', 'description'), 'content')
  assert.ok(title && description)
  assert.ok(!titles.has(title), `${path}: duplicate title`)
  assert.ok(!descriptions.has(description), `${path}: duplicate description`)
  titles.add(title); descriptions.add(description)
  assert.equal(attr(one('link', 'rel', 'canonical'), 'href'), siteOrigin + path)
  assert.equal(attr(one('meta', 'name', 'robots'), 'content'), 'index, follow')
  assert.ok(text(one('h1')).trim())
  const minimumStaticBodyLength = locale === 'zh-CN' ? 50 : 100
  assert.ok(text(one('main')).trim().length >= minimumStaticBodyLength, `${path}: missing static body`)
  assert.ok(!text(doc).includes('$XXM+') && !text(doc).includes('XXK+'), `${path}: placeholder metrics`)
  const alternates = elements(doc, (node) => node.tagName === 'link' && attr(node, 'hreflang'))
  assert.equal(alternates.length, locales.length + 1)
  assert.deepEqual(new Set(alternates.map((alternate) => attr(alternate, 'hreflang'))), new Set([...locales, 'x-default']))
  for (const alternate of alternates) assert.ok(paths.some((entry) => siteOrigin + entry.path === attr(alternate, 'href')))
  const schema = JSON.parse(text(one('script', 'type', 'application/ld+json')))
  const types = schema['@graph'].map((item) => item['@type'])
  assert.ok(types.includes('Organization'))
  assert.ok(types.includes('WebSite'))
  assert.ok(types.includes('WebPage'))
  assert.ok(types.includes('BreadcrumbList'), `${path}: BreadcrumbList`)
  if (path === pagePath('home', locale)) {
    const faq = schema['@graph'].find((item) => item['@type'] === 'FAQPage')
    assert.ok(faq?.mainEntity?.length >= 5, `${path}: FAQPage`)
    const faqSections = elements(doc, (node) => node.tagName === 'section' && attr(node, 'id') === 'faq')
    assert.equal(faqSections.length, 1, `${path}: exactly one FAQ section`)
    const normalize = (value) => String(value).replace(/\s+/g, ' ').trim()
    const renderedQuestions = elements(faqSections[0], (node) => node.tagName === 'summary').map((node) => normalize(text(node)))
    const schemaQuestions = faq.mainEntity.map((item) => normalize(item.name))
    assert.deepEqual(renderedQuestions, schemaQuestions, `${path}: rendered FAQ questions must match FAQPage schema`)
  }
  const organization = schema['@graph'].find((item) => item['@type'] === 'Organization')
  assert.ok(organization.identifier.some((item) => item.propertyID === 'ACN'), `${path}: ACN identifier`)
  assert.ok(organization.identifier.some((item) => item.value === '31000340602259'), `${path}: FinCEN MSB identifier`)
  if (path === pagePath('home', locale)) assert.equal(schema['@graph'].filter((item) => item['@type'] === 'Service').length, 1, `${path}: Service schema`)
  if (organization.sameAs) assert.ok(organization.sameAs.every((url) => String(url).startsWith('https://')), `${path}: sameAs`)
  for (const node of elements(doc, (node) => ['img', 'script', 'link'].includes(node.tagName))) {
    const source = attr(node, 'src') || (['stylesheet', 'icon', 'modulepreload'].includes(attr(node, 'rel')) ? attr(node, 'href') : '')
    if (source?.startsWith('/')) await access(resolve('dist', `.${source}`))
    if (node.tagName === 'img') {
      const alt = attr(node, 'alt')
      const loading = attr(node, 'loading')
      assert.notEqual(alt, undefined, `${path}: image alt`)
      if (alt) assert.ok(Number(attr(node, 'width')) > 0 && Number(attr(node, 'height')) > 0, `${path}: content image dimensions`)
      if (attr(node, 'fetchpriority') === 'high') assert.notEqual(loading, 'lazy', `${path}: LCP image must not be lazy`)
      else if (loading !== undefined) assert.equal(loading, 'lazy', `${path}: invalid image loading mode`)
    }
  }
  for (const node of elements(doc, (node) => node.tagName === 'a')) {
    const href = attr(node, 'href')
    assert.ok(href && !href.startsWith('/#/'), `${path}: invalid link`)
    if (href.startsWith('#')) assert.ok(elements(doc, (node) => attr(node, 'id') === href.slice(1)).length, `${path}: missing anchor ${href}`)
    if (href.startsWith('/')) {
      const destination = new URL(href, siteOrigin)
      const destinationPath = decodeURIComponent(destination.pathname)
      const knownPage = paths.some((entry) => entry.path === destinationPath)
      if (!knownPage) await access(resolve('dist', `.${destinationPath}`))
      if (destinationPath === path && destination.hash) {
        assert.ok(elements(doc, (node) => attr(node, 'id') === destination.hash.slice(1)).length, `${path}: missing anchor ${href}`)
      }
    }
  }
}
const hasClass = (node, className) => String(attr(node, 'class') || '').split(/\s+/).includes(className)
for (const locale of locales) {
  const prefix = localePrefixes[locale]
  const file = resolve('dist', prefix || '.', '404.html')
  const notFound = parse(await readFile(file, 'utf8'))
  assert.deepEqual(prerenderContext(notFound), { page: 'notFound', locale, slug: '' }, `${file}: prerender context`)
  assert.equal(attr(elements(notFound, (node) => node.tagName === 'html')[0], 'lang'), locale)
  assert.equal(attr(elements(notFound, (node) => node.tagName === 'meta' && attr(node, 'name') === 'robots')[0], 'content'), 'noindex, follow')
  assert.equal(elements(notFound, (node) => hasClass(node, 'news-header')).length, 1, `${file}: shared news header`)
  assert.equal(elements(notFound, (node) => hasClass(node, 'language-select')).length, 1, `${file}: language dropdown`)
  assert.equal(elements(notFound, (node) => hasClass(node, 'information-header')).length, 0, `${file}: must not render legacy header`)
}
const detailPaths = publishedPaths.filter((path) => pageContext(path).page === 'news-detail')
for (const path of detailPaths) {
  const html = await readFile(resolve('dist', `.${path}`, 'index.html'), 'utf8')
  const detail = parse(html)
  assert.equal(prerenderContext(detail).page, 'news-detail', `${path}: prerender page context`)
  assert.equal(attr(elements(detail, (node) => node.tagName === 'meta' && attr(node, 'name') === 'robots')[0], 'content'), 'index, follow')
  assert.equal(attr(elements(detail, (node) => node.tagName === 'link' && attr(node, 'rel') === 'canonical')[0], 'href'), siteOrigin + path)
  assert.ok(text(elements(detail, (node) => node.tagName === 'h1')[0]).trim(), `${path}: article heading`)
  const context = pageContext(path)
  const article = loadNews(context.locale).find((item) => item.slug === context.slug)
  assert.ok(article, `${path}: source article exists`)
  const bodies = elements(detail, (node) => hasClass(node, 'content'))
  assert.equal(bodies.length, 1, `${path}: one static article body`)
  const expectedBody = parseFragment(article.bodyHtml || (article.body || []).map((part) => `<p>${part}</p>`).join(''))
  const normalizeText = (node) => text(node).replace(/\s+/g, ' ').trim()
  const expectedText = normalizeText(expectedBody)
  assert.equal(normalizeText(bodies[0]), expectedText, `${path}: complete static article body matches source`)
  const media = (node) => elements(node, (item) => ['img', 'video', 'audio', 'iframe'].includes(item.tagName))
  assert.ok(expectedText || media(expectedBody).length, `${path}: article body has text or media`)
  assert.deepEqual(media(bodies[0]).map((node) => [node.tagName, attr(node, 'src')]), media(expectedBody).map((node) => [node.tagName, attr(node, 'src')]), `${path}: static article media matches source`)
  const schemaNode = elements(detail, (node) => node.tagName === 'script' && attr(node, 'type') === 'application/ld+json')[0]
  const schema = JSON.parse(text(schemaNode))
  assert.ok(schema['@graph'].some((item) => item['@type'] === 'NewsArticle'), `${path}: NewsArticle schema`)
}
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
for (const path of publishedPaths) assert.ok(sitemap.includes(`<loc>${siteOrigin}${path}</loc>`), `${path}: sitemap entry`)
assert.ok(!sitemap.includes('404') && !sitemap.includes('privacy-policy'))
for (const path of publishedPaths) {
  const lastmod = lastModified(path)
  if (lastmod) assert.ok(sitemap.includes(`<loc>${siteOrigin}${path}</loc><lastmod>${lastmod}</lastmod>`), `${path}: sitemap lastmod`)
}
for (const path of publishedPaths) {
  for (const link of alternateLinks(path)) assert.ok(sitemap.includes(`<xhtml:link rel="alternate" hreflang="${link.hreflang}" href="${link.href}"/>`), `${path}: sitemap hreflang ${link.hreflang}`)
}
const robots = await readFile('dist/robots.txt', 'utf8')
assert.equal(robots, robotsTxt(), 'robots.txt crawler policy')
assert.ok(!/^Disallow:\s*\/\s*$/m.test(robots), 'robots.txt must not block the whole site')
const llms = await readFile('dist/llms.txt', 'utf8')
assert.equal(llms, llmsTxt(), 'llms.txt content')
assert.ok(llms.startsWith('# Bridyra\n\n> '), 'llms.txt title and summary')
console.log(`SEO checks passed for ${paths.length} base pages and ${detailPaths.length} static news pages: metadata, language links, schema, assets, anchors, sitemap, robots.txt, llms.txt and noindex error page.`)
