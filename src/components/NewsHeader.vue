<script setup>
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import brandLogo from '@/assets/figma/brand-logo.webp'
import LanguageSelect from '@/components/LanguageSelect.vue'
import { pagePath, withUiLocale } from '@/seo/site'

defineProps({
  page: {
    type: String,
    default: 'news',
  },
  slug: {
    type: String,
    default: '',
  },
  noticeId: {
    type: String,
    default: '',
  },
  variant: {
    type: String,
    default: 'light',
  },
})

const { locale } = useI18n()
const route = useRoute()
const homeHref = computed(() => withUiLocale(pagePath('home', route.meta.locale), locale.value))
</script>

<template>
  <header class="news-header" :class="`is-${variant}`">
    <a class="brand" :href="homeHref" aria-label="Bridyra">
      <img :src="brandLogo" width="130" height="32" alt="Bridyra" loading="lazy" decoding="async" />
    </a>
    <LanguageSelect :page="page" :variant="variant" :slug="slug" :notice-id="noticeId" />
  </header>
</template>

<style scoped>
.news-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  width: min(1184px, calc(100% - 40px));
  margin: 0 auto;
  padding: 24px 0;
  border-bottom: 1px solid var(--line);
}
.news-header.is-dark { color: #fff; }
.news-header a {
  color: inherit;
  text-decoration: none;
}
@media (max-width: 640px) {
  .news-header { align-items: flex-start; }
}
</style>
