<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import NewsHeader from '@/components/NewsHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { pagePath, withUiLocale } from '../seo/site.js'
import legalMessages from '../i18n/legal.local.json' with { type: 'json' }

const route = useRoute()
const { t, locale } = useI18n()
const page = computed(() => route.meta.page === 'terms' ? 'terms' : 'privacy')
const pageTitle = computed(() => t(`drilldown.pages.${page.value}.title`))
const localizedLegalMessages = computed(() => legalMessages[locale.value] || legalMessages['en-US'])
const legalDocument = computed(() => localizedLegalMessages.value[page.value])
const intro = computed(() => legalDocument.value.intro)
const sections = computed(() => legalDocument.value.sections)

function pageHref(key) {
  return withUiLocale(pagePath(key, route.meta.locale), locale.value)
}
</script>

<template>
  <div class="legal-page">
    <NewsHeader :page="page" variant="dark" />
    <main>
      <nav class="legal-breadcrumbs" aria-label="Breadcrumb"><a :href="pageHref('home')">Bridyra</a><span>/</span><span>{{ pageTitle }}</span></nav>
      <div class="legal-document">
        <header class="legal-title"><h1>{{ pageTitle }}</h1><p class="legal-intro">{{ intro }}</p></header>
        <article v-for="(section, index) in sections" :id="`${page}-${index + 1}`" :key="`${page}-${index}`">
          <span class="section-number">{{ String(index + 1).padStart(2, '0') }}</span>
          <div><h2>{{ section.title }}</h2><p>{{ section.body }}</p></div>
        </article>
        <p class="legal-contact">{{ t('drilldown.common.questions') }} <a href="mailto:business@bridyra.com">business@bridyra.com</a></p>
      </div>
    </main>
    <SiteFooter show-scene />
  </div>
</template>

<style scoped>
.legal-page{position:relative;min-height:100vh;overflow:hidden;background:#0a0a0a;color:#a5a5a5;font-family:Inter,"Noto Sans SC","Segoe UI",sans-serif;line-height:1.75}.legal-page::before,.legal-page::after{position:absolute;z-index:0;width:520px;height:520px;border-radius:50%;content:"";pointer-events:none;filter:blur(90px)}.legal-page::before{top:-370px;left:-310px;background:rgba(92,96,190,.34)}.legal-page::after{top:300px;right:-440px;background:rgba(106,108,218,.32)}.legal-page main{position:relative;z-index:1;width:min(1200px,calc(100% - 48px));margin:auto;padding:30px 0 150px}.legal-breadcrumbs{display:flex;gap:18px;align-items:center;margin-bottom:70px;color:#fff;font-size:14px}.legal-breadcrumbs a{color:#7370f7;text-decoration:none}.legal-breadcrumbs span:nth-child(2){color:#6d6d75}.legal-document{width:min(880px,100%);margin:0 auto}.legal-title{padding-bottom:48px}.section-number{color:#7370f7;font-size:13px;font-weight:600;line-height:1.5}.legal-page h1{margin:0 0 16px;color:#fff;font-size:40px;line-height:1.2}.legal-intro{margin:0;color:#85858d;font-size:14px}.legal-page article{display:grid;grid-template-columns:64px minmax(0,1fr);gap:26px;padding:32px 0;border-top:1px solid rgba(255,255,255,.12);scroll-margin-top:24px}.legal-page h2{margin:0 0 12px;color:#fff;font-size:21px;line-height:1.4}.legal-page p{max-width:82ch;margin:0}.legal-page a{color:#817ef9;text-underline-offset:4px}.legal-contact{margin:32px 0 0 90px!important;padding-top:28px;border-top:1px solid rgba(255,255,255,.12);font-size:14px}*{overflow-wrap:anywhere;letter-spacing:0}@media(max-width:760px){.legal-page main{width:calc(100% - 32px);padding:22px 0 90px}.legal-breadcrumbs{margin-bottom:50px;font-size:13px}.legal-document{width:100%}.legal-page article{grid-template-columns:38px minmax(0,1fr);gap:14px}.legal-title{padding-bottom:38px}.legal-page h1{font-size:30px}.legal-page h2{font-size:19px}.legal-page article{padding:26px 0}.legal-contact{margin-left:52px!important}}
</style>
