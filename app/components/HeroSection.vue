<script setup lang="ts">
import { Phone, MessageCircle, ShieldCheck, Clock, ArrowUpFromLine } from 'lucide-vue-next'
import { companyConfig, getWhatsappLink } from '~/config/company'
</script>

<template>
  <section
    id="hero"
    class="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden bg-slate-950"
  >
    <!-- Background Image with Dark Editorial Gradient Overlay -->
    <div class="absolute inset-0 z-0">
      <img
        src="/images/hero-winch.jpg"
        alt="ونش رفع أثاث هيدروليك حديث أمام مبنى سكني"
        class="w-full h-full object-cover object-center opacity-50"
        fetchpriority="high"
      />
      <div
        class="absolute inset-0 bg-gradient-to-l from-slate-950 via-slate-950/85 to-slate-950/55"
      />
      <div
        class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950 to-transparent"
      />
    </div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <!-- Main Content -->
        <div class="lg:col-span-7 space-y-7" data-aos="fade-up">
          <p class="text-brand-400 font-bold text-sm sm:text-base tracking-wide">
            {{ companyConfig.tagline }}
          </p>

          <h1
            class="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.2] tracking-tight"
          >
            ونش رفع عفش هيدروليك ونقل أثاث بأعلى معايير الأمان
          </h1>

          <p class="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            {{ companyConfig.description }}
          </p>

          <!-- Action Buttons -->
          <div class="flex flex-wrap items-center gap-4 pt-2">
            <a
              :href="getWhatsappLink()"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-base shadow-xl shadow-brand-500/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              <MessageCircle class="w-5 h-5" />
              <span>احجز ونش الآن عبر واتساب</span>
            </a>

            <a
              :href="`tel:${companyConfig.phone}`"
              class="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-base ring-1 ring-white/20 backdrop-blur-sm transition-all duration-300"
            >
              <Phone class="w-5 h-5 text-brand-400" />
              <span>اتصل الآن: <span dir="ltr">{{ companyConfig.phoneDisplay }}</span></span>
            </a>
          </div>

          <!-- Quick Trust Points -->
          <div class="flex flex-wrap items-center gap-x-8 gap-y-3 pt-4 text-sm text-slate-300">
            <div class="flex items-center gap-2">
              <ArrowUpFromLine class="w-4 h-4 text-brand-400" />
              <span>ارتفاع حتى الدور 25</span>
            </div>
            <div class="flex items-center gap-2">
              <ShieldCheck class="w-4 h-4 text-brand-400" />
              <span>ضمان كامل ضد الخدش</span>
            </div>
            <div class="flex items-center gap-2">
              <Clock class="w-4 h-4 text-brand-400" />
              <span>متاحون 24 ساعة</span>
            </div>
          </div>
        </div>

        <!-- Stats Panel -->
        <div
          class="lg:col-span-5"
          data-aos="fade-right"
          data-aos-delay="150"
        >
          <div
            class="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl"
          >
            <h2 class="text-white font-extrabold text-lg mb-6 flex items-center gap-2.5">
              <span class="w-2.5 h-2.5 rounded-full bg-brand-500" />
              <span>أرقام تعكس ثقة عملائنا</span>
            </h2>

            <div class="grid grid-cols-2 gap-4">
              <div
                v-for="(stat, index) in companyConfig.stats"
                :key="stat.label"
                class="rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-5 transition-colors hover:border-brand-500/40"
                data-aos="zoom-in"
                :data-aos-delay="200 + index * 75"
              >
                <div class="text-2xl sm:text-3xl font-black text-brand-400 mb-1" dir="ltr">
                  {{ stat.value }}
                </div>
                <div class="text-xs sm:text-sm text-slate-300 font-medium leading-snug">
                  {{ stat.label }}
                </div>
              </div>
            </div>

            <div class="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs sm:text-sm text-slate-300">
              <span>معاينة مجانية وتحديد السعر قبل التنفيذ</span>
              <a
                href="#quote"
                class="text-brand-400 hover:text-brand-300 font-bold underline underline-offset-4"
              >
                اطلب عرض سعر
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
