<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import type { HeaderLocale } from '@/storefront/layout/header/header.types'

const props = withDefaults(
  defineProps<{
    eyebrow: string
    title: string
    description: string
    locale?: HeaderLocale
  }>(),
  {
    locale: 'ar',
  },
)

const route = useRoute()
const searchValue = computed(() => String(route.query.q ?? '').trim())
</script>

<template>
  <main class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
    <section
      class="rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-6 shadow-[var(--shadow-low)]"
    >
      <p class="text-label font-medium text-[var(--color-primary)]">
        {{ eyebrow }}
      </p>
      <h1 class="text-page-title mt-3 font-semibold text-[var(--color-on-surface)]">
        {{ title }}
      </h1>
      <p class="text-body-md mt-3 max-w-3xl text-[var(--color-on-surface-variant)]">
        {{ description }}
      </p>
      <p
        v-if="searchValue"
        class="text-label mt-6 inline-flex rounded-full bg-[var(--color-surface-container-high)] px-4 py-2 text-[var(--color-on-surface)]"
      >
        {{ props.locale === 'ar' ? 'البحث الحالي:' : 'Current search:' }} {{ searchValue }}
      </p>
    </section>
  </main>
</template>
