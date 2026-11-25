<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import NewsHeader from '@/components/NewsHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { pageLabel, pagePath, newsDetailPath, withUiLocale } from '@/seo/site'
import { getNewsBySlug, relatedNews } from '@/data/news'

const route = useRoute()
const router = useRouter()
const { t, locale } = useI18n()

const loading = ref(true)
const article = ref(null)
const related = ref([])

function applyDocumentTitle(next) {
  if (typeof document === 'undefined') return
  const language = locale.value === 'zh-CN' ? 'zh-CN' : 'en-US'
  const label = next?.title || pageLabel('notFound', language)
  document.title = `${label} | Bridyra`
}

function refresh() {
  loading.value = true
  try {
    const slug = route.params.slug
    article.value = getNewsBySlug(slug, locale.value)
    if (typeof window !== 'undefined' && article.value && String(slug) !== article.value.slug) {
      router.replace({
        path: newsDetailPath(article.value.slug, route.meta.locale),
        query: route.query,
        hash: route.hash,
      })
    }
    related.value = article.value
      ? relatedNews(article.value.slug, locale.value, 3)
      : []
    applyDocumentTitle(article.value)
  } finally {
    loading.value = false
  }
}

watch([locale, () => route.params.slug], refresh, { immediate: true })

function coverStyle(item) {
  if (!item?.coverUrl) return undefined
  return {
    backgroundImage: `url(${item.coverUrl})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }
}

function formatDate(value) {
  if (!value) return ''
  try {
    return new Intl.DateTimeFormat(locale.value || 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(`${value}T00:00:00Z`))
  } catch {
    return value
  }
}

function formatCardDate(value) {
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
  <div class="news-detail" :class="{ 'is-zh': locale === 'zh-CN' }">
    <NewsHeader variant="dark" :slug="article?.slug || String(route.params.slug || '')"
      :notice-id="article?.noticesId || ''" />

    <main v-if="loading" class="missing">
      <p>{{ t('official.news.empty') }}</p>
    </main>

    <main v-else-if="article">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a :href="pageHref('home')">Bridyra</a>
        <span>/</span>
        <a :href="pageHref('news')">{{ pageLabel('news', locale) }}</a>
        <span>/</span>
        <span>{{ article.title }}</span>
      </nav>

      <article class="article">
        <header class="article-head">
          <h1>{{ article.title }}</h1>
          <div class="meta">
            <span class="tag">{{ t(`official.news.category.${article.category}`) }}</span>
            <time v-if="article.publishedAt" :datetime="article.publishedAt">{{ formatDate(article.publishedAt) }}</time>
            <span>{{ article.author }}</span>
          </div>
          <div v-if="article.showViews || article.showHeat" class="stats">
            <span v-if="article.showViews">{{ t('official.news.views') }} {{ formatNumber(article.views) }}</span>
            <span v-if="article.showHeat" class="heat">{{ t('official.news.heat') }} {{ formatNumber(article.heat) }}</span>
          </div>
        </header>
        <div
          v-if="article.coverUrl"
          class="cover has-image"
          :style="coverStyle(article)"
          aria-hidden="true"
        />
        <div v-if="article.bodyHtml" class="content rich" v-html="article.bodyHtml" />
        <div v-else class="content">
          <p v-for="(paragraph, index) in article.body" :key="index">{{ paragraph }}</p>
        </div>
      </article>

      <section v-if="related.length" class="related">
        <div class="related-head">
          <h2>{{ t('official.news.related') }}</h2>
          <a :href="pageHref('news')">{{ t('official.news.viewAll') }}</a>
        </div>
        <div class="related-grid">
          <article
            v-for="item in related"
            :key="item.id"
            class="related-card"
          >
            <RouterLink
              class="mini-cover"
              :class="item.coverUrl ? 'has-image' : `tone-${item.cover % 6}`"
              :style="coverStyle(item)"
              :to="newsHref(item.slug)"
              :aria-label="item.title"
            />
            <div class="related-body">
              <div class="related-meta">
                <span>{{ t(`official.news.category.${item.category}`) }}</span>
                <time v-if="item.publishedAt" :datetime="item.publishedAt">{{ formatCardDate(item.publishedAt) }}</time>
              </div>
              <h3>
                <RouterLink :to="newsHref(item.slug)">{{ item.title }}</RouterLink>
              </h3>
              <p>{{ item.summary }}</p>
              <div class="related-foot">
                <span v-if="item.showViews">{{ t('official.news.views') }} {{ formatNumber(item.views) }}</span>
                <span v-if="item.showHeat">{{ t('official.news.heat') }} {{ formatNumber(item.heat) }}</span>
                <RouterLink class="related-more" :to="newsHref(item.slug)">{{ t('official.news.readMore') }}</RouterLink>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>

    <main v-else class="missing">
      <h1>{{ t('official.news.notFound') }}</h1>
      <p><a :href="pageHref('news')">{{ t('official.news.backToList') }}</a></p>
    </main>

    <SiteFooter show-scene />
  </div>
</template>

<style scoped lang="scss">
.news-detail {
  --ink: #0f172a;
  --muted: #475569;
  --line: #e2e8f0;
  --brand: #4f46e5;
  min-height: 100vh;
  background: #fff;
  color: var(--ink);
  font-family: Inter, "Noto Sans SC", "Plus Jakarta Sans", "Segoe UI", sans-serif;
}
main, footer {
  width: min(1184px, calc(100% - 40px));
  margin: 0 auto;
}
footer nav { display: flex; gap: 16px; flex-wrap: wrap; }
a { color: #4f46e5; text-decoration: none; }
.breadcrumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin: 28px 0 22px;
  font-size: 14px;
  color: var(--muted);
}
.breadcrumbs span:last-child {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cover, .mini-cover {
  display: block;
  border-radius: 18px;
  background: linear-gradient(135deg, #4f46e5, #6366f1 45%, #22d3ee);
}
.cover {
  aspect-ratio: 8 / 5;
  margin-bottom: 22px;
}
.cover.has-image, .mini-cover.has-image { background-color: #e2e8f0; }
.cover.tone-1, .mini-cover.tone-1 { background: linear-gradient(135deg, #312e81, #4f46e5 50%, #67e8f9); }
.cover.tone-2, .mini-cover.tone-2 { background: linear-gradient(135deg, #1e3a8a, #6366f1 40%, #a5b4fc); }
.cover.tone-3, .mini-cover.tone-3 { background: linear-gradient(135deg, #0f172a, #4338ca 55%, #22d3ee); }
.cover.tone-4, .mini-cover.tone-4 { background: linear-gradient(135deg, #312e81, #818cf8 50%, #bae6fd); }
.cover.tone-5, .mini-cover.tone-5 { background: linear-gradient(135deg, #1e293b, #4f46e5 48%, #67e8f9); }
.content {
  width: min(100%, 780px);
  margin-inline: auto;
  color: #25324a;
  font-size: 17px;
  line-height: 1.85;
  overflow-wrap: anywhere;
}
.content.rich :deep(p) { margin: 0 0 20px; }
.content.rich :deep(h2) {
  margin: 44px 0 18px;
  color: var(--ink);
  font-size: 30px;
  font-weight: 700;
  line-height: 1.35;
}
.content.rich :deep(h3) {
  margin: 36px 0 16px;
  color: var(--ink);
  font-size: 24px;
  font-weight: 700;
  line-height: 1.4;
}
.content.rich :deep(h4) {
  margin: 30px 0 14px;
  color: var(--ink);
  font-size: 20px;
  font-weight: 700;
  line-height: 1.5;
}
.content.rich :deep(h5),
.content.rich :deep(h6) {
  margin: 26px 0 12px;
  color: var(--ink);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.6;
}
.content.rich :deep(strong),
.content.rich :deep(b) { font-weight: 700; }
.content.rich :deep(em),
.content.rich :deep(i) { font-style: italic; }
.content.rich :deep(ul),
.content.rich :deep(ol) {
  margin: 0 0 20px;
  padding-inline-start: 28px;
}
.content.rich :deep(ul) { list-style: disc outside; }
.content.rich :deep(ol) { list-style: decimal outside; }
.content.rich :deep(li) { padding-inline-start: 5px; }
.content.rich :deep(li + li) { margin-top: 8px; }
.content.rich :deep(li > ul),
.content.rich :deep(li > ol) { margin: 8px 0 0; }
.content.rich :deep(ul ul) { list-style-type: circle; }
.content.rich :deep(ul ul ul) { list-style-type: square; }
.content.rich :deep(ol ol) { list-style-type: lower-alpha; }
.content.rich :deep(li > p) { margin: 0 0 8px; }
.content.rich :deep(blockquote) {
  margin: 28px 0;
  padding: 4px 0 4px 20px;
  border-inline-start: 4px solid #818cf8;
  color: var(--muted);
  font-style: italic;
}
.content.rich :deep(blockquote > :last-child) { margin-bottom: 0; }
.content.rich :deep(a) {
  color: var(--brand);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}
.content.rich :deep(a:hover) { color: #3730a3; }
.content.rich :deep(figure) { margin: 30px 0; }
.content.rich :deep(img),
.content.rich :deep(video),
.content.rich :deep(iframe) {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 28px auto;
  border-radius: 10px;
}
.content.rich :deep(iframe) {
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 0;
}
.content.rich :deep(figure img),
.content.rich :deep(figure video) { margin: 0 auto; }
.content.rich :deep(figcaption) {
  margin-top: 10px;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.6;
  text-align: center;
}
.content.rich :deep(table) {
  display: block;
  width: 100%;
  max-width: 100%;
  margin: 28px 0;
  overflow-x: auto;
  border-collapse: collapse;
  white-space: nowrap;
}
.content.rich :deep(th),
.content.rich :deep(td) {
  padding: 10px 14px;
  border: 1px solid var(--line);
  text-align: start;
  vertical-align: top;
}
.content.rich :deep(th) {
  background: #f8fafc;
  color: var(--ink);
  font-weight: 700;
}
.content.rich :deep(hr) {
  margin: 36px 0;
  border: 0;
  border-top: 1px solid var(--line);
}
.content.rich :deep(pre) {
  max-width: 100%;
  margin: 28px 0;
  padding: 18px 20px;
  overflow-x: auto;
  border-radius: 8px;
  background: #0f172a;
  color: #e2e8f0;
  font-size: 14px;
  line-height: 1.7;
  white-space: pre;
}
.content.rich :deep(code) {
  padding: 2px 5px;
  border-radius: 4px;
  background: #f1f5f9;
  color: #334155;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  font-size: 0.9em;
}
.content.rich :deep(pre code) {
  padding: 0;
  background: transparent;
  color: inherit;
  font-size: inherit;
}
.content.rich :deep(> :first-child) { margin-top: 0; }
.content.rich :deep(> :last-child) { margin-bottom: 0; }
.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 14px;
  align-items: center;
  margin-bottom: 14px;
  color: var(--muted);
  font-size: 13px;
}
.tag {
  display: inline-flex;
  padding: 3px 8px;
  border-radius: 999px;
  background: #eef2ff;
  color: #3730a3;
  font-weight: 600;
}
h1 {
  margin: 0 0 12px;
  font-size: clamp(30px, 4vw, 42px);
  line-height: 1.2;
  letter-spacing: -0.03em;
}
.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 14px;
  align-items: center;
  margin-bottom: 28px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--line);
  color: var(--muted);
  font-size: 13px;
}
.heat {
  padding: 2px 8px;
  border-radius: 999px;
  background: #ecfeff;
  color: #0e7490;
}
.content p {
  margin: 0 0 20px;
}
.related {
  margin: 48px 0 64px;
  padding-top: 28px;
  border-top: 1px solid var(--line);
}
.related-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
  margin-bottom: 16px;
}
.related-head h2 { margin: 0; font-size: 22px; }
.related-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
.related-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
  color: inherit;
  background: #fff;
}
.mini-cover { display: block; aspect-ratio: 8 / 5; border-radius: 0; }
.related-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 10px;
  padding: 18px 18px 16px;
}
.related-meta,
.related-foot {
  display: flex;
  align-items: center;
  gap: 10px 14px;
  color: var(--muted);
  font-size: 12px;
}
.related-meta { justify-content: space-between; }
.related-meta span { color: #6366f1; font-weight: 600; }
.related-body h3 { margin: 0; font-size: 20px; line-height: 1.35; }
.related-body h3 a { color: inherit; }
.related-body > p {
  display: -webkit-box;
  flex: 1;
  margin: 0;
  overflow: hidden;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.65;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}
.related-foot {
  flex-wrap: wrap;
  margin-top: 4px;
  padding-top: 12px;
  border-top: 1px solid #f1f5f9;
}
.related-more { margin-left: auto; color: var(--brand); font-weight: 600; }
.missing { padding: 72px 0; }
footer {
  padding: 28px 0 40px;
  border-top: 1px solid var(--line);
  color: #53627a;
  font-size: 14px;
}
@media (max-width: 800px) {
  .related-grid { grid-template-columns: 1fr; }
  .content { font-size: 16px; line-height: 1.8; }
  .content.rich :deep(p),
  .content p { margin-bottom: 18px; }
  .content.rich :deep(h2) { margin: 32px 0 16px; font-size: 24px; }
  .content.rich :deep(h3) { margin: 28px 0 14px; font-size: 21px; }
  .content.rich :deep(h4) { margin: 24px 0 12px; font-size: 18px; }
  .content.rich :deep(ul),
  .content.rich :deep(ol) { margin-bottom: 18px; padding-inline-start: 24px; }
  .content.rich :deep(img),
  .content.rich :deep(video),
  .content.rich :deep(iframe),
  .content.rich :deep(figure),
  .content.rich :deep(table),
  .content.rich :deep(pre) { margin-block: 22px; }
}

/* News detail follows the dark visual system used by the Figma drill-down pages. */
.news-detail {
  --ink: #fff;
  --muted: #a5a5a5;
  --line: rgba(255, 255, 255, .16);
  --brand: #7370f7;
  min-height: 100vh;
  overflow: hidden;
  background:
    radial-gradient(circle at -5% 2%, rgba(79, 70, 229, .24), transparent 22rem),
    radial-gradient(circle at 102% 24%, rgba(75, 73, 198, .2), transparent 24rem),
    #0a0a0a;
  color: var(--ink);
  font-family: Inter, "Noto Sans SC", "Plus Jakarta Sans", "Segoe UI", sans-serif;
}
.news-detail :deep(.news-header) {
  position: relative;
  z-index: 2;
  width: min(1200px, calc(100% - 48px));
  min-height: 155px;
  margin: 0 auto;
  padding: 0;
  border-bottom-color: rgba(255, 255, 255, .18);
}
.news-detail :deep(.news-header .brand img) {
  width: 156px;
  height: 39px;
  object-fit: contain;
}
.news-detail :deep(.language-select) { color: #fff; }
.news-detail main {
  position: relative;
  z-index: 1;
  width: min(1200px, calc(100% - 48px));
  margin: 0 auto;
}
.news-detail a { color: inherit; }
.news-detail .breadcrumbs {
  gap: 18px;
  min-height: 84px;
  margin: 0;
  color: rgba(255, 255, 255, .72);
  font-size: 14px;
  line-height: 24px;
}
.news-detail .breadcrumbs a:first-child { color: var(--brand); font-weight: 600; }
.news-detail .breadcrumbs span:last-child {
  color: rgba(255, 255, 255, .54);
}
.news-detail .article { padding: 30px 0 60px; }
.news-detail .article-head {
  width: min(100%, 928px);
  margin: 0 auto 30px;
  text-align: center;
}
.news-detail .meta {
  justify-content: center;
  gap: 12px 20px;
  color: rgba(255, 255, 255, .52);
  font-size: 13px;
}
.news-detail .tag {
  padding: 5px 12px;
  border: 1px solid rgba(115, 112, 247, .48);
  border-radius: 4px;
  background: rgba(115, 112, 247, .12);
  color: #a9a7ff;
  font-weight: 500;
}
.news-detail h1 {
  margin: 0;
  color: #fff;
  font-size: clamp(36px, 4.1vw, 58px);
  font-weight: 400;
  line-height: 1.22;
  letter-spacing: 0;
  margin-bottom: 24px;
}
.news-detail .stats {
  justify-content: center;
  gap: 14px 24px;
  margin: 30px 0 0;
  padding: 0;
  border: 0;
  color: rgba(255, 255, 255, .5);
  font-size: 13px;
}
.news-detail .heat {
  padding: 0;
  background: transparent;
  color: rgba(255, 255, 255, .5);
}
.news-detail .cover {
  width: 100%;
  aspect-ratio: 8 / 5;
  overflow: hidden;
  margin: 0 0 72px;
  border: 1px solid rgba(255, 255, 255, .12);
  border-radius: 18px;
  background: linear-gradient(135deg, #171721, #393780 52%, #171721);
}
.news-detail .content {
  width: min(100%, 800px);
  color: rgba(255, 255, 255, .68);
  font-size: 16px;
  line-height: 1.9;
}
.news-detail .content.rich :deep(h2),
.news-detail .content.rich :deep(h3),
.news-detail .content.rich :deep(h4),
.news-detail .content.rich :deep(h5),
.news-detail .content.rich :deep(h6) { color: #fff; letter-spacing: 0; }
.news-detail .content.rich :deep(blockquote) {
  border-inline-start-color: var(--brand);
  color: rgba(255, 255, 255, .62);
}
.news-detail .content.rich :deep(a) { color: #9794ff; }
.news-detail .content.rich :deep(a:hover) { color: #bbb9ff; }
.news-detail .content.rich :deep(th),
.news-detail .content.rich :deep(td) { border-color: var(--line); }
.news-detail .content.rich :deep(th) { background: rgba(255, 255, 255, .06); color: #fff; }
.news-detail .content.rich :deep(code) { background: rgba(255, 255, 255, .08); color: #d8d7ff; }
.news-detail .content.rich :deep(pre) { border: 1px solid var(--line); background: #101014; }
.news-detail .related {
  margin: 0;
  padding: 70px 0 144px;
  border-top-color: var(--line);
}
.news-detail .related-head { margin-bottom: 28px; }
.news-detail .related-head h2 { color: #fff; font-size: 30px; font-weight: 400; letter-spacing: 0; }
.news-detail .related-head a { color: var(--brand); font-size: 14px; }
.news-detail .related-grid { gap: 20px; }
.news-detail .related-card {
  border-color: var(--line);
  border-radius: 18px;
  background: #111113;
  transition: border-color .2s ease, transform .2s ease;
}
.news-detail .related-card:hover { border-color: rgba(115, 112, 247, .72); transform: translateY(-2px); }
.news-detail .mini-cover { aspect-ratio: 8 / 5; }
.news-detail .related-body { gap: 14px; padding: 22px 22px 20px; }
.news-detail .related-meta { color: rgba(255, 255, 255, .42); }
.news-detail .related-meta span { color: #a9a7ff; font-weight: 500; }
.news-detail .related-body h3 { color: #fff; font-size: 21px; font-weight: 400; line-height: 1.45; }
.news-detail .related-body h3 a:hover { color: #a9a7ff; }
.news-detail .related-body > p { color: rgba(255, 255, 255, .54); font-size: 14px; line-height: 1.75; }
.news-detail .related-foot {
  gap: 10px 16px;
  margin-top: 8px;
  padding-top: 16px;
  border-top-color: rgba(255, 255, 255, .1);
  color: rgba(255, 255, 255, .42);
}
.news-detail .related-more { color: var(--brand); font-weight: 500; }
.news-detail .missing {
  min-height: 440px;
  padding: 96px 0;
  color: var(--muted);
  text-align: center;
}
.news-detail .missing a { color: var(--brand); }

@media (max-width: 800px) {
  .news-detail :deep(.news-header) { min-height: 112px; }
  .news-detail .breadcrumbs { min-height: 72px; gap: 10px; font-size: 12px; }
  .news-detail .article { padding: 44px 0 80px; }
  .news-detail .article-head { margin-bottom: 36px; text-align: left; }
  .news-detail .meta,
  .news-detail .stats { justify-content: flex-start; }
  .news-detail h1 { font-size: 36px; }
  .news-detail .cover { aspect-ratio: 8 / 5; margin-bottom: 48px; }
  .news-detail .content { font-size: 15px; line-height: 1.85; }
  .news-detail .related { padding: 56px 0 144px; }
}

@media (max-width: 520px) {
  .news-detail :deep(.news-header),
  .news-detail main { width: min(100% - 32px, 1200px); }
  .news-detail :deep(.news-header .brand img) { width: 132px; height: auto; }
  .news-detail h1 { font-size: 32px; }
  .news-detail .breadcrumbs span:last-child { display: none; }
}
</style>
