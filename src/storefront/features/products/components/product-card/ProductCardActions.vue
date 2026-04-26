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

const emit = defineEmits<{
  viewDetails: [product: StorefrontProduct]
  addToCart: [product: StorefrontProduct]
}>()

const isOutOfStock = computed(() => props.product.availability === 'out-of-stock')
const browseLabel = computed(() => (props.locale === 'ar' ? 'عرض التفاصيل' : 'View details'))
const addToCartLabel = computed(() => (props.locale === 'ar' ? 'أضف للسلة' : 'Add to cart'))
</script>

<template>
  <div class="mt-auto flex flex-col gap-2 sm:flex-row">
    <button
      type="button"
      class="text-control inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[color-mix(in_srgb,var(--color-surface-container-low)_92%,transparent)] px-4 font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
      @click.stop="emit('viewDetails', props.product)"
    >
      {{ browseLabel }}
    </button>

    <button
      type="button"
      class="text-control inline-flex min-h-11 flex-1 items-center justify-center rounded-full px-4 font-semibold transition"
      :class="
        isOutOfStock
          ? 'cursor-not-allowed bg-[var(--color-surface-container-high)] text-[var(--color-on-surface-variant)]'
          : 'bg-[linear-gradient(135deg,_var(--color-primary),_var(--color-secondary))] text-[var(--color-on-primary)] hover:-translate-y-0.5 hover:opacity-95'
      "
      :aria-disabled="isOutOfStock"
      :disabled="isOutOfStock"
      @click.stop="emit('addToCart', props.product)"
    >
      {{ addToCartLabel }}
    </button>
  </div>
</template>
