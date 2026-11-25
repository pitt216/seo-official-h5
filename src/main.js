import { createApp, createSSRApp, watch } from 'vue'

import { createOfficialI18n } from '@/i18n'
import App from './App.vue'
import { createSiteRouter } from './router'
import { applyDocumentLocale, localizedPath, locales, pageContext, renderHead, siteOrigin } from './seo/site'
import { installAnalytics } from './seo/analytics'
import shareImage from './assets/figma/global-network.png'
import brandLogo from './assets/figma/brand-logo.png'
import './styles/global.scss'

async function bootstrap() {
  // Preserve old hash-home bookmarks after switching to real URLs.
  if (window.location.hash.startsWith('#/')) {
    const legacy = window.location.hash.slice(1)
    const target = new URL(legacy, window.location.origin)
    window.location.replace(target.origin === window.location.origin ? target.pathname + target.search + target.hash : '/')
    return
  }
  const currentUrl = new URL(window.location.href)
  const requestedLocale = String(currentUrl.searchParams.get('lang') || '').replaceAll('_', '-')
  const legacyLocale = locales.find((locale) => locale.toLowerCase() === requestedLocale.toLowerCase())
  if (legacyLocale) {
    currentUrl.searchParams.delete('lang')
    const search = currentUrl.searchParams.toString()
    window.location.replace(`${localizedPath(currentUrl.pathname, legacyLocale)}${search ? `?${search}` : ''}${currentUrl.hash}`)
    return
  }
  const router = createSiteRouter()
  const routeContext = pageContext(window.location.pathname)
  const { locale } = routeContext
  const i18n = createOfficialI18n(locale)
  const appRoot = document.getElementById('app')
  let prerenderContext
  try {
    prerenderContext = JSON.parse(decodeURIComponent(appRoot.dataset.prerenderContext || ''))
  } catch {
    prerenderContext = null
  }
  const contextMatches = prerenderContext
    && prerenderContext.page === routeContext.page
    && prerenderContext.locale === routeContext.locale
    && prerenderContext.locale === i18n.global.locale.value
    && (prerenderContext.slug || '') === (routeContext.slug || '')
  const hydrate = appRoot.hasChildNodes() && contextMatches
  if (!hydrate) appRoot.replaceChildren()
  const app = (hydrate ? createSSRApp : createApp)(App)
  app.use(router)
  app.use(i18n)
  await router.isReady()

  app.mount('#app')

  const updateHead = () => {
    const route = router.currentRoute.value
    const context = pageContext(route.path)
    const page = route.meta.page || context.page
    const locale = i18n.global.locale.value
    const slug = route.meta.slug || route.params.slug || context.slug
    const drilldownTitleKey = page === 'privacy' || page === 'terms'
      ? `drilldown.pages.${page}.title`
      : `drilldown.pages.${page}`
    const localizedTitle = ['about', 'contact', 'privacy', 'terms'].includes(page) && i18n.global.te(drilldownTitleKey)
      ? i18n.global.t(drilldownTitleKey)
      : undefined
    applyDocumentLocale(locale)
    document.querySelectorAll('title, meta[name="description"], meta[name="robots"], meta[name="google-site-verification"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"], link[hreflang], script[type="application/ld+json"]').forEach((element) => element.remove())
    const template = document.createElement('template')
    template.innerHTML = renderHead(page, locale, new URL(shareImage, siteOrigin).href, new URL(brandLogo, siteOrigin).href, { slug, title: localizedTitle })
    document.head.append(template.content)
  }
  watch([() => router.currentRoute.value.fullPath, i18n.global.locale], updateHead, { immediate: true })

  installAnalytics(router)
}

bootstrap()
