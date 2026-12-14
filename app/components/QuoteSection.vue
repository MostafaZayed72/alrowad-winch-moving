<script setup lang="ts">
import { reactive, ref } from 'vue'
import { Send, Phone, CheckCircle2, MessageCircle, ChevronDown } from 'lucide-vue-next'
import { companyConfig, getWhatsappLink } from '~/config/company'

const form = reactive({
  name: '',
  phone: '',
  fromArea: '',
  toArea: '',
  floor: 'الدور الأول - الثالث',
  serviceType: 'ونش هيدروليك + نقل عفش شامل',
})

const submitted = ref(false)

function submitQuote() {
  const message = [
    `مرحباً ${companyConfig.fullName}، أرغب في الحصول على عرض سعر:`,
    `• الاسم: ${form.name || 'غير محدد'}`,
    `• الهاتف: ${form.phone || 'غير محدد'}`,
    `• من منطقة: ${form.fromArea || 'غير محدد'}`,
    `• إلى منطقة: ${form.toArea || 'غير محدد'}`,
    `• الدور: ${form.floor}`,
    `• الخدمة المطلوبة: ${form.serviceType}`,
  ].join('\n')

  submitted.value = true
  window.open(getWhatsappLink(message), '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section id="quote" class="py-16 sm:py-24 bg-slate-950 text-white relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
      <div
        class="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-900/90 border border-white/10 p-4 sm:p-10 lg:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
      >
        <!-- Left Info -->
        <div class="lg:col-span-5 space-y-5 px-1 sm:px-0" data-aos="fade-left">
          <span class="text-brand-400 font-extrabold text-sm">
            عرض سعر فوري بدون التزام
          </span>
          <h2 class="text-2xl sm:text-4xl font-black text-white leading-tight">
            احسب تكلفة نقل عفشك أو حجز الونش في دقيقة
          </h2>
          <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
            أدخل بيانات نقلك وسنرسل لك التفاصيل مباشرة عبر واتساب مع أنسب سعر وخطة تنفيذ في الموعد الذي يناسبك.
          </p>

          <div class="space-y-3 pt-1">
            <div class="flex items-center gap-3 text-sm text-slate-200">
              <CheckCircle2 class="w-5 h-5 text-brand-500 shrink-0" />
              <span>سعر نهائي واضح بدون أي مصاريف خفية</span>
            </div>
            <div class="flex items-center gap-3 text-sm text-slate-200">
              <CheckCircle2 class="w-5 h-5 text-brand-500 shrink-0" />
              <span>رد فوري خلال دقائق على مدار 24 ساعة</span>
            </div>
          </div>

          <div class="pt-2">
            <a
              :href="`tel:${companyConfig.phone}`"
              class="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-sm transition-colors"
            >
              <Phone class="w-4 h-4 text-brand-400 shrink-0" />
              <span>اتصل مباشرة: <span dir="ltr">{{ companyConfig.phoneDisplay }}</span></span>
            </a>
          </div>
        </div>

        <!-- Quote Form -->
        <form
          class="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-5 sm:p-8 text-slate-900 dark:text-white border border-slate-200/20 dark:border-slate-800 shadow-xl space-y-4 sm:space-y-5"
          data-aos="fade-right"
          @submit.prevent="submitQuote"
        >
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="quote-name" class="block text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-1.5">
                الاسم بالكامل
              </label>
              <input
                id="quote-name"
                v-model="form.name"
                type="text"
                required
                placeholder="مثال: محمد أحمد"
                class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none text-base sm:text-sm transition"
              />
            </div>

            <div>
              <label for="quote-phone" class="block text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-1.5">
                رقم الهاتف / واتساب
              </label>
              <input
                id="quote-phone"
                v-model="form.phone"
                type="tel"
                required
                dir="ltr"
                placeholder="0100 200 2325"
                class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none text-base sm:text-sm text-right transition"
              />
            </div>

            <div>
              <label for="quote-from" class="block text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-1.5">
                من منطقة
              </label>
              <input
                id="quote-from"
                v-model="form.fromArea"
                type="text"
                required
                placeholder="مثال: ميامي - الإسكندرية"
                class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none text-base sm:text-sm transition"
              />
            </div>

            <div>
              <label for="quote-to" class="block text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-1.5">
                إلى منطقة
              </label>
              <input
                id="quote-to"
                v-model="form.toArea"
                type="text"
                required
                placeholder="مثال: سموحة"
                class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none text-base sm:text-sm transition"
              />
            </div>

            <div>
              <label for="quote-floor" class="block text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-1.5">
                الدور (الطابق)
              </label>
              <div class="relative">
                <select
                  id="quote-floor"
                  v-model="form.floor"
                  class="w-full appearance-none pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-800 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none text-base sm:text-sm transition"
                >
                  <option value="الدور الأول - الثالث">الدور الأول - الثالث</option>
                  <option value="الدور الرابع - السادس">الدور الرابع - السادس</option>
                  <option value="الدور السابع - العاشر">الدور السابع - العاشر</option>
                  <option value="أعلى من الدور العاشر (حتى 17)">أعلى من الدور العاشر (حتى 17)</option>
                </select>
                <ChevronDown class="w-4 h-4 text-slate-400 pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label for="quote-service" class="block text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-1.5">
                نوع الخدمة المطلوبة
              </label>
              <div class="relative">
                <select
                  id="quote-service"
                  v-model="form.serviceType"
                  class="w-full appearance-none pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-800 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none text-base sm:text-sm transition"
                >
                  <option value="ونش هيدروليك + نقل عفش شامل">ونش هيدروليك + نقل عفش شامل</option>
                  <option value="إيجار ونش رفع أثاث فقط">إيجار ونش رفع أثاث فقط</option>
                  <option value="فك وتركيب وتغليف ونقل">فك وتركيب وتغليف ونقل</option>
                  <option value="نقل شركة أو مكتب">نقل شركة أو مكتب</option>
                </select>
                <ChevronDown class="w-4 h-4 text-slate-400 pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>

          <button
            type="submit"
            class="w-full py-3.5 sm:py-4 px-5 rounded-2xl bg-brand-500 hover:bg-brand-600 active:scale-[0.99] text-white font-extrabold text-sm sm:text-base shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            <MessageCircle class="w-5 h-5 shrink-0" />
            <span>إرسال الطلب عبر واتساب</span>
            <Send class="w-4 h-4 shrink-0" />
          </button>

          <p
            v-if="submitted"
            class="text-center text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/15 py-2.5 px-4 rounded-xl"
          >
            تم تجهيز رسالتك وفتح واتساب! فريقنا جاهز للرد عليك فوراً.
          </p>
        </form>
      </div>
    </div>
  </section>
</template>
