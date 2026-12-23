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
            'شركة أوناش حمزة للنقل والشحن إلى جميع الجهات في الإسكندرية (ميامي الجديدة، الرأس السوداء، سيكلام، سيدي بشر، العصافرة، المندرة، سموحة، المنتزه، العجمي) ومطروح والبحيرة وكفر الشيخ والقاهرة والغردقة. خدمة 24 ساعة بأوناش هيدروليك حتى الدور 17.',
        },
        {
          name: 'keywords',
          content:
            'أوناش حمزة, ونش رفع أثاث الإسكندرية, ونش رفع عفش الرأس السوداء, نقل عفش سيكلام, ونش رفع أثاث ميامي, نقل أثاث سيدي بشر وسموحة والعصافرة, شركة نقل عفش الإسكندرية, نقل وشحن بين المحافظات, شحن بضائع جميع المحافظات',
        },
        { name: 'theme-color', content: '#f97316' },
        { name: 'robots', content: 'index, follow' },
        { name: 'google-site-verification', content: 'T3qUjQ2_UrShzXqauUyrGP7u4NxRqmqq9vZ4OjQiNW0' },
        { property: 'og:locale', content: 'ar_EG' },
        { property: 'og:site_name', content: 'أوناش حمزة للنقل والشحن إلى جميع الجهات' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48x48.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon-192x192.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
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
