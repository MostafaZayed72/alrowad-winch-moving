<script setup lang="ts">
import { computed } from 'vue'
import { Calendar, Clock, User, ArrowRight, MessageCircle, Phone, CheckCircle2 } from 'lucide-vue-next'
import { companyConfig, getWhatsappLink } from '~/config/company'
import { getArticleBySlug, getPublishedArticles, formatArabicDate } from '~/data/articles'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const article = computed(() => getArticleBySlug(slug.value))

if (!article.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'المقال غير موجود أو لم يحن موعد نشره بعد',
  })
}

const requestUrl = useRequestURL()
const articleImageUrl = `${requestUrl.origin}${article.value.image}`

const relatedArticles = computed(() =>
  getPublishedArticles().filter((a) => a.slug !== article.value?.slug)
)

const articleSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: article.value.title,
      description: article.value.metaDescription,
      image: [articleImageUrl],
      datePublished: article.value.publishedAt,
      dateModified: article.value.publishedAt,
      author: {
        '@type': 'Organization',
        name: companyConfig.fullName,
        url: companyConfig.siteUrl,
      },
      publisher: {
        '@type': 'Organization',
        name: companyConfig.fullName,
        logo: {
          '@type': 'ImageObject',
          url: `${companyConfig.siteUrl}/images/logo.jpg`,
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${companyConfig.siteUrl}/blog/${article.value.slug}`,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'الرئيسية',
          item: `${companyConfig.siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'المدونة',
          item: `${companyConfig.siteUrl}/blog`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.value.title,
          item: `${companyConfig.siteUrl}/blog/${article.value.slug}`,
        },
      ],
    },
  ],
}

useSeoMeta({
  title: article.value.metaTitle,
  description: article.value.metaDescription,
  keywords: article.value.keywords.join(', '),
  ogType: 'article',
  ogTitle: article.value.metaTitle,
  ogDescription: article.value.metaDescription,
  ogUrl: requestUrl.href,
  ogImage: articleImageUrl,
  ogImageSecureUrl: articleImageUrl,
  ogImageType: 'image/jpeg',
  ogImageWidth: 1200,
  ogImageHeight: 675,
  ogImageAlt: article.value.imageAlt,
  twitterTitle: article.value.metaTitle,
  twitterDescription: article.value.metaDescription,
  twitterImage: articleImageUrl,
  articlePublishedTime: article.value.publishedAt,
})

useHead({
  link: [{ rel: 'canonical', href: `${companyConfig.siteUrl}/blog/${article.value.slug}` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(articleSchema),
    },
  ],
})
</script>

