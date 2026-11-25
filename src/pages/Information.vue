<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import NewsHeader from '@/components/NewsHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import faqLogo from '@/assets/figma/latest/1-2473-imgLgoo3.png'
import faqLogoMask from '@/assets/figma/latest/1-2509-faq-logo-mask.png'
import { footerPageKeys, pageLabel, pagePath, withUiLocale } from '../seo/site.js'
const route = useRoute()
const { t, locale } = useI18n()
const page = computed(() => route.meta.page || 'notFound')
const pageTitle = computed(() => localizedPageTitle(page.value))

function localizedPageTitle(key) {
  if (key === 'privacy' || key === 'terms') return t(`drilldown.pages.${key}.title`)
  if (key === 'about' || key === 'contact') return t(`drilldown.pages.${key}`)
  return pageLabel(key, route.meta.locale)
}

function pageHref(key, hash = '') {
  return `${withUiLocale(pagePath(key, route.meta.locale), locale.value)}${hash}`
}
</script>

<template>
  <div class="information" :class="[`is-${page}`, { 'is-not-found': page === 'notFound' }]">
    <NewsHeader :page="page === 'notFound' ? 'home' : page" :variant="page === 'notFound' ? 'light' : 'dark'" />
    <main>
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a :href="pageHref('home')">Bridyra</a><span>/</span><span>{{ pageTitle }}</span></nav>
      <template v-if="page === 'about'">
        <section class="about-intro" :style="{ '--about-logo-mask': `url('${faqLogoMask}')` }">
          <div class="about-copy">
            <h1>{{ pageTitle }}</h1>
            <p>{{ t('official.hero.description') }}</p>
            <h2>{{ t('official.footer.company') }}</h2>
            <p class="registration">{{ t('official.footer.registration') }}</p>
          </div>
          <img class="about-logo" :src="faqLogo" width="332" height="294" alt="" aria-hidden="true" />
        </section>
        <section class="about-section">
          <h2>{{ t('official.platform.title') }}</h2>
          <p>{{ t('official.platform.boundaryDesc') }}</p>
        </section>
        <section class="about-section">
          <h2>{{ t('official.team.title') }}</h2>
          <p>{{ t('official.team.description') }}</p>
        </section>
      </template>
      <template v-else-if="page === 'contact'">
        <section class="contact-hero">
          <div><h1>{{ pageTitle }}</h1><p class="contact-intro">{{ t('official.contact.intro') }}</p></div>
        </section>
        <div class="contact-grid">
          <section class="contact-section">
            <h2>{{ t('official.contact.businessTitle') }}</h2>
            <p>{{ t('official.contact.businessDescription') }}</p>
            <p><strong>{{ t('official.contact.emailLabel') }}</strong> <a href="mailto:business@bridyra.com">business@bridyra.com</a></p>
          </section>
          <section class="contact-section">
            <h2>{{ t('official.contact.whatsAppTitle') }}</h2>
            <p>{{ t('official.contact.whatsAppQuestion') }}</p>
            <p>{{ t('official.contact.whatsAppDescription') }}</p>
            <p><a href="https://wa.me/61405565602" target="_blank" rel="noopener noreferrer">{{ t('official.contact.whatsAppLink') }}</a></p>
          </section>
          <section class="contact-section">
            <h2>{{ t('official.contact.appSupportTitle') }}</h2>
            <p>{{ t('official.contact.appSupportDescription') }}</p>
          </section>
          <section class="contact-section">
            <h2>{{ t('official.contact.businessModelTitle') }}</h2>
            <p>{{ t('official.contact.businessModelDescription') }}</p>
            <p><a :href="pageHref('home', '#how-it-works')">{{ t('official.contact.businessModelLink') }}</a></p>
          </section>
        </div>
        <section class="contact-company">
          <h2>{{ t('official.contact.companyTitle') }}</h2>
          <p><strong>{{ t('official.footer.company') }}</strong><br />{{ t('official.contact.acnLabel') }} 701 263 907<br />{{ t('official.contact.registeredInLabel') }} {{ t('official.contact.registeredIn') }}</p>
        </section>
      </template>
      <template v-else><h1>{{ pageTitle }}</h1><p><a :href="pageHref('home')">{{ t('drilldown.pages.back') }}</a></p></template>
    </main>
    <SiteFooter v-if="page !== 'notFound'" show-scene />
    <footer v-else class="fallback-footer"><nav aria-label="Website"><a v-for="key in footerPageKeys" :key="key" :href="pageHref(key)">{{ localizedPageTitle(key) }}</a></nav><p>{{ t('official.footer.disclaimer') }}</p><p>{{ t('official.footer.copyright') }}</p></footer>
  </div>
