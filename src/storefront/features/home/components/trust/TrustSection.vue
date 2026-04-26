<script setup lang="ts">
import { computed } from 'vue'

import type { HeaderLocale } from '@/storefront/layout/header/header.types'

import type { TrustItem } from '../../trust.types'
import TrustItemsGrid from './TrustItemsGrid.vue'
import TrustSectionHeader from './TrustSectionHeader.vue'

const props = withDefaults(
  defineProps<{
    items?: TrustItem[]
    locale?: HeaderLocale
    loading?: boolean
  }>(),
  {
    items: () => [],
    locale: 'ar',
    loading: false,
  },
)

const copy = computed(() =>
  props.locale === 'ar'
    ? {
        title: 'لماذا تشتري منا؟',
        description: 'نقاط بسيطة وواضحة تساعد المستخدم على اتخاذ قرار الشراء بثقة أكبر.',
      }
    : {
        title: 'Why shop with us?',
        description: 'Simple and clear value points that reduce hesitation before ordering.',
      },
)

const shouldHideSection = computed(() => !props.loading && !props.items.length)
const skeletonItems = computed(() =>
  Array.from({ length: 4 }, (_, index) => `trust-skeleton-${index}`),
)
</script>

<template>
  <section
    v-if="!shouldHideSection"
    class="relative space-y-6 rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[linear-gradient(145deg,_var(--color-surface-container),_var(--color-surface-container-low))] p-6 shadow-[var(--shadow-low)] sm:p-7"
  >
    <TrustSectionHeader :title="copy.title" :description="copy.description" />

    <div v-if="loading" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-busy="true">
      <div
        v-for="item in skeletonItems"
        :key="item"
        class="rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-5 shadow-[var(--shadow-low)]"
      >
        <div class="h-12 w-12 rounded-full bg-[var(--color-surface-container-high)]" />
        <div class="mt-4 h-6 w-32 rounded-full bg-[var(--color-surface-container-high)]" />
        <div class="mt-3 h-4 w-full rounded-full bg-[var(--color-surface-container-high)]" />
        <div class="mt-2 h-4 w-3/4 rounded-full bg-[var(--color-surface-container-highest)]" />
      </div>
    </div>

    <TrustItemsGrid v-else :items="items.slice(0, 4)" />
  </section>
</template>
