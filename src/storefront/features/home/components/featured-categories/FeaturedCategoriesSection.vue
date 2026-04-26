<script setup lang="ts">
import { computed } from 'vue'

import type { HeaderLocale } from '@/storefront/layout/header/header.types'

import type { FeaturedCategoryItem } from '../../featured-categories.types'
import CategoryList from './CategoryList.vue'
import CategorySectionHeader from './CategorySectionHeader.vue'

const props = withDefaults(
  defineProps<{
    categories?: FeaturedCategoryItem[]
    locale?: HeaderLocale
    loading?: boolean
    hasError?: boolean
  }>(),
  {
    categories: () => [],
    locale: 'ar',
    loading: false,
    hasError: false,
  },
)

const copy = computed(() =>
  props.locale === 'ar'
    ? {
        title: 'تصفح حسب الفئة',
        description: 'اختر الفئة الأقرب لما تبحث عنه للوصول إلى المنتجات بشكل أسرع.',
      }
    : {
        title: 'Browse by category',
        description: 'Pick the closest category to reach the right products faster.',
      },
)

const shouldHideSection = computed(
  () => props.hasError || (!props.loading && !props.categories.length),
)
const skeletonItems = computed(() => Array.from({ length: 4 }, (_, index) => `skeleton-${index}`))
</script>

<template>
  <section
    v-if="!shouldHideSection"
    class="relative space-y-6 rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[linear-gradient(180deg,_var(--color-surface-container-low),_var(--color-surface))] p-6 shadow-[var(--shadow-low)] sm:p-7"
  >
    <CategorySectionHeader :title="copy.title" :description="copy.description" />

    <div v-if="loading" class="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" aria-busy="true">
      <div class="flex gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in skeletonItems"
          :key="item"
          class="min-w-[13rem] rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-4 sm:min-w-0"
        >
          <div
            class="h-24 rounded-[var(--radius-medium)] bg-[var(--color-surface-container-high)]"
          />
          <div class="mt-4 h-5 w-28 rounded-full bg-[var(--color-surface-container-high)]" />
          <div class="mt-2 h-4 w-20 rounded-full bg-[var(--color-surface-container-highest)]" />
        </div>
      </div>
    </div>

    <CategoryList v-else :categories="categories" :locale="locale" />
  </section>
</template>
