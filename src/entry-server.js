import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { createSiteRouter } from './router'
import { createOfficialI18n } from './i18n'
import { pageContext, renderHead, siteOrigin } from './seo/site'
import shareImage from './assets/figma/global-network.png'
import brandLogo from './assets/figma/brand-logo.png'

export async function render(path) {
  const { page, locale, slug } = pageContext(path)
  const app = createSSRApp(App)
  const router = createSiteRouter(true)
  app.use(router)
  app.use(createOfficialI18n(locale))
  await router.push(path)
  await router.isReady()
  return { html: await renderToString(app), head: renderHead(page, locale, new URL(shareImage, siteOrigin).href, new URL(brandLogo, siteOrigin).href, { slug }), page, locale, slug }
}
