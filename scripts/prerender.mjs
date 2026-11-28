import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { render } from '../dist-ssr/entry-server.js'
import { locales, pagePath, publishedPaths, siteOrigin } from '../src/seo/site.js'

const template = await readFile('dist/index.html', 'utf8')
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))
// Every statically rendered route needs its CSS before JavaScript is available.
const styles = [...new Set(Object.values(manifest).flatMap((entry) => entry.css || []))]
  .filter((file) => !template.includes(`/${file}`))
  .map((file) => `<link rel="stylesheet" href="/${file}">`).join('\n')
const paths = publishedPaths

function renderDocument(result) {
  const context = encodeURIComponent(JSON.stringify({
    page: result.page,
    locale: result.locale,
    slug: result.slug || '',
  }))
  return template.replace(/<html lang="[^"]*"(?: dir="[^"]*")?/, `<html lang="${result.locale}" dir="${result.locale === 'ar-SA' ? 'rtl' : 'ltr'}"`)
    .replace('<!--seo-head-->', `${result.head}\n${styles}`)
    .replace('<div id="app"></div>', `<div id="app" data-prerender-context="${context}">${result.html}</div>`)
}

const errorPaths = locales.map((locale) => `${pagePath('home', locale)}404.html`)
for (const path of [...paths, ...errorPaths]) {
  const result = await render(path)
  const output = renderDocument(result)
  const file = resolve('dist', path.endsWith('.html') ? `.${path}` : `.${path}${path.endsWith('/') ? '' : '/'}index.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, output)
}

await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((path) => `  <url><loc>${siteOrigin}${path}</loc></url>`).join('\n')}\n</urlset>\n`)
await writeFile('dist/robots.txt', `User-agent: PerplexityBot\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`)
await writeFile('dist/500.html', '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Service Unavailable | Bridyra</title></head><body><main><h1>Service temporarily unavailable</h1><p>Please try again later.</p><a href="/">Bridyra</a></main></body></html>')
await writeFile('dist/published-paths.json', `${JSON.stringify(paths, null, 2)}\n`)
console.log(`Prerendered ${paths.length} indexable pages, error pages, robots.txt and sitemap.xml.`)
