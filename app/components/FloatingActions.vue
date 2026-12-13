<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { ArrowUp, MessageCircle } from 'lucide-vue-next'
import { getWhatsappLink } from '~/config/company'

const showScrollTop = ref(false)

function handleScroll() {
  showScrollTop.value = window.scrollY > 320
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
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
  <!-- Floating WhatsApp Button -->
  <div class="fixed bottom-6 left-6 z-50 flex items-center gap-3">
    <a
      :href="getWhatsappLink()"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا عبر واتساب"
      class="group relative flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm shadow-2xl shadow-emerald-500/35 transition-all duration-300 hover:scale-105 animate-float-slow"
    >
      <span
        class="absolute inset-0 rounded-full bg-emerald-400 opacity-30 animate-ping pointer-events-none"
      />
      <MessageCircle class="w-6 h-6 relative z-10" />
      <span class="hidden sm:inline relative z-10">واتساب مباشر</span>
    </a>
  </div>

  <!-- Floating Scroll-Up Button -->
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 translate-y-4 scale-90"
    enter-to-class="opacity-100 translate-y-0 scale-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100 translate-y-0 scale-100"
    leave-to-class="opacity-0 translate-y-4 scale-90"
  >
    <button
      v-if="showScrollTop"
      type="button"
      aria-label="العودة للأعلى"
      class="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white shadow-xl shadow-brand-500/30 flex items-center justify-center transition-all duration-200 hover:-translate-y-1 cursor-pointer"
      @click="scrollToTop"
    >
      <ArrowUp class="w-5 h-5" />
    </button>
  </Transition>
</template>
