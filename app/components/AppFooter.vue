<script setup lang="ts">
import { Phone, MapPin, Clock, Facebook, MessageCircle } from 'lucide-vue-next'
import { companyConfig, getWhatsappLink } from '~/config/company'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="bg-slate-950 text-slate-300 border-t border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <!-- Brand Column -->
        <div class="space-y-4">
          <BrandLogo dark size="md" />
          <p class="text-sm text-slate-400 leading-relaxed">
            {{ companyConfig.description }}
          </p>
          <div class="flex items-center gap-3 pt-2">
            <a
              :href="companyConfig.facebookUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="صفحتنا على فيسبوك"
              class="w-10 h-10 rounded-xl bg-white/5 hover:bg-brand-500 text-slate-300 hover:text-white flex items-center justify-center transition-colors duration-200"
            >
              <Facebook class="w-5 h-5" />
            </a>
            <a
              :href="getWhatsappLink()"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تواصل عبر واتساب"
              class="w-10 h-10 rounded-xl bg-white/5 hover:bg-emerald-500 text-slate-300 hover:text-white flex items-center justify-center transition-colors duration-200"
            >
              <MessageCircle class="w-5 h-5" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-white font-extrabold text-base mb-4">روابط سريعة</h3>
          <ul class="space-y-2.5 text-sm">
            <li>
              <NuxtLink to="/#services" class="hover:text-brand-400 transition-colors">خدمات الأوناش والنقل</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/#fleet" class="hover:text-brand-400 transition-colors">أسطول الأوناش والسيارات</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/blog" class="hover:text-brand-400 transition-colors">المدونة ونصائح النقل</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/#quote" class="hover:text-brand-400 transition-colors">اطلب عرض سعر فوري</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/#faq" class="hover:text-brand-400 transition-colors">الأسئلة الشائعة</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Coverage Areas -->
        <div>
          <h3 class="text-white font-extrabold text-base mb-4">مناطق الخدمة</h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="area in companyConfig.coverageAreas.slice(0, 8)"
              :key="area"
              class="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-slate-300 border border-white/10"
            >
              {{ area }}
            </span>
          </div>
        </div>

        <!-- Contact Info -->
        <div class="space-y-4">
          <h3 class="text-white font-extrabold text-base mb-4">تواصل معنا</h3>
          <div class="space-y-3 text-sm">
            <a
              :href="`tel:${companyConfig.phone}`"
              class="flex items-center gap-3 text-slate-300 hover:text-brand-400 transition-colors"
            >
              <Phone class="w-4 h-4 text-brand-500 shrink-0" />
              <span dir="ltr" class="font-bold">{{ companyConfig.phoneDisplay }}</span>
            </a>
            <a
              :href="`tel:${companyConfig.secondaryPhone}`"
              class="flex items-center gap-3 text-slate-300 hover:text-brand-400 transition-colors"
            >
              <Phone class="w-4 h-4 text-brand-500 shrink-0" />
              <span dir="ltr" class="font-bold">{{ companyConfig.secondaryPhoneDisplay }} (واتساب)</span>
            </a>
            <a
              :href="`mailto:${companyConfig.email}`"
              class="flex items-center gap-3 text-slate-400 hover:text-brand-400 transition-colors break-all"
            >
              <span dir="ltr">{{ companyConfig.email }}</span>
            </a>
            <div class="flex items-start gap-3 text-slate-400">
              <Clock class="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
              <span>{{ companyConfig.workingHours }}</span>
            </div>
            <div class="flex items-start gap-3 text-slate-400">
              <MapPin class="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
              <span>{{ companyConfig.mainAddress }}</span>
            </div>
            <a
              :href="companyConfig.tiktokUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-block text-xs font-bold text-brand-400 hover:text-brand-300 pt-1"
            >
              تابعنا على تيك توك (@wnshhmzaa064) ←
            </a>
          </div>
        </div>
      </div>

      <div
        class="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400"
      >
        <p>© {{ currentYear }} {{ companyConfig.fullName }}. جميع الحقوق محفوظة.</p>

        <a
          :href="`https://wa.me/201099658770?text=${encodeURIComponent('مرحباً، أريد الاستفسار عن إنشاء موقع مثل موقع أوناش حمزة عبر منصة Zaydex')}`"
          target="_blank"
          rel="noopener noreferrer"
          class="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all shadow-xs hover:shadow-sm"
          dir="ltr"
        >
          <span class="text-[11px] font-bold text-slate-400">Powered by</span>
          <img
            src="/images/zaydex/logo-dark.png"
            alt="Zaydex"
            class="h-5 w-auto object-contain group-hover:scale-105 transition-transform"
          />
          <span class="text-xs font-black text-white tracking-tight">Zaydex</span>
        </a>
      </div>
    </div>
  </footer>
</template>
