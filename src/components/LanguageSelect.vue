<script setup>
import { nextTick, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

import iconGlobe from '@/assets/figma/icon-set-2004/icon-06-node-2004-206.svg'
import { getOfficialLanguages, setOfficialLocale } from '@/i18n'
import { experienceDetailPath, newsDetailPath, pagePath } from '@/seo/site'
import { getNewsByNoticeId } from '@/data/news'

const props = defineProps({
  /** home | news | experiences */
  page: {
    type: String,
    default: 'home',
  },
  /** detail slug; when set, switches keep the same article/experience */
  slug: {
    type: String,
    default: '',
  },
  noticeId: {
    type: String,
    default: '',
  },
  /** dark matches homepage header; light matches news/experiences headers */
  variant: {
    type: String,
    default: 'light',
  },
})

const emit = defineEmits(['changed'])

const { locale } = useI18n()
const router = useRouter()
const languages = getOfficialLanguages()
const switchingLanguage = ref(false)
const selectEl = ref(null)

// Browsers ignore the value attribute on <select> and show the first option.
// Keep the displayed option aligned with the page locale (English on first visit).
function syncSelectedLanguage() {
  const element = selectEl.value
  if (!element || !locale.value || element.value === locale.value) return
  element.value = locale.value
}

onMounted(() => {
  syncSelectedLanguage()
})

watch([locale, languages], () => nextTick(syncSelectedLanguage))

async function resolvePath(nextLocale) {
  const slug = String(props.slug || '').trim()
  if (slug && props.page === 'news') {
    const translated = props.noticeId
      ? await getNewsByNoticeId(props.noticeId, nextLocale).catch(() => null)
      : null
    return newsDetailPath(translated?.slug || slug, nextLocale)
  }
  if (slug && props.page === 'experiences') return experienceDetailPath(slug, nextLocale)
  return pagePath(props.page || 'home', nextLocale)
}

async function changeLanguage(event) {
  const nextLocale = event.target.value
  if (!nextLocale || nextLocale === locale.value || switchingLanguage.value) return
  switchingLanguage.value = true
  try {
    const nextPath = await resolvePath(nextLocale)
    await setOfficialLocale(nextLocale)
    const route = router.currentRoute.value
    const { lang: _legacyLanguage, ...query } = route.query
    await router.push({ path: nextPath, query, hash: route.hash })
    emit('changed', nextLocale)
  } finally {
    switchingLanguage.value = false
  }
}
</script>

<template>
  <label class="language-select" :class="`is-${variant}`" aria-label="Select language">
    <img :src="iconGlobe" width="16" height="16" alt="" />
    <select ref="selectEl" :value="locale" :disabled="switchingLanguage" @change="changeLanguage">
      <option
        v-for="language in languages"
        :key="language.languageCode"
        :value="language.languageCode"
        :selected="language.languageCode === locale"
      >
        {{ language.languageName }}
      </option>
    </select>
  </label>
</template>

<style scoped>
.language-select {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: none;
}
.language-select.is-dark { color: #cbd5e1; }
.language-select.is-light { color: #475569; }
.language-select.is-dark > img { filter: invert(1); }
.language-select select {
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  outline: none;
}
.language-select option { color: #0f172a; }
.language-select select:disabled { opacity: 0.6; cursor: wait; }
</style>
