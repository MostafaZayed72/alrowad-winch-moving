<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Phone, Menu, X, MessageCircle } from 'lucide-vue-next'
import { companyConfig, getWhatsappLink } from '~/config/company'

const isScrolled = ref(false)
const mobileOpen = ref(false)

const navLinks = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'خدماتنا', href: '#services' },
  { label: 'الأوناش والأسطول', href: '#fleet' },
  { label: 'خطوات العمل', href: '#process' },
  { label: 'آراء العملاء', href: '#testimonials' },
  { label: 'الأسئلة الشائعة', href: '#faq' },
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
        ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-2.5'
        : 'bg-slate-950/75 backdrop-blur-md border-b border-white/10 py-3.5'
    "
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <BrandLogo :dark="!isScrolled" />

      <!-- Desktop Navigation -->
      <nav class="hidden lg:flex items-center gap-7" aria-label="التنقل الرئيسي">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="text-sm font-bold transition-colors duration-200 hover:text-brand-500"
          :class="isScrolled ? 'text-slate-700' : 'text-slate-100'"
        >
          {{ link.label }}
        </a>
      </nav>

      <!-- Desktop CTAs -->
      <div class="hidden md:flex items-center gap-3">
        <a
          :href="`tel:${companyConfig.phone}`"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
          :class="
            isScrolled
              ? 'bg-slate-100 text-slate-900 hover:bg-slate-200'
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

      <!-- Mobile Menu Toggle -->
      <button
        type="button"
        class="lg:hidden inline-flex items-center justify-center p-2.5 rounded-xl transition-colors"
        :class="
          isScrolled
            ? 'text-slate-800 hover:bg-slate-100'
            : 'text-white hover:bg-white/10'
        "
        aria-label="فتح القائمة"
        @click="mobileOpen = !mobileOpen"
      >
        <X v-if="mobileOpen" class="w-6 h-6" />
        <Menu v-else class="w-6 h-6" />
      </button>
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
        class="lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 py-5 space-y-3"
      >
        <nav class="flex flex-col gap-1">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="px-4 py-2.5 rounded-xl text-slate-800 font-bold text-sm hover:bg-brand-50 hover:text-brand-600 transition-colors"
            @click="mobileOpen = false"
          >
            {{ link.label }}
          </a>
        </nav>

        <div class="pt-3 border-t border-slate-100 grid grid-cols-2 gap-3">
          <a
            :href="`tel:${companyConfig.phone}`"
            class="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-100 text-slate-900 font-bold text-sm"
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
