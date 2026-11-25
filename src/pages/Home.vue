<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Upload, X } from 'lucide-vue-next'

import brandLogo from '@/assets/figma/latest/1-1458-img1025BridyraLogo.png'
import navChevronLight from '@/assets/figma/latest/1-1458-nav-chevron-light.png'
import navChevronDark from '@/assets/figma/latest/1-1458-nav-chevron-dark.png'
import navHome from '@/assets/figma/icon-set-2004/icon-05-node-2004-204.svg'
import navLanguageChevron from '@/assets/figma/latest/1-1458-language-chevron.png'
import navSearch from '@/assets/figma/icon-set-2004/icon-11-node-2004-219.svg'
import heroScene from '@/assets/figma/latest/1-1423-imgZ2.png'
import heroCardLeft from '@/assets/figma/latest/1-1423-imgZ5.png'
import heroCardRight from '@/assets/figma/latest/1-1423-imgZ52.png'
import heroPrimaryIcon from '@/assets/figma/icon-set-2004/icon-10-node-2004-216.svg'
import heroSecondaryIcon from '@/assets/figma/icon-set-2004/icon-13-node-2004-224.svg'
import LanguageSelect from '@/components/LanguageSelect.vue'
import iconShieldLegal from '@/assets/figma/icon-shield-legal.svg'
import iconExternal from '@/assets/figma/icon-external-cyan.svg'
import cap1 from '@/assets/figma/icon-set-2004/icon-01-node-2004-194.svg'
import cap2 from '@/assets/figma/icon-set-2004/icon-02-node-2004-196.svg'
import cap3 from '@/assets/figma/icon-set-2004/icon-03-node-2004-198.svg'
import cap4 from '@/assets/figma/icon-set-2004/icon-04-node-2004-202.svg'
import capCardFrame from '@/assets/figma/latest/1-1490-card-frame.svg'
import capIconFrame1 from '@/assets/figma/latest/1-1490-icon-frame-1.svg'
import capIconFrame2 from '@/assets/figma/latest/1-1490-icon-frame-2.svg'
import capIconFrame3 from '@/assets/figma/latest/1-1490-icon-frame-3.svg'
import role1 from '@/assets/figma/role-1.svg'
import role2 from '@/assets/figma/role-2.svg'
import role4 from '@/assets/figma/role-4.svg'
import roleVisual1 from '@/assets/figma/latest/1-1515-img5.png'
import roleVisual2 from '@/assets/figma/latest/1-1515-img8.png'
import roleVisual4 from '@/assets/figma/latest/1-1515-img13.png'
import roleVisualCore from '@/assets/figma/latest/1-1515-imgLgoo.png'
import roleFrame1 from '@/assets/figma/latest/1-1515-role-frame-1.svg'
import roleFrame2 from '@/assets/figma/latest/1-1515-role-frame-2.svg'
import roleFrame4 from '@/assets/figma/latest/1-1515-role-frame-4.svg'
import roleGlowLeftWide from '@/assets/figma/latest/1-1515-role-glow-left-wide.png'
import roleGlowLeftStrip from '@/assets/figma/latest/1-1515-role-glow-left-strip.png'
import roleGlowRightWide from '@/assets/figma/latest/1-1515-role-glow-right-wide.png'
import roleGlowRightStrip from '@/assets/figma/latest/1-1515-role-glow-right-strip.png'
import synergyFrame from '@/assets/figma/latest/1-1523-synergy-frame.svg'
import synergyIconFrame from '@/assets/figma/latest/1-1523-icon-frame.svg'
import synergyIcon from '@/assets/figma/icon-set-2004/icon-15-node-2004-242.svg'
import networkOrb from '@/assets/figma/latest/1-1675-img3095.png'
import networkOrbMask from '@/assets/figma/latest/1-1675-orb-mask-alpha.png'
import networkOrbDollar from '@/assets/figma/latest/1-1687-orb-dollar.png'
import networkOrbSecurity from '@/assets/figma/latest/1-1688-orb-security.png'
import networkOrbOrder from '@/assets/figma/latest/1-1689-orb-order.png'
import networkOrbInstitution from '@/assets/figma/latest/1-1690-orb-institution.png'
import networkOrbLogo from '@/assets/figma/latest/1-1691-orb-logo.png'
import boundaryCardFrame from '@/assets/figma/latest/1-1692-boundary-card.svg'
import boundaryIconFrame from '@/assets/figma/latest/1-1692-boundary-icon-frame.svg'
import boundaryCustomerIcon from '@/assets/figma/icon-set-2004/icon-19-node-2004-254.svg'
import boundaryDollarIcon from '@/assets/figma/icon-set-2004/icon-23-node-2004-267.svg'
import networkStage from '@/assets/figma/latest/1-1626-network-stage.png'
import how1 from '@/assets/figma/icon-set-2004/icon-27-node-2004-275.svg'
import how2 from '@/assets/figma/icon-set-2004/icon-28-node-2004-277.svg'
import how3 from '@/assets/figma/icon-set-2004/icon-29-node-2004-279.svg'
import how4 from '@/assets/figma/icon-set-2004/icon-30-node-2004-281.svg'
import how5 from '@/assets/figma/icon-set-2004/icon-31-node-2004-283.svg'
import how6 from '@/assets/figma/icon-set-2004/icon-32-node-2004-285.svg'
import how7 from '@/assets/figma/icon-set-2004/icon-33-node-2004-287.svg'
import capitalVisual from '@/assets/figma/latest/1-1765-img14.png'
import capitalCardFrame from '@/assets/figma/latest/1-1778-capital-card.svg'
import capitalIconFrame from '@/assets/figma/latest/1-1778-capital-icon-frame.svg'
import capitalShortIcon from '@/assets/figma/icon-set-2004/icon-16-node-2004-244.svg'
import capitalLongIcon from '@/assets/figma/icon-set-2004/icon-24-node-2004-269.svg'
import principleCardFrame from '@/assets/figma/latest/1-1778-principle-card.svg'
import principleIconFrame from '@/assets/figma/latest/1-1778-principle-icon-frame.svg'
import principleIcon from '@/assets/figma/icon-set-2004/icon-20-node-2004-258.svg'
import businessVisual from '@/assets/figma/latest/1-1803-img2.png'
import securityCardFrame1 from '@/assets/figma/latest/1-1840-security-card-frame-1.svg'
import securityCardFrame2 from '@/assets/figma/latest/1-1846-security-card-frame-2.svg'
import securityCardFrame3 from '@/assets/figma/latest/1-1852-security-card-frame-3.svg'
import securityIconFrame1 from '@/assets/figma/latest/1-1841-security-icon-frame-1.svg'
import securityIconFrame2 from '@/assets/figma/latest/1-1859-security-icon-frame-2.svg'
import security1 from '@/assets/figma/icon-set-2004/icon-17-node-2004-246.svg'
import security2 from '@/assets/figma/icon-set-2004/icon-21-node-2004-260.svg'
import security3 from '@/assets/figma/icon-set-2004/icon-25-node-2004-271.svg'
import security4 from '@/assets/figma/icon-set-2004/icon-18-node-2004-250.svg'
import security5 from '@/assets/figma/icon-set-2004/icon-22-node-2004-262.svg'
import security6 from '@/assets/figma/icon-set-2004/icon-26-node-2004-273.svg'
import compliance1 from '@/assets/figma/latest/1-1887-compliance-1.png'
import compliance2 from '@/assets/figma/latest/1-1890-compliance-2.png'
import compliance3 from '@/assets/figma/latest/1-1893-compliance-3.png'
import compliance4 from '@/assets/figma/latest/1-1896-compliance-4.png'
import compliance5 from '@/assets/figma/latest/1-1899-compliance-5.png'
import teamOrbit from '@/assets/figma/latest/1-1966-orbit.svg'
import teamOrbitDotLeft1 from '@/assets/figma/latest/1-1966-orbit-dot-left-1.svg'
import teamOrbitDotLeft2 from '@/assets/figma/latest/1-1966-orbit-dot-left-2.svg'
import teamOrbitDotLeft3 from '@/assets/figma/latest/1-1966-orbit-dot-left-3.svg'
import teamOrbitDotRight1 from '@/assets/figma/latest/1-1966-orbit-dot-right-1.svg'
import teamOrbitDotRight2 from '@/assets/figma/latest/1-1966-orbit-dot-right-2.svg'
import teamOrbitDotRight3 from '@/assets/figma/latest/1-1966-orbit-dot-right-3.svg'
import teamCube from '@/assets/figma/latest/1-1966-imgLogo.png'
import roadmapOrb from '@/assets/figma/latest/1-2012-imgZ11.png'
import roadmapLine from '@/assets/figma/latest/roadmap-line.png'
import roadmapCurrentGlow from '@/assets/figma/latest/roadmap-current-glow.png'
import roadmapCurrentCore from '@/assets/figma/latest/roadmap-current-core.png'
import roadmapCurrentCardGlow from '@/assets/figma/latest/roadmap-current-card-glow.png'
import roadmapCardLeftTop from '@/assets/figma/latest/roadmap-card-left-top.svg'
import roadmapCardRightTop from '@/assets/figma/latest/roadmap-card-right-top.svg'
import roadmapCardLeftCurrent from '@/assets/figma/latest/roadmap-card-left-current.svg'
import roadmapCardRightBottom from '@/assets/figma/latest/roadmap-card-right-bottom.svg'
import roadmapCardLeftBottom from '@/assets/figma/latest/roadmap-card-left-bottom.svg'
import pageGlowLeft from '@/assets/figma/latest/1-1408-page-glow-left.png'
import pageGlowRight from '@/assets/figma/latest/1-1415-page-glow-right.png'
import experienceCover1 from '@/assets/figma/latest/1-2338-experience-1.png'
import experienceCover2 from '@/assets/figma/latest/1-2365-experience-2.png'
import experienceCover3 from '@/assets/figma/latest/1-2392-experience-3.png'
import experienceCover4 from '@/assets/figma/latest/1-2419-experience-4.png'
import experienceCover5 from '@/assets/figma/latest/1-2446-experience-5.png'
import experienceAvatar from '@/assets/figma/latest/1-2343-experience-avatar.png'
import experienceView from '@/assets/figma/latest/1-2350-experience-view.png'
import experienceLike from '@/assets/figma/latest/1-2353-experience-like.png'
import experienceArrow from '@/assets/figma/latest/1-2472-experience-arrow.png'
import faqLogo from '@/assets/figma/latest/1-2473-imgLgoo3.png'
import faqLogoMask from '@/assets/figma/latest/1-2509-faq-logo-mask.png'
import ctaArrow from '@/assets/figma/latest/1-2538-cta-arrow.png'
import SiteFooter from '@/components/SiteFooter.vue'
import { experienceDetailPath, pagePath, newsDetailPath, withUiLocale } from '@/seo/site'
import { listNews } from '@/data/news'
import { listExperiences } from '@/data/experiences'

const { t, locale } = useI18n()
const route = useRoute()
const menuOpen = ref(false)
const navCompact = ref(false)
const navRow = ref(null)
const openNavGroup = ref('')
const mobileOpenGroup = ref('')
const activeNav = ref('')
const searchQuery = ref('')
const searchOpen = ref(false)
const searchHits = ref([])
const searchBox = ref(null)
let highlightedNode = null
let searchTimer = 0
const isChinese = computed(() => locale.value === 'zh-CN')
const navGroups = [
  {
    key: 'platform',
    label: 'platform',
    children: [
      { key: 'platformOverview', href: '#platform', hash: 'platform' },
      { key: 'participants', href: '#participants', hash: 'participants' },
      { key: 'network', href: '#network-data', hash: 'network-data' },
    ],
  },
  {
    key: 'business',
    label: 'business',
    children: [
      { key: 'how', href: '#how-it-works', hash: 'how-it-works' },
      { key: 'capitalMode', href: '#capital', hash: 'capital' },
      { key: 'settlement', href: '#settlement', hash: 'settlement' },
    ],
  },
  {
    key: 'techCompliance',
    label: 'techCompliance',
    children: [
      { key: 'security', href: '#security', hash: 'security' },
      { key: 'complianceRisk', href: '#compliance', hash: 'compliance' },
      { key: 'companyInfo', href: null, page: 'about' },
    ],
  },
  {
    key: 'updates',
    label: 'updates',
    children: [
      { key: 'newsUpdates', href: null, page: 'news', hash: 'news' },
    ],
  },
  {
    key: 'support',
    label: 'support',
    children: [
      { key: 'faq', href: '#faq', hash: 'faq' },
      { key: 'contact', href: '#contact', hash: 'contact' },
    ],
  },
]
const navHashIds = navGroups.flatMap((group) => group.children.map((item) => item.hash).filter(Boolean))
const featuredNews = ref([])
const featuredExperiences = ref([])
const experiencesEnabled = false

watch(locale, async (value) => {
  const news = listNews({ locale: value, featuredOnly: true })
  featuredNews.value = news.slice(0, 3)
  const experiences = experiencesEnabled
    ? await listExperiences({ locale: value }).catch(() => [])
    : []
  featuredExperiences.value = experiences.slice(0, 5)
  await nextTick()
  observeRevealNodes()
}, { immediate: true })

function navChildHref(item) {
  if (item.page) return pageHref(item.page)
  return item.href
}

function pageHref(page) {
  return withUiLocale(pagePath(page, route.meta.locale), locale.value)
}

function newsHref(slug) {
  return withUiLocale(newsDetailPath(slug, route.meta.locale), locale.value)
}

function experienceHref(slug) {
  return withUiLocale(experienceDetailPath(slug, route.meta.locale), locale.value)
}

function isGroupActive(group) {
  return group.children.some((item) => item.hash && item.hash === activeNav.value)
}

function closeMenus() {
  menuOpen.value = false
  openNavGroup.value = ''
  mobileOpenGroup.value = ''
  searchOpen.value = false
}

function runPageSearch() {
  const query = searchQuery.value.trim()
  if (!query) {
    searchHits.value = []
    searchOpen.value = false
    return
  }
  const needle = query.toLowerCase()
  const nodes = document.querySelectorAll('.site main h1, .site main h2, .site main h3, .site main p, .site main li')
  const hits = []
  const seen = new Set()
  nodes.forEach((node) => {
    const text = (node.innerText || '').replace(/\s+/g, ' ').trim()
    const index = text.toLowerCase().indexOf(needle)
    if (index < 0 || text.length < 2) return
    const key = text.slice(0, 180)
    if (seen.has(key)) return
    seen.add(key)
    const section = node.closest('section')
    const heading = (section?.querySelector('h1, h2')?.innerText || text).replace(/\s+/g, ' ').trim().slice(0, 48)
    const start = Math.max(0, index - 18)
    const end = Math.min(text.length, index + query.length + 42)
    const snippet = `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`
    hits.push({ node, heading, snippet })
  })
  searchHits.value = hits.slice(0, 8)
  searchOpen.value = true
}

function jumpToHit(hit) {
  if (highlightedNode) highlightedNode.classList.remove('is-search-hit')
  highlightedNode = hit.node
  hit.node.classList.add('is-search-hit')
  hit.node.scrollIntoView({ behavior: 'smooth', block: 'center' })
  searchOpen.value = false
  menuOpen.value = false
}

function onSearchDismiss(event) {
  if (event.key === 'Escape') {
    searchOpen.value = false
    return
  }
  if (event.type === 'pointerdown' && searchBox.value && !searchBox.value.contains(event.target)) {
    searchOpen.value = false
  }
}

watch(searchQuery, () => {
  window.clearTimeout(searchTimer)
  searchTimer = window.setTimeout(runPageSearch, 180)
})

function toggleMobileGroup(key) {
  mobileOpenGroup.value = mobileOpenGroup.value === key ? '' : key
}

function formatNewsDate(value) {
  try {
    return new Intl.DateTimeFormat(locale.value === 'zh-CN' ? 'zh-CN' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(`${value}T00:00:00Z`))
  } catch {
    return value
  }
}

function formatCount(value) {
  return Number(value || 0).toLocaleString(locale.value === 'zh-CN' ? 'zh-CN' : 'en-US')
}
const primaryMetrics = [
  { value: '$10B+', title: 'official.metrics.primary1Title' },
  { value: '$1B+', title: 'official.metrics.primary2Title' },
  { value: '5M+', title: 'official.metrics.primary3Title' },
  { value: '50+', title: 'official.metrics.primary4Title' },
  { value: '100+', title: 'official.metrics.primary5Title' },
]
const secondaryMetrics = [
  { value: '24/7', title: 'official.metrics.stat1Title' },
  { value: 'USDT / USDC', title: 'official.metrics.stat2Title' },
  { value: '100+', title: 'official.metrics.stat3Title' },
  { valueKey: 'official.metrics.stat4Value', title: 'official.metrics.stat4Title' },
  { value: '99.99%', title: 'official.metrics.stat5Title' },
]
const capItems = [
  { icon: cap1, frame: capIconFrame1, width: 18, height: 18 },
  { icon: cap2, frame: capIconFrame2, width: 15, height: 16 },
  { icon: cap3, frame: capIconFrame3, width: 18, height: 17 },
  { icon: cap4, frame: capIconFrame1, width: 18, height: 18 },
]
const roleIcons = [role1, role2, null, role4]
const roleVisuals = [roleVisual1, roleVisual2, roleVisualCore, roleVisual4]
const roleFrames = [roleFrame1, roleFrame2, roleFrame1, roleFrame4]
const howIcons = [how1, how2, how3, how4, how5, how6, how7]
const capitalIcons = { short: capitalShortIcon, long: capitalLongIcon }
const securityIcons = [security1, security2, security3, security4, security5, security6]
const securityCardFrames = [securityCardFrame1, securityCardFrame2, securityCardFrame3]
const securityIconFrames = [securityIconFrame1, securityIconFrame1, securityIconFrame1, securityIconFrame2, securityIconFrame2, securityIconFrame2]
const complianceVisuals = [compliance1, compliance2, compliance3, compliance4, compliance5]
const teamOrbitDots = [
  teamOrbitDotLeft1,
  teamOrbitDotLeft2,
  teamOrbitDotLeft3,
  teamOrbitDotRight1,
  teamOrbitDotRight2,
  teamOrbitDotRight3,
]
const marketMetrics = computed(() => [
  {
    value: '$4.2T+',
    title: 'official.market.metric1',
    reference: 'official.market.reference2025',
  },
  {
    value: '18%–28%',
    title: 'official.market.metric3',
    reference: 'official.market.reference2025',
  },
  {
    value: isChinese.value ? '15年新高' : '15-Year High',
    title: 'official.market.metric2',
    reference: 'official.market.whitepaperReference',
  },
])
const experienceCovers = [experienceCover1, experienceCover2, experienceCover3, experienceCover4, experienceCover5]
const roadmapYears = ['2022–2024', '2024–2026', '2026', '2026–2028', '2028–2030']
const roadmapCardFrames = [roadmapCardLeftTop, roadmapCardRightTop, roadmapCardLeftCurrent, roadmapCardRightBottom, roadmapCardLeftBottom]
const pageHighlightPositions = {
  left: [9.32, 21.8, 30.64, 44.68, 54.44, 61.14, 75.43, 87.88],
  right: [15.9, 26.81, 38.84, 50.06, 69.17, 82.6, 94.09],
}
const boundaryLines = computed(() => {
  const text = t('official.platform.boundaryDesc')
  const chinese = text.split('；').map((item) => item.trim()).filter(Boolean)
  if (chinese.length > 1) return chinese
  const english = text.split(/(?<=\.)\s+(?=[A-Z])/).map((item) => item.trim()).filter(Boolean)
  return english.length > 1 ? english : [text]
})

let revealObserver
let navFrame = 0
let navRequiredWidth = 0
let measuredNavLocale = ''

function observeRevealNodes() {
  if (!revealObserver) return
  document.querySelectorAll('.site .reveal:not(.is-in)').forEach((node) => revealObserver.observe(node))
}

function updateNavCompact() {
  const viewportWidth = document.documentElement.clientWidth
  const row = navRow.value
  const localeChanged = measuredNavLocale !== locale.value

  if (viewportWidth > 1100 && row && (!navCompact.value || localeChanged)) {
    if (navCompact.value) {
      navCompact.value = false
      nextTick(scheduleNavCompact)
      return
    }

    const brand = row.querySelector('.brand')
    const navigation = row.querySelector('.desktop-nav')
    const actions = row.querySelector('.nav-actions')
    const rowStyle = getComputedStyle(row)
    const gap = Number.parseFloat(rowStyle.columnGap || rowStyle.gap) || 0
    const padding = (Number.parseFloat(rowStyle.paddingLeft) || 0)
      + (Number.parseFloat(rowStyle.paddingRight) || 0)
    const occupiedWidth = (element) => element
      ? Math.max(element.scrollWidth, element.getBoundingClientRect().width)
      : 0

    navRequiredWidth = occupiedWidth(brand)
      + occupiedWidth(navigation)
      + occupiedWidth(actions)
      + (gap * 2)
      + padding
    measuredNavLocale = locale.value
  }

  const available = row?.clientWidth || viewportWidth
  const next = viewportWidth <= 1100 || (navRequiredWidth > 0 && available + 1 < navRequiredWidth)
  if (next !== navCompact.value) menuOpen.value = false
  navCompact.value = next
}

function scheduleNavCompact() {
  cancelAnimationFrame(navFrame)
  navFrame = requestAnimationFrame(() => updateNavCompact())
}

onMounted(() => {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-in')
      revealObserver.unobserve(entry.target)
    })
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
  observeRevealNodes()
  syncActiveFromHash()
  window.addEventListener('hashchange', syncActiveFromHash)
  scheduleNavCompact()
  window.addEventListener('resize', scheduleNavCompact)
  document.addEventListener('pointerdown', onSearchDismiss)
  document.addEventListener('keydown', onSearchDismiss)
  document.fonts?.ready?.then(() => scheduleNavCompact())
})

function syncActiveFromHash() {
  const id = window.location.hash.replace('#', '')
  activeNav.value = navHashIds.includes(id) ? id : ''
}

onUnmounted(() => {
  revealObserver?.disconnect()
  cancelAnimationFrame(navFrame)
  window.removeEventListener('resize', scheduleNavCompact)
  window.removeEventListener('hashchange', syncActiveFromHash)
  document.removeEventListener('pointerdown', onSearchDismiss)
  document.removeEventListener('keydown', onSearchDismiss)
  window.clearTimeout(searchTimer)
  if (highlightedNode) highlightedNode.classList.remove('is-search-hit')
})

watch(locale, () => {
  measuredNavLocale = ''
  nextTick(scheduleNavCompact)
})
</script>

