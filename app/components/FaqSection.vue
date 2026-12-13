<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import { companyConfig } from '~/config/company'

const openIndex = ref<number | null>(0)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <section id="faq" class="py-20 sm:py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12" data-aos="fade-up">
        <span class="text-brand-600 dark:text-brand-400 font-extrabold text-sm">إجابات واضحة</span>
        <h2 class="mt-2 text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
          الأسئلة الشائعة حول الأوناش ونقل الأثاث
        </h2>
      </div>

      <div class="space-y-4">
        <div
          v-for="(faq, index) in companyConfig.faqs"
          :key="faq.question"
          data-aos="fade-up"
          :data-aos-delay="index * 70"
        >
          <div
            class="rounded-2xl border transition-colors duration-200"
            :class="
              openIndex === index
                ? 'border-brand-400 dark:border-brand-500/60 bg-brand-50/30 dark:bg-brand-500/10'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
            "
          >
            <button
              type="button"
              class="w-full px-6 py-5 text-right flex items-center justify-between gap-4 font-extrabold text-slate-900 dark:text-white text-base sm:text-lg cursor-pointer"
              :aria-expanded="openIndex === index"
              @click="toggle(index)"
            >
              <span>{{ faq.question }}</span>
              <ChevronDown
                class="w-5 h-5 text-brand-500 shrink-0 transition-transform duration-300"
                :class="{ 'rotate-180': openIndex === index }"
              />
            </button>

            <div
              v-show="openIndex === index"
              class="px-6 pb-5 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed"
            >
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
