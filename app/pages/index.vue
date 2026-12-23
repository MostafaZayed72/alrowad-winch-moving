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
        addressRegion: 'الإسكندرية',
        postalCode: '21637',
        addressCountry: 'EG',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 31.2653,
        longitude: 29.9958,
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
  title: 'أوناش حمزة للنقل والشحن إلى جميع الجهات | ونش رفع أثاث الإسكندرية',
  description:
    'شركة أوناش حمزة للنقل والشحن إلى جميع الجهات في الإسكندرية (ميامي الجديدة، الرأس السوداء، سيكلام، سيدي بشر، العصافرة، المندرة، سموحة، المنتزه، العجمي) وجميع المحافظات. خدمة 24 ساعة بأوناش هيدروليك حتى الدور 17.',
  ogType: 'website',
  ogTitle: 'أوناش حمزة للنقل والشحن إلى جميع الجهات | ونش رفع عفش هيدروليك',
  ogDescription:
    'أحدث أوناش رفع الأثاث الهيدروليكية وسيارات النقل المغلقة في الإسكندرية وجميع المحافظات مع فريق متخصص في الفك والتركيب والتغليف الاحترافي.',
  ogUrl: requestUrl.href,
  ogImage: shareLogoUrl,
  ogImageSecureUrl: shareLogoUrl,
  ogImageType: 'image/jpeg',
  ogImageWidth: 1024,
  ogImageHeight: 1024,
  ogImageAlt: 'شعار أوناش حمزة للنقل والشحن إلى جميع الجهات',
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
