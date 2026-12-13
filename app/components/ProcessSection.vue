<script setup lang="ts">
import { companyConfig } from '~/config/company'
</script>

<template>
  <section id="process" class="py-20 sm:py-24 bg-slate-950 text-white relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center max-w-2xl mx-auto mb-16" data-aos="fade-up">
        <span class="text-brand-400 font-extrabold text-sm">كيف نعمل؟</span>
        <h2 class="mt-2 text-3xl sm:text-4xl font-black text-white">
          4 خطوات بسيطة لنقل عفشك بدون أي مجهود
        </h2>
        <p class="mt-4 text-slate-400 text-base">
          نظام عمل مدروس يضمن لك الراحة التامة من لحظة اتصالك وحتى استقرارك في منزلك الجديد.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(step, idx) in companyConfig.steps"
          :key="step.number"
          class="relative rounded-3xl bg-white/5 border border-white/10 p-7 hover:border-brand-500/50 transition-all duration-300"
          data-aos="zoom-in-up"
          :data-aos-delay="idx * 100"
        >
          <div class="flex items-center justify-between mb-6">
            <span
              class="text-3xl font-black text-brand-500 font-sans"
              dir="ltr"
            >
              {{ step.number }}
            </span>
            <span class="w-8 h-1 rounded-full bg-brand-500/40" />
          </div>

          <h3 class="text-lg font-extrabold text-white mb-3">
            {{ step.title }}
          </h3>

          <p class="text-sm text-slate-400 leading-relaxed">
            {{ step.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
