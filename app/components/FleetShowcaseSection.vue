<script setup lang="ts">
import { CheckCircle2, Phone } from 'lucide-vue-next'
import { companyConfig } from '~/config/company'
</script>

<template>
  <section id="fleet" class="py-20 sm:py-24 bg-white dark:bg-slate-950 overflow-hidden transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      <!-- Row 1: Hydraulic Winches & Fleet -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div class="lg:col-span-6" data-aos="fade-left">
          <div class="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
            <img
              src="/images/real-fleet.jpg"
              alt="أسطول أوناش حمزة الهيدروليك وسيارات نقل الأثاث المغلقة"
              class="w-full h-[360px] sm:h-[420px] object-cover"
              loading="lazy"
            />
            <div
              class="absolute bottom-4 right-4 left-4 bg-slate-950/85 backdrop-blur-md text-white rounded-2xl p-4 flex items-center justify-between"
            >
              <div>
                <p class="text-xs text-brand-400 font-bold">أسطول شركة أوناش حمزة</p>
                <p class="text-sm font-extrabold">أوناش هيدروليك وسيارات مغلقة خدمة 24 ساعة</p>
              </div>
              <span class="px-3 py-1 rounded-xl bg-brand-500 text-xs font-extrabold">
                جميع الجهات
              </span>
            </div>
          </div>
        </div>

        <div class="lg:col-span-6 space-y-6" data-aos="fade-right">
          <span class="text-brand-600 dark:text-brand-400 font-extrabold text-sm">
            تجهيزات عالمية لسلامة منقولاتك
          </span>
          <h2 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
            أوناش هيدروليك حديثة وسيارات نقل مغلقة لجميع المسافات
          </h2>
          <p class="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            نعتمد على أحدث جيل من الأوناش الهيدروليكية الألمانية والإيطالية المزودة بأنظمة اتزان تلقائية ومنصة مبطنة تمنع احتكاك الأثاث بواجهة العقار، بالإضافة إلى سيارات نقل مغلقة تحمي العفش من الشمس والأمطار.
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            <div class="flex items-start gap-2.5">
              <CheckCircle2 class="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <span class="text-sm font-bold text-slate-800 dark:text-slate-200">وصول حتى الدور الـ 17 بأمان</span>
            </div>
            <div class="flex items-start gap-2.5">
              <CheckCircle2 class="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <span class="text-sm font-bold text-slate-800 dark:text-slate-200">أوناش مخصصة للشوارع الضيقة</span>
            </div>
            <div class="flex items-start gap-2.5">
              <CheckCircle2 class="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <span class="text-sm font-bold text-slate-800 dark:text-slate-200">صناديق سيارات مبطنة بالفوم</span>
            </div>
            <div class="flex items-start gap-2.5">
              <CheckCircle2 class="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <span class="text-sm font-bold text-slate-800 dark:text-slate-200">تتبع فوري والتزام بالمواعيد</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Row 2: Professional Packing & Carpentry -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div class="lg:col-span-6 order-2 lg:order-1 space-y-6" data-aos="fade-left">
          <span class="text-brand-600 dark:text-brand-400 font-extrabold text-sm">
            فريق مدرب وخامات تغليف مستوردة
          </span>
          <h2 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
            تغليف احترافي وفك وتركيب على يد فنيين متخصصين
          </h2>
          <p class="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            لا تقتصر خدمتنا على الرفع والنقل فقط؛ بل نوفر نجارين وفنيي تكييف وكهرباء لفك جميع الغرف والمطابخ والأجهزة وتغليفها بالبابلز والكراتين المقواة قبل تحريكها، ثم إعادة تركيبها بدقة في منزلك الجديد.
          </p>

          <div class="pt-2">
            <a
              :href="`tel:${companyConfig.phone}`"
              class="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-slate-900 dark:bg-brand-500 hover:bg-brand-500 dark:hover:bg-brand-600 text-white font-bold text-sm transition-colors duration-300"
            >
              <Phone class="w-4 h-4" />
              <span>احجز معاينة مجانية الآن</span>
            </a>
          </div>
        </div>

        <div class="lg:col-span-6 order-1 lg:order-2" data-aos="fade-right">
          <div class="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
            <img
              src="/images/packing-service.jpg"
              alt="فريق تغليف الأثاث المحترف أثناء تغليف الأريكة بالبابلز والاسترتش"
              class="w-full h-[360px] sm:h-[420px] object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
