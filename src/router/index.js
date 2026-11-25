import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router'
import { localePrefixes, pageKeys, locales, pagePath } from '../seo/site.js'

function resolvePageComponent(page) {
  if (page === 'home') return () => import('../pages/Home.vue')
  if (page === 'news') return () => import('../pages/NewsList.vue')
  if (['privacy', 'terms'].includes(page)) return () => import('../pages/Legal.vue')
  return () => import('../pages/Information.vue')
}

export function createSiteRouter(server = false) {
  return createRouter({
    history: server ? createMemoryHistory() : createWebHistory(import.meta.env.BASE_URL),
    routes: [
      ...locales.flatMap((locale) => pageKeys.map((page) => ({
        path: pagePath(page, locale),
        component: resolvePageComponent(page),
        meta: { page, locale },
      }))),
      ...locales.map((locale) => ({
        path: `${pagePath('news', locale)}:slug`,
        component: () => import('../pages/NewsDetail.vue'),
        meta: { page: 'news-detail', locale },
      })),
      ...locales.map((locale) => ({
        path: `${pagePath('experiences', locale)}/:pathMatch(.*)*`,
        redirect: pagePath('news', locale),
      })),
      ...locales.filter((locale) => locale !== 'en-US').map((locale) => ({
        path: `/${localePrefixes[locale]}/:pathMatch(.*)*`,
        component: () => import('../pages/Information.vue'),
        meta: { page: 'notFound', locale },
      })),
      { path: '/:pathMatch(.*)*', component: () => import('../pages/Information.vue'), meta: { page: 'notFound', locale: 'en-US' } },
    ],
    scrollBehavior(to) { return to.hash ? { el: to.hash, top: 90 } : { top: 0 } },
  })
}
