<script setup lang="ts">
import { computed } from 'vue'

import type { HeaderLocale } from '@/storefront/layout/header/header.types'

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

const priceLabel = computed(() =>
  new Intl.NumberFormat(props.locale === 'ar' ? 'ar' : 'en', {
    style: 'currency',
    currency: props.product.currencyCode,
    maximumFractionDigits: 0,
  }).format(props.product.price),
)

const availabilityLabel = computed(() =>
  props.product.availability === 'out-of-stock'
    ? props.locale === 'ar'
      ? 'غير متوفر'
      : 'Out of stock'
    : '',
)
const productName = computed(() =>
  props.locale === 'ar' ? props.product.name : props.product.nameEn || props.product.name,
)
</script>

<template>
  <div class="space-y-3">
    <div class="flex items-start justify-between gap-3">
      <p class="text-price font-semibold text-[var(--color-primary)] tabular-nums">
        {{ priceLabel }}
      </p>
      <span
        v-if="availabilityLabel"
        class="text-label inline-flex rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-high)] px-3 py-1 font-medium text-[var(--color-on-surface-variant)]"
      >
        {{ availabilityLabel }}
      </span>
    </div>

    <p
      class="text-product-title line-clamp-2 min-h-[3.55rem] font-semibold text-[var(--color-on-surface)] transition group-hover:text-[var(--color-primary)]"
    >
      {{ productName }}
    </p>
  </div>
</template>
