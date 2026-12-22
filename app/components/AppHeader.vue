<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Phone, Menu, X, MessageCircle, Sun, Moon } from 'lucide-vue-next'
import { companyConfig, getWhatsappLink } from '~/config/company'

const isScrolled = ref(false)
const mobileOpen = ref(false)
const { theme, toggleTheme } = useTheme()

const navLinks = [
  { label: 'الرئيسية', href: '/#hero' },
  { label: 'خدماتنا', href: '/#services' },
  { label: 'الأوناش والأسطول', href: '/#fleet' },
  { label: 'المدونة', href: '/blog' },
  { label: 'آراء العملاء', href: '/#testimonials' },
  { label: 'الأسئلة الشائعة', href: '/#faq' },
]

function handleScroll() {
  isScrolled.value = window.scrollY > 24
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    class="fixed top-0 inset-x-0 z-50 transition-all duration-300"
    :class="
      isScrolled
        ? 'bg-white/95 dark:bg-slate-950/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 dark:border-slate-800 py-2.5'
        : 'bg-slate-950/75 backdrop-blur-md border-b border-white/10 py-3.5'
    "
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <BrandLogo :dark="!isScrolled || theme === 'dark'" />

      <!-- Desktop Navigation -->
      <nav class="hidden lg:flex items-center gap-2" aria-label="التنقل الرئيسي">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="rounded-xl px-3.5 py-2 text-[15px] font-bold transition-colors duration-200 hover:text-brand-500"
          :class="isScrolled ? 'text-slate-700 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/10' : 'text-slate-100 hover:bg-white/10'"
        >
          {{ link.label }}
        </a>
      </nav>

      <!-- Desktop CTAs + Theme Toggle -->
      <div class="hidden md:flex items-center gap-2.5">
        <button
          type="button"
          :aria-label="theme === 'dark' ? 'التبديل للوضع النهاري' : 'التبديل للوضع الليلي'"
          :title="theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'"
          class="inline-flex items-center justify-center w-10 h-10 rounded-xl transition-colors duration-200 cursor-pointer"
          :class="
            isScrolled
              ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              : 'bg-white/10 text-amber-300 hover:bg-white/20 ring-1 ring-white/15'
          "
          @click="toggleTheme"
        >
          <Sun v-if="theme === 'dark'" class="w-5 h-5" />
          <Moon v-else class="w-5 h-5" />
        </button>

        <a
          :href="`tel:${companyConfig.phone}`"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
          :class="
            isScrolled
              ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
              : 'bg-white/10 text-white hover:bg-white/20 ring-1 ring-white/15'
          "
        >
          <Phone class="w-4 h-4 text-brand-500" />
          <span dir="ltr">{{ companyConfig.phoneDisplay }}</span>
        </a>

        <a
          :href="getWhatsappLink()"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold shadow-lg shadow-brand-500/25 transition-all duration-200 hover:-translate-y-0.5"
        >
          <MessageCircle class="w-4 h-4" />
          <span>احجز الآن</span>
        </a>
      </div>

      <!-- Mobile Controls -->
      <div class="lg:hidden flex items-center gap-2">
        <button
          type="button"
          :aria-label="theme === 'dark' ? 'التبديل للوضع النهاري' : 'التبديل للوضع الليلي'"
          class="inline-flex items-center justify-center p-2.5 rounded-xl transition-colors cursor-pointer"
          :class="
            isScrolled
              ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-400'
              : 'bg-white/10 text-amber-300'
          "
          @click="toggleTheme"
        >
          <Sun v-if="theme === 'dark'" class="w-5 h-5" />
          <Moon v-else class="w-5 h-5" />
        </button>

        <button
          type="button"
          class="inline-flex items-center justify-center p-2.5 rounded-xl transition-colors"
          :class="
            isScrolled
              ? 'text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              : 'text-white hover:bg-white/10'
          "
          aria-label="فتح القائمة"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" class="w-6 h-6" />
          <Menu v-else class="w-6 h-6" />
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="mobileOpen"
        class="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xl px-4 py-5 space-y-3"
      >
        <nav class="flex flex-col gap-1">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="px-4 py-2.5 rounded-xl text-slate-800 dark:text-slate-100 font-bold text-sm hover:bg-brand-50 dark:hover:bg-slate-800 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            @click="mobileOpen = false"
          >
            {{ link.label }}
          </a>
        </nav>

        <div class="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-3">
          <a
            :href="`tel:${companyConfig.phone}`"
            class="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-sm"
          >
            <Phone class="w-4 h-4 text-brand-500" />
            <span>اتصال</span>
          </a>
          <a
            :href="getWhatsappLink()"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-brand-500 text-white font-bold text-sm"
          >
            <MessageCircle class="w-4 h-4" />
            <span>واتساب</span>
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>
