<script setup lang="ts">
import { computed } from 'vue'
import { Calendar, Clock, ArrowLeft, BookOpen } from 'lucide-vue-next'
import { companyConfig } from '~/config/company'
import { getPublishedArticles, formatArabicDate } from '~/data/articles'

const publishedArticles = computed(() => getPublishedArticles())
const requestUrl = useRequestURL()

useSeoMeta({
  title: 'مدونة أوناش حمزة | نصائح وأدلة نقل الأثاث والأوناش الهيدروليك',
  description:
    'مقالات وأدلة احترافية من شركة أوناش حمزة حول اختيار ونش رفع الأثاث الهيدروليك، التغليف الاحترافي للزجاج والنجف، والنقل الآمن بين المحافظات.',
  ogTitle: 'مدونة أوناش حمزة للنقل والشحن إلى جميع الجهات',
  ogDescription:
    'نصائح عملية لنقل الأثاث بأمان، التغليف الاحترافي، وأوناش الرفع الهيدروليك في الإسكندرية وجميع المحافظات.',
  ogUrl: requestUrl.href,
  ogImage: `${requestUrl.origin}/images/logo.jpg`,
})

useHead({
  link: [{ rel: 'canonical', href: `${companyConfig.siteUrl}/blog` }],
})
</script>

<template>
  <div class="pt-28 pb-20 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="max-w-3xl mb-14" data-aos="fade-up">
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

      <!-- Articles Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <article
          v-for="(article, idx) in publishedArticles"
          :key="article.slug"
          data-aos="fade-up"
          :data-aos-delay="idx * 80"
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
    </div>
  </div>
</template>
