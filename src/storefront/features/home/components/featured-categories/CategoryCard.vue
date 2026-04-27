<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

import type { HeaderLocale } from '@/storefront/layout/header/header.types'
import {
  getOptimizedImageUrl,
  getResponsiveImageSrcset,
} from '@/storefront/utils/image-optimization'

import type { FeaturedCategoryItem } from '../../featured-categories.types'

const props = withDefaults(
  defineProps<{
    category: FeaturedCategoryItem
    locale?: HeaderLocale
  }>(),
  {
    locale: 'ar',
  },
)

const countLabel = computed(() => {
  if (typeof props.category.productsCount !== 'number') {
    return ''
  }

  return props.locale === 'ar'
    ? `${props.category.productsCount} منتج`
    : `${props.category.productsCount} products`
})

const fallbackIcon = computed(() => props.category.icon ?? '▦')
const imageSrc = computed(() =>
  props.category.imageUrl ? getOptimizedImageUrl(props.category.imageUrl, 480) : '',
)
const imageSrcset = computed(() =>
  props.category.imageUrl
    ? getResponsiveImageSrcset(props.category.imageUrl, [240, 360, 480, 640])
    : '',
)
</script>

<template>
  <RouterLink
    :to="`/categories/${category.slug}`"
    
    class="group relative flex min-w-[13rem] flex-col gap-4 overflow-hidden rounded-[calc(var(--radius-large)+0.1rem)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-4 shadow-[var(--shadow-low)] transition hover:shadow-[var(--shadow-medium)] hover:ring-1 hover:ring-[color-mix(in_srgb,var(--color-outline)_68%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] sm:min-w-0"
  >
    <div
      class="flex h-24 items-center justify-center overflow-hidden rounded-[calc(var(--radius-medium)+0.15rem)] bg-[var(--color-surface-container-low)]"
    >
      <img
        v-if="category.imageUrl"
        :src="imageSrc"
        :srcset="imageSrcset"
        :alt="category.name"
        loading="lazy"
        decoding="async"
        sizes="(min-width: 1024px) 15rem, (min-width: 640px) 50vw, 13rem"
        class="h-full w-full object-cover"
      />
      <span v-else class="text-2xl text-[var(--color-primary)] transition" aria-hidden="true">
        {{ fallbackIcon }}
      </span>
    </div>

    <div class="space-y-2">
      <div
        class="text-label inline-flex w-fit rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-3 py-1 font-medium text-[var(--color-on-surface-variant)]"
      >
        {{ locale === 'ar' ? 'فئة رئيسية' : 'Main category' }}
      </div>
      <h3 class="text-card-title font-semibold text-[var(--color-on-surface)]">
        {{ category.name }}
      </h3>
      <p v-if="countLabel" class="text-body-sm text-[var(--color-on-surface-variant)]">
        {{ countLabel }}
      </p>
    </div>
  </RouterLink>
</template>
