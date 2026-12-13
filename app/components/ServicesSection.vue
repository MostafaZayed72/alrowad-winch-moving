<script setup lang="ts">
import {
  Truck,
  PackageCheck,
  Wrench,
  ShieldCheck,
  Building2,
  ArrowUpFromLine,
  Check,
  ArrowLeft,
} from 'lucide-vue-next'
import { companyConfig, getWhatsappLink, type ServiceItem } from '~/config/company'

const iconMap: Record<ServiceItem['icon'], any> = {
  crane: ArrowUpFromLine,
  truck: Truck,
  package: PackageCheck,
  wrench: Wrench,
  shield: ShieldCheck,
  building: Building2,
}
</script>

<template>
  <section id="services" class="py-20 sm:py-24 bg-slate-50 dark:bg-slate-900/60 transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Heading -->
      <div class="max-w-2xl mb-14" data-aos="fade-up">
        <span class="text-brand-600 dark:text-brand-400 font-extrabold text-sm tracking-wide">
          خدماتنا المتكاملة
        </span>
        <h2 class="mt-2 text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
          كل ما تحتاجه لنقل أثاثك بأمان وسرعة
        </h2>
        <p class="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
          نقدم منظومة متكاملة تبدأ من الفك والتغليف المحكم، مروراً بالرفع والإنزال بأحدث الأوناش الهيدروليكية، وحتى التركيب في منزلك الجديد.
        </p>
      </div>

      <!-- Services Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <article
          v-for="(service, idx) in companyConfig.services"
          :key="service.id"
          class="group bg-white dark:bg-slate-900 rounded-3xl p-7 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-brand-300 dark:hover:border-brand-500/50 transition-all duration-300 flex flex-col justify-between"
          data-aos="fade-up"
          :data-aos-delay="idx * 80"
        >
          <div>
            <div class="flex items-center justify-between gap-3 mb-6">
              <div
                class="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300"
              >
                <component :is="iconMap[service.icon]" class="w-7 h-7" />
              </div>
              <span
                class="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                {{ service.badge }}
              </span>
            </div>

            <h3 class="text-xl font-extrabold text-slate-900 dark:text-white mb-3">
              {{ service.title }}
            </h3>

            <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
              {{ service.description }}
            </p>

            <ul class="space-y-2 mb-6">
              <li
                v-for="point in service.highlights"
                :key="point"
                class="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 font-medium"
              >
                <Check class="w-4 h-4 text-brand-500 shrink-0" />
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>

          <a
            :href="getWhatsappLink(`مرحباً، أرغب في الاستفسار عن خدمة: ${service.title}`)"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 text-sm font-extrabold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 pt-4 border-t border-slate-100 dark:border-slate-800"
          >
            <span>اطلب الخدمة الآن</span>
            <ArrowLeft class="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
