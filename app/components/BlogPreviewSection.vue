<script setup lang="ts">
import { computed } from 'vue'
import { Calendar, Clock, ArrowLeft, BookOpen } from 'lucide-vue-next'
import { getPublishedArticles, formatArabicDate } from '~/data/articles'

const publishedArticles = computed(() => getPublishedArticles().slice(0, 6))
</script>

<template>
  <section
    v-if="publishedArticles.length > 0"
    id="blog"
    class="py-20 sm:py-24 bg-slate-50 dark:bg-slate-900/60 transition-colors duration-300"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12" data-aos="fade-up">
        <div>
          <span class="text-brand-600 dark:text-brand-400 font-extrabold text-sm inline-flex items-center gap-1.5">
            <BookOpen class="w-4 h-4" />
            <span>مدونة أوناش حمزة</span>
          </span>
          <h2 class="mt-2 text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            مقالات ونصائح لنقل أثاث آمن
          </h2>
        </div>

        <NuxtLink
          to="/blog"
          class="inline-flex items-center gap-2 text-sm font-extrabold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300"
        >
          <span>عرض جميع المقالات</span>
          <ArrowLeft class="w-4 h-4" />
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <article
          v-for="(article, idx) in publishedArticles"
          :key="article.slug"
          data-aos="fade-up"
          :data-aos-delay="idx * 90"
        >
          <NuxtLink
            :to="`/blog/${article.slug}`"
            class="group h-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-brand-300 dark:hover:border-brand-500/50 transition-all duration-300 flex flex-col"
          >
            <div class="relative h-52 overflow-hidden bg-slate-200 dark:bg-slate-800">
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

                <h3 class="text-lg font-extrabold text-slate-900 dark:text-white leading-snug group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {{ article.title }}
                </h3>

                <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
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
  </section>
</template>
