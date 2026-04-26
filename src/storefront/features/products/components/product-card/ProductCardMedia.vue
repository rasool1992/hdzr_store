<script setup lang="ts">
import { computed } from 'vue'

import type { HeaderLocale } from '@/storefront/layout/header/header.types'
import {
  getOptimizedImageUrl,
  getResponsiveImageSrcset,
} from '@/storefront/utils/image-optimization'

import type { StorefrontProduct } from '../../product.types'

const props = withDefaults(
  defineProps<{
    product: StorefrontProduct
    locale?: HeaderLocale
  }>(),
  {
    locale: 'ar',
  },
)

const fallbackLabel = computed(() => props.product.name.trim().charAt(0).toUpperCase())
const imageAlt = computed(() =>
  props.locale === 'ar'
    ? props.product.imageAlt
    : props.product.imageAltEn || props.product.imageAlt,
)
const imageSrc = computed(() =>
  props.product.imageUrl ? getOptimizedImageUrl(props.product.imageUrl, 640) : '',
)
const imageSrcset = computed(() =>
  props.product.imageUrl
    ? getResponsiveImageSrcset(props.product.imageUrl, [320, 480, 640, 960])
    : '',
)
</script>

<template>
  <div
    class="overflow-hidden rounded-[calc(var(--radius-large)+0.1rem)] bg-[linear-gradient(135deg,_var(--color-surface-container-high),_var(--color-surface-container-low))]"
  >
    <img
      v-if="props.product.imageUrl"
      :src="imageSrc"
      :srcset="imageSrcset"
      :alt="imageAlt"
      loading="lazy"
      decoding="async"
      sizes="(min-width: 1280px) 18rem, (min-width: 640px) 50vw, calc(100vw - 2rem)"
      class="h-56 w-full object-cover transition duration-300 group-hover:scale-[1.05]"
    />
    <div
      v-else
      class="text-hero-card-title flex h-56 items-center justify-center bg-[linear-gradient(135deg,_var(--color-primary),_var(--color-tertiary))] font-semibold text-[var(--color-on-primary)]"
      aria-hidden="true"
    >
      {{ fallbackLabel }}
    </div>
  </div>
</template>
