<script setup lang="ts">
import { Star, MapPin } from 'lucide-vue-next'
import { companyConfig } from '~/config/company'
</script>

<template>
  <section id="testimonials" class="py-20 sm:py-24 bg-slate-50 dark:bg-slate-900/60 transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Testimonials -->
      <div class="text-center max-w-2xl mx-auto mb-14" data-aos="fade-up">
        <span class="text-brand-600 dark:text-brand-400 font-extrabold text-sm">تجارب حقيقية</span>
        <h2 class="mt-2 text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
          ماذا يقول عملاؤنا عنا؟
        </h2>
        <p class="mt-3 text-slate-600 dark:text-slate-300 text-base">
          ثقة آلاف الأسر والشركات هي الدافع الأول لاستمرارنا في تقديم أعلى جودة ممكنة.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16">
        <article
          v-for="(item, idx) in companyConfig.testimonials"
          :key="item.name"
          class="bg-white dark:bg-slate-900 rounded-3xl p-7 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between"
          data-aos="fade-up"
          :data-aos-delay="idx * 100"
        >
          <div>
            <div class="flex items-center gap-1 mb-4" aria-label="تقييم 5 نجوم">
              <Star
                v-for="n in item.rating"
                :key="n"
                class="w-4 h-4 fill-brand-500 text-brand-500"
              />
            </div>
            <p class="text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed mb-6">
              "{{ item.comment }}"
            </p>
          </div>

          <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h3 class="font-extrabold text-slate-900 dark:text-white text-sm">{{ item.name }}</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400">{{ item.area }}</p>
            </div>
            <span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-brand-50 dark:bg-brand-500/15 text-brand-600 dark:text-brand-400">
              {{ item.service }}
            </span>
          </div>
        </article>
      </div>

      <!-- Coverage Areas -->
      <div
        class="bg-white dark:bg-slate-900 rounded-3xl p-7 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-sm"
        data-aos="fade-up"
      >
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h3 class="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <MapPin class="w-6 h-6 text-brand-500" />
              <span>مناطق التغطية والانتشار السريع</span>
            </h3>
            <p class="text-sm text-slate-600 dark:text-slate-300 mt-1">
              نصل إليك خلال وقت قياسي في جميع أحياء القاهرة الكبرى والمدن الجديدة والمحافظات
            </p>
          </div>
        </div>

        <div class="flex flex-wrap gap-2.5">
          <span
            v-for="area in companyConfig.coverageAreas"
            :key="area"
            class="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-bold hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-brand-500/15 transition-colors"
          >
            {{ area }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
