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
            'شركة أوناش حمزة للنقل والشحن إلى جميع الجهات في الإسكندرية (ميامي الجديدة) ومطروح والبحيرة وكفر الشيخ والقاهرة والغردقة وجميع المحافظات. خدمة 24 ساعة بأحدث الأوناش الهيدروليكية.',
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
        { property: 'og:site_name', content: 'أوناش حمزة للنقل والشحن إلى جميع الجهات' },
        {
          property: 'og:title',
          content: 'أوناش حمزة للنقل والشحن إلى جميع الجهات | ونش رفع عفش هيدروليك',
        },
        {
          property: 'og:description',
          content:
            'أحدث أوناش رفع الأثاث الهيدروليكية وسيارات النقل المغلقة في الإسكندرية وجميع المحافظات مع فريق متخصص في الفك والتركيب والتغليف الاحترافي.',
        },
        { property: 'og:image', content: 'https://awnash-hamza.com/images/logo.jpg' },
        { property: 'og:image:secure_url', content: 'https://awnash-hamza.com/images/logo.jpg' },
        { property: 'og:image:type', content: 'image/jpeg' },
        { property: 'og:image:width', content: '1024' },
        { property: 'og:image:height', content: '1024' },
        { property: 'og:image:alt', content: 'شعار أوناش حمزة للنقل والشحن إلى جميع الجهات' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://awnash-hamza.com/images/logo.jpg' },
      ],
      link: [
        { rel: 'icon', type: 'image/jpeg', href: '/images/logo.jpg' },
        { rel: 'apple-touch-icon', href: '/images/logo.jpg' },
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
