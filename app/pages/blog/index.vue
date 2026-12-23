<script setup lang="ts">
import { computed, watch } from 'vue'
import { Calendar, Clock, ArrowLeft, BookOpen, ChevronRight, ChevronLeft } from 'lucide-vue-next'
import { companyConfig } from '~/config/company'
import { getPublishedArticles, formatArabicDate } from '~/data/articles'

const PER_PAGE = 6

const route = useRoute()
const router = useRouter()
const requestUrl = useRequestURL()

const publishedArticles = computed(() => getPublishedArticles())
const totalArticles = computed(() => publishedArticles.value.length)
const totalPages = computed(() => Math.max(1, Math.ceil(totalArticles.value / PER_PAGE)))

const currentPage = computed(() => {
  const raw = Number(route.query.page)
  if (!Number.isFinite(raw) || raw < 1) return 1
  return Math.min(Math.floor(raw), totalPages.value)
})

const paginatedArticles = computed(() => {
  const start = (currentPage.value - 1) * PER_PAGE
  return publishedArticles.value.slice(start, start + PER_PAGE)
})

const pageNumbers = computed(() => Array.from({ length: totalPages.value }, (_, i) => i + 1))

const rangeStart = computed(() =>
  totalArticles.value === 0 ? 0 : (currentPage.value - 1) * PER_PAGE + 1
)
const rangeEnd = computed(() =>
  Math.min(currentPage.value * PER_PAGE, totalArticles.value)
)

function goToPage(page: number) {
  const target = Math.max(1, Math.min(page, totalPages.value))
  if (target === currentPage.value) return
  router.push({
    path: '/blog',
    query: target === 1 ? {} : { page: String(target) },
  })
}

watch(
  () => route.query.page,
  () => {
    if (import.meta.client) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
)

const canonicalUrl = computed(() =>
  currentPage.value === 1
    ? `${companyConfig.siteUrl}/blog`
    : `${companyConfig.siteUrl}/blog?page=${currentPage.value}`
)

useSeoMeta({
  title: () =>
    currentPage.value > 1
      ? `مدونة أوناش حمزة – صفحة ${currentPage.value} | نصائح وأدلة نقل الأثاث`
      : 'مدونة أوناش حمزة | نصائح وأدلة نقل الأثاث والأوناش الهيدروليك',
  description:
    'مقالات وأدلة احترافية من شركة أوناش حمزة حول اختيار ونش رفع الأثاث الهيدروليك، التغليف الاحترافي للزجاج والنجف، والنقل الآمن بين المحافظات.',
  ogTitle: 'مدونة أوناش حمزة للنقل والشحن إلى جميع الجهات',
  ogDescription:
    'نصائح عملية لنقل الأثاث بأمان، التغليف الاحترافي، وأوناش الرفع الهيدروليك في الإسكندرية وجميع المحافظات.',
  ogUrl: () => requestUrl.href,
  ogImage: `${requestUrl.origin}/images/logo.jpg`,
})

useHead(() => {
  const links: Array<{ rel: string; href: string }> = [
    { rel: 'canonical', href: canonicalUrl.value },
  ]
  if (currentPage.value > 1) {
    links.push({
      rel: 'prev',
      href:
        currentPage.value === 2
          ? `${companyConfig.siteUrl}/blog`
          : `${companyConfig.siteUrl}/blog?page=${currentPage.value - 1}`,
    })
  }
  if (currentPage.value < totalPages.value) {
    links.push({
      rel: 'next',
      href: `${companyConfig.siteUrl}/blog?page=${currentPage.value + 1}`,
    })
  }
  return { link: links }
})
</script>

<template>
  <div class="pt-28 pb-20 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" data-aos="fade-up">
        <div class="max-w-3xl">
          <span class="inline-flex items-center gap-2 text-brand-600 dark:text-brand-400 font-extrabold text-sm">
            <BookOpen class="w-4 h-4" />
            <span>المدونة الإرشادية</span>
          </span>
          <h1 class="mt-2 text-3xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
            دليلك الذكي لنقل الأثاث ورفع العفش بأمان
          </h1>
          <p class="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
            مقالات متجددة من خبرة فريق أوناش حمزة لمساعدتك على حماية أثاثك وتوفير وقتك وتكاليف النقل.
          </p>
        </div>

        <div
          v-if="totalArticles > 0"
          class="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 shrink-0 self-start md:self-auto"
        >
          عرض {{ rangeStart }}–{{ rangeEnd }} من أصل {{ totalArticles }} مقالات
        </div>
      </div>

      <!-- Articles Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <article
          v-for="article in paginatedArticles"
          :key="article.slug"
        >
          <NuxtLink
            :to="`/blog/${article.slug}`"
            class="group h-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-brand-300 dark:hover:border-brand-500/50 transition-all duration-300 flex flex-col"
          >
            <div class="relative h-56 overflow-hidden bg-slate-200 dark:bg-slate-800">
              <img
                :src="article.image"
                :alt="article.imageAlt"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <span
                class="absolute top-4 right-4 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-xs font-bold"
              >
                {{ article.category }}
              </span>
            </div>

            <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div class="space-y-3">
                <div class="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  <span class="inline-flex items-center gap-1">
                    <Calendar class="w-3.5 h-3.5 text-brand-500" />
                    {{ formatArabicDate(article.publishedAt) }}
                  </span>
                  <span class="inline-flex items-center gap-1">
                    <Clock class="w-3.5 h-3.5 text-brand-500" />
                    {{ article.readTime }}
                  </span>
                </div>

                <h2 class="text-xl font-extrabold text-slate-900 dark:text-white leading-snug group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {{ article.title }}
                </h2>

                <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {{ article.excerpt }}
                </p>
              </div>

              <div class="pt-4 border-t border-slate-100 dark:border-slate-800 inline-flex items-center gap-2 text-sm font-extrabold text-brand-600 dark:text-brand-400">
                <span>اقرأ المقال كاملاً</span>
                <ArrowLeft class="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </div>
            </div>
          </NuxtLink>
        </article>
      </div>

      <!-- Pagination Controls -->
      <nav
        v-if="totalPages > 1"
        aria-label="تصفح صفحات المقالات"
        class="mt-14 flex flex-wrap items-center justify-center gap-2"
      >
        <button
          type="button"
          :disabled="currentPage <= 1"
          aria-label="الصفحة السابقة"
          class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-bold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400"
          @click="goToPage(currentPage - 1)"
        >
          <ChevronRight class="w-4 h-4" />
          <span>السابق</span>
        </button>

        <button
          v-for="page in pageNumbers"
          :key="page"
          type="button"
          :aria-current="page === currentPage ? 'page' : undefined"
          class="w-10 h-10 rounded-xl border text-sm font-extrabold transition-all cursor-pointer"
          :class="
            page === currentPage
              ? 'bg-brand-500 border-brand-500 text-white shadow-lg shadow-brand-500/25'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400'
          "
          @click="goToPage(page)"
        >
          {{ page }}
        </button>

        <button
          type="button"
          :disabled="currentPage >= totalPages"
          aria-label="الصفحة التالية"
          class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-bold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400"
          @click="goToPage(currentPage + 1)"
        >
          <span>التالي</span>
          <ChevronLeft class="w-4 h-4" />
        </button>
      </nav>
    </div>
  </div>
</template>
