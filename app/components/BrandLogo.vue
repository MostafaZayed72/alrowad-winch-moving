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
    <div
      class="relative flex items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105"
      :class="[
        size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11',
        dark ? 'bg-white/10 ring-1 ring-white/15' : 'bg-brand-50 ring-1 ring-brand-200/70'
      ]"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="w-4/5 h-4/5"
        aria-hidden="true"
      >
        <!-- Crane Boom (Orange) -->
        <path
          d="M12 52V28L38 10L44 15L22 31V52H12Z"
          fill="#F97316"
        />
        <!-- Hydraulic Piston -->
        <path
          d="M18 39L32 23"
          stroke="#EA580C"
          stroke-width="3"
          stroke-linecap="round"
        />
        <!-- Hook Cable & Hook -->
        <path
          d="M41 13V24"
          stroke="#F97316"
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <path
          d="M41 24C43.5 24 45 25.8 45 27.8C45 29.8 43.2 31.2 41 31.2C39.3 31.2 38 30 37.8 28.5"
          stroke="#F97316"
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <!-- House / Furniture Silhouette -->
        <path
          d="M25 36L38 27L52 36V52H36"
          :stroke="dark ? '#FFFFFF' : '#0F172A'"
          stroke-width="4.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M12 52H28"
          stroke="#F97316"
          stroke-width="4.5"
          stroke-linecap="round"
        />
      </svg>
    </div>

    <div class="flex flex-col leading-tight">
      <span
        class="font-extrabold tracking-tight"
        :class="[
          size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl',
          dark ? 'text-white' : 'text-slate-900'
        ]"
      >
        {{ companyConfig.name }}
        <span class="text-brand-500">للأوناش</span>
      </span>
      <span
        class="text-[11px] font-semibold"
        :class="dark ? 'text-slate-400' : 'text-slate-500'"
      >
        ونقل وتغليف الأثاث
      </span>
    </div>
  </NuxtLink>
</template>
