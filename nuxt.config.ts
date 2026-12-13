import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  css: [
    '~/assets/css/main.css',
    'aos/dist/aos.css',
  ],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'ar',
        dir: 'rtl',
      },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'أوناش حمزة | ونش رفع عفش هيدروليك ونقل أثاث بأعلى أمان',
      meta: [
        {
          name: 'description',
          content:
            'شركة أوناش حمزة لرفع ونقل الأثاث في القاهرة والجيزة وجميع المحافظات. أوناش رفع أثاث هيدروليكية حديثة حتى الدور 25، فك وتركيب وتغليف شامل للعفش بأعلى معايير الأمان وأفضل الأسعار على مدار 24 ساعة.',
        },
        {
          name: 'keywords',
          content:
            'أوناش حمزة, ونش رفع اثاث, شركة نقل عفش, ونش هيدروليك, نقل اثاث القاهرة, نقل عفش الجيزة, تغليف اثاث, فك وتركيب اثاث, ايجار ونش رفع عفش',
        },
        { name: 'theme-color', content: '#f97316' },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'ar_EG' },
        {
          property: 'og:title',
          content: 'أوناش حمزة | ونش رفع عفش هيدروليك ونقل أثاث بأمان تام',
        },
        {
          property: 'og:description',
          content:
            'أحدث أوناش رفع الأثاث الهيدروليكية وسيارات النقل المغلقة مع فريق متخصص في الفك والتركيب والتغليف الاحترافي.',
        },
        { property: 'og:image', content: '/images/hero-winch.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/jpeg', href: '/images/logo.jpg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&family=Tajawal:wght@400;500;700;800&display=swap',
        },
      ],
    },
  },
})