</template>

<style scoped>
.information{--line:rgba(255,255,255,.12);position:relative;min-height:100vh;overflow:hidden;background:#0a0a0a;color:#a5a5a5;font-family:Inter,"Noto Sans SC","Segoe UI",sans-serif;line-height:1.75}.information:not(.is-not-found)::before,.information:not(.is-not-found)::after{position:absolute;z-index:0;width:520px;height:520px;border-radius:50%;content:"";pointer-events:none;filter:blur(80px)}.information:not(.is-not-found)::before{top:-360px;left:-300px;background:rgba(92,96,190,.34)}.information:not(.is-not-found)::after{top:260px;right:-430px;background:rgba(106,108,218,.34)}main{position:relative;z-index:1;width:min(1200px,calc(100% - 48px));min-height:650px;margin:auto;padding:30px 0 150px}.breadcrumbs{display:flex;gap:18px;align-items:center;margin-bottom:70px;color:#fff;font-size:14px}.breadcrumbs a{color:#7370f7}.breadcrumbs span:nth-child(2){color:#6d6d75}h1,h2{color:#fff;letter-spacing:0}h1{margin:0 0 18px;font-size:36px;line-height:1.25}h2{margin:30px 0 12px;font-size:24px;line-height:1.35}p{max-width:90ch;margin:0}.information a{color:#817ef9;text-underline-offset:4px}.about-intro,.contact-hero{max-width:1200px;margin:0 auto 64px}.about-intro{display:grid;grid-template-columns:minmax(0,1fr) 332px;gap:64px;align-items:center}.about-logo{width:332px;max-width:100%;height:294px;object-fit:contain;-webkit-mask-image:var(--about-logo-mask);-webkit-mask-mode:luminance;-webkit-mask-position:-361px -13765px;-webkit-mask-repeat:no-repeat;-webkit-mask-size:1920px 15691px;mask-image:var(--about-logo-mask);mask-mode:luminance;mask-position:-361px -13765px;mask-repeat:no-repeat;mask-size:1920px 15691px}.registration{font-size:13px}.about-section{max-width:1200px;margin:0 auto;padding:32px 0}.about-section p{width:100%;max-width:none}.about-section h2{max-width:850px;margin-top:0;font-size:30px}.contact-intro{font-size:14px;line-height:1.75}.contact-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}.contact-section{min-height:200px;padding:30px 34px;border:1px solid rgba(129,126,249,.12);border-radius:8px;background:#17171d}.contact-section h2{margin:0 0 14px;font-size:20px}.contact-section p+p{margin-top:9px}.contact-section strong{color:#d7d7dc}.contact-company{margin-top:28px;padding-top:24px;border-top:1px solid var(--line);font-size:13px}.contact-company h2{margin:0 0 10px;font-size:16px}.fallback-footer{width:min(1184px,calc(100% - 40px));margin:auto;padding:28px 0;border-top:1px solid #dce4ef;color:#53627a;font-size:14px}.fallback-footer nav{display:flex;gap:20px;flex-wrap:wrap}.is-not-found{--line:#e2e8f0;background:#fff;color:#18212d}.is-not-found main{width:min(1184px,calc(100% - 40px));padding:36px 0 64px}.is-not-found .breadcrumbs{margin-bottom:0;color:#18212d}.is-not-found h1{margin:28px 0;color:#18212d}*{overflow-wrap:anywhere;letter-spacing:0}@media(max-width:760px){main{width:calc(100% - 32px);min-height:0;padding:22px 0 90px}.breadcrumbs{margin-bottom:50px;font-size:13px}.about-intro,.contact-hero{margin-bottom:42px}.about-intro{grid-template-columns:1fr;gap:32px}.about-logo{justify-self:center;width:220px;height:auto}h1{font-size:30px}.about-section{padding:26px 0}.about-section h2{font-size:23px}.contact-grid{grid-template-columns:1fr}.contact-section{min-height:0;padding:26px 24px}.fallback-footer{width:calc(100% - 32px)}}
</style>
