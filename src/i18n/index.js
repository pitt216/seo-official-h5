import { createI18n } from 'vue-i18n'
import { ref } from 'vue'

import { applyDocumentLocale } from '@/seo/site'
import { officialLanguages, officialMessages, supportedOfficialLocales } from './messages'

const DEFAULT_LOCALE = 'en-US'
const STORAGE_KEY = 'official-locale'
let activeI18n
const enabledLanguages = ref(officialLanguages)

function updateDocumentLocale(locale) {
  applyDocumentLocale(locale)
}

function normalizeLocale(value) {
  const normalized = String(value || '').trim().replaceAll('_', '-')
  if (!normalized) return ''
  const exact = supportedOfficialLocales.find((locale) => locale.toLowerCase() === normalized.toLowerCase())
  if (exact) return exact
  const [language, region] = normalized.split('-')
  return region ? `${language.toLowerCase()}-${region.toUpperCase()}` : language.toLowerCase()
}

export function createOfficialI18n(locale = DEFAULT_LOCALE) {
  const i18n = createI18n({
    legacy: false,
    globalInjection: true,
    locale,
    fallbackLocale: DEFAULT_LOCALE,
    messages: officialMessages,
  })
  if (typeof window !== 'undefined') {
    activeI18n = i18n
    updateDocumentLocale(locale)
  }
  return i18n
}

export async function setOfficialLocale(locale) {
  const normalized = normalizeLocale(locale)
  if (!normalized || !supportedOfficialLocales.includes(normalized) || !activeI18n) return
  activeI18n.global.setLocaleMessage(normalized, officialMessages[normalized] || officialMessages[DEFAULT_LOCALE])
  activeI18n.global.locale.value = normalized
  localStorage.setItem(STORAGE_KEY, normalized)
  updateDocumentLocale(normalized)
}

export function getOfficialLanguages() {
  return enabledLanguages
}
