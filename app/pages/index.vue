<script setup lang="ts">
import { companyConfig } from '~/config/company'

const requestUrl = useRequestURL()
const shareLogoUrl = `${requestUrl.origin}/images/logo.jpg`

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MovingCompany',
      name: companyConfig.fullName,
      description: companyConfig.description,
      url: companyConfig.siteUrl,
      telephone: companyConfig.phone,
      email: companyConfig.email,
      image: `${companyConfig.siteUrl}/images/logo.jpg`,
      logo: `${companyConfig.siteUrl}/images/logo.jpg`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'شارع مصطفى كامل، ميامي الجديدة، أمام شركة لبنيتا',
        addressLocality: 'الإسكندرية',
        postalCode: '21637',
        addressCountry: 'EG',
      },
      openingHours: 'Mo-Su 00:00-23:59',
      areaServed: companyConfig.coverageAreas,
      sameAs: [companyConfig.facebookUrl, companyConfig.tiktokUrl],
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

useSeoMeta({
  title: 'أوناش حمزة للنقل والشحن إلى جميع الجهات | ونش رفع عفش هيدروليك',
  description:
    'شركة أوناش حمزة للنقل والشحن إلى جميع الجهات في الإسكندرية (ميامي الجديدة) ومطروح والبحيرة وكفر الشيخ والقاهرة والغردقة وجميع المحافظات. خدمة 24 ساعة بأحدث الأوناش الهيدروليكية حتى الدور 17.',
  ogUrl: requestUrl.href,
  ogImage: shareLogoUrl,
  twitterImage: shareLogoUrl,
})

useHead({
  link: [{ rel: 'canonical', href: `${companyConfig.siteUrl}/` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(structuredData),
    },
  ],
})
</script>

<template>
  <div>
    <HeroSection />
    <ServicesSection />
    <FleetShowcaseSection />
    <ProcessSection />
    <TestimonialsSection />
    <BlogPreviewSection />
    <QuoteSection />
    <FaqSection />
  </div>
</template>
