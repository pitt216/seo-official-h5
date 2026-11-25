<script setup>
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

import footerLogo from '@/assets/figma/latest/1-2548-imgLogo.png'
import footerApple from '@/assets/figma/latest/1-2557-footer-apple.png'
import footerAndroid from '@/assets/figma/latest/1-2563-footer-android.png'
import footerScene from '@/assets/figma/latest/footer-network-scene.png'
import { footerPageKeys, pagePath, withUiLocale } from '@/seo/site'

defineProps({
  showScene: {
    type: Boolean,
    default: false,
  },
})

const { t, locale } = useI18n()
const route = useRoute()
const h5Origin = String(import.meta.env.VITE_APP_H5_ORIGIN || 'https://example.invalid').replace(/\/$/, '')
const appDownloadOrigin = String(import.meta.env.VITE_APP_DOWNLOAD_ORIGIN || h5Origin).replace(/\/$/, '')
const iosDownloadUrl = import.meta.env.VITE_APP_IOS_DOWNLOAD_URL || `${appDownloadOrigin}/bridyra.mobileconfig`
const androidDownloadUrl = import.meta.env.VITE_APP_GOOGLE_PLAY_URL || `${appDownloadOrigin}/app-release.apk`

function pageHref(page) {
  return withUiLocale(pagePath(page, route.meta.locale), locale.value)
}
</script>

