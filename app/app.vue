<script setup lang="ts">
import { companyConfig } from '~/config/company'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MovingCompany',
      name: companyConfig.fullName,
      description: companyConfig.description,
      url: companyConfig.siteUrl,
      telephone: companyConfig.phone,
      image: `${companyConfig.siteUrl}/images/hero-winch.jpg`,
      logo: `${companyConfig.siteUrl}/images/logo.jpg`,
      openingHours: 'Mo-Su 00:00-23:59',
      areaServed: companyConfig.coverageAreas,
      sameAs: [companyConfig.facebookUrl],
    },
    {
      '@type': 'FAQPage',
      mainEntity: companyConfig.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ],
}

const { initTheme } = useTheme()

onMounted(() => {
  initTheme()
})

const requestUrl = useRequestURL()
const shareLogoUrl = `${requestUrl.origin}/images/logo.jpg`

useSeoMeta({
  ogUrl: requestUrl.href,
  ogImage: shareLogoUrl,
  twitterImage: shareLogoUrl,
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(structuredData),
    },
  ],
})
</script>

<template>
  <div
    dir="rtl"
    class="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300"
  >
    <NuxtRouteAnnouncer />
    <AppHeader />

    <main class="flex-1">
      <HeroSection />
      <ServicesSection />
      <FleetShowcaseSection />
      <ProcessSection />
      <TestimonialsSection />
      <QuoteSection />
      <FaqSection />
    </main>

    <AppFooter />
    <FloatingActions />
  </div>
</template>
