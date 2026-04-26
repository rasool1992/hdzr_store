<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

import type { HeaderLocale } from '@/storefront/layout/header/header.types'
import {
  getOptimizedImageUrl,
  getResponsiveImageSrcset,
} from '@/storefront/utils/image-optimization'

import type { StorefrontCategory } from '../category.types'

const props = withDefaults(
  defineProps<{
    category: StorefrontCategory
    locale?: HeaderLocale
  }>(),
  {
    locale: 'ar',
  },
)

const productCountLabel = computed(() =>
  props.locale === 'ar'
    ? `${props.category.productsCount} منتج`
    : `${props.category.productsCount} products`,
)

const statusLabel = computed(() =>
  props.category.isFeatured
    ? props.locale === 'ar'
      ? 'فئة مميزة'
      : 'Featured'
    : props.locale === 'ar'
      ? 'فئة متاحة'
      : 'Available',
)

const fallbackIcon = computed(() => props.category.icon ?? '▦')
const categoryName = computed(() =>
  props.locale === 'ar' ? props.category.name : props.category.nameEn || props.category.name,
)
const categoryDescription = computed(() =>
  props.locale === 'ar'
    ? props.category.description
    : props.category.descriptionEn || props.category.description,
)
const imageSrc = computed(() =>
  props.category.imageUrl ? getOptimizedImageUrl(props.category.imageUrl, 640) : '',
)
const imageSrcset = computed(() =>
  props.category.imageUrl
    ? getResponsiveImageSrcset(props.category.imageUrl, [320, 480, 640, 960])
    : '',
)
</script>

<template>
  <RouterLink
    :to="`/categories/${category.slug}`"
    class="group grid overflow-hidden rounded-[calc(var(--radius-large)+0.1rem)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] shadow-[var(--shadow-low)] transition hover:-translate-y-0.5 hover:border-[var(--color-outline)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
  >
    <div class="relative h-44 overflow-hidden bg-[var(--color-surface-container-high)] sm:h-48">
      <img
        v-if="category.imageUrl"
        :src="imageSrc"
        :srcset="imageSrcset"
        :alt="categoryName"
        loading="lazy"
        decoding="async"
        sizes="(min-width: 1280px) 24rem, (min-width: 640px) 50vw, calc(100vw - 2rem)"
        class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]"
      />
      <div
        v-else
        class="text-hero-card-title flex h-full items-center justify-center bg-[linear-gradient(135deg,_var(--color-primary),_var(--color-tertiary))] font-semibold text-[var(--color-on-primary)]"
        aria-hidden="true"
      >
        {{ fallbackIcon }}
      </div>
    </div>

    <div class="flex min-h-[13rem] flex-col p-5">
      <div class="flex flex-wrap items-center gap-2">
        <span
          class="text-label inline-flex rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-3 py-1 font-medium text-[var(--color-on-surface-variant)]"
        >
          {{ statusLabel }}
        </span>
        <span class="text-label text-[var(--color-on-surface-variant)]">
          {{ productCountLabel }}
        </span>
      </div>

      <h2 class="text-card-title mt-4 font-semibold text-[var(--color-on-surface)]">
        {{ categoryName }}
      </h2>

      <p
        v-if="categoryDescription"
        class="text-body-sm mt-2 line-clamp-3 text-[var(--color-on-surface-variant)]"
      >
        {{ categoryDescription }}
      </p>

      <span class="text-control mt-auto pt-5 font-semibold text-[var(--color-primary)]">
        {{ locale === 'ar' ? 'عرض الفئة' : 'View category' }}
      </span>
    </div>
  </RouterLink>
</template>
