import AOS from 'aos'

export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.client) {
    nuxtApp.hook('app:mounted', () => {
      AOS.init({
        duration: 750,
        easing: 'ease-out-cubic',
        once: true,
        offset: 50,
      })
    })

    nuxtApp.hook('page:finish', () => {
      AOS.refresh()
    })
  }
})