<template>
  <div class="site" :class="{ 'is-zh': isChinese, 'is-nav-compact': navCompact }">
    <div class="page-highlights" aria-hidden="true">
      <img
        v-for="position in pageHighlightPositions.left"
        :key="`left-${position}`"
        class="page-highlight is-left"
        :src="pageGlowLeft"
        :style="{ top: `${position}%` }"
        alt=""
      />
      <img
        v-for="position in pageHighlightPositions.right"
        :key="`right-${position}`"
        class="page-highlight is-right"
        :src="pageGlowRight"
        :style="{ top: `${position}%` }"
        alt=""
      />
    </div>
    <header class="site-header">
      <div ref="navRow" class="nav-row">
        <a class="brand" :href="pageHref('home')" aria-label="Bridyra home">
          <img class="logo-mark" :src="brandLogo" width="130" height="32" alt="Bridyra" decoding="async" fetchpriority="high" />
        </a>
        <nav class="desktop-nav" aria-label="Main navigation" @mouseleave="openNavGroup = ''">
          <div
            v-for="(group, groupIndex) in navGroups"
            :key="group.key"
            class="nav-item"
            :class="[`is-${group.key}`, { 'is-open': openNavGroup === group.key, 'is-active': isGroupActive(group) }]"
            @mouseenter="openNavGroup = group.key"
            @focusin="openNavGroup = group.key"
          >
            <button
              type="button"
              class="nav-trigger"
              :aria-expanded="openNavGroup === group.key"
              :aria-controls="`nav-panel-${group.key}`"
              @click="openNavGroup = group.key"
            >
              <span class="nav-trigger-content">
                <img v-if="groupIndex === 0" class="nav-home-icon" :src="navHome" alt="" aria-hidden="true" />
                <span>{{ t(`official.nav.${group.label}`) }}</span>
                <img class="nav-chevron" :src="groupIndex === 0 ? navChevronDark : navChevronLight" alt="" aria-hidden="true" />
              </span>
            </button>
            <div :id="`nav-panel-${group.key}`" class="nav-panel" role="group" :aria-label="t(`official.nav.${group.label}`)">
              <RouterLink
                v-for="child in group.children"
                :key="child.key"
                :to="navChildHref(child)"
                :data-analytics="`nav-${child.key}`"
                @click="activeNav = child.hash || ''; closeMenus()"
              >{{ t(`official.nav.${child.key}`) }}</RouterLink>
            </div>
          </div>
        </nav>
        <div class="nav-actions">
          <div class="language-control">
            <LanguageSelect page="home" variant="dark" @changed="menuOpen = false" />
            <img class="language-chevron" :src="navLanguageChevron" alt="" aria-hidden="true" />
          </div>
          <div ref="searchBox" class="page-search" role="search">
            <img class="nav-search-icon" :src="navSearch" alt="" aria-hidden="true" />
            <label class="sr-only" for="page-search">{{ t('official.search.label') }}</label>
            <input
              id="page-search"
              v-model="searchQuery"
              type="search"
              :placeholder="t('official.search.placeholder')"
              autocomplete="off"
            />
            <div v-if="searchOpen" class="search-panel">
              <p v-if="!searchHits.length" class="search-empty">{{ t('official.search.empty') }}</p>
              <button
                v-for="(hit, index) in searchHits"
                :key="index"
                type="button"
                @click="jumpToHit(hit)"
              >
                <strong>{{ hit.heading }}</strong>
                <span>{{ hit.snippet }}</span>
              </button>
            </div>
          </div>
          <a class="header-cta" :href="pageHref('about')" data-analytics="learn-about">
            <span>{{ t('official.nav.about') }}</span>
          </a>
          <button class="menu-button" :aria-expanded="menuOpen" aria-label="Open navigation menu" @click="menuOpen = !menuOpen; mobileOpenGroup = ''"><X v-if="menuOpen" /><Menu v-else /></button>
        </div>
      </div>
      <nav v-if="menuOpen" class="mobile-nav is-open" aria-label="Mobile navigation">
        <div v-for="group in navGroups" :key="group.key" class="mobile-group" :class="{ 'is-open': mobileOpenGroup === group.key }">
          <button type="button" class="mobile-group-trigger" :aria-expanded="mobileOpenGroup === group.key" @click="toggleMobileGroup(group.key)">
            <span>{{ t(`official.nav.${group.label}`) }}</span>
            <ChevronDown :size="16" aria-hidden="true" />
          </button>
          <div v-if="mobileOpenGroup === group.key" class="mobile-group-panel">
            <RouterLink
              v-for="child in group.children"
              :key="child.key"
              :to="navChildHref(child)"
              @click="activeNav = child.hash || ''; closeMenus()"
            >{{ t(`official.nav.${child.key}`) }}</RouterLink>
          </div>
        </div>
      </nav>
    </header>

    <main id="top">
      <section class="hero" :style="{ '--hero-scene': `url('${heroScene}')`, '--hero-card-left': `url('${heroCardLeft}')`, '--hero-card-right': `url('${heroCardRight}')` }">
        <div class="hero-scene">
          <div class="scene-card scene-card-left" aria-hidden="true"></div>
          <div class="scene-card scene-card-right" aria-hidden="true"></div>
          <div class="shell hero-copy">
            <p class="eyebrow"><i></i>{{ t('official.hero.eyebrow') }}</p>
            <h1>{{ t('official.hero.title') }} <em>{{ t('official.hero.accent') }}</em></h1>
            <p class="lead">{{ t('official.hero.description') }}</p>
            <div class="button-row hero-button-row">
              <a class="primary-button" href="#platform" data-analytics="explore-platform">
                <span class="hero-button-content">
                  <img :src="heroPrimaryIcon" width="13" height="13" alt="" />
                  <span>{{ t('official.hero.primary') }}</span>
                </span>
              </a>
              <a class="secondary-button" :href="pageHref('contact')" data-analytics="institutional-partnerships">
                <span class="hero-button-content">
                  <img :src="heroSecondaryIcon" width="16" height="13" alt="" />
                  <span>{{ t('official.hero.secondary') }}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
        <div class="shell hero-foot">
          <div class="cap-grid">
            <article v-for="(item, index) in capItems" :key="index">
              <img class="cap-card-frame" :src="capCardFrame" alt="" />
              <span class="cap-icon">
                <img class="cap-icon-frame" :src="item.frame" alt="" />
                <img class="cap-icon-glyph" :src="item.icon" :width="item.width" :height="item.height" alt="" />
              </span>
              <h2><span>{{ t(`official.platform.card${index + 1}`) }}</span></h2>
            </article>
          </div>
          <div class="legal-ribbon">
            <div class="legal-facts">
              <span class="legal-entity"><img :src="iconShieldLegal" width="16" height="16" alt="" />{{ t('official.legal.entity') }}</span>
              <span>{{ t('official.legal.acnLabel') }}: {{ t('official.legal.acn') }}</span>
              <span>{{ t('official.legal.jurisdictionLabel') }}: {{ t('official.legal.jurisdiction') }}</span>
              <span>{{ t('official.legal.dateLabel') }}: {{ t('official.legal.date') }}</span>
            </div>
            <a class="certificate" href="https://connectonline.asic.gov.au/RegistrySearch/faces/landing/SearchRegisters.jspx" target="_blank" rel="noopener noreferrer">{{ t('official.legal.certificate') }} <img :src="iconExternal" width="14" height="14" alt="" /></a>
          </div>
          <div class="legal-ribbon legal-ribbon-secondary">
            <div class="legal-facts">
              <span class="legal-entity"><img :src="iconShieldLegal" width="16" height="16" alt="" />{{ t('official.legal.msbTitle') }}</span>
              <span>{{ t('official.legal.msbRegistrationLabel') }}: {{ t('official.legal.msbRegistrationNumber') }}</span>
            </div>
            <a class="certificate" href="https://www.fincen.gov/resources/msb-state-selector" target="_blank" rel="noopener noreferrer">{{ t('official.legal.msbRegistryLink') }} <img :src="iconExternal" width="14" height="14" alt="" /></a>
          </div>
        </div>
      </section>

      <section id="participants" class="section roles-section reveal">
        <div class="shell">
          <header class="center-head roles-head">
            <span class="roles-title-glow" aria-hidden="true"></span>
            <p class="kicker plain roles-kicker">
              <span>{{ t('official.hero.networkKicker') }}</span>
            </p>
            <h2>{{ t('official.hero.networkTitle') }}</h2>
          </header>
          <div class="role-grid">
            <div class="role-card-glows" aria-hidden="true">
              <img class="role-card-glow is-left-wide" :src="roleGlowLeftWide" width="588" height="342" alt="" />
              <img class="role-card-glow is-left-strip" :src="roleGlowLeftStrip" width="311" height="166" alt="" />
              <img class="role-card-glow is-center-wide" :src="roleGlowLeftWide" width="284" height="342" alt="" />
              <img class="role-card-glow is-right-wide" :src="roleGlowRightWide" width="283" height="342" alt="" />
              <img class="role-card-glow is-right-strip" :src="roleGlowRightStrip" width="142" height="166" alt="" />
            </div>
            <article v-for="(icon, index) in roleIcons" :key="index" :class="{ 'is-core': index === 2 }">
              <img class="role-card-frame" :src="roleFrames[index]" alt="" />
              <span v-if="index === 2" class="core-badge">
                <span>{{ t('official.hero.architecture') }}</span>
              </span>
              <span v-if="icon" class="role-icon" :class="`tone-${index}`"><img :src="icon" width="24" height="24" alt="" /></span>
              <span v-else class="role-mark">B</span>
              <h3>{{ t(`official.hero.role${index + 1}Title`) }}</h3>
              <p>{{ t(`official.hero.role${index + 1}Desc`) }}</p>
              <img class="role-visual" :src="roleVisuals[index]" width="265" height="199" alt="" />
            </article>
          </div>
          <div class="synergy">
            <img class="synergy-frame" :src="synergyFrame" alt="" aria-hidden="true" />
            <span class="synergy-icon">
              <img class="synergy-icon-frame" :src="synergyIconFrame" alt="" aria-hidden="true" />
              <img class="synergy-icon-glyph" :src="synergyIcon" width="22" height="20" alt="" />
            </span>
            <div class="synergy-copy">
              <strong>{{ t('official.hero.synergyTitle') }}</strong>
              <p>{{ t('official.hero.synergyDesc') }}</p>
            </div>
            <span class="model-pill">
              <span>{{ t('official.hero.model') }}</span>
            </span>
          </div>
        </div>
      </section>

      <section id="network-data" class="section metrics-section reveal">
        <div class="shell">
          <header class="center-head metrics-head">
            <span class="metrics-title-glow" aria-hidden="true"></span>
            <p class="kicker plain metrics-kicker">
              <span>{{ t('official.metrics.kicker') }}</span>
            </p>
            <h2>{{ t('official.metrics.title') }}</h2>
            <p>{{ t('official.metrics.description') }}</p>
          </header>
          <div class="primary-metrics">
            <article v-for="(item, index) in primaryMetrics" :key="item.title" :class="{ accent: index < 2 }">
              <b>{{ item.valueKey ? t(item.valueKey) : item.value }}</b>
              <h3>{{ t(item.title) }}</h3>
            </article>
          </div>
          <div class="metrics-map">
            <div class="metric-side metric-side-left">
              <article v-for="item in [secondaryMetrics[1], secondaryMetrics[0]]" :key="item.title">
                <b>{{ item.valueKey ? t(item.valueKey) : item.value }}</b>
                <h3>{{ t(item.title) }}</h3>
              </article>
            </div>
            <div class="metric-center">
              <article>
                <b>{{ secondaryMetrics[2].value }}</b>
                <h3>{{ t(secondaryMetrics[2].title) }}</h3>
              </article>
              <img class="network-stage" :src="networkStage" width="730" height="710" alt="" />
            </div>
            <div class="metric-side metric-side-right">
              <article v-for="item in secondaryMetrics.slice(3)" :key="item.title">
                <b>{{ item.valueKey ? t(item.valueKey) : item.value }}</b>
                <h3>{{ t(item.title) }}</h3>
              </article>
            </div>
          </div>
          <p class="footnote">{{ t('official.metrics.footnote') }}</p>

          <div id="platform" class="spotlight">
            <div>
              <p class="kicker">{{ t('official.platform.kicker') }}</p>
              <h2>{{ t('official.platform.title') }}</h2>
              <p class="platform-desc">{{ t('official.platform.description') }}</p>
            </div>
            <div class="spotlight-orb" :style="{ '--orb-mask': `url('${networkOrbMask}')` }" aria-hidden="true">
              <img class="spotlight-orb-base" :src="networkOrb" width="497" height="662" alt="" />
              <img class="spotlight-orb-icon is-institution" :src="networkOrbInstitution" width="34" height="34" alt="" />
              <img class="spotlight-orb-icon is-order" :src="networkOrbOrder" width="31" height="37" alt="" />
              <img class="spotlight-orb-icon is-security" :src="networkOrbSecurity" width="31" height="39" alt="" />
              <img class="spotlight-orb-icon is-dollar" :src="networkOrbDollar" width="23" height="42" alt="" />
              <img class="spotlight-orb-logo" :src="networkOrbLogo" width="119" height="98" alt="" />
            </div>
            <aside>
              <div class="boundary-head">
                <b>{{ t('official.platform.boundary') }}</b>
                <span><i>/</i>{{ t('official.platform.model') }}</span>
              </div>
              <article v-for="(line, index) in boundaryLines" :key="index" class="boundary-card">
                <img class="boundary-card-frame" :src="boundaryCardFrame" alt="" aria-hidden="true" />
                <span class="boundary-icon">
                  <img class="boundary-icon-frame" :src="boundaryIconFrame" alt="" aria-hidden="true" />
                  <img
                    class="boundary-icon-glyph"
                    :class="{ 'is-dollar': index === 1 }"
                    :src="index === 0 ? boundaryCustomerIcon : boundaryDollarIcon"
                    alt=""
                    aria-hidden="true"
                  />
                </span>
                <p>{{ line }}</p>
              </article>
            </aside>
          </div>
        </div>
      </section>

      <section id="how-it-works" class="section how-section reveal">
        <div class="shell">
          <header class="center-head">
            <p class="kicker plain metrics-kicker">
              <span>{{ t('official.how.kicker') }}</span>
            </p>
            <h2>{{ t('official.how.title') }}</h2>
            <p>{{ t('official.how.description') }}</p>
          </header>
          <div class="how-columns">
            <div>
              <article v-for="index in 4" :key="index">
                <img :src="howIcons[index - 1]" width="52" height="52" alt="" />
                <div><h3>{{ t(`official.how.step${index}Title`) }}</h3><p>{{ t(`official.how.step${index}Desc`) }}</p></div>
              </article>
            </div>
            <div>
              <article v-for="index in [5, 6, 7]" :key="index">
                <img :src="howIcons[index - 1]" width="52" height="52" alt="" />
                <div><h3>{{ t(`official.how.step${index}Title`) }}</h3><p>{{ t(`official.how.step${index}Desc`) }}</p></div>
              </article>
            </div>
          </div>

          <div id="capital" class="capital-showcase">
            <div class="capital-copy">
              <p class="kicker">{{ t('official.capital.kicker') }}</p>
              <h2>{{ t('official.capital.title') }}</h2>
              <p>{{ t('official.capital.description') }}</p>
            </div>
            <img :src="capitalVisual" width="1015" height="571" alt="" />
            <div class="capital-cards">
              <article v-for="side in ['short', 'long']" :key="side">
                <img class="capital-card-frame" :src="capitalCardFrame" alt="" aria-hidden="true" />
                <span class="capital-card-icon">
                  <img class="capital-card-icon-frame" :src="capitalIconFrame" alt="" aria-hidden="true" />
                  <img class="capital-card-icon-glyph" :class="`is-${side}`" :src="capitalIcons[side]" alt="" />
                </span>
                <div class="capital-card-copy">
                  <h3>{{ t(`official.capital.${side}Title`) }}</h3>
                  <p>{{ t(`official.capital.${side}Desc`) }}</p>
                </div>
              </article>
            </div>
          </div>
          <div class="principle">
            <img class="principle-frame" :src="principleCardFrame" alt="" aria-hidden="true" />
            <span class="principle-icon">
              <img class="principle-icon-frame" :src="principleIconFrame" alt="" aria-hidden="true" />
              <img class="principle-icon-glyph" :src="principleIcon" alt="" />
            </span>
            <div class="principle-copy">
              <strong>{{ t('official.capital.principle') }}</strong>
              <p>{{ t('official.capital.principleDesc') }}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section duo-section reveal">
        <div class="shell duo-grid">
          <article class="business-card">
            <span class="business-title-glow" aria-hidden="true"></span>
            <p class="kicker business-kicker">
              <span>{{ t('official.business.kicker') }}</span>
            </p>
            <h2><span>{{ t('official.business.title') }}</span></h2>
            <div class="business-content">
              <img class="business-visual" :src="businessVisual" width="674" height="505" alt="" />
              <div class="business-copy">
                <p>{{ t('official.business.description') }}</p>
                <a href="/documents/bridyra-whitepaper.pdf" target="_blank" rel="noopener" data-analytics="view-whitepaper">
                  <span>{{ t('official.business.link') }}</span>
                  <span class="business-link-arrow" aria-hidden="true">
                    <ArrowRight :size="18" :stroke-width="2.2" />
                  </span>
                </a>
              </div>
            </div>
          </article>
          <span id="settlement" class="nav-anchor" aria-hidden="true"></span>
          <article id="security" class="security-card">
            <span class="security-title-glow" aria-hidden="true"></span>
            <p class="kicker security-kicker">
              <span>{{ t('official.security.kicker') }}</span>
            </p>
            <h2>{{ t('official.security.title') }}</h2>
            <p>{{ t('official.security.description') }}</p>
            <ul>
              <li v-for="(icon, index) in securityIcons" :key="index">
                <img class="security-card-frame" :src="securityCardFrames[index % 3]" alt="" aria-hidden="true" />
                <span class="security-icon">
                  <img class="security-icon-frame" :src="securityIconFrames[index]" alt="" aria-hidden="true" />
                  <img class="security-icon-glyph" :src="icon" width="20" height="20" alt="" />
                </span>
                <span class="security-label">{{ t(`official.security.card${index + 1}`) }}</span>
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section id="compliance" class="section compliance-section reveal">
        <div class="shell compliance-shell">
          <header class="center-head compliance-head">
            <span class="compliance-title-glow" aria-hidden="true"></span>
            <div class="compliance-kicker">
              <p class="kicker plain">{{ t('official.compliance.kicker') }}</p>
            </div>
            <h2>{{ t('official.compliance.title') }}</h2>
            <p class="section-lead">{{ t('official.compliance.description') }}</p>
          </header>
          <div class="compliance-grid">
            <article v-for="index in 5" :key="index">
              <img :src="complianceVisuals[index - 1]" width="239" height="239" alt="" />
              <div>
                <span>{{ t(`official.compliance.status${index}`) }}</span>
                <h3>{{ t(`official.compliance.card${index}`) }}</h3>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="section market-section reveal">
        <div class="shell">
          <header class="center-head market-head">
            <p class="kicker">{{ t('official.market.kicker') }}</p>
            <h2>{{ t('official.market.title') }}</h2>
            <p>{{ t('official.market.description') }}</p>
          </header>
          <div class="market-metrics">
            <article v-for="(metric, index) in marketMetrics" :key="metric.title" :class="`tone-${index}`">
              <b>{{ metric.value }}</b>
              <h3>{{ t(metric.title) }}</h3>
              <p>{{ t(metric.reference) }}</p>
            </article>
          </div>
        </div>
      </section>

      <section class="section team-section reveal">
        <div class="shell">
          <header class="center-head team-copy">
            <span class="team-title-glow" aria-hidden="true"></span>
            <div class="team-kicker">
              <p class="kicker plain">{{ t('official.team.kicker') }}</p>
            </div>
            <h2>{{ t('official.team.title') }}</h2>
            <p>{{ t('official.team.description') }}</p>
          </header>
          <div class="team-stage">
            <div class="team-orbit" aria-hidden="true">
              <img class="team-orbit-line" :src="teamOrbit" alt="" />
              <img
                v-for="(dot, index) in teamOrbitDots"
                :key="dot"
                class="team-orbit-dot"
                :class="`is-${index + 1}`"
                :src="dot"
                alt=""
              />
            </div>
            <div class="team-column is-left">
              <article v-for="index in [1, 3, 5]" :key="index">
                <h3>{{ t(`official.team.card${index}`) }}</h3>
              </article>
            </div>
            <img :src="teamCube" width="450" height="560" alt="" />
            <div class="team-column is-right">
              <article v-for="index in [2, 4, 6]" :key="index">
                <h3>{{ t(`official.team.card${index}`) }}</h3>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="roadmap" class="section roadmap-section reveal">
        <div class="shell">
          <div class="roadmap-intro">
            <header class="roadmap-head">
              <div class="roadmap-kicker">
                <p class="kicker plain">{{ t('official.roadmap.kicker') }}</p>
              </div>
              <h2>{{ t('official.roadmap.title') }}</h2>
            </header>
            <img class="roadmap-orb" :src="roadmapOrb" width="1121" height="630" alt="" />
          </div>
          <div class="roadmap-stage">
            <div class="roadmap-grid">
              <article v-for="(year, index) in roadmapYears" :key="year" :class="{ current: index === 2 }">
                <b>
                  <img v-if="index === 2" class="roadmap-current-glow" :src="roadmapCurrentGlow" alt="" aria-hidden="true" />
                  <img v-if="index === 2" class="roadmap-current-core" :src="roadmapCurrentCore" alt="" aria-hidden="true" />
                  <span>{{ year }}</span>
                </b>
                <div>
                  <img class="roadmap-card-frame" :src="roadmapCardFrames[index]" alt="" aria-hidden="true" />
                  <img v-if="index === 2" class="roadmap-current-card-glow" :src="roadmapCurrentCardGlow" alt="" aria-hidden="true" />
                  <h3>{{ t(`official.roadmap.phase${index + 1}`) }}</h3>
                  <p>{{ t(`official.roadmap.phase${index + 1}Desc`) }}</p>
                </div>
              </article>
              <img class="roadmap-line" :src="roadmapLine" alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section v-if="featuredNews.length" id="news" class="section news-section reveal">
        <div class="shell">
          <header class="center-head">
            <span class="news-title-glow" aria-hidden="true"></span>
            <div class="news-kicker">
              <p class="kicker plain">{{ t('official.news.homeKicker') }}</p>
            </div>
            <h2>{{ t('official.news.homeTitle') }}</h2>
            <p>{{ t('official.news.description') }}</p>
          </header>
          <div class="news-grid" :style="{ '--news-columns': Math.min(featuredNews.length, 3) }">
            <article v-for="item in featuredNews" :key="item.id">
              <RouterLink
                class="news-cover"
                :class="{ 'has-image': item.coverUrl }"
                :to="newsHref(item.slug)"
                :aria-label="item.title"
              >
                <img v-if="item.coverUrl" :src="item.coverUrl" alt="" loading="lazy" decoding="async" />
              </RouterLink>
              <div class="news-body">
                <div class="news-meta">
                  <span>{{ t(`official.news.category.${item.category}`) }}</span>
                  <time v-if="item.publishedAt" :datetime="item.publishedAt">{{ formatNewsDate(item.publishedAt) }}</time>
                </div>
                <h3><RouterLink :to="newsHref(item.slug)">{{ item.title }}</RouterLink></h3>
                <p>{{ item.summary }}</p>
              </div>
            </article>
          </div>
          <div class="news-actions">
            <RouterLink class="secondary-button" :to="pageHref('news')" data-analytics="view-all-news">
              {{ t('official.news.homeViewAll') }}
              <ArrowUpRight :size="15" :stroke-width="1.8" aria-hidden="true" />
            </RouterLink>
          </div>
        </div>
      </section>

      <section v-if="experiencesEnabled && featuredExperiences.length" id="experiences" class="section experiences-section reveal">
        <div class="shell">
          <header class="center-head">
            <p class="kicker plain">{{ t('official.experiences.homeKicker') }}</p>
            <h2>{{ t('official.experiences.homeTitle') }}</h2>
            <p>{{ t('official.experiences.description') }}</p>
          </header>
        </div>
        <div class="experiences-grid">
          <article v-for="(item, index) in featuredExperiences" :key="item.id">
            <RouterLink
              class="exp-cover"
              :style="{
                backgroundImage: `url(${experienceCovers[index % experienceCovers.length]})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }"
              :to="experienceHref(item.slug)"
              :aria-label="item.title"
            />
            <div class="exp-body">
              <div class="exp-member">
                <img class="exp-avatar" :src="experienceAvatar" width="38" height="41" alt="" />
                <strong>{{ item.nickname }}</strong>
                <time v-if="item.publishedAt" :datetime="item.publishedAt">{{ formatNewsDate(item.publishedAt) }}</time>
              </div>
              <h3><RouterLink :to="experienceHref(item.slug)">{{ item.title }}</RouterLink></h3>
              <p>{{ item.summary }}</p>
              <div class="exp-stats">
                <span v-if="item.showViews"><img :src="experienceView" width="22" height="14" alt="" />{{ formatCount(item.views) }}</span>
                <span v-if="item.showLikes"><img :src="experienceLike" width="17" height="17" alt="" />{{ formatCount(item.likes) }}</span>
                <span v-if="item.showHeat" class="exp-heat">{{ t('official.experiences.heat') }} {{ formatCount(item.heat) }}</span>
              </div>
            </div>
          </article>
        </div>
        <div class="experiences-actions">
          <RouterLink class="secondary-button" :to="pageHref('experiences')" data-analytics="view-all-experiences">{{ t('official.experiences.homeViewAll') }} <img :src="experienceArrow" width="15" height="15" alt="" /></RouterLink>
        </div>
      </section>

      <section
        id="faq"
        class="section faq-section reveal"
        :style="{
          '--faq-logo-mask': `url('${faqLogoMask}')`,
        }"
      >
        <div class="shell faq-layout">
          <header class="center-head">
            <p class="kicker plain">{{ t('official.faq.kicker') }}</p>
            <h2>{{ t('official.faq.title') }}</h2>
          </header>
          <img class="faq-logo" :src="faqLogo" width="332" height="294" alt="" />
          <div class="faq-grid">
            <details v-for="index in 5" :key="index" :open="index === 1">
              <summary><span>{{ t(`official.faq.q${index}`) }}</span><i class="faq-toggle" aria-hidden="true"></i></summary>
              <p>{{ t(`official.faq.a${index}`) }}</p>
            </details>
          </div>
        </div>
      </section>

      <section
        id="contact"
        class="cta-section reveal"
        :style="{
          '--hero-scene': `url('${heroScene}')`,
          '--hero-card-left': `url('${heroCardLeft}')`,
          '--hero-card-right': `url('${heroCardRight}')`,
        }"
      >
        <div class="hero-scene">
        <img class="hero-scene-image" :src="heroScene" alt="" />
        <div class="scene-card scene-card-left" aria-hidden="true"></div>
        <div class="scene-card scene-card-right" aria-hidden="true"></div>
        <div class="shell cta-panel">
          <div>
            <h2>{{ t('official.cta.title') }}</h2>
            <p>{{ t('official.cta.description') }}</p>
          </div>
          <div class="cta-actions">
            <a class="primary-button" :href="pageHref('contact')" data-analytics="contact-team">
              <span>{{ t('official.cta.contact') }}</span>
              <img class="cta-button-icon" :src="ctaArrow" width="11" height="11" alt="" />
            </a>
            <a class="secondary-button" href="#how-it-works" data-analytics="learn-platform-model">
              <Upload class="cta-button-icon" :size="15" :stroke-width="1.8" aria-hidden="true" />
              <span>{{ t('official.cta.whitepaper') }}</span>
            </a>
          </div>
        </div>
        </div>
      </section>
    </main>

    <SiteFooter class="reveal" />
  </div>
</template>

<style scoped>
.site {
  --ink: #0f172a;
  --muted: #475569;
  --line: #e2e8f0;
  --brand: #4f46e5;
  --cyan: #22d3ee;
  --night: #0a0a0a;
  color: var(--ink);
  overflow-x: clip;
  background: #fff;
  font-family: Inter, "Noto Sans SC", "Plus Jakarta Sans", "Segoe UI", sans-serif;
}
.page-highlights {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}
.page-highlight {
  position: absolute;
  display: block;
  max-width: none;
  height: auto;
  user-select: none;
}
.page-highlight.is-left {
  left: 0;
  width: min(28.333vw, 544px);
}
.page-highlight.is-right {
  right: 0;
  width: min(27.917vw, 536px);
}
.site > main,
.site > footer {
  position: relative;
  z-index: 1;
}
.shell { width: min(1184px, calc(100% - 48px)); margin: 0 auto; }
.site :is(h1, h2, h3, p, article, li) { overflow-wrap: break-word; }
.site :is(.shell, article, .spotlight, .capital-ribbon, .duo-grid, .market-layout, .compliance-layout, .team-head, .cta-panel, .cap-grid, .role-grid) { min-width: 0; }

.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  justify-content: center;
  background: rgba(11, 16, 29, 0.92);
  border-bottom: 1px solid rgba(30, 41, 59, 0.8);
  backdrop-filter: blur(16px);
}
.nav-row {
  display: flex;
  align-items: center;
  flex: none;
  gap: 12px;
  width: max-content;
  min-width: min(1184px, calc(100% - 48px));
  max-width: none;
  min-height: 80px;
  margin: 0 auto;
  padding: 0 24px;
  box-sizing: border-box;
}
.brand { display: flex; align-items: center; gap: 12px; flex: none; color: #fff; text-decoration: none; }
.logo-mark {
  display: flex;
  align-items: center;
  width: 130px;
  height: 32px;
  object-fit: contain;
  flex: none;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.page-search { position: relative; flex: none; }
.page-search input {
  width: 148px;
  height: 36px;
  padding: 0 12px;
  border: 1px solid rgba(51, 65, 85, 0.95);
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.72);
  color: #fff;
  font: inherit;
  font-size: 13px;
  outline: none;
}
.page-search input::placeholder { color: #94a3b8; }
.page-search input:focus { border-color: #6366f1; }
.search-panel {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  z-index: 80;
  display: grid;
  gap: 2px;
  width: min(360px, calc(100vw - 32px));
  max-height: 360px;
  overflow: auto;
  padding: 8px;
  border: 1px solid rgba(51, 65, 85, 0.9);
  border-radius: 14px;
  background: rgba(11, 16, 29, 0.98);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
}
.search-empty { margin: 0; padding: 10px 12px; color: #94a3b8; font-size: 13px; }
.search-panel button {
  display: grid;
  gap: 2px;
  width: 100%;
  padding: 10px 12px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: #cbd5e1;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.search-panel button:hover { background: #1e293b; }
.search-panel strong { color: #fff; font-size: 13px; font-weight: 600; }
.search-panel span { color: #94a3b8; font-size: 12px; line-height: 1.45; }
.is-search-hit { outline: 2px solid #6366f1; outline-offset: 6px; border-radius: 8px; }
.desktop-nav {
  display: flex;
  align-items: center;
  flex: none;
  gap: 4px;
  margin: 0 auto;
  padding: 6px;
  border: 1px solid rgba(30, 41, 59, 0.8);
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(6px);
}
.nav-item {
  position: relative;
  flex: none;
}
.nav-trigger {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 8px 14px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #cbd5e1;
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
}
.nav-trigger svg { transition: transform .18s ease; opacity: 0.75; }
.nav-item.is-open .nav-trigger,
.nav-item.is-active .nav-trigger,
.nav-trigger:hover { background: #1e293b; color: #fff; }
.nav-item.is-open .nav-trigger svg { transform: rotate(180deg); opacity: 1; }
.nav-panel {
  position: absolute;
  top: calc(100% + 14px);
  left: 50%;
  z-index: 70;
  display: none;
  min-width: 196px;
  padding: 8px;
  border: 1px solid rgba(51, 65, 85, 0.9);
  border-radius: 16px;
  background: rgba(11, 16, 29, 0.96);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
  transform: translateX(-50%);
  backdrop-filter: blur(12px);
}
.nav-item.is-open .nav-panel { display: grid; gap: 2px; }
.nav-panel::before {
  content: '';
  position: absolute;
  top: -14px;
  left: 0;
  right: 0;
  height: 14px;
}
.nav-panel a {
  padding: 10px 12px;
  border-radius: 10px;
  color: #cbd5e1;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  text-decoration: none;
  white-space: nowrap;
}
.nav-panel a:hover { background: #1e293b; color: #fff; }
.nav-actions { display: flex; align-items: center; gap: 16px; flex: none; margin-left: auto; }
.header-cta {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 10px 24px;
  border-radius: 12px;
  background: linear-gradient(90deg, #4f46e5, #6366f1 50%, #4f46e5);
  box-shadow: 0 10px 15px -3px rgba(79, 70, 229, 0.3);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
.menu-button, .mobile-nav { display: none; }
.menu-button { width: 44px; height: 44px; border: 0; background: none; color: #fff; cursor: pointer; }
.menu-button svg { width: 22px; height: 22px; }
.site.is-nav-compact .desktop-nav,
.site.is-nav-compact .header-cta { display: none; }
.site.is-nav-compact .menu-button { display: grid; place-items: center; }
.site.is-nav-compact .mobile-nav,
.mobile-nav.is-open {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 60;
  display: grid;
  grid-template-columns: 1fr;
  background: #0b101d;
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.28);
}
.mobile-group { border-top: 1px solid #1e293b; }
.mobile-group-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 16px;
  border: 0;
  background: transparent;
  color: #e2e8f0;
  font: inherit;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}
.mobile-group-trigger svg { transition: transform .18s ease; opacity: 0.7; }
.mobile-group.is-open .mobile-group-trigger svg { transform: rotate(180deg); opacity: 1; }
.mobile-group-panel {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 0 8px 12px;
  gap: 4px;
}
.site.is-nav-compact .mobile-nav a,
.mobile-nav.is-open a {
  padding: 12px 14px;
  border-radius: 10px;
  color: #cbd5e1;
  font-weight: 500;
  text-decoration: none;
}
.mobile-group-panel a:hover { background: #1e293b; color: #fff; }

.primary-button, .secondary-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  padding: 14px 28px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  text-decoration: none;
}
.primary-button { background: #4f46e5; color: #fff; box-shadow: 0 20px 25px -5px rgba(79, 70, 229, 0.4); }
.secondary-button { border: 1px solid #334155; background: rgba(15, 23, 42, 0.8); color: #e2e8f0; backdrop-filter: blur(4px); }

.hero {
  position: relative;
  overflow: hidden;
  padding: 28px 0 48px;
  background-color: var(--night);
  background-image: var(--hero-scene);
  background-repeat: no-repeat;
  background-position: right center;
  background-size: cover;
  color: #fff;
  border-bottom: 1px solid #1e293b;
}
.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(6, 11, 24, 0.9) 0%, rgba(6, 11, 24, 0.84) 42%, rgba(6, 11, 24, 0.4) 58%, rgba(6, 11, 24, 0.08) 72%, transparent 84%);
  pointer-events: none;
}
.hero-copy, .hero-foot { position: relative; z-index: 1; }
.hero-copy {
  width: min(1184px, calc(100% - 48px));
  max-width: none;
  padding-top: 36px;
  text-align: left;
}
.eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: var(--cyan);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}
.eyebrow i { width: 8px; height: 8px; border-radius: 999px; background: var(--cyan); flex: none; }
.hero h1 {
  max-width: 572px;
  margin: 22px 0 0;
  font-size: 52px;
  font-weight: 900;
  line-height: 1.12;
  letter-spacing: -1.2px;
}
.hero h1 em {
  display: block;
  font-style: normal;
  background: linear-gradient(142deg, #60a5fa, #818cf8 50%, #c084fc);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.lead { max-width: 572px; margin: 22px 0 0; color: #cbd5e1; font-size: 18px; font-weight: 500; line-height: 28px; }
.button-row { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 28px; }
.hero-foot { margin-top: 102px; }
.cap-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.cap-grid article {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 74px;
  padding: 16px;
  border: 1px solid rgba(30, 41, 59, 0.7);
  border-radius: 12px;
  background: rgba(15, 23, 42, 0.5);
}
.cap-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  border: 1px solid rgba(67, 56, 202, 0.4);
  border-radius: 8px;
  background: rgba(30, 27, 75, 0.7);
}
.cap-grid h2 { margin: 0; color: #fff; font-size: 14px; font-weight: 500; line-height: 20px; }
.legal-ribbon {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 28px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
.legal-facts { display: flex; flex-wrap: wrap; gap: 8px 16px; color: #94a3b8; font-size: 12px; line-height: 16px; }
.legal-entity { display: inline-flex; align-items: center; gap: 6px; color: #cbd5e1; font-weight: 500; }
.certificate { display: inline-flex; align-items: center; gap: 4px; color: var(--cyan); font-size: 12px; font-weight: 500; text-decoration: none; white-space: nowrap; }

.section { padding: 96px 0; scroll-margin-top: 96px; }
.center-head { max-width: 768px; margin: 0 auto 48px; text-align: center; }
.center-head h2, .section h2 { margin: 8px 0 0; color: var(--ink); font-size: 36px; font-weight: 700; line-height: 40px; letter-spacing: -0.9px; }
.center-head p:not(.kicker), .section-lead { margin: 12px 0 0; color: var(--muted); font-size: 16px; line-height: 24px; }
.kicker { margin: 0; color: var(--brand); font-family: "Plus Jakarta Sans", Inter, sans-serif; font-size: 12px; font-weight: 800; letter-spacing: 1.2px; line-height: 16px; text-transform: uppercase; }
.kicker.plain { display: block; }

.roles-section { background: #fff; border-bottom: 1px solid #f1f5f9; }
.role-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; align-items: stretch; }
.role-grid article {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 280px;
  padding: 28px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: #f8fafc;
}
.role-grid article.is-core {
  border: 0;
  background: linear-gradient(180deg, #0b1a3a, #070d1e);
  box-shadow: none;
  color: #fff;
}
.core-badge {
  position: absolute;
  top: -12px;
  right: 20px;
  padding: 2px 10px;
  border-radius: 999px;
  background: linear-gradient(90deg, #6b5cff, #22d3ee);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}
.role-icon, .role-mark {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
}
.tone-0 { background: #dbeafe; }
.tone-1 { background: #e0e7ff; }
.tone-3 { background: #f3e8ff; }
.role-mark {
  background: linear-gradient(135deg, #6b5cff, #22d3ee);
  color: #fff;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 20px;
  font-weight: 700;
  box-shadow: 0 4px 6px -1px rgba(107, 92, 255, 0.2);
}
.role-grid h3 { margin: 20px 0 8px; font-size: 18px; font-weight: 500; line-height: 28px; }
.role-grid p { margin: 0; color: #64748b; font-size: 14px; font-weight: 700; line-height: 22px; }
.role-grid article.is-core p { color: #cbd5e1; font-weight: 400; }
.synergy {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 40px;
  padding: 20px;
  border: 1px solid #e0e7ff;
  border-radius: 16px;
  background: linear-gradient(90deg, #f8fafc, rgba(238, 242, 255, 0.5) 50%, #f8fafc);
}
.synergy-icon { display: grid; place-items: center; flex: none; width: 36px; height: 36px; border-radius: 12px; background: #4f46e5; }
.synergy strong { font-size: 14px; line-height: 20px; }
.synergy p { margin: 2px 0 0; color: var(--muted); font-size: 12px; line-height: 20px; }
.model-pill { margin-left: auto; padding: 7px 15px; border: 1px solid rgba(199, 210, 254, 0.8); border-radius: 999px; background: rgba(255, 255, 255, 0.9); color: #4338ca; font-size: 12px; font-weight: 700; white-space: nowrap; }

.metrics-section { background: #f8fafc; border-bottom: 1px solid var(--line); }
.primary-metrics, .stat-track, .spotlight { border: 1px solid rgba(226, 232, 240, 0.9); border-radius: 16px; background: #fff; }
.primary-metrics { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; padding: 32px; background: #f8fafc; }
.primary-metrics b { display: block; color: var(--ink); font-size: 36px; font-weight: 800; letter-spacing: -0.9px; line-height: 40px; }
.primary-metrics article.accent b { color: var(--brand); }
.primary-metrics h3, .stat-track h3 { margin: 4px 0 0; font-size: 12px; font-weight: 700; line-height: 16px; }
.stat-track { position: relative; display: grid; grid-template-columns: repeat(5, 1fr); margin-top: 24px; padding: 32px; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05); }
.stat-track > i {
  position: absolute;
  top: 55px;
  left: calc(32px + (100% - 64px) / 10);
  right: calc(32px + (100% - 64px) / 10);
  height: 2px;
  background: var(--line);
}
.stat-track article { position: relative; z-index: 1; text-align: center; }
.stat-track span {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin: 0 auto 12px;
  border: 2px solid var(--brand);
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 0 0 4px #fff;
  color: var(--brand);
  font-size: 14px;
  font-weight: 700;
}
.stat-track article:first-of-type span { border: 0; background: var(--brand); color: #fff; box-shadow: 0 0 0 4px #fff, 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
.stat-track b { display: block; color: var(--brand); font-size: 20px; font-weight: 700; line-height: 28px; }
.stat-track article:nth-of-type(-n+2) b { color: var(--ink); }
.footnote { margin: 16px 0 0; color: #64748b; font-size: 12px; line-height: 18px; }
.spotlight { display: grid; grid-template-columns: 5fr 7fr; gap: 32px; align-items: center; margin-top: 40px; padding: 32px; }
.spotlight h2 { font-size: 24px; line-height: 32px; letter-spacing: 0; }
.platform-desc { margin: 16px 0 0; color: #475569; font-size: 16px; line-height: 26px; }
.nav-anchor, #platform, #participants, #network-data, #how-it-works, #capital, #security, #settlement, #compliance, #faq, #contact, #news, #experiences, #roadmap {
  scroll-margin-top: 96px;
}
.spotlight ul { display: grid; gap: 10px; margin: 24px 0 0; padding: 0; list-style: none; }
.spotlight li { display: flex; align-items: center; gap: 10px; color: var(--ink); font-size: 18px; font-weight: 500; line-height: 28px; }
.spotlight aside { padding: 24px; border: 1px solid #1e293b; border-radius: 12px; background: #0f172a; color: #fff; }
.boundary-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-bottom: 12px; border-bottom: 1px solid #1e293b; }
.boundary-head b { color: var(--cyan); font-size: 12px; }
.boundary-head span { padding: 7px 13px; border: 1px solid rgba(224, 231, 255, 0.52); border-radius: 999px; background: rgba(238, 242, 255, 0.05); color: var(--brand); font-size: 12px; font-weight: 700; }
.spotlight aside p { margin: 16px 0 0; padding: 13px; border: 1px solid rgba(51, 65, 85, 0.6); border-radius: 4px; background: rgba(30, 41, 59, 0.6); color: #cbd5e1; font-size: 14px; line-height: 20px; }

.how-section { background: #fff; }
.how-columns { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
.how-columns article {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  margin-bottom: 12px;
  padding: 15px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #fff;
}
.how-columns span {
  display: grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #eef2ff;
  color: var(--brand);
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 12px;
  font-weight: 700;
}
.how-columns h3 { margin: 0; font-size: 16px; line-height: 24px; }
.how-columns p { margin: 2px 0 0; color: #64748b; font-size: 14px; line-height: 20px; }
.capital-showcase { margin-top: 48px; overflow: hidden; border: 1px solid var(--line); border-radius: 16px; background: #f8fafc; }
.capital-showcase > img { display: block; width: 100%; height: auto; }
.capital-ribbon { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: center; padding: 32px; background: #fff; }
.capital-ribbon h2 { font-size: 28px; line-height: 36px; }
.capital-ribbon > div > p:not(.kicker) { margin: 12px 0 0; color: var(--muted); font-size: 15px; line-height: 24px; }
.capital-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.capital-cards article { padding: 16px; border-radius: 12px; background: #0f172a; color: #fff; box-shadow: 0 10px 24px -16px rgba(15, 23, 42, 0.8); }
.capital-cards b { color: var(--cyan); font-size: 12px; letter-spacing: 0.4px; }
.capital-cards h3 { margin: 10px 0 8px; font-size: 18px; line-height: 26px; }
.capital-cards p { margin: 0; color: #cbd5e1; font-size: 13px; line-height: 20px; }
.principle { margin-top: 20px; padding: 24px 28px; border-radius: 16px; background: #0f172a; color: #fff; }
.principle p { margin: 8px 0 0; color: #cbd5e1; font-size: 14px; line-height: 22px; }

.duo-section { background: #f8fafc; }
.duo-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: stretch; }
.duo-grid > .nav-anchor { position: absolute; }
.business-card, .security-card { padding: 32px; border-radius: 16px; }
.business-card { background: linear-gradient(146deg, #0f172a, #070d1e); color: #fff; }
.business-card .kicker { display: inline-flex; padding: 5px 13px; border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 999px; background: rgba(16, 185, 129, 0.2); color: #34d399; font-family: "JetBrains Mono", ui-monospace, monospace; }
.business-card h2, .security-card h2 { color: inherit; }
.business-card p:not(.kicker) { margin: 16px 0 0; color: #cbd5e1; font-size: 16px; line-height: 24px; }
.business-card a { display: inline-flex; align-items: center; gap: 8px; margin-top: 28px; padding-top: 20px; border-top: 1px solid rgba(255, 255, 255, 0.1); color: var(--cyan); font-size: 14px; font-weight: 700; text-decoration: none; }
.security-card { border: 1px solid var(--line); background: #fff; }
.security-card .kicker { font-family: "JetBrains Mono", ui-monospace, monospace; }
.security-card > p:not(.kicker) { margin: 12px 0 0; color: #62748e; font-size: 16px; line-height: 24px; }
.security-card ul { display: grid; grid-template-columns: 1fr 1fr; gap: 28px 24px; margin: 28px 0 0; padding: 0; list-style: none; }
.security-card li { display: flex; align-items: center; gap: 14px; color: var(--ink); font-size: 16px; font-weight: 700; line-height: 24px; }
.security-card li span.bare { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 7px; background: #eef2ff; }

.compliance-section { background: #fff; border-bottom: 1px solid var(--line); }
.compliance-layout { display: grid; grid-template-columns: minmax(0, 1fr) 220px; gap: 32px; align-items: center; }
.compliance-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; margin-top: 28px; }
.compliance-grid article { padding: 20px 12px; border: 1px solid var(--line); border-radius: 12px; background: #f8fafc; text-align: center; }
.compliance-grid span { color: var(--brand); font-size: 12px; font-weight: 700; }
.compliance-grid h3 { margin: 4px 0 0; font-size: 16px; line-height: 24px; }
.shield-art { width: 192px; height: auto; justify-self: center; animation: hero-float 2s ease-in-out infinite; }

.market-section { background: var(--night); color: #fff; }
.market-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: end; }
.market-section .kicker { color: var(--cyan); font-family: "JetBrains Mono", ui-monospace, monospace; }
.market-section h2 { color: #fff; }
.market-section .market-layout > div > p:not(.kicker) { margin: 16px 0 0; color: #cbd5e1; font-size: 16px; line-height: 26px; }
.market-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.market-metrics article { min-height: 135px; padding: 20px; border: 1px solid #334155; border-radius: 16px; background: rgba(15, 23, 42, 0.8); }
.market-metrics b { display: block; font-size: 28px; font-weight: 800; line-height: 36px; letter-spacing: -0.6px; }
.market-metrics .tone-0 b { color: var(--cyan); }
.market-metrics .tone-1 b { color: #818cf8; }
.market-metrics .tone-2 b { color: #c084fc; }
.market-metrics h3 { margin: 8px 0 0; color: #fff; font-size: 12px; line-height: 16px; }
.market-metrics p { margin: 6px 0 0; color: #94a3b8; font-size: 10px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; }

.team-section { background: #fff; border-bottom: 1px solid var(--line); }
.team-head { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 24px; align-items: center; }
.team-head img { width: 168px; height: auto; justify-self: center; animation: hero-float 2s ease-in-out infinite; }
.team-head .kicker { color: var(--brand); font-family: "JetBrains Mono", ui-monospace, monospace; }
.team-head p:not(.kicker) { margin: 12px 0 0; color: #62748e; font-size: 16px; line-height: 24px; }
.team-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 40px; }
.team-grid article { min-height: 98px; padding: 24px; border: 1px solid var(--line); border-radius: 16px; background: rgba(248, 250, 252, 0.7); }
.team-grid b { color: var(--brand); font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12px; }
.team-grid h3 { margin: 6px 0 0; font-size: 16px; line-height: 24px; }

.roadmap-section { background: rgba(248, 250, 252, 0.7); border-bottom: 1px solid var(--line); }
.roadmap-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; }
.roadmap-grid article { padding: 20px; border: 1px solid var(--line); border-radius: 16px; background: rgba(255, 255, 255, 0.92); box-shadow: 0 10px 30px -10px rgba(79, 70, 229, 0.04); }
.roadmap-grid article.current { border-color: #a5b4fc; background: rgba(238, 242, 255, 0.35); box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
.roadmap-grid > article > b { display: block; color: #94a3b8; font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 11px; line-height: 16px; }
.roadmap-grid article.current > b { color: var(--brand); }
.roadmap-grid h3 { margin: 12px 0 0; font-size: 14px; line-height: 20px; }
.roadmap-grid p { margin: 8px 0 0; color: #64748b; font-size: 12px; line-height: 19.5px; }

.news-section { background: linear-gradient(180deg, #f8fafc 0%, #fff 100%); }
.news-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-top: 28px;
}
.news-grid article {
  display: flex;
  flex-direction: column;
  min-width: 0;
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.04);
}
.news-cover {
  display: block;
  aspect-ratio: 8 / 5;
  background: linear-gradient(135deg, #4f46e5, #6366f1 45%, #22d3ee);
}
.news-cover.has-image { background-color: #e2e8f0; }
.news-cover.tone-1 { background: linear-gradient(135deg, #312e81, #4f46e5 50%, #67e8f9); }
.news-cover.tone-2 { background: linear-gradient(135deg, #1e3a8a, #6366f1 40%, #a5b4fc); }
.news-cover.tone-3 { background: linear-gradient(135deg, #0f172a, #4338ca 55%, #22d3ee); }
.news-cover.tone-4 { background: linear-gradient(135deg, #312e81, #818cf8 50%, #bae6fd); }
.news-cover.tone-5 { background: linear-gradient(135deg, #1e293b, #4f46e5 48%, #67e8f9); }
.news-body { display: flex; flex-direction: column; gap: 10px; padding: 18px; flex: 1; }
.news-meta {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  color: #64748b;
  font-size: 12px;
}
.news-meta span {
  color: #4f46e5;
  font-weight: 600;
}
.news-body h3 {
  margin: 0;
  font-size: 18px;
  line-height: 1.35;
}
.news-body h3 a {
  color: inherit;
  text-decoration: none;
}
.news-body h3 a:hover { color: #4f46e5; }
.news-body p {
  margin: 0;
  color: #64748b;
  font-size: 14px;
  line-height: 1.65;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.news-actions {
  display: flex;
  justify-content: center;
  margin-top: 28px;
}

.experiences-section { background: #fff; }
.experiences-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-top: 28px;
}
.experiences-grid article {
  display: flex;
  flex-direction: column;
  min-width: 0;
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.04);
}
.exp-cover {
  position: relative;
  display: block;
  aspect-ratio: 16 / 10;
  background: linear-gradient(135deg, #4f46e5, #6366f1 45%, #22d3ee);
}
.exp-cover.tone-1 { background: linear-gradient(135deg, #312e81, #4f46e5 50%, #67e8f9); }
.exp-cover.tone-2 { background: linear-gradient(135deg, #1e3a8a, #6366f1 40%, #a5b4fc); }
.exp-cover.tone-3 { background: linear-gradient(135deg, #0f172a, #4338ca 55%, #22d3ee); }
.exp-cover.tone-4 { background: linear-gradient(135deg, #312e81, #818cf8 50%, #bae6fd); }
.exp-cover.tone-5 { background: linear-gradient(135deg, #1e293b, #4f46e5 48%, #67e8f9); }
.exp-count {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.72);
  color: #fff;
  font-size: 12px;
}
.exp-body { display: flex; flex-direction: column; gap: 10px; padding: 16px; flex: 1; }
.exp-member { display: flex; align-items: center; gap: 10px; }
.exp-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #a78bfa, #60a5fa);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
}
.exp-member strong { display: block; font-size: 13px; }
.exp-member time { color: #64748b; font-size: 12px; }
.exp-body h3 { margin: 0; font-size: 17px; line-height: 1.35; }
.exp-body h3 a { color: inherit; text-decoration: none; }
.exp-body h3 a:hover { color: #4f46e5; }
.exp-body > p {
  margin: 0;
  color: #64748b;
  font-size: 14px;
  line-height: 1.65;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}
.exp-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;
  color: #64748b;
  font-size: 12px;
  padding-top: 10px;
  border-top: 1px solid #f1f5f9;
}
.exp-heat {
  padding: 2px 8px;
  border-radius: 999px;
  background: #ecfeff;
  color: #0e7490;
}

.faq-section { background: #fff; }
.faq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.faq-grid article:last-child { grid-column: 1 / -1; }
.faq-grid article { padding: 24px; border: 1px solid var(--line); border-radius: 16px; background: #f8fafc; }
.faq-grid h3 { margin: 0 0 8px; font-size: 16px; }
.faq-grid p { margin: 0; color: #64748b; font-size: 14px; line-height: 22px; }

.cta-section { padding: 64px 0; background: linear-gradient(90deg, #312e81, #0b101d 50%, #1e1b4b); border-top: 1px solid rgba(55, 48, 163, 0.4); }
.cta-panel { display: flex; align-items: center; justify-content: space-between; gap: 32px; }
.cta-section .kicker { color: var(--cyan); }
.cta-section h2 { max-width: 640px; color: #fff; font-size: 30px; line-height: 36px; letter-spacing: -0.75px; }
.cta-section p:not(.kicker) { max-width: 576px; margin: 8px 0 0; color: #94a3b8; font-size: 18px; line-height: 28px; }
.cta-actions { display: flex; gap: 16px; flex: none; }
.cta-actions .primary-button, .cta-actions .secondary-button { min-height: 44px; padding: 12px 24px; font-size: 14px; }
.cta-actions .secondary-button { background: #1e293b; }

footer { padding: 64px 0; background: var(--night); color: #94a3b8; border-top: 1px solid #1e293b; }
.footer-top, .footer-bottom { display: flex; justify-content: space-between; gap: 32px; }
.footer-top { align-items: flex-start; padding-bottom: 24px; border-bottom: 1px solid rgba(226, 232, 240, 0.25); }
.footer-top strong { display: flex; align-items: center; gap: 8px; color: #fff; font-size: 14px; letter-spacing: 0.7px; }
.footer-top strong i { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 6px; background: linear-gradient(90deg, #615fff, #155dfc); color: #fff; font-style: normal; font-size: 12px; }
.footer-top p { margin: 4px 0 0; font-size: 12px; line-height: 19.5px; }
.footer-top > p { max-width: 620px; text-align: right; }
.app-downloads { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px; }
.app-downloads a { display: inline-flex; align-items: center; gap: 7px; min-height: 36px; padding: 8px 12px; border: 1px solid rgba(148, 163, 184, 0.42); border-radius: 6px; color: #e2e8f0; font-size: 12px; font-weight: 600; text-decoration: none; transition: border-color .2s ease, color .2s ease, background .2s ease; }
.app-downloads a:hover, .app-downloads a:focus-visible { border-color: #818cf8; color: #fff; background: rgba(99, 102, 241, 0.12); }
.footer-bottom { align-items: center; padding-top: 24px; font-size: 12px; }
.footer-bottom nav { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 16px 24px; }
.footer-bottom a { color: #94a3b8; font-weight: 500; text-decoration: none; }

@keyframes hero-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(15px); }
}
.reveal > .shell, .reveal.cta-section > .shell, footer.reveal > .shell {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity .6s ease, transform .6s ease;
}
.reveal.is-in > .shell, footer.reveal.is-in > .shell { opacity: 1; transform: none; }

.site.is-nav-compact .nav-row { width: min(1184px, calc(100% - 48px)); min-width: 0; }
@media (max-width: 1100px) {
  .desktop-nav, .header-cta { display: none; }
  .menu-button { display: grid; place-items: center; }
  .hero { background-position: 68% center; }
  .hero::before { background: linear-gradient(180deg, rgba(6, 11, 24, 0.55) 0%, rgba(6, 11, 24, 0.78) 16%, rgba(6, 11, 24, 0.5) 100%); }
  .hero h1 { font-size: 44px; }
  .cap-grid, .role-grid, .primary-metrics, .compliance-grid, .roadmap-grid { grid-template-columns: repeat(2, 1fr); }
  .stat-track { grid-template-columns: 1fr; gap: 20px; }
  .stat-track > i { display: none; }
  .stat-track article { text-align: left; }
  .stat-track span { margin: 0 0 8px; }
  .spotlight, .how-columns, .capital-ribbon, .duo-grid, .compliance-layout, .market-layout, .team-head, .cta-panel, .footer-top, .footer-bottom { grid-template-columns: 1fr; display: grid; }
  .cta-panel, .footer-top, .footer-bottom { display: grid; }
  .model-pill { margin-left: 0; }
  .footer-top > p, .footer-bottom nav { text-align: left; justify-content: flex-start; }
}
@media (max-width: 760px) {
  .logo-mark { width: 128px; height: 32px; }
  .page-search input { width: 132px; }
  .shell { width: min(100% - 32px, 1184px); }
  .hero { padding-top: 12px; background-position: 70% center; }
  .hero-copy { max-width: none; padding-top: 8px; }
  .hero h1 { font-size: 36px; }
  .hero-foot { margin-top: 28px; }
  .cap-grid, .role-grid, .primary-metrics, .compliance-grid, .market-metrics, .team-grid, .roadmap-grid, .faq-grid, .news-grid, .experiences-grid, .security-card ul, .capital-cards { grid-template-columns: 1fr; }
  .faq-grid article:last-child { grid-column: auto; }
  .button-row, .cta-actions, .legal-ribbon, .synergy { flex-direction: column; align-items: stretch; }
  .center-head h2, .section h2, .cta-section h2 { font-size: 28px; line-height: 1.25; }
  .section { padding: 64px 0; }
}
@media (max-width: 520px) {
  .page-search { display: none; }
}

/* Latest Figma desktop direction: dark institutional network experience. */
.site {
  --ink: #f7f7fb;
  --muted: #9d9d9e;
  --line: rgba(155, 156, 184, 0.18);
  --brand: #7770ff;
  --cyan: #83d9ff;
  --night: #0a0a0a;
  --title-glow: radial-gradient(circle, rgba(88, 84, 119, .58) 0 28%, rgba(72, 69, 100, .4) 44%, rgba(49, 47, 73, .16) 58%, transparent 72%);
  position: relative;
  isolation: isolate;
  color: var(--ink);
  background: #0a0a0a;
}
.shell { width: min(1200px, calc(100% - 48px)); }
.site-header {
  position: absolute;
  top: 67.5px;
  left: 0;
  right: 0;
  z-index: 50;
  background: transparent;
  border: 0;
  backdrop-filter: none;
}
.nav-row {
  position: relative;
  display: block;
  width: min(1440px, calc(100% - 48px));
  min-width: 0;
  height: 48px;
  min-height: 48px;
  margin: 0 auto;
  padding: 0;
  box-sizing: border-box;
}
.brand {
  position: absolute;
  top: 50%;
  left: 0;
  display: block;
  width: 10.694444%;
  height: auto;
  margin: 0;
  transform: translateY(-50%);
}
.logo-mark { width: 100%; height: auto; aspect-ratio: 154 / 38; object-fit: contain; }
.desktop-nav {
  position: absolute;
  top: 0;
  left: 14.200417%;
  display: grid;
  grid-template-columns: 26.381% 17.511% 18.894% 20.046% 11.521%;
  justify-content: start;
  width: 60.279444%;
  height: 47.992px;
  margin: 0;
  padding: 0;
  border: 1px solid rgba(248, 245, 250, .04);
  border-radius: 999px;
  background: rgba(248, 245, 250, .04);
  backdrop-filter: none;
}
.nav-item { position: relative; z-index: 1; min-width: 0; }
.nav-trigger {
  position: relative;
  display: block;
  width: 100%;
  min-height: 47.992px;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: rgba(255,255,255,.8);
  font-size: 13.4px;
  font-weight: 400;
  letter-spacing: 0;
}
.nav-trigger-content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  width: 100%;
  height: 47.992px;
  white-space: nowrap;
}
.nav-trigger-content > span { opacity: .7; }
.nav-chevron { display: block; width: 11px; height: 7px; flex: none; object-fit: contain; transition: transform .18s ease; }
.nav-item.is-open .nav-chevron { transform: rotate(180deg); }
.nav-item.is-platform .nav-trigger::before {
  content: '';
  position: absolute;
  top: 5.5px;
  left: 0;
  z-index: 1;
  width: 100%;
  height: 37.006px;
  border-radius: 999px;
  background: linear-gradient(180deg, #fff 0%, #fff .12%, #ccd4f8 100%);
  pointer-events: none;
}
.nav-item.is-platform .nav-trigger { color: #010101; font-size: 15.2px; }
.nav-item.is-platform .nav-trigger-content {
  justify-content: flex-start;
  gap: 0;
  width: 79.029%;
  margin-left: 13.332%;
  padding: 0 16.6% 0 22.1%;
  box-sizing: border-box;
}
.nav-item.is-platform .nav-trigger-content > span { margin-left: 19px; opacity: 1; }
.nav-item.is-platform .nav-chevron { margin-left: 4px; }
.nav-home-icon { display: block; width: 16px; height: 16px; flex: none; object-fit: contain; }
.nav-item.is-techCompliance .nav-trigger { font-size: 13.2px; }
.nav-item.is-updates .nav-trigger { font-size: 13.5px; }
.nav-item.is-support .nav-trigger { font-size: 13.1px; }
.nav-trigger:hover,
.nav-item.is-open .nav-trigger,
.nav-item.is-active .nav-trigger { background: transparent; }
.nav-panel { top: calc(100% + 12px); border-radius: 4px; background: rgba(8,8,10,.97); }
.nav-actions {
  position: absolute;
  top: 0;
  left: 75.938%;
  display: block;
  width: 24.062%;
  height: 48px;
  margin: 0;
}
.language-control,
.page-search,
.header-cta { position: absolute; top: 0; margin: 0; }
.language-control { left: 0; width: 24.24%; height: 46.851px; }
.page-search { left: 29.45%; width: 13.27%; height: 45.702px; }
.header-cta { left: 48.91%; width: 51.09%; height: 42.002px; top: 3.49px; }
.language-control,
.page-search {
  border: 1px solid rgba(248, 245, 250, .05);
  border-radius: 999px;
  background: rgba(248, 245, 250, .05);
}
.language-control :deep(.language-select) {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  gap: 0;
}
.language-control :deep(.language-select > img) { display: none; }
.language-control :deep(.language-select select) {
  width: 100%;
  height: 100%;
  padding: 0 24px 0 12px;
  appearance: none;
  color: #fff;
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0;
  text-overflow: ellipsis;
}
.language-chevron {
  position: absolute;
  top: 18.43px;
  right: 10px;
  z-index: 3;
  display: block;
  width: 12px;
  height: 7px;
  object-fit: contain;
  pointer-events: none;
}
.nav-search-icon {
  position: absolute;
  top: 13.43px;
  left: 50%;
  z-index: 3;
  display: block;
  width: 18px;
  height: 18px;
  object-fit: contain;
  transform: translateX(-50%);
  pointer-events: none;
}
.page-search input {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 45.702px;
  padding: 0;
  border: 0;
  border-radius: 23px;
  background: transparent;
  color: transparent;
  caret-color: transparent;
  cursor: pointer;
}
.page-search input::placeholder { color: transparent; }
.page-search:focus-within { z-index: 10; }
.page-search input:focus {
  position: absolute;
  top: 0;
  right: 0;
  width: 220px;
  padding: 0 16px;
  border: 1px solid rgba(248,245,250,.24);
  background: rgba(8,8,10,.97);
  color: #fff;
  caret-color: #fff;
  cursor: text;
}
.page-search input:focus::placeholder { color: rgba(255,255,255,.8); }
.page-search:focus-within > .nav-search-icon { opacity: 0; }
.page-search:focus-within { border-color: transparent; background: transparent; }
.header-cta {
  display: grid;
  place-items: center;
  min-height: 0;
  padding: 0 16px;
  border: 0;
  border-radius: 999px;
  background: linear-gradient(180deg, #fff 0%, #fff .12%, #ccd4f8 100%);
  box-shadow: none;
  color: #0c0c0c;
  font-size: 13.8px;
  font-weight: 400;
  letter-spacing: 0;
}
.header-cta > span { position: relative; z-index: 1; white-space: nowrap; }

@media (min-width: 1101px) and (max-width: 1487px) {
  .nav-trigger { font-size: 12.4px; }
  .nav-trigger-content { gap: 7px; }
  .nav-item.is-platform .nav-trigger { font-size: 14.5px; }
  .nav-item.is-platform .nav-trigger-content > span { margin-left: 16px; }
  .nav-item.is-platform .nav-chevron { margin-left: 3px; }
  .nav-item.is-techCompliance .nav-trigger { font-size: 12.2px; }
  .nav-item.is-updates .nav-trigger { font-size: 12.3px; }
  .nav-item.is-support .nav-trigger { font-size: 12.1px; }
  .language-control :deep(.language-select select) { padding: 0 20px 0 9px; font-size: 11.5px; }
  .language-chevron { right: 7px; }
  .header-cta { padding: 0 10px; font-size: 12.8px; }
}

@media (min-width: 1101px) and (max-width: 1300px) {
  .nav-trigger,
  .nav-item.is-techCompliance .nav-trigger,
  .nav-item.is-updates .nav-trigger,
  .nav-item.is-support .nav-trigger { font-size: 11.2px; }
  .nav-trigger-content { gap: 5px; }
  .nav-item.is-platform .nav-trigger { font-size: 13px; }
  .nav-item.is-platform .nav-trigger-content { padding: 0 12% 0 18%; }
  .nav-item.is-platform .nav-trigger-content > span { margin-left: 11px; }
  .nav-item.is-platform .nav-chevron { margin-left: 2px; }
  .header-cta { font-size: 11.8px; }
}

.hero {
  position: relative;
  min-height: 0;
  padding: 0;
  overflow: visible;
  background: #0a0a0a;
  isolation: isolate;
}
.hero::before { content: none; }
.hero-scene {
  position: relative;
  width: 100%;
  overflow: hidden;
}
.hero > .hero-scene {
  display: grid;
  background-color: #0a0a0a;
  background-image: var(--hero-scene);
  background-position: center top;
  background-repeat: no-repeat;
  background-size: 100% auto;
}
.hero > .hero-scene::before {
  content: '';
  grid-area: 1 / 1;
  width: 100%;
  padding-top: 43.229167%;
  pointer-events: none;
}
.hero-scene-image {
  display: block;
  width: 100%;
  height: auto;
}
.hero-copy {
  position: relative;
  grid-area: 1 / 1;
  z-index: 2;
  box-sizing: border-box;
  width: min(1200px, calc(100% - 48px));
  max-width: 1200px;
  margin: 0 auto;
  padding: 190px 0 clamp(48px, 6vw, 96px);
  text-align: center;
}
.hero-copy::before,
.hero-copy::after {
  content: '';
  position: absolute;
  top: 155px;
  width: 360px;
  height: 290px;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  pointer-events: none;
}
.hero-copy::before { left: -250px; background-image: var(--hero-card-left); transform: rotate(-2deg); }
.hero-copy::after { right: -250px; background-image: var(--hero-card-right); transform: rotate(2deg); }
.scene-card {
  position: absolute;
  z-index: 1;
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
  pointer-events: none;
}
.scene-card-left {
  position: absolute;
  width: 377px;
  aspect-ratio: 421 / 329;
  background-image: var(--hero-card-left);
}
.scene-card-right {
  width: 356px;
  aspect-ratio: 421 / 329;
  background-image: var(--hero-card-right);
}
.hero > .hero-scene > .scene-card-left {
  top: calc(100% - 56%);
  left: -2%;
  width: 412px;
  height: 347px;
}
.hero > .hero-scene > .scene-card-right {
  top: calc(100% - 54%);
  right: clamp(-150px, -7vw, -109px);
  width: 452px;
  height: 347px;
}
.hero-copy::before,
.hero-copy::after { display: none; }
.eyebrow { justify-content: center; color: #928cff; font-size: 12px; letter-spacing: 0; }
.hero h1 { min-width: 100%; margin: 18px auto 0; color: #fff; font-size: 48px; font-weight: 400; line-height: 1.25; letter-spacing: 0; }
.hero h1 em { display: block; color: #fff; background: none; font-style: normal; }
.hero .lead { max-width: 980px; margin: 26px auto 0; color: rgba(255,255,255,.52); font-size: 15px; line-height: 2; }
.button-row { justify-content: center; margin-top: 30px; }
.primary-button, .secondary-button { min-height: 38px; padding: 0 26px; border-radius: 2px; font-size: 13px; }
.primary-button { background: #f4f3ff; color: #08080b; }
.secondary-button { border-color: rgba(255,255,255,.48); background: rgba(12,12,16,.52); color: #fff; }
.hero-button-row {
  flex-wrap: nowrap;
  gap: 27px;
}
.hero-button-row .primary-button,
.hero-button-row .secondary-button {
  flex: none;
  position: relative;
  overflow: hidden;
  min-height: 37px;
  height: 37px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  box-shadow: none;
  backdrop-filter: none;
  font-family: Inter, Arial, sans-serif;
  font-size: 13.5px;
  font-weight: 400;
  line-height: 12.243px;
  white-space: nowrap;
}
.hero-button-row .primary-button {
  --hero-button-gap: 17px;
  width: 189px;
  background: linear-gradient(180deg, #fff 0%, #fff 20%, #c9d1f8 100%);
  color: #0a0a0a;
  letter-spacing: -0.11px;
}
.hero-button-row .secondary-button {
  --hero-button-gap: 12px;
  width: 246px;
  border: 1px solid rgba(248, 245, 250, .05);
  background: rgba(248, 245, 250, .05);
  color: #fff;
  letter-spacing: -0.16px;
}
.hero-button-content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--hero-button-gap);
  width: 100%;
  height: 100%;
}
.hero-button-content img {
  display: block;
  flex: none;
  object-fit: contain;
}
.hero-foot { margin-top: 36px; }
.cap-grid {
  grid-template-columns: repeat(4, 283px);
  justify-content: center;
  gap: 22px;
}
.cap-grid article {
  position: relative;
  display: block;
  width: 283px;
  max-width: 100%;
  height: 94px;
  min-height: 94px;
  padding: 0;
  overflow: visible;
  border: 0;
  border-radius: 15px;
  background: transparent;
  box-shadow: none;
}
.cap-card-frame {
  position: absolute;
  inset: -.5px;
  width: calc(100% + 1px);
  height: calc(100% + 1px);
  object-fit: fill;
  pointer-events: none;
}
.cap-icon {
  position: absolute;
  top: 29.42px;
  left: 32.45px;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 35.73px;
  height: 35.73px;
  border: 0;
  border-radius: 50%;
  background: transparent;
}
.cap-icon-frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.cap-icon-glyph {
  position: relative;
  z-index: 1;
  display: block;
  object-fit: contain;
}
.cap-grid h2 {
  position: absolute;
  top: 21.89px;
  left: 90.99px;
  z-index: 1;
  display: flex;
  align-items: center;
  width: 184px;
  height: 48.01px;
  margin: 0;
  color: #fff;
  font-family: Inter, Arial, sans-serif;
  font-size: 18.371px;
  font-weight: 400;
  line-height: 24.495px;
  letter-spacing: .1837px;
  overflow-wrap: normal;
  word-break: normal;
}
.cap-grid h2 span {
  display: block;
  width: 100%;
  min-width: 0;
}
.legal-ribbon { margin-top: 24px; border: 1px solid #2e2f31; border-radius: 15px; background: #131316; color: rgba(255,255,255,.52); }
.legal-ribbon-secondary { margin-top: 12px; }
.legal-entity, .certificate { color: #fff; }

.section { position: relative; padding: 120px 0; background: transparent; border-color: var(--line); }
.hero,
.roles-section,
.metrics-section,
.how-section,
.duo-section,
.compliance-section,
.market-section,
.team-section,
.roadmap-section,
.news-section,
.experiences-section,
.faq-section {
  border-top: 0;
  border-bottom: 0;
}
.roles-section, .metrics-section, .how-section, .duo-section, .compliance-section, .team-section, .roadmap-section, .news-section, .faq-section { background: transparent; }
.center-head { max-width: 900px; margin: 0 auto 66px; }
.center-head .kicker, .kicker.plain, .kicker { color: #817aff; font-family: inherit; font-size: 12px; font-weight: 600; letter-spacing: 0; }
.center-head h2, .section h2 { margin-top: 16px; color: #fff; font-size: 36px; font-weight: 400; line-height: 1.28; letter-spacing: 0; }
.center-head > p:not(.kicker), .section-lead { color: var(--muted); }

.roles-section { overflow: visible; }
.roles-section > .shell { width: min(1200px, calc(100% - 48px)); }
.roles-head {
  position: relative;
  isolation: isolate;
  max-width: 1200px;
  margin-bottom: 70px;
}
.roles-title-glow {
  position: absolute;
  top: 34px;
  left: 50%;
  z-index: -1;
  width: 624px;
  height: 628px;
  display: block;
  background: var(--title-glow);
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.roles-kicker {
  position: relative;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 218px;
  height: 35px;
  color: transparent !important;
  background: linear-gradient(90deg, #c3b6ff 0%, #fff 49.4%, #c3b6ff 100%);
  background-clip: text;
  font-size: 13.7px !important;
  font-weight: 700 !important;
  line-height: 14.3px;
  letter-spacing: .44px !important;
  isolation: isolate;
}
.roles-kicker::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: 999px;
  background: rgba(100, 94, 129, .302);
}
.roles-kicker > span { position: relative; z-index: 1; }
.roles-head h2 {
  margin-top: 16px;
  color: #fff;
  background: none;
  font-size: 42.8px;
  line-height: 45.93px;
  letter-spacing: 1.16px;
}
.role-grid {
  position: relative;
  grid-template-columns: repeat(4, 283px);
  justify-content: center;
  gap: 22px;
  align-items: stretch;
}
.role-grid article {
  position: relative;
  min-height: 385px;
  height: 385px;
  padding: 38px 35px 0;
  overflow: hidden;
  border: 0;
  border-radius: 15px;
  background: transparent;
  box-shadow: none;
}
.role-grid article.is-core {
  --role-core-offset: max(0px, calc((100% - 283px) / 2));
  background: transparent;
}
.role-card-frame {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: fill;
  pointer-events: none;
}
.role-card-glows {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
}
.role-card-glow { position: absolute; top: 0; object-fit: fill; }
.role-card-glow.is-left-wide { left: 0; width: 588px; height: 342px; }
.role-card-glow.is-left-strip { left: 136px; width: 311px; height: 166px; }
.role-card-glow.is-center-wide {
  left: calc(2 * (100% - 66px) / 4 + 44px);
  width: calc((100% - 66px) / 4);
  height: 342px;
  object-fit: cover;
  object-position: left top;
}
.role-card-glow.is-right-wide { right: 0; width: 283px; height: 342px; }
.role-card-glow.is-right-strip { right: 142px; width: 142px; height: 166px; }
.role-icon, .role-mark { display: none; }
.core-badge {
  position: absolute;
  top: 205px;
  left: calc(var(--role-core-offset) + 32px);
  z-index: 3;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 166px;
  height: 35px;
  margin: 0;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, .072);
  border-radius: 999px;
  background: rgba(100, 94, 129, .072);
  color: #fff;
  font-size: 12.2px;
  font-weight: 300;
  line-height: 14.3px;
  letter-spacing: -.33px;
}
.core-badge > span { position: relative; z-index: 1; white-space: nowrap; }
.role-grid h3 { position: relative; z-index: 3; margin: 0; color: #fff; font-size: 23.5px; font-weight: 400; line-height: 24.5px; }
.role-grid p { position: relative; z-index: 3; max-width: 220px; margin-top: 18px; color: rgba(255,255,255,.8); font-size: 12.25px; font-weight: 300; line-height: 18.37px; }
.role-grid article.is-core h3 {
  position: absolute;
  top: 153px;
  left: calc(var(--role-core-offset) + 30px);
  font-size: 35.3px;
  line-height: 36.74px;
  letter-spacing: .26px;
}
.role-grid article.is-core p {
  position: absolute;
  top: 252px;
  left: calc(var(--role-core-offset) + 33px);
  width: 225px;
  max-width: none;
  margin: 0;
  color: #fff;
  font-weight: 300;
  letter-spacing: .1225px;
}
.role-visual { position: absolute; z-index: 1; left: 0; right: 0; bottom: 0; width: 100%; height: 199px; object-fit: contain; object-position: center bottom; }
.role-grid article.is-core .role-visual {
  top: 39px;
  right: auto;
  bottom: auto;
  left: calc(var(--role-core-offset) + 143px);
  z-index: 3;
  width: 107px;
  height: 95px;
  object-position: center;
  image-rendering: auto;
}
.synergy {
  position: relative;
  display: block;
  width: 100%;
  height: 104px;
  margin-top: 40px;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: #fff;
}
.synergy-frame {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: fill;
  pointer-events: none;
}
.synergy-icon {
  position: absolute;
  top: 31px;
  left: 62px;
  z-index: 1;
  display: block;
  width: 40px;
  height: 40px;
  border-radius: 0;
  background: transparent;
}
.synergy-icon-frame { position: absolute; inset: 0; width: 100%; height: 100%; }
.synergy-icon-glyph { position: absolute; top: 11px; left: 9px; width: 22px; height: 20px; object-fit: contain; }
.synergy-copy {
  position: absolute;
  top: 21px;
  left: 144px;
  z-index: 1;
  width: 762px;
  height: 57px;
}
.synergy strong {
  display: block;
  color: #fff;
  font-size: 18.5px;
  font-weight: 400;
  line-height: 18.37px;
  letter-spacing: -.52px;
  white-space: nowrap;
}
.synergy p {
  margin: 6px 0 0;
  color: rgba(255,255,255,.8);
  font-size: 12.25px;
  font-weight: 400;
  line-height: 18.37px;
  letter-spacing: .1225px;
}
.model-pill {
  position: absolute;
  top: 34px;
  left: 987px;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 174px;
  height: 37px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: rgba(100, 94, 129, .2);
  color: #fff;
  font-size: 13.6px;
  font-weight: 400;
  line-height: 12.24px;
  letter-spacing: -.29px;
  white-space: nowrap;
}
.model-pill > span { position: relative; z-index: 1; }

.primary-metrics { position: relative; z-index: 2; grid-template-columns: repeat(5, 1fr); padding: 0; border: 0; border-radius: 0; background: transparent; }
.primary-metrics article { padding: 10px 26px; border-right: 1px solid rgba(255,255,255,.12); }
.primary-metrics article:last-child { border-right: 0; }
.primary-metrics b, .primary-metrics article.accent b { color: #d9d6ff; font-size: 36px; font-weight: 400; }
.primary-metrics b, .stat-track b { white-space: nowrap; }
.primary-metrics h3 { color: rgba(255,255,255,.58); font-weight: 400; }
.network-orb { display: block; width: 310px; height: auto; margin: 20px auto -370px; }
.stat-track { grid-template-columns: repeat(5, 1fr); min-height: 420px; margin-top: 30px; padding: 120px 0 0; border: 0; background: transparent; box-shadow: none; }
.stat-track > i { display: none; }
.stat-track article { align-self: start; padding: 14px 18px; text-align: center; }
.stat-track article:nth-child(3), .stat-track article:nth-child(5) { align-self: end; }
.stat-track span { width: auto; height: auto; margin: 0 0 8px; border: 0; background: transparent; box-shadow: none; color: #7770ff; }
.stat-track article:first-of-type span { border: 0; background: transparent; box-shadow: none; color: #7770ff; }
.stat-track b, .stat-track article:nth-of-type(-n+2) b { color: #fff; font-weight: 500; }
.stat-track h3 { color: rgba(255,255,255,.48); font-weight: 400; }
.footnote { max-width: 900px; margin: 36px auto 0; color: rgba(255,255,255,.34); text-align: center; }
.spotlight {
  grid-template-columns: minmax(0, 1fr) 430px;
  gap: 30px 70px;
  margin-top: 160px;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
}
.spotlight h2 { margin-top: 40px; color: #fff; font-size: 34px; font-weight: 400; }
.platform-desc { margin-top: 40px; color: var(--muted); }
.spotlight-orb { grid-column: 2; grid-row: 1 / span 2; width: 390px; height: 520px; object-fit: contain; }
.spotlight aside { grid-column: 1; padding: 0; border: 0; border-radius: 0; background: transparent; }
.boundary-head { border-color: rgba(255,255,255,.1); }
.boundary-head span { color: #c8c4ff; }
.spotlight aside p { display: inline-block; width: calc(50% - 8px); margin: 16px 12px 0 0; border-color: rgba(255,255,255,.12); border-radius: 2px; background: rgba(14,14,18,.88); color: rgba(255,255,255,.58); vertical-align: top; }

.how-columns { display: grid; grid-template-columns: 1fr; gap: 18px; }
.how-columns > div { display: grid; gap: 18px; }
.how-columns > div:first-child { grid-template-columns: repeat(4, 1fr); }
.how-columns > div:last-child { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.how-columns article { min-height: 190px; margin: 0; padding: 28px 24px; border-color: rgba(255,255,255,.12); border-radius: 2px; background: rgba(11,11,14,.82); }
.how-columns span { border: 1px solid rgba(136,132,255,.4); border-radius: 50%; background: rgba(111,105,255,.12); color: #a7a3ff; }
.how-columns h3 { color: #fff; font-weight: 400; }
.how-columns p { color: var(--muted); }
.capital-showcase { margin-top: 140px; border: 0; border-radius: 0; background: transparent; }
.capital-showcase > img { width: min(1015px, 100%); margin: 0 auto; transform: translateX(80px); }
.capital-ribbon { margin-top: -60px; padding: 40px; border: 1px solid rgba(255,255,255,.12); background: rgba(8,8,11,.92); }
.capital-ribbon h2, .capital-ribbon > div > p:not(.kicker) { color: #fff; }
.capital-ribbon > div > p:not(.kicker) { color: var(--muted); }
.capital-cards article { border: 1px solid rgba(126,121,255,.2); border-radius: 2px; background: rgba(24,23,39,.9); }
.principle { border: 1px solid rgba(255,255,255,.1); border-radius: 2px; background: rgba(10,10,13,.9); }

.duo-grid { grid-template-columns: 1fr; gap: 100px; }
.business-card, .security-card { border-radius: 2px; }
.business-card { display: grid; grid-template-columns: minmax(0, 1fr) 560px; column-gap: 60px; align-items: center; min-height: 500px; padding: 60px; border: 1px solid rgba(255,255,255,.1); background: rgba(8,8,11,.86); }
.business-card > :not(.business-visual) { grid-column: 1; }
.business-card h2, .security-card h2 { color: #fff; font-weight: 400; }
.business-card p:not(.kicker), .security-card > p:not(.kicker) { color: var(--muted); }
.business-card .kicker { border: 0; border-radius: 0; background: none; color: #817aff; }
.business-card a { color: #b5b1ff; }
.business-visual { grid-column: 2; grid-row: 1 / span 5; width: 100%; height: auto; }
.security-card { padding: 60px; border-color: rgba(255,255,255,.1); background: rgba(8,8,11,.86); }
.security-card li { color: #fff; font-weight: 400; }
.security-card li span.bare { background: rgba(125,120,255,.12); }

.compliance-layout { grid-template-columns: minmax(0, 1fr) 330px; }
.compliance-grid { grid-template-columns: repeat(5, 1fr); }
.compliance-grid article { min-height: 150px; padding: 36px 12px; border-color: rgba(255,255,255,.12); border-radius: 50%; background: rgba(10,10,13,.8); }
.compliance-grid h3 { color: #fff; font-weight: 400; }
.shield-art { width: 250px; }

.market-section { background: transparent; }
.market-layout { grid-template-columns: 1fr; gap: 50px; }
.market-metrics { max-width: 980px; margin: 0 auto; }
.market-metrics article { min-height: 220px; padding: 38px; border-color: rgba(255,255,255,.12); border-radius: 2px; background: linear-gradient(180deg, rgba(20,20,25,.96), rgba(9,9,12,.96)); }
.market-metrics b { color: #d4d1ff !important; font-weight: 400; }
.team-head { grid-template-columns: minmax(0, 1fr) 360px; }
.team-head img { grid-column: 2; grid-row: 1; width: 300px; }
.team-head > div { grid-column: 1; grid-row: 1; }
.team-head p:not(.kicker) { color: var(--muted); }
.team-grid { grid-template-columns: repeat(3, 1fr); }
.team-grid article { border-color: rgba(255,255,255,.12); border-radius: 2px; background: rgba(10,10,13,.82); }
.team-grid h3 { color: #fff; font-weight: 400; }

.roadmap-orb { display: block; width: min(760px, 100%); height: auto; margin: -80px auto -170px; }
.roadmap-grid { position: relative; z-index: 1; grid-template-columns: repeat(5, 1fr); gap: 18px; }
.roadmap-grid article { min-height: 220px; border-color: rgba(255,255,255,.12); border-radius: 2px; background: rgba(10,10,13,.9); box-shadow: none; }
.roadmap-grid article.current { border-color: #7670ff; background: rgba(41,38,86,.9); }
.roadmap-grid h3 { color: #fff; font-weight: 400; }
.roadmap-grid p { color: var(--muted); }

.news-grid article { border-color: rgba(255,255,255,.12); border-radius: 2px; background: rgba(10,10,13,.92); box-shadow: none; }
.news-body h3, .news-body h3 a { color: #fff; font-weight: 400; }
.news-body p, .news-meta { color: var(--muted); }
.news-meta span { color: #918bff; }
.faq-layout { display: grid; grid-template-columns: 360px minmax(0, 1fr); column-gap: 80px; align-items: center; }
.faq-layout .center-head { grid-column: 1 / -1; }
.faq-logo { width: 330px; height: auto; }
.faq-grid { display: grid; grid-template-columns: 1fr; gap: 12px; }
.faq-grid details { border: 1px solid rgba(255,255,255,.12); border-radius: 2px; background: rgba(10,10,13,.9); }
.faq-grid summary { position: relative; padding: 20px 54px 20px 22px; color: #fff; cursor: pointer; list-style: none; }
.faq-grid summary::-webkit-details-marker { display: none; }
.faq-grid summary::after { content: '+'; position: absolute; right: 22px; color: #8b85ff; }
.faq-grid details[open] summary::after { content: '-'; }
.faq-grid details p { margin: 0; padding: 0 22px 22px; color: var(--muted); font-size: 14px; line-height: 1.7; }

.cta-section { position: relative; min-height: 620px; padding: 190px 0 90px; overflow: hidden; border-top-color: rgba(255,255,255,.08); background-color: #0a0a0a; background-image: var(--hero-scene); background-position: center top; background-repeat: no-repeat; background-size: 100% auto; }
.cta-section::before, .cta-section::after { content: ''; position: absolute; bottom: 20px; width: 360px; height: 290px; background-repeat: no-repeat; background-size: contain; }
.cta-section::before { left: -80px; background-image: var(--hero-card-left); }
.cta-section::after { right: -70px; background-image: var(--hero-card-right); }
.cta-section::before,
.cta-section::after { display: none; }
.cta-section > .hero-scene > .scene-card-left {
  top: calc(100% - 56%);
  left: -2%;
  width: 452px;
  height: 347px;
}
.cta-section > .hero-scene > .scene-card-right {
  top: calc(100% - 54%);
  right: clamp(-150px, -7vw, -109px);
  width: 452px;
  height: 347px;
}
.cta-panel { position: relative; z-index: 2; display: grid; justify-items: center; text-align: center; }
.cta-section h2 { max-width: 760px; color: #fff; font-size: 36px; font-weight: 400; line-height: 1.3; letter-spacing: 0; }
.cta-section p:not(.kicker) { color: rgba(255,255,255,.8); }
.cta-actions { margin-top: 20px; }

footer { padding: 80px 0 40px; border-top-color: rgba(255,255,255,.1); background: #0a0a0a; }
.footer-top { border-color: rgba(255,255,255,.12); }
.footer-top strong img { display: block; width: 154px; height: 38px; object-fit: contain; }
.footer-top > p { color: rgba(255,255,255,.42); }
.footer-bottom a { color: rgba(255,255,255,.54); }
.reveal > .shell,
.reveal.cta-section > .shell,
footer.reveal > .shell,
.reveal.is-in > .shell,
footer.reveal.is-in > .shell {
  opacity: 1;
  transform: none;
  transition: none;
}
.shield-art, .team-head img { animation: none; }

@media (max-width: 1100px) {
  .site-header { top: 18px; }
  .site.is-nav-compact .nav-row {
    display: flex;
    align-items: center;
    width: min(100% - 48px, 1060px);
    height: 48px;
  }
  .site.is-nav-compact .brand {
    position: static;
    width: 154px;
    height: 38px;
    margin-right: auto;
    transform: none;
  }
  .site.is-nav-compact .nav-actions {
    position: static;
    display: flex;
    align-items: center;
    gap: 12px;
    width: auto;
    height: 48px;
    margin-left: auto;
  }
  .site.is-nav-compact .language-control,
  .site.is-nav-compact .page-search,
  .site.is-nav-compact .menu-button {
    position: relative;
    top: auto;
    left: auto;
    flex: none;
  }
  .site.is-nav-compact .language-control { width: 84px; }
  .site.is-nav-compact .page-search { width: 46px; }
  .hero { min-height: 0; padding: 0; }
  .hero-copy::before, .hero-copy::after { opacity: .5; }
  .hero h1 { font-size: 44px; }
  .hero-foot { margin-top: 28px; }
  .cap-grid { grid-template-columns: repeat(2, 283px); }
  .role-grid, .primary-metrics, .compliance-grid, .roadmap-grid { grid-template-columns: repeat(2, 1fr); }
  .role-card-glows { display: none; }
  .role-grid article.is-core { transform: none; }
  .synergy {
    display: grid;
    grid-template-columns: 40px minmax(0, 1fr) 174px;
    align-items: center;
    gap: 20px;
    height: auto;
    min-height: 104px;
    padding: 20px 28px;
  }
  .synergy-icon,
  .synergy-copy,
  .model-pill {
    position: relative;
    top: auto;
    left: auto;
  }
  .synergy-copy { width: auto; height: auto; }
  .synergy strong { white-space: normal; }
  .model-pill { width: 174px; margin: 0; }
  .business-card { grid-template-columns: 1fr; }
  .business-card > :not(.business-visual), .business-visual { grid-column: 1; grid-row: auto; }
  .business-visual { max-width: 640px; margin: 30px auto 0; }
  .spotlight { grid-template-columns: 1fr; }
  .spotlight-orb { grid-column: 1; grid-row: auto; width: 330px; height: 430px; margin: 0 auto; }
  .spotlight aside { grid-column: 1; }
  .team-head { grid-template-columns: 1fr 300px; }
}

@media (max-width: 760px) {
  .nav-row, .site.is-nav-compact .nav-row { width: calc(100% - 32px); }
  .brand { margin-right: auto; }
  .hero { min-height: 0; padding: 0; }
  .hero-copy { top: 96px; }
  .hero-copy::before, .hero-copy::after { top: 300px; width: 190px; height: 160px; opacity: .62; }
  .hero-copy::before { left: -96px; }
  .hero-copy::after { right: -96px; }
  .hero h1 { font-size: 36px; }
  .hero .lead { font-size: 14px; line-height: 1.75; }
  .hero-foot { margin-top: 28px; }
  .roles-section > .shell { width: calc(100% - 32px); }
  .roles-head { margin-bottom: 48px; }
  .roles-title-glow { width: 420px; height: 423px; }
  .roles-head h2 { font-size: 32px; line-height: 1.35; letter-spacing: 0; }
  .cap-grid, .role-grid, .primary-metrics, .compliance-grid, .market-metrics, .team-grid, .roadmap-grid { grid-template-columns: 1fr; }
  .cap-grid article { width: 100%; }
  .synergy { grid-template-columns: 40px minmax(0, 1fr); gap: 12px 14px; padding: 20px; }
  .model-pill { grid-column: 2; justify-self: start; }
  .primary-metrics article { border-right: 0; border-bottom: 1px solid rgba(255,255,255,.1); text-align: center; }
  .network-orb { width: 250px; margin-bottom: -310px; }
  .stat-track { grid-template-columns: repeat(2, 1fr); min-height: 380px; padding-top: 90px; }
  .stat-track article { text-align: center; }
  .how-columns > div:first-child, .how-columns > div:last-child { grid-template-columns: 1fr; }
  .capital-ribbon { grid-template-columns: 1fr; margin-top: -20px; padding: 24px; }
  .business-card, .security-card { padding: 28px 22px; }
  .compliance-layout, .team-head, .faq-layout { grid-template-columns: 1fr; }
  .team-head img, .team-head > div { grid-column: 1; grid-row: auto; }
  .faq-logo { width: 220px; margin: 0 auto 30px; }
  .roadmap-orb { margin-bottom: -80px; }
  .cta-section { min-height: 540px; padding-top: 120px; }
  .cta-section::before, .cta-section::after { width: 220px; height: 180px; opacity: .55; }
  .cta-section::before { left: -100px; }
  .cta-section::after { right: -100px; }
}

@media (max-width: 520px) {
  .site.is-nav-compact .page-search { display: none; }
}

/* Figma section-level geometry and asset details. */
.metrics-section .center-head,
.how-section > .shell > .center-head,
.compliance-head,
.market-head,
.team-copy,
.news-section .center-head,
.experiences-section .center-head,
.faq-section .center-head,
.roadmap-head,
.business-card > h2 {
  position: relative;
  isolation: isolate;
}
.metrics-section .center-head::before,
.how-section > .shell > .center-head::before,
.compliance-head::before,
.market-head::before,
.team-copy::before,
.news-section .center-head::before,
.experiences-section .center-head::before,
.faq-section .center-head::before,
.roadmap-head::before,
.business-card > h2::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: -1;
  width: 624px;
  height: 628px;
  background: var(--title-glow) center / contain no-repeat;
  opacity: 1;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.metrics-section { padding: 64px 0 100px; overflow: visible; }
.metrics-section .center-head::before { display: none; }
.market-head::before { top: calc(50% - 40px); }
.metrics-section .metrics-head {
  position: relative;
  isolation: isolate;
  max-width: 955px;
  margin-bottom: 80px;
}
.metrics-title-glow {
  position: absolute;
  top: 37px;
  left: 50%;
  z-index: -1;
  width: 624px;
  height: 628px;
  display: block;
  background: var(--title-glow);
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.metrics-kicker {
  position: relative;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 257px;
  height: 35px;
  color: transparent !important;
  background: linear-gradient(90deg, #c3b6ff 0%, #fff 49.4%, #c3b6ff 100%);
  background-clip: text;
  font-size: 13.7px !important;
  font-weight: 700 !important;
  line-height: 14.29px;
  letter-spacing: .35px !important;
  isolation: isolate;
}
.metrics-kicker::before { content: ''; position: absolute; inset: 0; z-index: -1; border-radius: 999px; background: rgba(100, 94, 129, .302); }
.metrics-kicker > span { position: relative; z-index: 1; }
.metrics-head h2 {
  margin-top: 26px;
  color: #fff;
  background: none;
  font-size: 43.8px;
  font-weight: 400;
  line-height: 45.93px;
  letter-spacing: .83px;
  white-space: nowrap;
}
.metrics-head > p:not(.kicker) {
  max-width: 1205px;
  margin: 20px auto 0;
  color: rgba(255,255,255,.8);
  font-size: 14.29px;
  font-weight: 400;
  line-height: 24.5px;
  letter-spacing: .1429px;
}
.primary-metrics {
  grid-template-columns: 187px 174px 143px 150px 186px;
  justify-content: space-between;
  gap: 0;
  width: 1208px;
  height: 114px;
  min-height: 114px;
  margin-left: 50%;
  align-items: start;
  transform: translateX(-50%);
}
.primary-metrics article { min-height: 113px; padding: 0; border: 0; }
.primary-metrics b,
.primary-metrics article.accent b {
  color: transparent;
  background: linear-gradient(7deg, #c3b6ff 10%, #f7f6fd 90%);
  background-clip: text;
  font-size: 57.4px;
  font-weight: 400;
  line-height: 61.25px;
}
.primary-metrics article:nth-child(1) b { font-size: 55px; letter-spacing: 5.24px; }
.primary-metrics article:nth-child(2) b { font-size: 55px; letter-spacing: 6.54px; }
.primary-metrics article:nth-child(3) b { font-size: 59.5px; letter-spacing: -.37px; }
.primary-metrics article:nth-child(4) b { letter-spacing: .83px; }
.primary-metrics article:nth-child(5) b { letter-spacing: 1.62px; }
.primary-metrics h3 {
  max-width: none;
  margin-top: 10px;
  color: rgba(255,255,255,.8);
  font-size: 14.29px;
  font-weight: 400;
  line-height: 24.5px;
  letter-spacing: .1429px;
}
.metrics-map { position: relative; width: 1208px; height: 520px; margin: 66px auto 0; }
.network-stage {
  position: absolute;
  top: 52px;
  left: calc(50% + 35px);
  display: block;
  width: 730px;
  height: 710px;
  object-fit: contain;
  transform: translateX(-50%);
  pointer-events: none;
}
.stat-track {
  position: absolute;
  inset: 0;
  display: block;
  min-height: 0;
  margin: 0;
  padding: 0;
}
.stat-track article { position: absolute; padding: 0; text-align: left; }
.stat-track article:nth-child(1) { top: 381px; left: 33px; width: 221px; text-align: right; }
.stat-track article:nth-child(2) { top: 164px; left: 107px; width: 233px; text-align: right; }
.stat-track article:nth-child(3) { top: 0; left: 541px; width: 187px; text-align: center; }
.stat-track article:nth-child(4) { top: 160px; right: 33px; width: 247px; }
.stat-track article:nth-child(5) { top: 381px; right: 49px; width: 139px; }
.stat-track article:nth-child(3) h3 { white-space: nowrap; }
.stat-track b,
.stat-track article:nth-of-type(-n+2) b { display: block; color: #fff; font-size: 23.2px; font-weight: 400; line-height: 24.5px; }
.stat-track article:nth-child(1) b { font-size: 19.9px; letter-spacing: 1.59px; }
.stat-track article:nth-child(2) b { font-size: 17.6px; letter-spacing: 2.32px; }
.stat-track h3 { margin-top: 8px; color: rgba(255,255,255,.8); font-size: 15.6px; font-weight: 400; line-height: 24.5px; }
.footnote { position: relative; z-index: 2; max-width: 1200px; margin-top: -34px; color: rgba(255,255,255,.8); font-size: 10.2px; line-height: 24.5px; }
.spotlight {
  grid-template-columns: minmax(0, 1fr) 497px;
  height: 790px;
  min-height: 0;
  gap: 20px 76px;
  margin-top: -24px;
}
.spotlight > div { align-self: center; }
.spotlight h2 { max-width: 650px; font-size: 36px; line-height: 1.35; }
.spotlight-orb { width: 497px; height: 662px; }
.spotlight aside { align-self: end; padding-bottom: 26px; }
.spotlight aside p { min-height: 105px; padding: 22px; }

.how-section { padding: 104px 0 140px; overflow: visible; }
.how-section > .shell > .center-head { margin-bottom: 90px; }
.how-columns { gap: 46px; }
.how-columns > div { gap: 28px; }
.how-columns article {
  position: relative;
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  grid-template-rows: 58px auto;
  min-height: 220px;
  padding: 0 20px;
  border: 0;
  background: transparent;
}
.how-columns article > img { grid-column: 1; grid-row: 1; width: 52px; height: 52px; object-fit: contain; }
.how-columns article > span {
  grid-column: 2;
  grid-row: 1;
  align-self: center;
  justify-self: end;
  width: auto;
  height: auto;
  border: 0;
  background: transparent;
  color: rgba(129,122,255,.68);
  font-size: 13px;
}
.how-columns article > div { grid-column: 1 / -1; grid-row: 2; }
.how-columns h3 { margin-top: 20px; font-size: 18px; line-height: 1.45; }
.how-columns p { margin-top: 12px; font-size: 13px; line-height: 1.65; }

.capital-showcase {
  display: grid;
  grid-template-columns: 505px minmax(0, 1fr);
  align-items: center;
  min-height: 710px;
  margin-top: 72px;
  overflow: visible;
}
.capital-copy { position: relative; z-index: 2; grid-column: 1; grid-row: 1; padding-right: 30px; }
.capital-copy h2 { margin-top: 40px; font-size: 36px; line-height: 1.4; }
.capital-copy > p:not(.kicker) { margin-top: 40px; color: var(--muted); font-size: 14px; line-height: 1.8; }
.capital-showcase > img { grid-column: 2; grid-row: 1; width: 1015px; max-width: none; height: 571px; margin: 0; }
.capital-cards {
  grid-column: 1 / -1;
  grid-row: 2;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  margin-top: -4px;
}
.capital-cards article { min-height: 116px; padding: 24px 32px; border-color: rgba(126,121,255,.22); background: rgba(13,12,21,.9); }
.capital-cards b { color: #8d87ff; font-size: 12px; }
.capital-cards h3 { margin-top: 5px; color: #fff; font-size: 18px; font-weight: 400; }
.capital-cards p { margin-top: 8px; color: var(--muted); font-size: 12px; line-height: 1.45; }
.principle { min-height: 116px; margin-top: 26px; padding: 26px 32px; }
.principle strong { color: #fff; font-size: 17px; font-weight: 400; }
.principle p { margin-top: 10px; color: var(--muted); font-size: 13px; line-height: 1.6; }

.duo-section { padding: 0 0 40px; overflow: visible; }
.duo-grid { gap: 43px; }
.business-card {
  display: grid;
  grid-template-columns: 674px minmax(0, 1fr);
  grid-template-rows: auto auto 1fr auto;
  column-gap: 24px;
  min-height: 640px;
  width: 1450px;
  margin-left: -125px;
  padding: 0;
  border: 0;
  background: transparent;
}
.business-card > .kicker { grid-column: 1 / -1; grid-row: 1; justify-self: center; margin: 0; }
.business-card > h2 { grid-column: 1 / -1; grid-row: 2; max-width: 880px; margin: 18px auto 42px; text-align: center; font-size: 43px; line-height: 1.35; }
.business-card > p:not(.kicker) { grid-column: 2; grid-row: 3; align-self: center; margin: 0; font-size: 15px; line-height: 1.9; }
.business-card > a { grid-column: 2; grid-row: 4; align-self: start; margin: -88px 0 0; padding: 20px 0 0; }
.business-visual { grid-column: 1; grid-row: 3 / span 2; align-self: center; width: 674px; height: 505px; margin: 0; object-fit: contain; }
.security-card { padding: 0; border: 0; background: transparent; text-align: center; }
.security-card > .kicker { margin: 0; }
.security-card > h2 { max-width: 900px; margin: 18px auto 0; font-size: 43px; line-height: 1.35; }
.security-card > p:not(.kicker) { max-width: 900px; margin: 24px auto 0; font-size: 14px; line-height: 1.8; }
.security-card ul { grid-template-columns: repeat(3, 1fr); gap: 28px; margin-top: 70px; }
.security-card li {
  min-height: 116px;
  padding: 26px 30px;
  border: 1px solid rgba(255,255,255,.12);
  background: rgba(10,10,13,.86);
  text-align: left;
}
.security-icon { display: grid; flex: none; place-items: center; width: 38px; height: 38px; border: 1px solid rgba(133,127,255,.26); border-radius: 50%; }
.security-icon img { width: auto; max-width: 20px; height: auto; max-height: 20px; object-fit: contain; }
.security-label { font-size: 15px; line-height: 1.5; }

.compliance-section { padding: 105px 0 44px; overflow: visible; }
.compliance-head { max-width: 980px; margin-bottom: 62px; }
.compliance-grid { grid-template-columns: repeat(5, 1fr); gap: 0; margin-top: 0; }
.compliance-grid article {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 246px;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
}
.compliance-grid article > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
.compliance-grid article > div { position: relative; z-index: 1; max-width: 170px; text-align: center; }
.compliance-grid span { color: #8580ff; font-size: 12px; font-weight: 400; }
.compliance-grid h3 { margin-top: 8px; color: #fff; font-size: 16px; font-weight: 400; line-height: 1.45; }

.market-section { padding: 160px 0 155px; overflow: visible; }
.market-head { max-width: 980px; margin-bottom: 82px; text-align: center; }
.market-head > p:not(.kicker) { color: var(--muted); font-size: 14px; line-height: 1.8; }
.market-metrics { grid-template-columns: 402px 435px 402px; justify-content: center; gap: 0; max-width: none; }
.market-metrics article {
  position: relative;
  display: grid;
  align-content: center;
  min-height: 360px;
  padding: 58px 46px;
  overflow: hidden;
  border: 0;
  background: transparent;
  text-align: center;
}
.market-metrics article:first-child,
.market-metrics article:last-child { align-self: center; min-height: 282px; }
.market-metrics article::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  box-sizing: border-box;
  border: 1px solid #2e2f31;
  border-radius: 15px;
  background: #131316;
  pointer-events: none;
}
.market-metrics b,
.market-metrics h3,
.market-metrics p { position: relative; z-index: 1; }
.market-metrics b { font-size: 46px; line-height: 1.2; }
.market-metrics h3 { margin-top: 18px; font-size: 16px; font-weight: 400; line-height: 1.45; }
.market-metrics p { margin-top: 18px; font-size: 11px; }

.team-section { padding: 100px 0 130px; overflow: visible; }
.team-copy { max-width: 980px; margin-bottom: 46px; text-align: center; }
.team-copy > p:not(.kicker) { color: var(--muted); font-size: 14px; line-height: 1.8; }
.team-stage { position: relative; min-height: 600px; }
.team-stage > img { position: absolute; top: 0; left: 50%; width: 450px; height: 560px; object-fit: contain; transform: translateX(-50%); }
.team-grid {
  position: absolute;
  inset: 60px 0 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 450px minmax(0, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 0 34px;
  margin: 0;
}
.team-grid article {
  align-self: center;
  min-height: 0;
  padding: 0;
  border: 0;
  background: transparent;
}
.team-grid article:nth-child(1) { grid-column: 1; grid-row: 1; text-align: right; }
.team-grid article:nth-child(2) { grid-column: 3; grid-row: 1; }
.team-grid article:nth-child(3) { grid-column: 1; grid-row: 2; text-align: right; }
.team-grid article:nth-child(4) { grid-column: 3; grid-row: 2; }
.team-grid article:nth-child(5) { grid-column: 1; grid-row: 3; text-align: right; }
.team-grid article:nth-child(6) { grid-column: 3; grid-row: 3; }
.team-grid b { color: #7f79ff; font-size: 14px; font-weight: 400; }
.team-grid h3 { margin-top: 8px; font-size: 17px; line-height: 1.5; }

.roadmap-section { padding: 120px 0 40px; overflow: visible; }
.roadmap-head { max-width: 760px; margin-bottom: 92px; }
.roadmap-head h2 { margin-top: 18px; color: #fff; font-size: 46px; font-weight: 400; line-height: 1.34; }
.roadmap-stage { position: relative; height: 901px; }
.roadmap-orb { position: absolute; top: -443px; right: -365px; z-index: 0; width: 1121px; height: 630px; margin: 0; object-fit: contain; pointer-events: none; }
.roadmap-grid { position: relative; top: 194px; z-index: 1; display: block; width: 1200px; height: 901px; }
.roadmap-grid::before { content: ''; position: absolute; top: 37px; bottom: 171px; left: 50%; width: 1px; background: linear-gradient(180deg, transparent, rgba(132,127,255,.7) 8%, rgba(132,127,255,.7) 92%, transparent); }
.roadmap-grid article,
.roadmap-grid article.current { position: absolute; inset: 0; min-height: 0; padding: 0; border: 0; background: transparent; box-shadow: none; }
.roadmap-grid article > b {
  position: absolute;
  left: 471px;
  display: grid;
  place-items: center;
  width: 258px;
  height: 75px;
  border: 1px solid rgba(255,255,255,.15);
  background: rgba(14,14,19,.94);
  color: #fff;
  font-size: 23px;
  font-weight: 400;
  line-height: 1;
}
.roadmap-grid article.current > b { border-color: rgba(118,112,255,.75); background: rgba(40,37,83,.96); color: #fff; }
.roadmap-grid article > div {
  position: absolute;
  width: 420px;
  min-height: 209px;
  padding: 42px 48px;
  border: 1px solid rgba(255,255,255,.12);
  background: rgba(10,10,13,.92);
}
.roadmap-grid article.current > div { border-color: rgba(118,112,255,.5); background: rgba(25,23,50,.94); }
.roadmap-grid article:nth-of-type(1) > b { top: 0; }
.roadmap-grid article:nth-of-type(2) > b { top: 173px; }
.roadmap-grid article:nth-of-type(3) > b { top: 346px; }
.roadmap-grid article:nth-of-type(4) > b { top: 519px; }
.roadmap-grid article:nth-of-type(5) > b { top: 692px; }
.roadmap-grid article:nth-of-type(1) > div { top: 0; left: 0; }
.roadmap-grid article:nth-of-type(2) > div { top: 173px; right: 0; }
.roadmap-grid article:nth-of-type(3) > div { top: 346px; left: 0; }
.roadmap-grid article:nth-of-type(4) > div { top: 519px; right: 0; }
.roadmap-grid article:nth-of-type(5) > div { top: 692px; left: 0; }
.roadmap-grid h3 { margin: 0; font-size: 18px; line-height: 1.4; }
.roadmap-grid p { margin-top: 12px; font-size: 12px; line-height: 1.75; }

.news-section { padding: 288px 0 0; overflow: visible; }
.news-section .center-head { margin-bottom: 110px; }
.news-grid { grid-template-columns: repeat(var(--news-columns), 382px); justify-content: center; gap: 28px; margin-top: 0; }
.news-grid article { min-height: 544px; }
.news-cover { height: auto; aspect-ratio: 8 / 5; background-color: #101117; }
.news-body { gap: 10px; padding: 26px 32px 30px; }
.news-body h3 { font-size: 18px; line-height: 1.35; }
.news-body p { font-size: 12px; line-height: 1.55; }
.news-actions,
.experiences-actions { display: flex; justify-content: center; margin-top: 64px; }
.news-actions .secondary-button,
.experiences-actions .secondary-button {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  min-width: 190px;
  min-height: 43px;
  padding: 0 34px;
  border: 0;
  background: #f4f3ff;
  color: #09090b;
}
.news-actions img,
.experiences-actions img { object-fit: contain; }

.experiences-section { margin-top: -158px; padding: 288px 0 0; overflow: visible; }
.experiences-section .center-head { max-width: 980px; margin-bottom: 134px; }
.experiences-grid {
  display: grid;
  grid-template-columns: none;
  grid-auto-flow: column;
  grid-auto-columns: 365px;
  justify-content: center;
  gap: 16px;
  width: 100%;
  margin: 0;
}
.experiences-grid article {
  min-height: 477px;
  border: 1px solid #2e2f31;
  border-radius: 2px;
  background: #131316;
  box-shadow: none;
}
.exp-cover { height: 264px; aspect-ratio: auto; background-color: #101117; }
.exp-body { gap: 10px; min-height: 212px; padding: 24px 26px 20px; }
.exp-member { gap: 10px; }
.exp-avatar { display: block; width: 33px; height: 33px; border-radius: 50%; object-fit: cover; }
.exp-member strong { color: #fff; font-size: 14px; font-weight: 400; }
.exp-member time { margin-left: auto; color: var(--muted); font-size: 11px; }
.exp-body h3 { margin-top: 2px; font-size: 17px; font-weight: 400; line-height: 1.4; }
.exp-body h3 a { color: #fff; }
.exp-body > p { font-size: 12px; line-height: 1.55; }
.exp-stats { align-items: center; gap: 12px 18px; padding-top: 0; border: 0; }
.exp-stats > span { display: inline-flex; align-items: center; gap: 7px; }
.exp-stats img { object-fit: contain; opacity: .75; }
.exp-heat { margin-left: auto; padding: 0; background: transparent; color: #7770ff; }
.experiences-actions { margin-top: 95px; }

.faq-section { padding: 157px 0 32px; overflow: visible; }
.faq-layout { grid-template-columns: 332px minmax(0, 788px); justify-content: space-between; column-gap: 80px; }
.faq-layout .center-head { width: 631px; max-width: 631px; margin-bottom: 112px; }
.faq-layout .center-head h2 {
  color: #fff;
  background: none;
  font-size: 43.3px;
  font-weight: 400;
  line-height: 45.94px;
}
.faq-layout .center-head h2 { margin-top: 18px; }
.faq-logo { align-self: start; width: 332px; height: 294px; margin-top: 13px; }
.faq-grid { gap: 20px; }
.faq-grid details { border-color: rgba(255,255,255,.14); }
.faq-grid summary { min-height: 85px; padding: 29px 44px; font-size: 20px; line-height: 1.35; }
.faq-grid details[open] summary { min-height: 64px; padding-bottom: 10px; }
.faq-grid summary::after { display: none; }
.faq-grid summary > img { position: absolute; top: 50%; right: 40px; width: 23px; height: 13px; object-fit: contain; transform: translateY(-50%); transition: transform .2s ease; }
.faq-grid details[open] summary > img { transform: translateY(-50%) rotate(180deg); }
.faq-grid details p { padding: 0 44px 30px; font-size: 12px; line-height: 2; }

.cta-section { min-height: 723px; padding: 108px 0 90px; }
.cta-panel { min-height: 470px; align-content: center; }
.cta-section h2 { max-width: 1100px; margin-top: 0; font-size: 49px; line-height: 1.5; }
.cta-section p:not(.kicker) { max-width: 1196px; margin-top: 20px; font-size: 14px; line-height: 2.15; }
.cta-actions { margin-top: 52px; }
.cta-actions .primary-button { min-width: 189px; justify-content: space-between; }
.cta-actions .secondary-button { min-width: 297px; justify-content: center; }
.cta-actions .secondary-button > img { margin-right: 16px; object-fit: contain; }

footer { min-height: 563px; padding: 116px 0 38px; }
.footer-top {
  display: grid;
  grid-template-columns: 414px 282px minmax(0, 1fr);
  gap: 0;
  min-height: 241px;
  padding: 0 0 42px;
  border-bottom: 0;
}
.footer-top > div:first-child { padding-right: 44px; }
.footer-top > div:first-child > p { margin-top: 22px; color: rgba(255,255,255,.8); font-size: 15px; }
.app-downloads { flex-wrap: nowrap; margin-top: 72px; }
.app-downloads a { justify-content: center; min-height: 42px; border-color: rgba(255,255,255,.18); background: rgba(255,255,255,.04); font-weight: 400; }
.app-downloads a:first-child { width: 178px; }
.app-downloads a:last-child { width: 222px; }
.footer-directory {
  display: grid;
  align-content: start;
  gap: 18px;
  padding: 16px 60px;
  border-left: 1px solid rgba(255,255,255,.18);
  border-right: 1px solid rgba(255,255,255,.18);
}
.footer-directory strong { margin-bottom: 12px; color: #fff; font-size: 18px; }
.footer-directory a { color: rgba(255,255,255,.8); font-size: 14px; text-decoration: none; }
.footer-disclaimer { padding: 16px 0 0 60px; }
.footer-disclaimer strong { display: block; color: #fff; font-size: 18px; font-weight: 700; line-height: 1.2; }
.footer-disclaimer p { margin: 16px 0 0; color: rgba(255,255,255,.58); font-size: 12px; line-height: 2; }
.footer-bottom { padding-top: 40px; border-top: 1px solid rgba(255,255,255,.18); }
.footer-bottom nav { gap: 16px 24px; }
.footer-bottom a { color: #6f6ef6; }

@media (max-width: 1100px) {
  .metrics-head h2 { white-space: normal; }
  .primary-metrics {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    width: 100%;
    height: auto;
    min-height: 0;
    margin-left: 0;
    gap: 32px 24px;
    transform: none;
  }
  .primary-metrics article { min-height: 0; text-align: center; }
  .primary-metrics h3 { max-width: 190px; margin-inline: auto; }
  .metrics-map {
    left: 50%;
    margin-left: -604px;
    margin-right: 0;
    margin-bottom: -166px;
    transform: scale(.68);
    transform-origin: center top;
  }
  .spotlight { grid-template-columns: 1fr; height: auto; gap: 32px; }
  .spotlight > div,
  .spotlight-orb,
  .spotlight aside { grid-column: 1; grid-row: auto; }
  .spotlight-orb { width: min(497px, 100%); height: auto; margin: 0 auto; }
  .spotlight aside { padding-bottom: 0; }
  .capital-showcase { grid-template-columns: 1fr; }
  .capital-copy, .capital-showcase > img, .capital-cards { grid-column: 1; grid-row: auto; }
  .capital-showcase > img { width: 100%; height: auto; margin-top: 20px; transform: none; }
  .business-card { grid-template-columns: 1fr; width: 100%; margin-left: 0; }
  .business-card > .kicker,
  .business-card > h2,
  .business-card > p:not(.kicker),
  .business-card > a,
  .business-visual { grid-column: 1; grid-row: auto; }
  .business-card > a { margin: 20px 0 0; }
  .business-visual { width: min(674px, 100%); height: auto; margin: 30px auto 0; }
  .security-card ul { grid-template-columns: repeat(2, 1fr); }
  .compliance-grid { grid-template-columns: repeat(3, 1fr); }
  .market-metrics { grid-template-columns: repeat(3, 1fr); }
  .team-grid { grid-template-columns: minmax(0, 1fr) 360px minmax(0, 1fr); }
  .team-stage > img { width: 360px; }
  .roadmap-grid { left: 50%; transform: translateX(-50%) scale(.86); transform-origin: center top; }
  .roadmap-stage { height: 780px; }
  .news-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .experiences-grid { justify-content: start; box-sizing: border-box; overflow-x: auto; padding: 0 24px 20px; scrollbar-width: thin; }
  .footer-top { grid-template-columns: 1fr 240px 1fr; }
  .footer-directory { padding-inline: 36px; }
  .footer-disclaimer { padding-left: 36px; }
}

@media (max-width: 760px) {
  .metrics-section,
  .how-section,
  .compliance-section,
  .market-section,
  .team-section,
  .roadmap-section,
  .news-section,
  .experiences-section,
  .faq-section { padding: 84px 0; }
  .experiences-section { margin-top: 0; }
  .hero-copy::before,
  .hero-copy::after { display: none; }
  .hero-scene > .scene-card,
  .cta-section > .scene-card { display: none; }
  .hero-button-row { align-items: center; gap: 14px; }
  .hero-foot { margin-top: 28px; }
  .metrics-section .center-head::before,
  .how-section > .shell > .center-head::before,
  .compliance-head::before,
  .market-head::before,
  .team-copy::before,
  .news-section .center-head::before,
  .experiences-section .center-head::before,
  .faq-section .center-head::before,
  .roadmap-head::before,
  .business-card > h2::before { width: 420px; height: 420px; }
  .metrics-title-glow { width: 420px; height: 423px; }
  .metrics-head h2 { font-size: 32px; line-height: 1.35; letter-spacing: 0; }
  .metrics-head > p:not(.kicker) { font-size: 13px; line-height: 1.8; }
  .primary-metrics { grid-template-columns: 1fr; gap: 28px; }
  .primary-metrics article:nth-child(n) b { font-size: 36px; line-height: 1.08; letter-spacing: 0; }
  .primary-metrics h3 { margin-top: 8px; }
  .metrics-map {
    left: auto;
    width: 100%;
    height: auto;
    margin: 48px 0 0;
    transform: none;
  }
  .network-stage { position: relative; top: auto; left: auto; width: 100%; height: auto; transform: none; }
  .stat-track { position: relative; inset: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-top: -120px; }
  .stat-track article,
  .stat-track article:nth-child(n) { position: static; width: auto; padding: 18px; border: 1px solid rgba(255,255,255,.1); background: rgba(10,10,13,.82); text-align: left; }
  .footnote { margin-top: 34px; }
  .spotlight { min-height: 0; margin-top: 90px; }
  .spotlight h2 { font-size: 30px; }
  .spotlight aside p { display: block; width: 100%; min-height: 0; }
  .how-columns { gap: 28px; }
  .how-columns > div:first-child,
  .how-columns > div:last-child { grid-template-columns: 1fr; }
  .how-columns article { min-height: 0; padding: 18px 0; border-bottom: 1px solid rgba(255,255,255,.1); }
  .capital-showcase { min-height: 0; margin-top: 70px; }
  .capital-copy h2 { font-size: 30px; }
  .capital-cards { grid-template-columns: 1fr; }
  .business-card { min-height: 0; }
  .business-card > h2,
  .security-card > h2 { font-size: 30px; }
  .security-card ul { grid-template-columns: 1fr; margin-top: 42px; }
  .compliance-grid { grid-template-columns: repeat(2, 1fr); }
  .market-metrics { grid-template-columns: 1fr; }
  .market-metrics article { min-height: 282px; }
  .team-stage { min-height: 0; }
  .team-stage > img { position: relative; top: auto; left: auto; display: block; width: min(450px, 100%); height: auto; margin: 0 auto; transform: none; }
  .team-grid { position: relative; inset: auto; grid-template-columns: 1fr 1fr; grid-template-rows: auto; gap: 16px; margin-top: 26px; }
  .team-grid article:nth-child(n) { grid-column: auto; grid-row: auto; padding: 18px; border: 1px solid rgba(255,255,255,.1); text-align: left; }
  .roadmap-head { margin-bottom: 50px; }
  .roadmap-head h2 { font-size: 32px; }
  .roadmap-stage { height: auto; }
  .roadmap-orb { top: -330px; right: -360px; width: 720px; height: auto; }
  .roadmap-grid { top: 0; left: auto; display: grid; gap: 18px; width: auto; height: auto; transform: none; }
  .roadmap-grid::before { display: none; }
  .roadmap-grid article,
  .roadmap-grid article.current { position: relative; inset: auto; display: grid; grid-template-columns: 112px minmax(0, 1fr); gap: 14px; }
  .roadmap-grid article > b,
  .roadmap-grid article:nth-child(n) > b { position: static; width: 112px; height: auto; min-height: 92px; padding: 14px; font-size: 15px; text-align: center; }
  .roadmap-grid article > div,
  .roadmap-grid article:nth-child(n) > div { position: static; width: auto; min-height: 0; padding: 22px; }
  .news-grid { grid-template-columns: 1fr; }
  .news-grid article { min-height: 0; }
  .news-cover { height: auto; aspect-ratio: 8 / 5; }
  .experiences-grid { grid-template-columns: none; grid-auto-columns: min(82vw, 365px); justify-content: start; }
  .exp-cover { height: auto; aspect-ratio: 515 / 267; }
  .faq-layout { grid-template-columns: 1fr; }
  .faq-layout .center-head { width: auto; max-width: 100%; margin-bottom: 44px; }
  .faq-layout .center-head .kicker,
  .faq-layout .center-head h2 { font-size: 32px; line-height: 1.35; }
  .faq-logo { align-self: center; width: min(220px, 100%); height: auto; margin: 0 auto 36px; }
  .faq-grid summary { min-height: 72px; padding: 22px 58px 22px 22px; font-size: 17px; }
  .faq-grid summary > img { right: 22px; }
  .faq-grid details p { padding-inline: 22px; }
  .cta-section { min-height: 560px; padding: 100px 0 70px; }
  .cta-panel { min-height: 360px; }
  .cta-section h2 { font-size: 32px; line-height: 1.35; }
  .cta-actions .primary-button,
  .cta-actions .secondary-button { min-width: 0; width: 100%; }
  footer { min-height: 0; padding: 90px 0 36px; }
  .footer-top { grid-template-columns: 1fr; gap: 42px; }
  .footer-top > div:first-child { padding: 0; }
  .app-downloads { flex-wrap: wrap; margin-top: 32px; }
  .footer-directory { padding: 34px 0; border: 0; border-top: 1px solid rgba(255,255,255,.14); border-bottom: 1px solid rgba(255,255,255,.14); }
  .footer-disclaimer { padding: 0; }
  .footer-disclaimer p { margin-top: 12px; }
}

@media (max-width: 520px) {
  .stat-track { grid-template-columns: 1fr; margin-top: -80px; }
  .compliance-grid,
  .team-grid { grid-template-columns: 1fr; }
  .market-metrics article { min-height: 250px; }
  .roadmap-grid article,
  .roadmap-grid article.current { grid-template-columns: 1fr; }
  .roadmap-grid article > b,
  .roadmap-grid article:nth-child(n) > b { width: 100%; min-height: 58px; }
}

/* Compliance section: node 1:1875 uses a fixed-width desktop stage. */
.compliance-section {
  min-height: 736px;
  padding: 0;
}
.compliance-section .compliance-shell {
  box-sizing: border-box;
  width: 1197px;
  max-width: calc(100% - 48px);
  padding-inline: 0;
}
.compliance-section .compliance-head {
  position: relative;
  z-index: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: none;
  height: 490px;
  margin: 0;
  padding: 139px 20px 0;
}
.compliance-section .compliance-head::before { content: none; }
.compliance-title-glow {
  position: absolute;
  z-index: -1;
  top: 0;
  left: 50%;
  width: 624px;
  height: 628px;
  max-width: none;
  transform: translateX(-50%);
  display: block;
  background: var(--title-glow);
  pointer-events: none;
}
.compliance-kicker {
  position: relative;
  display: grid;
  place-items: center;
  width: 256px;
  height: 35px;
  margin: 0 auto;
  border-radius: 999px;
  background: rgba(100, 94, 129, .302);
}
.compliance-kicker .kicker {
  position: relative;
  z-index: 1;
  margin: 0;
  background: linear-gradient(90deg, #c3b6ff 0%, #fff 49.4%, #c3b6ff 100%);
  background-clip: text;
  color: transparent;
  font-size: 13.7px;
  font-weight: 700;
  line-height: 14.3px;
  letter-spacing: .3px;
}
.compliance-section .compliance-head h2 {
  max-width: 1110px;
  margin: 17px auto 0;
  background: none;
  color: #fff;
  font-size: 45.94px;
  font-weight: 400;
  line-height: 61.25px;
  letter-spacing: 0;
}
.compliance-section .compliance-head > .section-lead {
  max-width: 1120px;
  margin: 8px auto 0;
  color: rgba(255, 255, 255, .3);
  font-size: 14.29px;
  line-height: 24.5px;
  letter-spacing: .14px;
}
.compliance-section .compliance-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  flex-wrap: nowrap;
  gap: 0;
  width: 100%;
  height: 246px;
  margin: 0;
}
.compliance-section .compliance-grid article {
  display: grid;
  flex: none;
  place-items: center;
  min-width: 0;
  min-height: 246px;
  padding: 0;
}
.compliance-section .compliance-grid article > div {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(205px, 86%);
  max-width: 205px;
}
.compliance-section .compliance-grid span {
  display: block;
  width: 100%;
  min-height: 2lh;
  font-size: 15.8px;
  line-height: 16.33px;
  letter-spacing: -.14px;
  text-align: center;
}
.compliance-section .compliance-grid h3 {
  width: 100%;
  margin-top: 14px;
  min-height: 2lh;
  font-size: 18.3px;
  line-height: 30.62px;
  letter-spacing: 0;
  text-align: center;
}

@media (max-width: 1100px) {
  .compliance-section { min-height: 0; padding: 84px 0; }
  .compliance-section .compliance-head { height: auto; padding: 110px 0 0; }
  .compliance-title-glow { top: -90px; width: 520px; height: 523px; }
  .compliance-section .compliance-head h2 { font-size: 38px; line-height: 1.35; }
  .compliance-section .compliance-head > .section-lead { margin-top: 18px; }
  .compliance-section .compliance-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px 0;
    height: auto;
    margin-top: 62px;
  }
}

@media (max-width: 760px) {
  .compliance-section .compliance-shell { width: calc(100% - 40px); max-width: none; }
  .compliance-section .compliance-head { padding-top: 80px; }
  .compliance-title-glow { top: -100px; width: 420px; height: 423px; }
  .compliance-section .compliance-head h2 { margin-top: 20px; font-size: 32px; line-height: 1.35; }
  .compliance-section .compliance-head > .section-lead { font-size: 14px; line-height: 1.8; }
  .compliance-section .compliance-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .compliance-section .compliance-grid article { min-height: 220px; }
  .compliance-section .compliance-grid h3 { font-size: 16px; line-height: 1.45; }
}

@media (max-width: 520px) {
  .compliance-kicker { width: min(256px, 100%); }
  .compliance-kicker .kicker { font-size: 12px; }
  .compliance-section .compliance-grid { grid-template-columns: 1fr; }
  .compliance-section .compliance-grid article { min-height: 246px; }
}

/* Language-safe content flow. Decorative artwork may remain layered, but text
   and component geometry are driven by padding, flex, and intrinsic content. */
.site {
  --page-padding: 48px;
  --content-width: 1200px;
}

.shell,
.roles-section > .shell {
  box-sizing: border-box;
  width: 100%;
  max-width: calc(var(--content-width) + (var(--page-padding) * 2));
  margin-inline: auto;
  padding-inline: var(--page-padding);
}

.site :where(h1, h2, h3, p, a, summary, .security-label) {
  overflow-wrap: break-word;
}

.center-head,
.metrics-section .metrics-head,
.roles-head,
.compliance-head,
.market-head,
.team-copy,
.roadmap-head,
.experiences-section .center-head,
.faq-layout .center-head {
  box-sizing: border-box;
  width: 100%;
  max-width: 1260px;
}

.metrics-head h2 { white-space: normal; }

/* Header content participates in one flex row. Frames remain decorative. */
.nav-row,
.site.is-nav-compact .nav-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(16px, 2vw, 32px);
  box-sizing: border-box;
  width: 100%;
  max-width: 1920px;
  height: auto;
  min-height: 48px;
  margin-inline: auto;
  padding-inline: var(--page-padding);
}

.site.is-nav-compact .nav-row { justify-content: space-between; }

.brand,
.site.is-nav-compact .brand {
  position: static;
  flex: 0 0 154px;
  width: 154px;
  min-width: 154px;
  height: auto;
  margin: 0;
  transform: none;
}

.desktop-nav {
  position: relative;
  inset: auto;
  display: flex;
  flex: 0 0 auto;
  align-items: stretch;
  width: max-content;
  height: auto;
  min-width: max-content;
}

.nav-item { flex: 0 0 auto; }
.nav-trigger { height: 100%; min-height: 48px; }
.nav-trigger-content {
  justify-content: center;
  box-sizing: border-box;
  width: auto;
  height: auto;
  min-height: 48px;
  margin: 0;
  padding: 8px 18px;
  white-space: nowrap;
  text-align: center;
}
.nav-item.is-platform .nav-trigger-content {
  justify-content: flex-start;
  box-sizing: border-box;
  width: auto;
  height: auto;
  min-height: 48px;
  margin: 0 18px 0 30px;
  padding: 8px 20px 8px 10px;
  white-space: nowrap;
  text-align: center;
}

.nav-item.is-platform .nav-trigger-content > span,
.nav-item.is-platform .nav-chevron { margin-left: 6px; }

.nav-actions,
.site.is-nav-compact .nav-actions {
  position: static;
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 18px;
  width: auto;
  height: auto;
  margin: 0;
}

.language-control,
.page-search,
.header-cta,
.site.is-nav-compact .language-control,
.site.is-nav-compact .page-search,
.site.is-nav-compact .menu-button {
  position: relative;
  inset: auto;
  top: auto;
  left: auto;
  margin: 0;
}

.language-control,
.site.is-nav-compact .language-control {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  width: auto;
  height: 48px;
  padding-inline: 18px;
}
.language-control :deep(.language-select) {
  flex: 0 0 auto;
  width: auto;
  height: 100%;
}
.language-control :deep(.language-select select) {
  width: auto;
  max-width: none;
  height: 100%;
  padding: 0;
  text-overflow: clip;
}
.language-chevron {
  position: static;
  flex: none;
  margin-left: 0;
}
.page-search,
.site.is-nav-compact .page-search { flex: 0 0 47px; width: 47px; height: 47px; }
.page-search input { height: 100%; border-radius: 22px; }
.header-cta {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: auto;
  height: auto;
  min-height: 42px;
  padding-inline: 24px;
}
.header-cta > span { white-space: nowrap; text-align: center; }

/* Hero spacing scales with the artwork while translated copy stays in flow. */
.hero { min-height: 0; }
.hero-copy {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.hero h1,
.hero .lead { width: 100%; }
.hero-button-row { flex-wrap: wrap; }
.hero-button-row .primary-button,
.hero-button-row .secondary-button {
  width: auto;
  height: auto;
  min-width: 0;
  min-height: 40px;
  padding-inline: 30px;
  white-space: normal;
  text-align: center;
}
.hero-foot {
  margin-top: 36px;
  padding-top: 0;
}

.cap-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 22px;
}
.cap-grid article {
  display: flex;
  flex: 1 1 250px;
  align-items: center;
  gap: 22px;
  box-sizing: border-box;
  width: auto;
  max-width: none;
  height: auto;
  min-height: 94px;
  padding: 22px 32px;
}
.cap-icon {
  position: relative;
  inset: auto;
  flex: none;
}
.cap-grid h2 {
  position: static;
  flex: 1 1 auto;
  width: auto;
  height: auto;
  margin: 0;
}
.legal-ribbon {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px 28px;
  padding: 20px 28px;
}
.legal-facts { flex: 1 1 620px; flex-wrap: wrap; }
.certificate { flex: 0 1 auto; }

/* Role cards and the collaboration ribbon grow with their localized copy. */
.role-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: stretch;
  gap: 22px;
}
.role-grid article,
.role-grid article.is-core {
  display: flex;
  flex: 1 1 250px;
  flex-direction: column;
  box-sizing: border-box;
  width: auto;
  height: auto;
  min-height: 385px;
  padding: 38px 35px 0;
  transform: none;
}
.role-grid h3,
.role-grid article.is-core h3,
.role-grid p,
.role-grid article.is-core p {
  position: relative;
  inset: auto;
  width: auto;
  max-width: 100%;
  margin-inline: 0;
}
.role-grid article.is-core h3 {
  order: 2;
  margin-top: 18px;
  font-size: 35.3px;
  line-height: 1.2;
  text-align: left;
}
.role-grid article.is-core p { order: 4; margin-top: 18px; }
.core-badge {
  position: relative;
  inset: auto;
  order: 3;
  align-self: flex-start;
  width: auto;
  height: auto;
  min-height: 35px;
  margin-top: 14px;
  padding: 8px 22px;
}
.core-badge > span { white-space: normal; text-align: center; }
.role-visual,
.role-grid article.is-core .role-visual {
  position: relative;
  inset: auto;
  display: block;
  order: 5;
  align-self: center;
  width: 100%;
  max-width: 265px;
  height: auto;
  margin-top: auto;
  object-fit: contain;
  object-position: center bottom;
}
.role-grid article.is-core .role-visual {
  order: 1;
  align-self: flex-end;
  width: min(107px, 46%);
  margin-top: 0;
}

.synergy {
  display: flex;
  align-items: center;
  gap: 20px 28px;
  box-sizing: border-box;
  width: 100%;
  height: auto;
  min-height: 104px;
  padding: 20px 40px;
}
.synergy-icon,
.synergy-copy,
.model-pill {
  position: relative;
  inset: auto;
}
.synergy-icon { flex: none; }
.synergy-copy { flex: 1 1 420px; width: auto; height: auto; }
.synergy strong { white-space: normal; }
.model-pill {
  display: flex;
  flex: 0 1 auto;
  align-items: center;
  justify-content: center;
  width: auto;
  height: auto;
  min-height: 37px;
  padding: 8px 24px;
  white-space: normal;
  text-align: center;
}

/* Metrics use three flex columns; labels no longer depend on image coordinates. */
.primary-metrics {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 28px 24px;
  width: 100%;
  height: auto;
  min-height: 0;
  margin: 0;
  transform: none;
}
.primary-metrics article {
  flex: 1 1 200px;
  min-width: 0;
  min-height: 0;
  padding: 0;
  text-align: start;
}
.primary-metrics b,
.primary-metrics article.accent b,
.primary-metrics article:nth-child(n) b {
  font-size: clamp(36px, 4vw, 59px);
  line-height: 1.08;
  letter-spacing: 0;
}

.metrics-map {
  position: relative;
  left: auto;
  display: grid;
  grid-template-columns: minmax(160px, 1fr) minmax(280px, 1.7fr) minmax(160px, 1fr);
  column-gap: clamp(24px, 3vw, 48px);
  align-items: stretch;
  box-sizing: border-box;
  width: 100%;
  height: auto;
  margin: 66px 0 0;
  transform: none;
}
.metric-center { display: contents; }
.metric-center > article {
  grid-column: 2;
  grid-row: 1;
  margin-bottom: 18px;
  text-align: center;
}
.metric-side {
  position: relative;
  grid-row: 2;
  min-width: 0;
  height: 100%;
}
.metric-side-left { grid-column: 1; text-align: end; }
.metric-side-right { grid-column: 3; text-align: start; }
.metric-side > article {
  position: absolute;
  left: 0;
  right: 0;
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  transform: translateY(-50%);
}
/* Visible artwork is the top 440px. Badge centers: 02/04 at y=133.5, 01/05 at y=354.5. */
.metric-side > article:nth-child(1) { top: calc(133.5 / 440 * 100%); }
.metric-side > article:nth-child(2) { top: calc(354.5 / 440 * 100%); }
.metric-side b,
.metric-center b {
  display: block;
  color: #fff;
  font-size: clamp(18px, 1.7vw, 23px);
  font-weight: 400;
  line-height: 1.2;
  white-space: normal;
}
.metric-side h3,
.metric-center h3,
.metric-center article h3 {
  margin-top: 8px;
  color: rgba(255,255,255,.8);
  font-size: clamp(13px, 1.2vw, 15.6px);
  font-weight: 400;
  line-height: 1.55;
  white-space: normal;
}
.network-stage {
  position: static;
  display: block;
  grid-column: 2;
  grid-row: 2;
  justify-self: center;
  width: 100%;
  max-width: 730px;
  /* Artwork is 730×710, but the mark ends near y=387. Crop the empty lower half. */
  height: auto;
  aspect-ratio: 730 / 440;
  margin: 0 auto;
  object-fit: cover;
  object-position: center top;
  transform: none;
}
.footnote { margin-top: 32px; }

.spotlight {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(360px, 497px);
  align-items: center;
  gap: 40px 56px;
  height: auto;
  min-height: 0;
  margin-top: 90px;
  padding-block: 48px;
}
.spotlight > div:first-child {
  grid-column: 1;
  grid-row: 1;
  align-self: center;
}
.spotlight-orb {
  position: relative;
  isolation: isolate;
  grid-column: 2;
  grid-row: 1;
  width: min(100%, 497px);
  height: auto;
  aspect-ratio: 497 / 662;
  margin-inline: auto;
}
.spotlight-orb-base {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: contain;
  opacity: .9;
  mix-blend-mode: lighten;
  -webkit-mask-image: var(--orb-mask);
  mask-image: var(--orb-mask);
  mask-mode: alpha;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
}
.spotlight-orb-icon,
.spotlight-orb-logo {
  position: absolute;
  z-index: 1;
  display: block;
  max-width: none;
  height: auto;
  object-fit: contain;
  pointer-events: none;
}
.spotlight-orb-icon.is-institution { top: 32.024%; left: 12.475%; width: 6.841%; }
.spotlight-orb-icon.is-order { top: 19.184%; left: 75.251%; width: 6.237%; }
.spotlight-orb-icon.is-security { top: 57.855%; left: 22.736%; width: 6.237%; }
.spotlight-orb-icon.is-dollar { top: 51.813%; left: 82.495%; width: 4.628%; }
.spotlight-orb-logo { top: 36.254%; left: 39.839%; width: 23.944%; }
.spotlight aside {
  grid-column: 1 / -1;
  grid-row: 2;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
  padding: 0;
}
.spotlight .boundary-head {
  grid-column: 1 / -1;
  justify-content: flex-start;
  gap: 14px;
  min-height: 24px;
  padding: 0;
  border: 0;
}
.spotlight .boundary-head b {
  color: #fff;
  font-size: 18.2px;
  font-weight: 400;
  line-height: 18.37px;
  letter-spacing: 0;
}
.spotlight .boundary-head span {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: rgba(255,255,255,.8);
  font-size: 13.9px;
  font-weight: 400;
  line-height: 18.37px;
  letter-spacing: 0;
}
.spotlight .boundary-head i { font-style: normal; }
.boundary-card {
  position: relative;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 106px;
  padding: 24px 16px 24px 114px;
}
.boundary-card-frame {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  max-width: none;
}
.boundary-icon {
  position: absolute;
  top: 50%;
  left: 47px;
  z-index: 1;
  width: 40px;
  height: 40px;
  transform: translateY(-50%);
}
.boundary-icon-frame { position: absolute; inset: 0; width: 100%; height: 100%; }
.boundary-icon-glyph {
  position: absolute;
  top: 9px;
  left: 9px;
  width: 22px;
  height: 22px;
  object-fit: contain;
}
.spotlight .boundary-card p {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  min-height: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: rgba(255,255,255,.8);
  font-size: 12.25px;
  font-weight: 400;
  line-height: 18.37px;
  letter-spacing: .1225px;
}

/* Process, capital, business, and security content use intrinsic sizing. */
.how-columns {
  display: flex;
  flex-direction: column;
  gap: 88px;
}
.how-columns > div {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(32px, 6.6vw, 80px);
  min-width: 0;
}
.how-columns article {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: 58px auto;
  min-width: 0;
  min-height: 211px;
  padding: 0;
}
.how-columns article > img {
  position: static;
  grid-column: 1;
  grid-row: 1;
}
.how-columns article > div {
  position: static;
  grid-column: 1 / -1;
  grid-row: 2;
}

.capital-showcase {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 60px 48px;
  min-height: 0;
}
.capital-copy { flex: 0 0 560px; max-width: 100%; padding: 0; }
.capital-showcase > img {
  flex: 1 1 0;
  min-width: 0;
  width: min(100%, 680px);
  max-width: 100%;
  height: auto;
  margin-inline: auto;
  -webkit-mask-image:
    linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%),
    linear-gradient(to bottom, transparent 0%, #000 16%, #000 84%, transparent 100%);
  -webkit-mask-composite: source-in;
  mask-image:
    linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%),
    linear-gradient(to bottom, transparent 0%, #000 16%, #000 84%, transparent 100%);
  mask-composite: intersect;
}
.capital-cards {
  display: flex;
  flex: 1 0 100%;
  flex-wrap: wrap;
  gap: 28px;
  margin-top: 0;
}
.capital-cards article { flex: 1 1 340px; min-height: 0; }
.principle { min-height: 0; }

.business-card {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: min(100%, 1422px);
  min-height: 0;
  margin: 0 auto;
}
.business-card::before {
  position: absolute;
  inset: -210px -260px -180px;
  z-index: -1;
  background:
    radial-gradient(ellipse 48% 66% at 76% 58%, rgba(92, 102, 205, .28) 0%, rgba(38, 44, 103, .16) 42%, transparent 74%),
    radial-gradient(ellipse 35% 52% at 42% 55%, rgba(77, 91, 202, .16) 0%, transparent 72%);
  filter: blur(12px);
  content: '';
  pointer-events: none;
}
.business-card > .business-kicker {
  position: relative;
  display: grid;
  align-self: center;
  place-items: center;
  width: 257px;
  height: 35px;
  color: transparent;
  background: linear-gradient(90deg, #c3b6ff 0%, #fff 49.365%, #c3b6ff 100%);
  background-clip: text;
  -webkit-background-clip: text;
  font-family: Inter, sans-serif;
  font-size: 13.7px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0;
  isolation: isolate;
}
.business-kicker::before { content: ''; position: absolute; inset: 0; z-index: -1; border-radius: 999px; background: rgba(100, 94, 129, .302); }
.business-kicker > span { position: relative; z-index: 1; }
.business-card > h2 {
  width: 100%;
  max-width: 1000px;
  margin: 28px auto 48px;
  color: #fff;
  font-family: Inter, sans-serif;
  font-size: 43.3px;
  font-weight: 400;
  line-height: 1.32;
  letter-spacing: 0;
  text-align: center;
}
.business-content {
  display: grid;
  grid-template-columns: minmax(0, 674px) minmax(320px, 644px);
  align-items: center;
  justify-content: center;
  gap: 24px;
  width: 100%;
}
.business-visual {
  grid-column: auto;
  grid-row: auto;
  align-self: center;
  width: 100%;
  max-width: 100%;
  height: auto;
  margin: 0;
  -webkit-mask-image:
    linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%),
    linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%);
  -webkit-mask-composite: source-in;
  mask-image:
    linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%),
    linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%);
  mask-composite: intersect;
}
.business-copy { min-width: 0; }
.business-copy p {
  max-width: 644px;
  margin: 0;
  color: #fff;
  font-family: Inter, sans-serif;
  font-size: 14.3px;
  font-weight: 400;
  line-height: 2.14;
  letter-spacing: 0;
}
.business-copy a {
  display: flex;
  align-items: center;
  gap: 14px;
  width: min(100%, 610px);
  margin-top: 34px;
  padding-top: 25px;
  border-top: 1px solid rgba(255, 255, 255, .12);
  color: #6f6ef6;
  font-family: Inter, sans-serif;
  font-size: 15.9px;
  font-weight: 400;
  line-height: 1.35;
  text-decoration: none;
}
.business-copy a span { min-width: 0; }
.business-link-arrow {
  display: grid;
  flex: 0 0 39px;
  place-items: center;
  width: 39px;
  height: 39px;
  border: 1px solid rgba(184, 190, 255, .88);
  border-radius: 50%;
  background: linear-gradient(145deg, #fff 8%, #dfe2ff 92%);
  box-shadow:
    0 0 0 1px rgba(111, 110, 246, .14) inset,
    0 0 14px rgba(111, 110, 246, .34);
  color: #111126;
}
.business-link-arrow svg { width: 18px; height: 18px; }
.security-card {
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  width: min(100%, 1199px);
  min-height: 744px;
  margin: 0 auto;
  padding: 139px 0 0;
  border: 0;
  background: transparent;
  text-align: center;
}
.security-title-glow {
  position: absolute;
  top: 0;
  left: 50%;
  z-index: -1;
  width: 624px;
  height: 628px;
  max-width: none;
  display: block;
  background: var(--title-glow);
  transform: translateX(-50%);
  pointer-events: none;
}
.security-card > .security-kicker {
  position: relative;
  display: grid;
  place-items: center;
  width: 291px;
  height: 35px;
  margin: 0 auto;
  color: transparent;
  background: linear-gradient(90deg, #c3b6ff 0%, #fff 49.365%, #c3b6ff 100%);
  background-clip: text;
  -webkit-background-clip: text;
  font-family: Inter, sans-serif;
  font-size: 13.6px;
  font-weight: 700;
  line-height: 14.29px;
  letter-spacing: .47px;
  isolation: isolate;
}
.security-kicker::before { content: ''; position: absolute; inset: 0; z-index: -1; border-radius: 999px; background: rgba(100, 94, 129, .302); }
.security-kicker > span { position: relative; z-index: 1; }
.security-card > h2 {
  width: min(100%, 760px);
  max-width: none;
  margin: 17px auto 0;
  color: #fff;
  background: none;
  font-family: Inter, sans-serif;
  font-size: 45.94px;
  font-weight: 400;
  line-height: 61.25px;
  letter-spacing: 0;
}
.security-card > p:not(.kicker) {
  width: min(100%, 959px);
  max-width: none;
  margin: 18px auto 0;
  color: #fff;
  font-family: Inter, sans-serif;
  font-size: 14.29px;
  font-weight: 400;
  line-height: 24.5px;
  letter-spacing: .143px;
  opacity: .8;
}
.security-card ul {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px 25px;
  margin: 104px 0 0;
}
.security-card li {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  min-height: 116px;
  padding: 26px 26px 26px 47px;
  gap: 27px;
  border: 0;
  background: transparent;
  text-align: left;
}
.security-card-frame {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  object-fit: fill;
  pointer-events: none;
}
.security-icon {
  position: relative;
  display: grid;
  flex: 0 0 40px;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 0;
}
.security-icon .security-icon-frame {
  position: absolute;
  inset: 0;
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  object-fit: fill;
}
.security-icon .security-icon-glyph {
  position: relative;
  width: auto;
  max-width: 20px;
  height: auto;
  max-height: 20px;
  mix-blend-mode: multiply;
  object-fit: contain;
}
.security-label {
  font-family: Inter, sans-serif;
  font-size: 17.7px;
  font-weight: 400;
  line-height: 30.62px;
  letter-spacing: 0;
}

.compliance-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.compliance-grid article {
  flex: 1 1 190px;
  min-height: 0;
  padding: 48px 24px;
}
.compliance-grid article > div { max-width: 100%; }

.market-metrics {
  display: grid;
  grid-template-columns: 385.5px 414.32px 399.18px;
  align-items: start;
  width: 1199px;
  max-width: none;
  margin-inline: auto;
}
.market-metrics article,
.market-metrics article:first-child,
.market-metrics article:last-child {
  box-sizing: border-box;
  align-self: start;
  min-height: 0;
  text-align: left;
}
.market-metrics article:first-child {
  z-index: 0;
  width: 400.6px;
  height: 281px;
  margin-top: 79px;
  padding: 65px 36px 34px 66px;
}
.market-metrics article:nth-child(2) {
  z-index: 1;
  width: 435px;
  height: 360px;
  padding: 87px 48px 38px 83px;
}
.market-metrics article:first-child::before { border-radius: 15px 0 0 15px; }
.market-metrics article:last-child::before { border-radius: 0 15px 15px 0; }
.market-metrics article:nth-child(2)::before {
  inset: 0 20px 1px 15px;
  border-radius: 15px 15px 0 0;
  background:
    radial-gradient(ellipse 90% 68% at 50% 100%, rgba(125, 136, 198, 0.72) 0%, rgba(107, 118, 181, 0.2) 46%, rgba(19, 19, 22, 0) 72%),
    linear-gradient(180deg, #131316 0%, #131316 16%, #1b1f2e 38%, #333b5a 60%, #55609a 82%, #6a75b3 100%);
}
.market-metrics article:last-child {
  z-index: 0;
  width: 399.18px;
  height: 281px;
  margin-top: 79px;
  padding: 56px 28px 32px 37px;
}
.market-section .market-head {
  max-width: 1199px;
  margin-bottom: 90px;
}
.market-section .market-head .kicker {
  display: inline-grid;
  place-items: center;
  width: 291px;
  min-height: 35px;
  border-radius: 18px;
  background: rgba(100, 94, 129, .3);
  color: #d8ceff;
  font-size: 13.7px;
  font-weight: 700;
  line-height: 14.3px;
  letter-spacing: .31px;
}
.market-section .market-head h2 {
  max-width: 1199px;
  margin-top: 16px;
  background: none;
  color: #fff;
  font-size: 45.94px;
  font-weight: 400;
  line-height: 61.25px;
  letter-spacing: 0;
}
.market-section .market-head > p:not(.kicker) {
  max-width: 1140px;
  margin: 18px auto 0;
  color: rgba(255, 255, 255, .3);
  font-size: 14.29px;
  line-height: 24.5px;
  letter-spacing: .14px;
}
.market-metrics b {
  background: linear-gradient(35deg, #fff 30%, #c3b6ff 70%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent !important;
  font-size: 35px;
  font-weight: 400;
  line-height: 36.74px;
  letter-spacing: 1px;
}
.market-metrics h3 {
  max-width: 330px;
  margin-top: 20px;
  font-size: 21px;
  font-weight: 400;
  line-height: 30.62px;
  letter-spacing: .2px;
}
.market-metrics article:nth-child(2) h3 { margin-top: 27px; font-size: 24.5px; line-height: 36.74px; }
.market-metrics article:first-child h3 { margin-top: 16px; font-size: 23.2px; line-height: 24.5px; }
.market-metrics p {
  margin-top: 25px;
  color: rgba(255, 255, 255, .7);
  font-size: 11.8px;
  font-weight: 300;
  line-height: 12.25px;
  letter-spacing: .37px;
}
.market-metrics article:nth-child(2) p { margin-top: 24px; color: #fff; }
.market-metrics article:last-child p { margin-top: 26px; }

@media (max-width: 1295px) and (min-width: 901px) {
  .market-metrics {
    grid-template-columns: 32.15% 34.55% 33.3%;
    width: 100%;
  }
  .market-metrics article:first-child { width: 103.92%; height: auto; aspect-ratio: 400.6 / 281; }
  .market-metrics article:nth-child(2) { width: 104.99%; height: auto; aspect-ratio: 435 / 360; }
  .market-metrics article:last-child { width: 100%; height: auto; aspect-ratio: 399.18 / 281; }
}

@media (max-width: 900px) {
  .market-section .market-head { margin-bottom: 56px; }
  .market-section .market-head h2 { font-size: 36px; line-height: 1.35; }
  .market-metrics { grid-template-columns: minmax(0, 435px); gap: 20px; width: 100%; }
  .market-metrics article,
  .market-metrics article:first-child,
  .market-metrics article:nth-child(2),
  .market-metrics article:last-child {
    width: 100%;
    height: auto;
    min-height: 281px;
    margin-top: 0;
    padding: 58px 46px;
  }
  .market-metrics article:first-child::before,
  .market-metrics article:nth-child(2)::before,
  .market-metrics article:last-child::before {
    inset: 0;
    border-radius: 15px;
  }
}

/* Team and roadmap preserve the visual sequence without coordinate layout. */
.team-stage {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 504px minmax(0, 1fr);
  align-items: stretch;
  justify-content: center;
  column-gap: clamp(24px, 3.9vw, 75px);
  min-height: 560px;
}
.team-stage > img {
  position: relative;
  top: auto;
  right: auto;
  bottom: auto;
  left: auto;
  z-index: 2;
  grid-column: 2;
  align-self: center;
  justify-self: center;
  width: min(450px, 100%);
  height: auto;
  aspect-ratio: 450 / 560;
  margin: 0;
  object-fit: contain;
  transform: none;
}
.team-orbit {
  position: absolute;
  top: 0;
  left: 50%;
  z-index: 1;
  width: 504px;
  height: 560px;
  overflow: visible;
  transform: translateX(-50%);
  pointer-events: none;
}
.team-orbit-line {
  position: absolute;
  top: -230px;
  left: 0;
  width: 504px;
  height: 1107px;
  clip-path: inset(230px 0 317px);
  -webkit-mask-image: linear-gradient(to bottom, transparent 20.8%, #000 29%, #000 63.2%, transparent 71.4%);
  mask-image: linear-gradient(to bottom, transparent 20.8%, #000 29%, #000 63.2%, transparent 71.4%);
}
.team-orbit-dot {
  position: absolute;
  z-index: 1;
  width: 11px;
  height: 11px;
}
.team-orbit-dot.is-1 { top: 155px; left: 6px; }
.team-orbit-dot.is-2 { top: 318px; left: -6px; }
.team-orbit-dot.is-3 { top: 481px; left: 6px; }
.team-orbit-dot.is-4 { top: 155px; right: 6px; }
.team-orbit-dot.is-5 { top: 318px; right: -6px; }
.team-orbit-dot.is-6 { top: 481px; right: 6px; }
.team-copy {
  position: relative;
  isolation: isolate;
  max-width: 1200px;
  margin-bottom: 42px;
  padding-inline: 0;
}
.team-copy::before { content: none; }
.team-title-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: -1;
  width: 624px;
  height: 628px;
  display: block;
  background: var(--title-glow);
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.team-kicker {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 257px;
  height: 35px;
  border-radius: 999px;
  background: rgba(100, 94, 129, .302);
}
.team-kicker .kicker {
  position: relative;
  z-index: 1;
  margin: 0;
  color: transparent;
  background: linear-gradient(90deg, #c3b6ff 0%, #fff 49.4%, #c3b6ff 100%);
  background-clip: text;
  font-size: 13.6px;
  font-weight: 700;
  line-height: 14.3px;
  letter-spacing: .31px;
}
.team-copy h2 {
  max-width: 620px;
  margin: 18px auto 0;
  color: #fff;
  background: none;
  font-size: clamp(36px, 2.2vw, 42px);
  line-height: 1.333;
  letter-spacing: .38px;
  white-space: normal;
}
.team-copy > p:not(.kicker) {
  margin: 16px auto 0;
  color: rgba(255,255,255,.8);
  font-size: 15.4px;
  line-height: 1.85;
  letter-spacing: 0;
}
.team-column {
  position: absolute;
  top: 0;
  z-index: 3;
  display: grid;
  grid-template-rows: repeat(3, 46px);
  align-content: start;
  row-gap: 117px;
  width: max-content;
  padding-top: 138px;
}
.team-column article {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: max-content;
  min-height: 46px;
  padding: 0 20px;
  border: 1px solid #2e2f31;
  border-radius: 999px;
  background: #131316;
}
.team-column.is-left { right: calc(50% + 327px); }
.team-column.is-right { left: calc(50% + 327px); }
.team-column.is-left article { justify-self: end; align-items: flex-end; text-align: end; }
.team-column.is-right article { align-items: flex-start; text-align: start; }
.team-column h3 { position: relative; z-index: 1; }
.team-column h3 { margin: 0; color: #fff; font-size: 15.5px; font-weight: 400; line-height: 1.45; letter-spacing: 0; white-space: nowrap; }

.roadmap-head::before { content: none; }
.roadmap-kicker {
  position: relative;
  display: grid;
  place-items: center;
  width: 144px;
  height: 35px;
  border-radius: 999px;
  background: rgba(100, 94, 129, .302);
}
.roadmap-kicker .kicker {
  position: relative;
  z-index: 1;
  margin: 0;
  background: linear-gradient(90deg, #c3b6ff 0%, #fff 49.365%, #c3b6ff 100%);
  background-clip: text;
  color: transparent;
  font-size: 13.7px;
  font-weight: 700;
  line-height: 14.292px;
  letter-spacing: -.05px;
}
.roadmap-head h2 {
  background: none;
  color: #fff;
  font-size: 45.939px;
  font-weight: 400;
  line-height: 61.252px;
  letter-spacing: .4486px;
}
.roadmap-intro .roadmap-orb {
  -webkit-mask-image: radial-gradient(ellipse 50% 50% at center, #000 42%, rgba(0, 0, 0, .96) 52%, rgba(0, 0, 0, .72) 64%, rgba(0, 0, 0, .4) 76%, rgba(0, 0, 0, .14) 88%, transparent 100%);
  mask-image: radial-gradient(ellipse 50% 50% at center, #000 42%, rgba(0, 0, 0, .96) 52%, rgba(0, 0, 0, .72) 64%, rgba(0, 0, 0, .4) 76%, rgba(0, 0, 0, .14) 88%, transparent 100%);
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
}
.roadmap-line,
.roadmap-current-glow,
.roadmap-current-core,
.roadmap-card-frame,
.roadmap-current-card-glow { display: none; }

@media (min-width: 901px) {
  .roadmap-section { padding-top: 0; }
  .roadmap-section > .shell {
    width: min(1512px, 100%);
    max-width: none;
    container-type: inline-size;
  }
  .roadmap-intro {
    display: grid;
    grid-template-columns: 720px 672px;
    justify-content: space-between;
    align-items: start;
    height: 630px;
    margin: 0;
  }
  .roadmap-intro .roadmap-head {
    box-sizing: border-box;
    width: 672px;
    max-width: none;
    margin-top: 128px;
    margin-right: 0;
    margin-bottom: 0;
    margin-left: max(0px, calc((100cqi - 1200px) / 2));
    padding-inline: 0;
    transform: none;
  }
  .roadmap-intro .roadmap-orb {
    position: static;
    width: 672px;
    object-fit: contain;
    transform: translateX(10px);
  }
  .roadmap-stage {
    width: 1200px;
    height: 901px;
    margin: 0 auto;
  }
  .roadmap-grid {
    top: 0;
    left: 0;
    display: block;
    width: 1200px;
    height: 901px;
    transform: none;
  }
  .roadmap-grid::before { display: none; }
  .roadmap-line {
    position: absolute;
    top: 37.49px;
    left: 420.49px;
    z-index: 0;
    display: block;
    width: 359px;
    height: 693px;
    object-fit: contain;
    pointer-events: none;
  }
  .roadmap-grid article,
  .roadmap-grid article.current {
    position: absolute;
    display: block;
    inset: 0;
  }
  .roadmap-grid article > b,
  .roadmap-grid article:nth-child(n) > b {
    position: absolute;
    left: 468.99px;
    z-index: 2;
    display: grid;
    place-items: center;
    width: 258.003px;
    height: 74.989px;
    min-height: 0;
    padding: 0;
    overflow: visible;
    border: 1px solid #2e2f31;
    border-radius: 17px;
    background: #131316;
    color: #fff;
    font-family: Inter, Arial, sans-serif;
    font-size: 23.2px;
    font-weight: 400;
    line-height: 24.495px;
    letter-spacing: -.14px;
  }
  .roadmap-grid article > div,
  .roadmap-grid article:nth-child(n) > div {
    position: absolute;
    z-index: 1;
    width: 419.982px;
    min-height: 208.998px;
    padding: 42px 48px;
    overflow: visible;
    border: 0;
    background: transparent;
  }
  .roadmap-grid article.current > div {
    border: 0;
    background: transparent;
  }
  .roadmap-card-frame {
    position: absolute;
    inset: 0;
    z-index: 0;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: fill;
    pointer-events: none;
  }
  .roadmap-current-glow,
  .roadmap-current-core,
  .roadmap-current-card-glow {
    position: absolute;
    z-index: 1;
    display: block;
    height: 100%;
    object-fit: fill;
    pointer-events: none;
  }
  .roadmap-current-glow { inset: 0; width: 100%; }
  .roadmap-current-core { top: 0; left: 30px; width: 202px; }
  .roadmap-current-card-glow { top: 0; left: 99.49px; width: 321px; }
  .roadmap-grid article > b > span,
  .roadmap-grid h3,
  .roadmap-grid p { position: relative; z-index: 2; }
  .roadmap-grid h3 {
    margin: 0;
    color: #fff;
    font-size: 17.8px;
    font-weight: 400;
    line-height: 18.371px;
    letter-spacing: 0;
  }
  .roadmap-grid p {
    margin: 10px 0 0;
    color: rgba(255, 255, 255, .5);
    font-size: 12.249px;
    font-weight: 400;
    line-height: 21.436px;
    letter-spacing: .1225px;
  }
  .roadmap-grid article:nth-of-type(1) > b { top: 0; }
  .roadmap-grid article:nth-of-type(2) > b { top: 173px; }
  .roadmap-grid article:nth-of-type(3) > b { top: 345.49px; }
  .roadmap-grid article:nth-of-type(4) > b { top: 519px; }
  .roadmap-grid article:nth-of-type(5) > b { top: 692px; }
  .roadmap-grid article:nth-of-type(1) > div { top: 1px; left: 0; }
  .roadmap-grid article:nth-of-type(2) > div { top: 173px; left: 779px; }
  .roadmap-grid article:nth-of-type(3) > div { top: 346.49px; left: 0; }
  .roadmap-grid article:nth-of-type(4) > div { top: 520px; left: 779px; }
  .roadmap-grid article:nth-of-type(5) > div { top: 692px; left: 0; }
}

@media (max-width: 900px) {
  .roadmap-intro {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-bottom: 44px;
  }
  .roadmap-intro .roadmap-head {
    flex: 1 1 auto;
    max-width: none;
    margin-bottom: 0;
  }
  .roadmap-head h2 {
    font-size: 32px;
    line-height: 1.35;
    letter-spacing: 0;
  }
  .roadmap-intro .roadmap-orb {
    position: static;
    flex: 0 1 auto;
    width: min(100%, 560px);
    height: auto;
    margin: 0 auto;
    object-fit: contain;
  }
}

/* Figma 1:2083. API cover images keep a stable 1.6 ratio. */
.news-section { padding: 100px 0; overflow: visible; }
.news-section > .shell { width: min(1200px, calc(100% - 48px)); }
.news-section .center-head {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  max-width: 715px;
  margin: 0 auto 64px;
  padding: 80px 0 0;
  overflow: hidden;
  text-align: center;
}
.news-section .center-head::before { content: none; }
.news-title-glow {
  position: absolute;
  top: -40px;
  left: 50%;
  z-index: -1;
  display: block;
  width: 624px;
  max-width: none;
  height: 628px;
  background: var(--title-glow);
  transform: translateX(-50%);
  pointer-events: none;
}
.news-kicker {
  position: relative;
  display: grid;
  place-items: center;
  width: 239px;
  height: 35px;
  border-radius: 999px;
  background: rgba(100, 94, 129, .302);
}
.news-kicker .kicker {
  position: relative;
  z-index: 1;
  margin: 0;
  color: transparent;
  background: linear-gradient(90deg, #c3b6ff 0%, #fff 49.365%, #c3b6ff 100%);
  background-clip: text;
  font-size: 13.7px;
  font-weight: 700;
  line-height: 14.292px;
  letter-spacing: .38px;
}
.roles-kicker,
.metrics-kicker,
.business-card > .business-kicker,
.security-card > .security-kicker,
.compliance-kicker,
.team-kicker,
.roadmap-kicker,
.news-kicker {
  box-sizing: border-box;
  width: fit-content;
  min-width: 0;
  max-width: none;
  padding-inline: 20px;
  white-space: nowrap;
}
.news-section .center-head h2 {
  margin: 25px 0 0;
  color: #fff;
  background: none;
  font-size: 43.3px;
  font-weight: 400;
  line-height: 45.939px;
  letter-spacing: .77px;
}
.news-section .center-head > p {
  margin: 30px 0 0;
  color: rgba(255, 255, 255, .3);
  font-size: 15.4px;
  line-height: 14.292px;
  letter-spacing: -.27px;
  white-space: nowrap;
}
.news-grid {
  display: grid;
  grid-template-columns: repeat(var(--news-columns), minmax(0, 382px));
  align-items: stretch;
  justify-content: center;
  gap: 28px;
}
.news-grid article {
  width: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border: 1px solid #2e2f31;
  border-radius: 17px;
  background: #131316;
}
.news-cover {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 8 / 5;
  overflow: hidden;
  background: linear-gradient(135deg, #171621, #2b2850 55%, #7772ff);
}
.news-cover > img {
  display: block;
  width: 100%;
  height: 100%;
  opacity: 1;
  object-fit: cover;
  object-position: center;
  filter: none;
  mix-blend-mode: normal;
  transition: transform .3s ease;
}
.news-cover:hover > img { transform: scale(1.025); }
.news-body { padding: 26px 32px 30px; }
.news-meta { font-size: 14px; line-height: 14.292px; }
.news-meta span { color: #6f6ef6; font-weight: 400; }
.news-body h3 { font-size: 18.371px; font-weight: 400; line-height: 24.495px; letter-spacing: .1837px; }
.news-body p { color: rgba(255, 255, 255, .5); font-size: 12.249px; line-height: 18.374px; letter-spacing: .1225px; }
.news-actions { margin-top: 63px; }
.news-actions .secondary-button {
  min-width: 189px;
  min-height: 43px;
  border-radius: 999px;
  background: linear-gradient(180deg, #fff 0%, #fff 20%, #c9d1f8 100%);
  font-size: 13.6px;
  line-height: 12.243px;
  letter-spacing: -.23px;
}

@media (min-width: 901px) {
  .news-section { min-height: 1162px; padding: 0 0 120px; }
  .news-section > .shell { width: min(1431px, 100%); max-width: none; }
  .news-section .center-head {
    height: 512px;
    margin-bottom: 0;
    padding-top: 278px;
  }
  .news-title-glow { top: 0; }
}

.experiences-section { margin-top: 0; padding-top: 160px; }
.experiences-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  box-sizing: border-box;
  width: 100%;
  max-width: calc(var(--content-width) + (var(--page-padding) * 2));
  margin-inline: auto;
  padding-inline: var(--page-padding);
}
.experiences-grid article { flex: 1 1 320px; min-width: 0; min-height: 0; }
.exp-cover { height: auto; aspect-ratio: 515 / 267; }
.exp-body { min-height: 0; }

.faq-section { padding: 157px 0 32px; }
.faq-layout {
  display: grid;
  grid-template-columns: minmax(0, 332px) minmax(0, 788px);
  align-items: start;
  justify-content: space-between;
  gap: 0 80px;
}
.faq-layout .center-head {
  grid-column: 1 / -1;
  justify-self: center;
  width: 631px;
  max-width: 100%;
  margin: 0 auto 112px;
  padding-inline: 0;
  text-align: center;
}
.faq-layout .center-head .kicker {
  margin: 0;
  color: transparent;
  background: linear-gradient(90deg, #c3b6ff 0%, #fff 49.365%, #c3b6ff 100%);
  background-clip: text;
  font-size: 44.8px;
  font-weight: 700;
  line-height: 45.945px;
  letter-spacing: 4.6px;
}
.faq-layout .center-head h2 {
  margin: 18px 0 0;
  color: #fff;
  background: none;
  font-size: 43.9px;
  font-weight: 400;
  line-height: 45.945px;
  letter-spacing: 1.01px;
}
.faq-logo {
  align-self: start;
  width: 332px;
  max-width: 100%;
  height: 294px;
  margin: 13px 0 0;
  object-fit: contain;
  -webkit-mask-image: var(--faq-logo-mask);
  -webkit-mask-mode: luminance;
  -webkit-mask-position: -361px -13765px;
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-size: 1920px 15691px;
  mask-image: var(--faq-logo-mask);
  mask-mode: luminance;
  mask-position: -361px -13765px;
  mask-repeat: no-repeat;
  mask-size: 1920px 15691px;
}
.faq-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  width: 100%;
  min-width: 0;
}
.faq-grid details {
  box-sizing: border-box;
  min-height: 85px;
  overflow: hidden;
  border: 1px solid #2e2f31;
  border-radius: 17px;
  background: #131316;
}
.faq-grid details[open] {
  min-height: 156px;
  background:
    radial-gradient(ellipse 115% 100% at 28% 0%, rgba(193, 202, 255, .72) 0%, rgba(139, 151, 255, .42) 42%, transparent 74%),
    rgba(100, 94, 129, .102);
}
.faq-grid summary {
  position: relative;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  min-height: 85px;
  padding: 29px 76px 29px 44px;
  font-size: 20.3px;
  font-weight: 400;
  line-height: 21.433px;
  letter-spacing: 0;
}
.faq-grid details[open] summary { min-height: 64px; padding-block: 29px 10px; }
.faq-grid summary > span { min-width: 0; }
.faq-grid .faq-toggle {
  position: absolute;
  top: 50%;
  right: 43px;
  width: 15px;
  height: 15px;
  border-right: 1.5px solid #9d9d9d;
  border-bottom: 1.5px solid #9d9d9d;
  background: transparent;
  transform: translateY(-65%) rotate(45deg);
}
.faq-grid details[open] .faq-toggle { top: 72px; transform: translateY(-35%) rotate(225deg); }
.faq-grid details p {
  box-sizing: content-box;
  width: 547.4px;
  max-width: calc(100% - 88px);
  padding: 0 44px 30px;
  font-size: 12.25px;
  line-height: 24.5px;
  letter-spacing: .12px;
}

footer,
.footer-top { min-height: 0; }
.cta-panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-content: stretch;
  min-height: 470px;
  align-content: center;
  justify-items: center;
  gap: 0;
  padding-block: 0;
  text-align: center;
}
.cta-panel > div:first-child { display: grid; justify-items: center; }
.cta-actions { flex: none; flex-wrap: nowrap; align-items: center; justify-content: center; }
.cta-actions .primary-button,
.cta-actions .secondary-button {
  position: relative;
  flex: none;
  box-sizing: border-box;
  border: 0;
  border-radius: 999px;
  box-shadow: none;
  background-color: transparent;
  font-family: Inter, sans-serif;
  font-weight: 400;
  white-space: nowrap;
}
.cta-actions .primary-button {
  justify-content: center;
  gap: 12px;
  width: max-content;
  min-width: 189px;
  height: 43px;
  min-height: 43px;
  padding: 0 28px;
  font-size: 13.5px;
  line-height: 12.25px;
  background: linear-gradient(180deg, #fff 0%, #fff 20%, #c9d1f8 100%);
}
.cta-actions .secondary-button {
  justify-content: center;
  gap: 15px;
  width: max-content;
  min-width: 297px;
  height: 43px;
  min-height: 43px;
  padding: 0 36px;
  font-size: 13.6px;
  line-height: 12.25px;
  border: 1px solid rgba(248, 245, 250, .05);
  background: rgba(248, 245, 250, .05);
}
.cta-actions .cta-button-icon,
.cta-actions a > span { position: relative; z-index: 1; }
.cta-actions .cta-button-icon { flex: 0 0 auto; margin: 0; object-fit: contain; }

.footer-top {
  display: flex;
  flex-wrap: wrap;
  gap: 40px 0;
}
.footer-top > div:first-child { flex: 2 1 320px; padding-inline-end: 44px; }
.footer-directory { flex: 1 1 220px; padding: 16px 40px; }
.footer-disclaimer { flex: 2 1 360px; padding: 16px 0 0 40px; }
.app-downloads { flex-wrap: wrap; }
.app-downloads a,
.app-downloads a:first-child,
.app-downloads a:last-child {
  flex: 1 1 170px;
  width: auto;
  min-width: 0;
  padding-inline: 16px;
  text-align: center;
}

/* Figma 1:1778: the exported frames are decorative layers, not card content. */
.capital-cards article,
.principle {
  position: relative;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  overflow: hidden;
  border: 0;
  border-radius: 17px;
  background: transparent;
  box-shadow: none;
}
.capital-cards article {
  min-height: 116px;
  padding: 24px 16px 24px 114px;
}
.capital-card-frame,
.principle-frame {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: block;
  width: 100%;
  max-width: none;
  height: 100%;
  object-fit: fill;
  pointer-events: none;
}
.capital-card-icon,
.principle-icon {
  position: absolute;
  top: 50%;
  left: 47px;
  z-index: 1;
  display: block;
  width: 40px;
  height: 40px;
  transform: translateY(-50%);
}
.capital-card-icon-frame,
.principle-icon-frame {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}
.capital-card-icon-glyph,
.principle-icon-glyph {
  position: absolute;
  top: 50%;
  left: 50%;
  display: block;
  width: 22px;
  height: 22px;
  object-fit: contain;
  transform: translate(-50%, -50%);
}
.capital-card-icon-glyph.is-short {
  width: 26px;
  height: 26px;
}
.capital-card-icon-glyph.is-long {
  width: 19px;
  height: 19px;
}
.capital-card-copy,
.principle-copy {
  position: relative;
  z-index: 1;
  min-width: 0;
}
.capital-cards .capital-card-copy h3,
.principle-copy strong {
  display: block;
  margin: 0;
  color: #fff;
  font-size: 18.2px;
  font-weight: 400;
  line-height: 18.37px;
  letter-spacing: 0;
}
.capital-cards .capital-card-copy p,
.principle-copy p {
  margin: 10px 0 0;
  color: rgba(255, 255, 255, .5);
  font-size: 12.25px;
  font-weight: 400;
  line-height: 18.37px;
  letter-spacing: .12px;
}
.principle {
  width: 100%;
  min-height: 116px;
  margin-top: 26px;
  padding: 24px 28px 24px 113px;
}
@media (max-width: 1320px) {
  .site { --page-padding: 32px; }
  .site-header { top: 18px; }
  .hero { padding: 0; }
  .hero > .hero-scene > .scene-card { display: none; }
  .hero-foot { margin-top: 28px; padding-top: 0; }
  .role-card-glows { display: none; }
}

@media (max-width: 1360px) {
  .team-stage {
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .team-orbit { display: none; }
  .team-stage > img { order: -1; width: min(100%, 450px); }
  .team-column { position: relative; inset: auto; display: flex; flex: 1 1 auto; flex-flow: row wrap; gap: 16px; width: 100%; padding-top: 0; }
  .team-column article { flex: 0 0 auto; max-width: 100%; text-align: start; }
}

@media (max-width: 900px) {
  .site { --page-padding: 24px; }
  .center-head,
  .metrics-section .metrics-head,
  .roles-head,
  .compliance-head,
  .market-head,
  .team-copy,
  .roadmap-head,
  .experiences-section .center-head,
  .faq-layout .center-head { padding-inline: 0; }
  .faq-section { padding: 100px 0 64px; }
  .faq-layout { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .faq-layout .center-head { grid-column: 1; margin-bottom: 64px; }
  .faq-logo {
    justify-self: center;
    width: min(220px, 100%);
    height: auto;
    margin: 0 auto 48px;
  }
  .hero-foot { margin-top: 24px; padding-top: 0; }
  .how-columns,
  .roadmap-intro { flex-direction: column; }
  .team-copy h2 { white-space: normal; }
  .how-columns { gap: 48px; }
  .how-columns > div {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 40px 48px;
  }
  .capital-copy,
  .capital-showcase > img { flex-basis: 100%; }
  .business-card::before { inset: -140px -80px -100px; }
  .business-card > h2 { margin-bottom: 36px; }
  .business-content { grid-template-columns: minmax(0, 674px); gap: 28px; }
  .business-visual { margin-inline: auto; }
  .business-copy { width: min(100%, 644px); margin-inline: auto; }
  .security-card { min-height: 0; padding-top: 190px; }
  .security-title-glow { width: 520px; height: 523px; }
  .security-card > h2 { width: min(100%, 760px); font-size: 40px; line-height: 1.35; }
  .security-card > p:not(.kicker) { padding-inline: 24px; }
  .security-card ul { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 70px; }
  .spotlight { grid-template-columns: 1fr; }
  .spotlight > div:first-child,
  .spotlight-orb,
  .spotlight aside {
    grid-column: 1;
    grid-row: auto;
  }
  .spotlight aside { grid-template-columns: 1fr; }
  .spotlight .boundary-head { flex-wrap: wrap; }
  .boundary-card { min-height: 106px; padding-left: 88px; }
  .boundary-icon { left: 28px; }
  .metric-side { padding-block: 0; }
  .roadmap-intro { gap: 24px; margin-bottom: 44px; }
  .roadmap-intro .roadmap-head,
  .roadmap-intro .roadmap-orb { flex-basis: auto; }
  .roadmap-intro .roadmap-orb { margin-inline: auto; }
  .roadmap-grid article,
  .roadmap-grid article:nth-child(even) { flex-direction: row; }
  .footer-top > div:first-child,
  .footer-disclaimer { padding-inline: 0; }
}

@media (max-width: 760px) {
  .site { --page-padding: 20px; }
  .page-highlight { opacity: .62; }
  .page-highlight.is-left { width: min(58vw, 360px); }
  .page-highlight.is-right { width: min(57vw, 354px); }
  .nav-row,
  .site.is-nav-compact .nav-row { padding-inline: 16px; }
  .site.is-nav-compact .language-control { width: min(112px, 34vw); }
  .hero { padding: 0; }
  .hero-copy { top: 88px; }
  .hero-foot { margin-top: 24px; padding-top: 0; }
  .how-columns > div { grid-template-columns: 1fr; gap: 24px; }
  .how-columns article { min-height: 0; padding-block: 18px; }
  .hero-button-row { width: 100%; }
  .hero-button-row .primary-button,
  .hero-button-row .secondary-button {
    flex: 0 0 auto;
    width: 100%;
  }
  .legal-ribbon,
  .synergy { align-items: stretch; }
  .legal-ribbon { gap: 20px; padding: 20px; }
  .legal-facts {
    flex: 0 1 auto;
    flex-direction: column;
    align-content: flex-start;
    align-items: flex-start;
    gap: 10px;
  }
  .certificate { align-self: flex-start; }
  .synergy { flex-wrap: wrap; padding: 20px; }
  .synergy-copy { flex-basis: calc(100% - 68px); }
  .model-pill { margin-inline-start: 68px; }
  .primary-metrics article { flex-basis: 100%; text-align: center; }
  .metrics-map { display: flex; flex-direction: column; margin-top: 48px; }
  .metric-center,
  .metric-side { display: flex; }
  .metric-center {
    order: 1;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }
  .metric-center > article { width: 100%; }
  .metric-side { flex: 1 1 auto; flex-flow: row wrap; gap: 18px; padding: 0; }
  .metric-side-left > article,
  .metric-side-right > article {
    position: static;
    inset: auto;
    width: auto;
    transform: none;
  }
  .metric-side-left { order: 2; }
  .metric-side-right { order: 3; }
  .metric-side article {
    flex: 1 1 220px;
    padding: 18px;
    border: 1px solid #2e2f31;
    background: #131316;
    text-align: start;
  }
  .metric-center article { margin-bottom: 24px; }
  .network-stage { width: min(100%, 520px); }
  .capital-showcase,
  .business-content { gap: 24px; }
  .business-card > .business-kicker { width: min(257px, 100%); }
  .business-card > h2 { margin: 24px auto 30px; font-size: 32px; line-height: 1.34; }
  .business-copy p { font-size: 14px; line-height: 1.85; }
  .business-copy a { gap: 12px; margin-top: 28px; padding-top: 22px; font-size: 14px; }
  .business-link-arrow { flex-basis: 34px; width: 34px; height: 34px; }
  .business-link-arrow svg { width: 16px; height: 16px; }
  .security-card { padding-top: 130px; }
  .security-title-glow { width: 420px; height: 423px; }
  .security-card > .security-kicker { width: min(291px, 100%); }
  .security-card > h2 { margin-top: 22px; font-size: 32px; line-height: 1.35; }
  .security-card > p:not(.kicker) { margin-top: 20px; padding-inline: 0; font-size: 14px; line-height: 1.8; }
  .security-card ul { grid-template-columns: 1fr; gap: 20px; margin-top: 52px; }
  .security-card li { min-height: 100px; padding: 22px 20px 22px 28px; gap: 20px; }
  .security-label { font-size: 16px; line-height: 1.5; }
  .capital-cards article,
  .business-visual,
  .business-copy { flex-basis: 100%; }
  .capital-cards article,
  .principle { padding: 22px 20px 22px 84px; }
  .capital-card-icon,
  .principle-icon { left: 24px; }
  .security-card li,
  .compliance-grid article,
  .market-metrics article,
  .market-metrics article:first-child,
  .market-metrics article:last-child { flex-basis: 100%; }
  .team-stage {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px 12px;
    width: 100%;
    min-height: 0;
  }
  .team-copy h2 {
    max-width: 100%;
    font-size: 32px;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .team-copy > p:not(.kicker) {
    max-width: 100%;
    font-size: 14px;
    overflow-wrap: anywhere;
  }
  .team-stage > img {
    grid-column: 1 / -1;
    grid-row: 1;
    width: min(100%, 360px);
    margin-inline: auto;
  }
  .team-column {
    position: static;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: repeat(3, minmax(72px, auto));
    gap: 12px;
    width: 100%;
    min-width: 0;
    padding: 0;
  }
  .team-column.is-left { grid-column: 1; grid-row: 2; }
  .team-column.is-right { grid-column: 2; grid-row: 2; }
  .team-column article,
  .team-column.is-left article,
  .team-column.is-right article {
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 72px;
    padding: 12px 10px;
    border: 1px solid #2e2f31;
    background: #131316;
    border-radius: 12px;
    text-align: center;
  }
  .team-column h3 {
    max-width: 100%;
    font-size: 13px;
    line-height: 1.45;
    white-space: normal;
    overflow-wrap: anywhere;
  }
  .roadmap-grid article,
  .roadmap-grid article:nth-child(even) { flex-direction: column; }
  .roadmap-grid article > b,
  .roadmap-grid article:nth-child(n) > b { flex-basis: auto; width: 100%; }
  .news-section,
  .experiences-section { padding-top: 100px; }
  .news-section .center-head {
    margin-bottom: 48px;
    padding-top: 36px;
  }
  .news-title-glow {
    top: -80px;
    width: 420px;
    height: 423px;
  }
  .news-section .center-head h2 {
    font-size: 32px;
    line-height: 1.35;
    letter-spacing: 0;
  }
  .news-section .center-head > p {
    margin-top: 20px;
    font-size: 14px;
    line-height: 1.7;
    letter-spacing: 0;
    white-space: normal;
  }
  .news-grid { grid-template-columns: 1fr; }
  .news-grid article,
  .experiences-grid article { min-height: 0; flex-basis: 100%; }
  .faq-layout .center-head { margin-bottom: 48px; }
  .faq-layout .center-head .kicker,
  .faq-layout .center-head h2 {
    font-size: 32px;
    line-height: 1.35;
    letter-spacing: 0;
  }
  .faq-grid summary {
    min-height: 72px;
    padding: 22px 58px 22px 22px;
    font-size: 17px;
    line-height: 1.35;
  }
  .faq-grid details[open] summary { min-height: 58px; padding-bottom: 10px; }
  .faq-grid summary > img { right: 22px; }
  .faq-grid details p { padding: 0 22px 24px; }
  .cta-panel { padding-block: 48px; }
  .cta-actions { justify-content: stretch; }
  .cta-actions .primary-button,
  .cta-actions .secondary-button { flex-basis: 100%; }
  .footer-directory { padding: 34px 0; }
}

/* Gradient text must be clipped on the element that owns the glyphs.
   Parent color:transparent plus a child span hides the label in Firefox. */
.roles-kicker > span,
.metrics-kicker > span,
.business-kicker > span,
.security-kicker > span {
  color: #efeaff;
  background-image: linear-gradient(90deg, #c3b6ff 0%, #fff 49.4%, #c3b6ff 100%);
  -webkit-background-clip: text;
  background-clip: text;
}
.compliance-kicker .kicker,
.team-kicker .kicker,
.roadmap-kicker .kicker,
.news-kicker .kicker,
.faq-layout .center-head .kicker,
.primary-metrics b,
.market-metrics b {
  -webkit-background-clip: text;
  background-clip: text;
}
@supports ((-webkit-background-clip: text) or (background-clip: text)) {
  .roles-kicker > span,
  .metrics-kicker > span,
  .business-kicker > span,
  .security-kicker > span,
  .compliance-kicker .kicker,
  .team-kicker .kicker,
  .roadmap-kicker .kicker,
  .news-kicker .kicker,
  .faq-layout .center-head .kicker,
  .primary-metrics b,
  .market-metrics b {
    -webkit-text-fill-color: transparent;
    color: transparent;
  }
}

@media (max-width: 1040px) {
  .hero > .hero-scene > .scene-card { display: none; }
  .hero-copy {
    top: auto;
    right: auto;
    left: auto;
    width: min(1200px, calc(100% - 48px));
    margin: 0 auto;
    transform: none;
  }
  .cta-section > .hero-scene { display: contents; }
  .cta-section > .hero-scene > .scene-card { display: none; }
  .cta-section .hero-scene-image { display: block; width: 100%; height: auto; }
}

.site :is(h1, h2, h3),
.site :is(h1, h2, h3) :is(em, span, a) {
  background: none;
  color: #ffffff;
  -webkit-text-fill-color: currentColor;
}

.business-card > h2 {
  justify-self: center;
  width: fit-content;
  max-width: min(1000px, 100%);
  background: none;
  color: #ffffff;
}
.business-card > h2 > span {
  position: relative;
  z-index: 1;
  display: inline-block;
  background: none;
  color: #ffffff;
  -webkit-text-fill-color: currentColor;
}

.roles-title-glow,
.metrics-title-glow,
.team-title-glow,
.how-section > .shell > .center-head::before,
.compliance-head::before,
.market-head::before,
.experiences-section .center-head::before,
.faq-section .center-head::before,
.faq-layout .center-head::before,
.business-card > h2::before {
  transform: translate(-50%, -50%) scale(0.4);
  transform-origin: center;
}
.compliance-title-glow,
.security-title-glow,
.news-title-glow {
  transform: translateX(-50%) scale(0.4);
  transform-origin: center;
}

/* Contact band uses the same scene frame as the first screen. */
.cta-section {
  min-height: 0;
  padding: 0;
  background-image: none;
}
.cta-section > .hero-scene > .cta-panel {
  position: absolute;
  top: 50%;
  right: 0;
  left: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  align-content: start;
  justify-items: center;
  min-height: 0;
  text-align: center;
  transform: translateY(-50%);
}
.cta-section h2 {
  max-width: 1000px;
  margin: 32px auto 0;
  font-size: 48px;
  font-weight: 400;
  line-height: 1.25;
  letter-spacing: 0;
}
.cta-section p:not(.kicker) {
  max-width: 890px;
  margin: 26px auto 0;
  color: rgba(255, 255, 255, .52);
  font-size: 15px;
  line-height: 2;
}
.cta-actions { gap: 27px; margin-top: 30px; }
.cta-actions .primary-button,
.cta-actions .secondary-button {
  height: auto;
  min-height: 40px;
  padding-inline: 30px;
}
.cta-actions .primary-button { color: #0a0a0a; }
.cta-actions .secondary-button { color: #fff; }

@media (min-width: 1041px) {
  .hero h1,
  .cta-section h2 { font-size: 62px; }
}

@media (max-width: 1040px) {
  .cta-section > .hero-scene > .cta-panel {
    position: relative;
    top: auto;
    right: auto;
    left: auto;
    width: min(1200px, calc(100% - 48px));
    margin: 32px auto 0;
    transform: none;
  }
}

/* Supporting copy uses one neutral tone across all homepage sections. */
.roles-section p:not(.kicker),
.metrics-section p:not(.kicker),
.how-section p:not(.kicker),
.business-copy p,
.security-card > p:not(.kicker),
.compliance-section .compliance-head > .section-lead,
.market-section .market-head > p:not(.kicker),
.market-metrics article:nth-child(n) p,
.team-copy > p:not(.kicker),
.roadmap-grid p,
.news-section .center-head > p:not(.kicker),
.news-body p,
.primary-metrics h3,
.metric-side h3,
.metric-center h3,
.metric-center article h3 {
  color: #9d9d9e;
}

.security-card > p:not(.kicker) { opacity: 1; }
.roadmap-grid article.current p { color: #fff; }

/* Keep every section-title glow on the same vertical anchor as the metrics heading. */
.site { --section-title-glow-y: 37px; }

.roles-title-glow,
.metrics-title-glow,
.team-title-glow,
.business-title-glow,
.how-section > .shell > .center-head::before,
.market-head::before,
.experiences-section .center-head::before,
.faq-section .center-head::before,
.faq-layout .center-head::before {
  top: var(--section-title-glow-y);
  left: 50%;
  width: 624px;
  height: 628px;
  background: var(--title-glow);
  transform: translate(-50%, -50%) scale(.4);
  transform-origin: center;
}

.business-title-glow {
  position: absolute;
  z-index: -1;
  display: block;
  pointer-events: none;
}
.business-card > h2::before { content: none; }

.security-title-glow,
.compliance-title-glow,
.news-title-glow {
  transform: translate(-50%, -50%) scale(.4);
  transform-origin: center;
}
.security-title-glow { top: calc(139px + var(--section-title-glow-y)); }
.compliance-title-glow { top: calc(139px + var(--section-title-glow-y)); }
.news-title-glow { top: calc(80px + var(--section-title-glow-y)); }

@media (min-width: 901px) {
  .news-title-glow { top: calc(278px + var(--section-title-glow-y)); }
}

@media (max-width: 1100px) {
  .compliance-title-glow { top: calc(110px + var(--section-title-glow-y)); }
}

@media (max-width: 900px) {
  .security-title-glow { top: calc(190px + var(--section-title-glow-y)); }
}

@media (max-width: 760px) {
  .security-title-glow { top: calc(130px + var(--section-title-glow-y)); }
  .compliance-title-glow { top: calc(80px + var(--section-title-glow-y)); }
  .news-title-glow { top: calc(36px + var(--section-title-glow-y)); }
}
</style>
