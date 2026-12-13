<script setup lang="ts">
import { companyConfig } from '~/config/company'

withDefaults(
  defineProps<{
    dark?: boolean
    size?: 'sm' | 'md' | 'lg'
  }>(),
  {
    dark: false,
    size: 'md',
  }
)
</script>

<template>
  <NuxtLink
    to="/"
    class="inline-flex items-center gap-3 group focus:outline-none"
    :aria-label="companyConfig.fullName"
  >
    <!-- Professional Orange Hydraulic Crane & Shield Emblem -->
    <div
      class="relative flex items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-105 shadow-md"
      :class="[
        size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-14 h-14' : 'w-12 h-12',
        dark
          ? 'bg-gradient-to-br from-brand-500 to-brand-600 shadow-brand-500/25'
          : 'bg-gradient-to-br from-brand-500 to-brand-600 shadow-brand-500/20'
      ]"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="w-3/4 h-3/4"
        aria-hidden="true"
      >
        <!-- Hydraulic Crane Mast & Boom -->
        <path
          d="M14 50V27L38 11L43 16L23 30V50H14Z"
          fill="#FFFFFF"
        />
        <!-- Hydraulic Piston -->
        <path
          d="M19 38L31 24"
          stroke="#FED7AA"
          stroke-width="3"
          stroke-linecap="round"
        />
        <!-- Cable & Hook -->
        <path
          d="M40.5 14V24"
          stroke="#FFFFFF"
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <path
          d="M40.5 24C42.8 24 44.3 25.7 44.3 27.6C44.3 29.5 42.6 31 40.5 31C38.8 31 37.6 29.8 37.4 28.4"
          stroke="#FFFFFF"
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <!-- House / Furniture Box Silhouette -->
        <path
          d="M27 36L39 28L50 36V50H36"
          stroke="#0F172A"
          stroke-width="4.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <!-- Base Line -->
        <path
          d="M12 50H30"
          stroke="#FFFFFF"
          stroke-width="4"
          stroke-linecap="round"
        />
      </svg>
    </div>

    <div class="flex flex-col leading-tight">
      <span
        class="font-black tracking-tight"
        :class="[
          size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl',
          dark ? 'text-white' : 'text-slate-900'
        ]"
      >
        أوناش <span class="text-brand-500">حمزة</span>
      </span>
      <span
        class="text-[11px] font-bold"
        :class="dark ? 'text-slate-300' : 'text-slate-500'"
      >
        للنقل والشحن إلى جميع الجهات
      </span>
    </div>
  </NuxtLink>
</template>
