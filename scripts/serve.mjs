import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'
import { gzipSync } from 'node:zlib'
import { localePrefixes, locales, localizedPath, pageContext, publishedPaths } from '../src/seo/site.js'

const root = resolve('dist')
const paths = new Set(publishedPaths)
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.xml': 'application/xml', '.txt': 'text/plain', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.mp4': 'video/mp4', '.ogv': 'video/ogg', '.webm': 'video/webm', '.pdf': 'application/pdf' }
const requestedPort = Number(process.env.PORT || 4173)
const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost')
    let path = decodeURIComponent(url.pathname)
    const legacyLanguage = String(url.searchParams.get('lang') || '').replaceAll('_', '-')
    const requestedLocale = locales.find((locale) => locale.toLowerCase() === legacyLanguage.toLowerCase())
    if (requestedLocale) {
      url.searchParams.delete('lang')
      const search = url.searchParams.toString()
      response.writeHead(301, { Location: `${localizedPath(path, requestedLocale)}${search ? `?${search}` : ''}` })
      response.end()
      return
    }
    const withoutEnglishPrefix = path === '/en' || path === '/en/' ? '/' : path.startsWith('/en/') ? path.slice(3) || '/' : path
    const comparable = (value) => value === '/' ? '/' : value.replace(/\/+$/, '')
    const canonical = publishedPaths.find((publishedPath) => comparable(publishedPath) === comparable(withoutEnglishPrefix))
    if (canonical && canonical !== path) {
      response.writeHead(301, { Location: canonical + url.search })
      response.end()
      return
    }
    let status = 200
    let file
    if (paths.has(path)) file = resolve(root, `.${path}`, 'index.html')
    else if (path.startsWith('/assets/') || path.startsWith('/news-media/') || path.startsWith('/documents/') || ['/robots.txt', '/sitemap.xml'].includes(path)) file = resolve(root, `.${path}`)
    else {
      const prefix = localePrefixes[pageContext(path).locale]
      file = resolve(root, prefix ? `${prefix}/404.html` : '404.html')
      status = 404
    }
    if (!file.startsWith(root + sep)) throw new Error('Invalid path')
    let body
    try { body = await readFile(file) } catch { file = resolve(root, '404.html'); body = await readFile(file); status = 404 }
    const compress = /\bgzip\b/.test(request.headers['accept-encoding'] || '') && ['.html', '.js', '.css', '.xml', '.txt', '.svg'].includes(extname(file))
    if (compress) body = gzipSync(body)
    const immutableAsset = path.startsWith('/assets/') || path.startsWith('/news-media/')
    response.writeHead(status, { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Cache-Control': status === 200 && immutableAsset ? 'public, max-age=31536000, immutable' : 'no-cache', 'X-Content-Type-Options': 'nosniff', Vary: 'Accept-Encoding', ...(compress ? { 'Content-Encoding': 'gzip' } : {}) })
    response.end(request.method === 'HEAD' ? undefined : body)
  } catch {
    response.writeHead(400, { 'Content-Type': 'text/plain' })
    response.end('Bad request')
  }
})
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') server.listen(0, '127.0.0.1')
  else throw error
})
server.listen(requestedPort, '127.0.0.1', () => console.log(`Bridyra preview: http://127.0.0.1:${server.address().port}`))