<template>
  <footer class="site-footer" :class="{ 'has-scene': showScene }">
    <div v-if="showScene" class="footer-scene" aria-hidden="true">
      <img :src="footerScene" alt="" />
    </div>
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <strong><img :src="footerLogo" width="154" height="38" alt="Bridyra" /></strong>
          <p>{{ t('official.footer.registration') }}</p>
          <div class="app-downloads">
            <a :href="iosDownloadUrl" target="_blank" rel="noopener noreferrer" data-analytics="footer-ios-download">
              <img :src="footerApple" width="15" height="19" alt="" />
              <span>{{ t('official.footer.iosDownload') }}</span>
            </a>
            <a :href="androidDownloadUrl" target="_blank" rel="noopener noreferrer" data-analytics="footer-android-download">
              <img :src="footerAndroid" width="16" height="18" alt="" />
              <span>{{ t('official.footer.androidDownload') }}</span>
            </a>
          </div>
        </div>
        <nav class="footer-directory" aria-label="Bridyra">
          <strong>{{ t('official.legal.entity') }}</strong>
          <RouterLink :to="pageHref('news')">{{ t('official.nav.newsUpdates') }}</RouterLink>
          <RouterLink :to="pageHref('about')">{{ t('official.nav.about') }}</RouterLink>
          <RouterLink :to="pageHref('contact')">{{ t('official.nav.contact') }}</RouterLink>
          <RouterLink :to="`${pageHref('home')}#how-it-works`">{{ t('official.nav.how') }}</RouterLink>
        </nav>
        <div class="footer-disclaimer">
          <strong>{{ t('official.footer.disclaimerTitle') }}</strong>
          <p>{{ t('official.footer.disclaimer') }}</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>{{ t('official.footer.copyright') }}</span>
        <nav aria-label="Website">
          <RouterLink v-for="key in footerPageKeys" :key="key" :to="pageHref(key)">
            {{ key === 'privacy' || key === 'terms' ? t(`drilldown.pages.${key}.title`) : t(`drilldown.pages.${key}`) }}
          </RouterLink>
        </nav>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  z-index: 1;
  width: 100%;
  min-height: 0;
  margin: 0;
  padding: 116px 0 38px;
  border-top: 1px solid rgba(255, 255, 255, .1);
  background: #0a0a0a;
  color: #94a3b8;
  font-family: Inter, "Noto Sans SC", "Plus Jakarta Sans", "Segoe UI", sans-serif;
}
.site-footer.has-scene {
  padding-top: 0;
  border-top: 0;
}
.site-footer.has-scene .footer-shell { padding-top: 116px; }
.footer-scene {
  width: 100%;
  aspect-ratio: 1920 / 581;
  overflow: hidden;
  background: #0a0a0a;
  margin-bottom: -140px;
}
.footer-scene img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center bottom;
}
.footer-shell {
  width: min(1200px, calc(100% - 48px));
  margin: 0 auto;
}
.footer-top {
  display: flex;
  flex-wrap: wrap;
  gap: 40px 0;
  min-height: 0;
  padding: 0 0 42px;
}
.footer-brand {
  flex: 2 1 320px;
  min-width: 0;
  padding-inline-end: 44px;
}
.footer-brand strong,
.footer-brand strong img {
  display: block;
  width: 154px;
  height: 38px;
  object-fit: contain;
}
.footer-brand > p {
  margin: 22px 0 0;
  color: rgba(255, 255, 255, .8);
  font-size: 15px;
  line-height: 1.6;
}
.app-downloads {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 72px;
}
.app-downloads a {
  display: inline-flex;
  flex: 1 1 170px;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-width: 0;
  min-height: 42px;
  padding: 8px 16px;
  border: 1px solid rgba(255, 255, 255, .18);
  border-radius: 6px;
  background: rgba(255, 255, 255, .04);
  color: #e2e8f0;
  font-size: 12px;
  font-weight: 400;
  text-align: center;
  text-decoration: none;
  transition: border-color .2s ease, color .2s ease, background .2s ease;
}
.app-downloads a:hover,
.app-downloads a:focus-visible {
  border-color: #818cf8;
  background: rgba(99, 102, 241, .12);
  color: #fff;
}
.app-downloads img { flex: 0 0 auto; object-fit: contain; }
.footer-directory {
  display: grid;
  flex: 1 1 220px;
  align-content: start;
  gap: 18px;
  min-width: 0;
  padding: 16px 40px;
  border-right: 1px solid rgba(255, 255, 255, .18);
  border-left: 1px solid rgba(255, 255, 255, .18);
}
.footer-directory strong {
  margin-bottom: 12px;
  color: #fff;
  font-size: 18px;
}
.footer-directory a {
  color: rgba(255, 255, 255, .8);
  font-size: 14px;
  text-decoration: none;
}
.footer-disclaimer {
  flex: 2 1 360px;
  min-width: 0;
  padding: 16px 0 0 40px;
}
.footer-disclaimer strong {
  display: block;
  color: #fff;
  font-size: 18px;
  line-height: 1.2;
}
.footer-disclaimer p {
  margin: 16px 0 0;
  color: rgba(255, 255, 255, .58);
  font-size: 12px;
  line-height: 2;
}
.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding-top: 40px;
  border-top: 1px solid rgba(255, 255, 255, .18);
  font-size: 12px;
}
.footer-bottom nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 16px 24px;
}
.footer-bottom a {
  color: #6f6ef6;
  font-weight: 500;
  text-decoration: none;
}
.site-footer.reveal > .footer-shell {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity .6s ease, transform .6s ease;
}
.site-footer.reveal.is-in > .footer-shell {
  opacity: 1;
  transform: none;
}
@media (max-width: 900px) {
  .footer-brand,
  .footer-disclaimer { padding-inline: 0; }
  .footer-directory { padding-inline: 36px; }
}
@media (max-width: 760px) {
  .site-footer { padding: 90px 0 36px; }
  .site-footer.has-scene { padding-top: 0; }
  .site-footer.has-scene .footer-shell { padding-top: 90px; }
  .footer-shell { width: min(100% - 40px, 1200px); }
  .footer-top { display: grid; grid-template-columns: 1fr; gap: 42px; }
  .footer-brand { padding: 0; }
  .app-downloads { margin-top: 32px; }
  .footer-directory {
    padding: 34px 0;
    border: 0;
    border-top: 1px solid rgba(255, 255, 255, .14);
    border-bottom: 1px solid rgba(255, 255, 255, .14);
  }
  .footer-disclaimer { padding: 0; }
  .footer-disclaimer p { margin-top: 12px; }
  .footer-bottom { display: grid; grid-template-columns: 1fr; }
  .footer-bottom nav { justify-content: flex-start; }
}
@media (prefers-reduced-motion: reduce) {
  .site-footer.reveal > .footer-shell { opacity: 1; transform: none; transition: none; }
}
</style>