<template>
  <article
    v-if="article"
    class="pt-28 pb-20 bg-white dark:bg-slate-950 transition-colors duration-300"
  >
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumb -->
      <nav aria-label="مسار التنقل" class="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6">
        <NuxtLink to="/" class="hover:text-brand-500 font-bold">الرئيسية</NuxtLink>
        <span>/</span>
        <NuxtLink to="/blog" class="hover:text-brand-500 font-bold">المدونة</NuxtLink>
        <span>/</span>
        <span class="text-brand-600 dark:text-brand-400 font-bold truncate">{{ article.category }}</span>
      </nav>

      <!-- Article Header -->
      <header class="space-y-5 mb-8">
        <span class="inline-block px-3.5 py-1 rounded-full bg-brand-50 dark:bg-brand-500/15 text-brand-600 dark:text-brand-400 text-xs font-extrabold">
          {{ article.category }}
        </span>

        <h1 class="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white leading-[1.25]">
          {{ article.title }}
        </h1>

        <div class="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-semibold">
          <span class="inline-flex items-center gap-1.5">
            <User class="w-4 h-4 text-brand-500" />
            {{ article.author }}
          </span>
          <span class="inline-flex items-center gap-1.5">
            <Calendar class="w-4 h-4 text-brand-500" />
            {{ formatArabicDate(article.publishedAt) }}
          </span>
          <span class="inline-flex items-center gap-1.5">
            <Clock class="w-4 h-4 text-brand-500" />
            {{ article.readTime }}
          </span>
        </div>
      </header>

      <!-- Cover Image -->
      <div class="rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800 mb-10">
        <img
          :src="article.image"
          :alt="article.imageAlt"
          class="w-full h-[240px] sm:h-[420px] object-cover"
        />
      </div>

      <!-- Article Body -->
      <div class="space-y-8">
        <p class="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border-r-4 border-brand-500">
          {{ article.excerpt }}
        </p>

        <section
          v-for="sec in article.sections"
          :key="sec.heading"
          class="space-y-4"
        >
          <h2 class="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            {{ sec.heading }}
          </h2>
          <p
            v-for="(p, i) in sec.paragraphs"
            :key="i"
            class="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed"
          >
            {{ p }}
          </p>

          <ul v-if="sec.bullets?.length" class="space-y-3 pt-2">
            <li
              v-for="bullet in sec.bullets"
              :key="bullet"
              class="flex items-start gap-3 text-base text-slate-800 dark:text-slate-200 font-medium bg-slate-50 dark:bg-slate-900/70 p-4 rounded-2xl border border-slate-200/70 dark:border-slate-800"
            >
              <CheckCircle2 class="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <span>{{ bullet }}</span>
            </li>
          </ul>
        </section>
      </div>

      <!-- CTA Box -->
      <div class="mt-12 rounded-3xl bg-slate-950 text-white p-7 sm:p-10 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div class="space-y-2">
          <h3 class="text-xl sm:text-2xl font-black">هل تستعد لنقل أثاثك قريباً؟</h3>
          <p class="text-sm sm:text-base text-slate-300">
            تواصل مع {{ companyConfig.fullName }} الآن للحصول على معاينة مجانية وعرض سعر فوري.
          </p>
        </div>

        <div class="flex flex-wrap gap-3 shrink-0">
          <a
            :href="getWhatsappLink(`مرحباً، قرأت مقال (${article.title}) وأرغب في حجز خدمة أو عرض سعر.`)"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-sm transition-colors"
          >
            <MessageCircle class="w-4 h-4" />
            <span>واتساب مباشر</span>
          </a>
          <a
            :href="`tel:${companyConfig.phone}`"
            class="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors"
          >
            <Phone class="w-4 h-4 text-brand-400" />
            <span dir="ltr">{{ companyConfig.phoneDisplay }}</span>
          </a>
        </div>
      </div>

      <!-- Back to Blog & Related -->
      <div class="mt-10 pt-8 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <NuxtLink
          to="/blog"
          class="inline-flex items-center gap-2 text-sm font-extrabold text-brand-600 dark:text-brand-400 hover:text-brand-700"
        >
          <ArrowRight class="w-4 h-4" />
          <span>العودة لجميع المقالات</span>
        </NuxtLink>
      </div>

      <div v-if="relatedArticles.length" class="mt-12 space-y-6">
        <h3 class="text-xl font-black text-slate-900 dark:text-white">مقالات أخرى قد تهمك</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <NuxtLink
            v-for="rel in relatedArticles"
            :key="rel.slug"
            :to="`/blog/${rel.slug}`"
            class="group rounded-2xl border border-slate-200 dark:border-slate-800 p-4 hover:border-brand-400 transition-colors flex items-center gap-4 bg-slate-50 dark:bg-slate-900"
          >
            <img
              :src="rel.image"
              :alt="rel.imageAlt"
              class="w-20 h-20 rounded-xl object-cover shrink-0"
            />
            <div>
              <span class="text-[11px] font-bold text-brand-600 dark:text-brand-400">{{ rel.category }}</span>
              <h4 class="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-brand-500 transition-colors line-clamp-2">
                {{ rel.title }}
              </h4>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </article>
</template>
