<script setup>
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import NewsHeader from '@/components/NewsHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { pageLabel, pagePath, newsDetailPath, withUiLocale } from '@/seo/site'
import { listNews, newsCategoryKeys } from '@/data/news'

const { t, locale } = useI18n()
const route = useRoute()
const activeCategory = ref('')
const loading = ref(true)
const allArticles = ref([])

function refresh() {
  loading.value = true
  try {
    allArticles.value = listNews({ locale: locale.value })
  } finally {
    loading.value = false
  }
}

watch(locale, refresh, { immediate: true })

const articles = computed(() => {
  const category = activeCategory.value
  if (!category) return allArticles.value
  return allArticles.value.filter((item) => item.category === category)
})

const categories = computed(() =>
  newsCategoryKeys
    .map((key) => ({
      key,
      label: t(`official.news.category.${key}`),
      count: allArticles.value.filter((item) => item.category === key).length,
    }))
    .filter((item) => item.count > 0),
)

function coverStyle(item) {
  if (item.coverUrl) {
    return {
      backgroundImage: `url(${item.coverUrl})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }
  }
  return undefined
}

function formatDate(value) {
  if (!value) return ''
  try {
    return new Intl.DateTimeFormat(locale.value || 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(`${value}T00:00:00Z`))
  } catch {
    return value
  }
}

function formatNumber(value) {
  return Number(value || 0).toLocaleString(locale.value || 'en-US')
}

function pageHref(page) {
  return withUiLocale(pagePath(page, route.meta.locale), locale.value)
}

function newsHref(slug) {
  return withUiLocale(newsDetailPath(slug, route.meta.locale), locale.value)
}
</script>

<template>
  <div class="news-page" :class="{ 'is-zh': locale === 'zh-CN' }">
    <NewsHeader variant="dark" />

    <main>
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a :href="pageHref('home')">Bridyra</a>
        <span>/</span>
        <span>{{ pageLabel('news', locale) }}</span>
      </nav>

      <section class="hero">
        <p class="eyebrow">{{ t('official.news.kicker') }}</p>
        <h1>{{ t('official.news.title') }}</h1>
        <p class="lead">{{ t('official.news.description') }}</p>
      </section>

      <div v-if="categories.length" class="filters" role="tablist" :aria-label="t('official.news.categories')">
        <button type="button" class="chip" :class="{ active: !activeCategory }" @click="activeCategory = ''">
          {{ t('official.news.all') }}
        </button>
        <button
          v-for="item in categories"
          :key="item.key"
          type="button"
          class="chip"
          :class="{ active: activeCategory === item.key }"
          @click="activeCategory = item.key"
        >
          {{ item.label }}
        </button>
      </div>

      <div v-if="loading" class="empty">{{ t('official.news.empty') }}</div>
      <div v-else-if="articles.length" class="grid">
        <article v-for="item in articles" :key="item.id" class="card">
          <RouterLink
            class="cover"
            :class="item.coverUrl ? 'has-image' : `tone-${item.cover % 6}`"
            :style="coverStyle(item)"
            :to="newsHref(item.slug)"
            :aria-label="item.title"
          />
          <div class="body">
            <div class="meta">
              <span class="tag">{{ t(`official.news.category.${item.category}`) }}</span>
              <time v-if="item.publishedAt" :datetime="item.publishedAt">{{ formatDate(item.publishedAt) }}</time>
            </div>
            <h2>
              <RouterLink :to="newsHref(item.slug)">{{ item.title }}</RouterLink>
            </h2>
            <p>{{ item.summary }}</p>
            <div class="foot">
              <span v-if="item.showViews">{{ t('official.news.views') }} {{ formatNumber(item.views) }}</span>
              <span v-if="item.showHeat">{{ t('official.news.heat') }} {{ formatNumber(item.heat) }}</span>
              <RouterLink class="more" :to="newsHref(item.slug)">{{ t('official.news.readMore') }}</RouterLink>
            </div>
          </div>
        </article>
      </div>
      <div v-else class="empty">{{ t('official.news.empty') }}</div>
    </main>

    <SiteFooter show-scene />
  </div>
</template>

<style scoped lang="scss">
.news-page {
  --ink: #0f172a;
  --muted: #475569;
  --line: #e2e8f0;
  --brand: #4f46e5;
  --brand-2: #22d3ee;
  min-height: 100vh;
  background: #fff;
  color: var(--ink);
  font-family: Inter, "Noto Sans SC", "Plus Jakarta Sans", "Segoe UI", sans-serif;
}
main, footer {
  width: min(1184px, calc(100% - 40px));
  margin: 0 auto;
}
footer a, .more, .breadcrumbs a, h2 a {
  color: inherit;
  text-decoration: none;
}
footer a, .more { color: #4f46e5; }
.breadcrumbs {
  display: flex;
  gap: 8px;
  align-items: center;
  margin: 28px 0 18px;
  font-size: 14px;
  color: var(--muted);
}
.hero { margin-bottom: 28px; max-width: 720px; }
.eyebrow {
  margin: 0 0 10px;
  color: #6366f1;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
h1 {
  margin: 0 0 12px;
  font-size: clamp(32px, 4vw, 44px);
  line-height: 1.15;
  letter-spacing: -0.03em;
}
.lead { margin: 0; color: var(--muted); font-size: 17px; line-height: 1.7; }
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 28px;
}
.chip {
  border: 1px solid var(--line);
  background: #fff;
  color: var(--muted);
  border-radius: 999px;
  padding: 8px 14px;
  cursor: pointer;
  font-size: 14px;
}
.chip.active, .chip:hover {
  border-color: #c7d2fe;
  background: #eef2ff;
  color: #3730a3;
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  padding-bottom: 64px;
}
.card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
  transition: transform .18s ease, box-shadow .18s ease;
}
.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 40px rgba(79, 70, 229, 0.1);
}
.cover {
  display: block;
  aspect-ratio: 8 / 5;
  background:
    radial-gradient(circle at 20% 20%, rgba(255,255,255,.35), transparent 40%),
    linear-gradient(135deg, #4f46e5, #6366f1 45%, #22d3ee);
}
.cover.has-image { background-color: #e2e8f0; }
.cover.tone-1 { background: linear-gradient(135deg, #312e81, #4f46e5 50%, #67e8f9); }
.cover.tone-2 { background: linear-gradient(135deg, #1e3a8a, #6366f1 40%, #a5b4fc); }
.cover.tone-3 { background: linear-gradient(135deg, #0f172a, #4338ca 55%, #22d3ee); }
.cover.tone-4 { background: linear-gradient(135deg, #312e81, #818cf8 50%, #bae6fd); }
.cover.tone-5 { background: linear-gradient(135deg, #1e293b, #4f46e5 48%, #67e8f9); }
.body { display: flex; flex-direction: column; gap: 10px; padding: 18px 18px 16px; flex: 1; }
.meta {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: center;
  color: var(--muted);
  font-size: 12px;
}
.tag {
  display: inline-flex;
  padding: 3px 8px;
  border-radius: 999px;
  background: #eef2ff;
  color: #3730a3;
  font-weight: 600;
}
h2 {
  margin: 0;
  font-size: 20px;
  line-height: 1.35;
  letter-spacing: -0.02em;
}
h2 a:hover { color: #4f46e5; }
.body > p {
  margin: 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.65;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}
.foot {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 14px;
  align-items: center;
  margin-top: 4px;
  padding-top: 12px;
  border-top: 1px solid #f1f5f9;
  color: var(--muted);
  font-size: 12px;
}
.more { margin-left: auto; font-weight: 600; }
.empty {
  padding: 72px 20px;
  text-align: center;
  color: var(--muted);
  border: 1px dashed var(--line);
  border-radius: 16px;
  margin-bottom: 64px;
}
footer {
  padding: 28px 0 40px;
  border-top: 1px solid var(--line);
  color: #53627a;
  font-size: 14px;
}
footer nav { display: flex; flex-wrap: wrap; gap: 16px; margin-bottom: 12px; }
@media (max-width: 960px) {
  .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 640px) {
  .grid { grid-template-columns: 1fr; }
  h1 { font-size: 30px; }
}

/* News index follows the dark visual system used by the Figma drill-down pages. */
.news-page {
  --ink: #fff;
  --muted: #a5a5a5;
  --line: rgba(255, 255, 255, .16);
  --brand: #7370f7;
  --brand-2: #a9a7ff;
  min-height: 100vh;
  overflow: hidden;
  background:
    radial-gradient(circle at -5% 2%, rgba(79, 70, 229, .24), transparent 22rem),
    radial-gradient(circle at 102% 26%, rgba(75, 73, 198, .2), transparent 24rem),
    #0a0a0a;
  color: var(--ink);
  font-family: Inter, "Noto Sans SC", "Plus Jakarta Sans", "Segoe UI", sans-serif;
}
.news-page :deep(.news-header) {
  position: relative;
  z-index: 2;
  width: min(1200px, calc(100% - 48px));
  min-height: 155px;
  margin: 0 auto;
  padding: 0;
  border-bottom-color: rgba(255, 255, 255, .18);
}
.news-page :deep(.news-header .brand img) {
  width: 156px;
  height: 39px;
  object-fit: contain;
}
.news-page :deep(.language-select) { color: #fff; }
.news-page main {
  position: relative;
  z-index: 1;
  width: min(1200px, calc(100% - 48px));
  margin: 0 auto;
}
.news-page a { color: inherit; }
.news-page .breadcrumbs {
  gap: 18px;
  min-height: 84px;
  margin: 0;
  color: rgba(255, 255, 255, .54);
  font-size: 14px;
  line-height: 24px;
}
.news-page .breadcrumbs a:first-child { color: var(--brand); font-weight: 600; }
.news-page .hero {
  max-width: 900px;
  margin: 76px auto 54px;
  text-align: center;
}
.news-page .eyebrow {
  margin: 0 0 20px;
  color: var(--brand-2);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0;
  text-transform: none;
}
.news-page h1 {
  margin: 0;
  color: #fff;
  font-size: clamp(40px, 4.1vw, 58px);
  font-weight: 400;
  line-height: 1.22;
  letter-spacing: 0;
}
.news-page .lead {
  max-width: 760px;
  margin: 24px auto 0;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.75;
}
.news-page .filters {
  justify-content: center;
  gap: 0;
  margin: 0 0 48px;
  border-bottom: 1px solid var(--line);
}
.news-page .chip {
  position: relative;
  min-height: 48px;
  padding: 10px 20px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: rgba(255, 255, 255, .5);
  font-size: 14px;
}
.news-page .chip::after {
  position: absolute;
  right: 16px;
  bottom: -1px;
  left: 16px;
  height: 2px;
  background: transparent;
  content: '';
}
.news-page .chip.active,
.news-page .chip:hover {
  border-color: transparent;
  background: transparent;
  color: #fff;
}
.news-page .chip.active::after { background: var(--brand); }
.news-page .grid {
  gap: 24px;
  padding-bottom: 0;
}
.news-page .card {
  overflow: hidden;
  border-color: var(--line);
  border-radius: 18px;
  background: #111113;
  box-shadow: none;
  transition: border-color .2s ease, transform .2s ease;
}
.news-page .card:hover {
  border-color: rgba(115, 112, 247, .72);
  box-shadow: none;
  transform: translateY(-3px);
}
.news-page .cover { aspect-ratio: 8 / 5; }
.news-page .body {
  gap: 14px;
  padding: 22px 22px 20px;
}
.news-page .meta {
  color: rgba(255, 255, 255, .42);
  font-size: 12px;
}
.news-page .tag {
  padding: 0;
  border-radius: 0;
  background: transparent;
  color: var(--brand-2);
  font-weight: 500;
}
.news-page h2 {
  color: #fff;
  font-size: 21px;
  font-weight: 400;
  line-height: 1.45;
  letter-spacing: 0;
}
.news-page h2 a:hover { color: var(--brand-2); }
.news-page .body > p {
  color: rgba(255, 255, 255, .54);
  font-size: 14px;
  line-height: 1.75;
}
.news-page .foot {
  gap: 10px 16px;
  margin-top: 8px;
  padding-top: 16px;
  border-top-color: rgba(255, 255, 255, .1);
  color: rgba(255, 255, 255, .42);
}
.news-page .more { color: var(--brand); font-weight: 500; }
.news-page .empty {
  margin-bottom: 112px;
  padding: 88px 20px;
  border: 1px solid var(--line);
  border-radius: 0;
  color: var(--muted);
}

@media (max-width: 800px) {
  .news-page :deep(.news-header) { min-height: 112px; }
  .news-page .breadcrumbs { min-height: 72px; gap: 10px; font-size: 12px; }
  .news-page .hero { margin: 48px auto 40px; text-align: left; }
  .news-page .lead { margin-inline: 0; }
  .news-page .filters {
    flex-wrap: nowrap;
    justify-content: flex-start;
    margin-bottom: 36px;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: thin;
  }
  .news-page .chip { flex: 0 0 auto; }
  .news-page .grid { grid-template-columns: 1fr; padding-bottom: 144px; }
}

@media (max-width: 520px) {
  .news-page :deep(.news-header),
  .news-page main { width: min(100% - 32px, 1200px); }
  .news-page :deep(.news-header .brand img) { width: 132px; height: auto; }
  .news-page h1 { font-size: 32px; }
  .news-page .hero { margin-top: 40px; }
  .news-page .chip { padding-inline: 16px; }
}
</style>
