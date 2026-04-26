<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

import type { HeaderLocale } from '@/storefront/layout/header/header.types'

import type { StorefrontProduct } from '../../product.types'
import ProductCardActions from './ProductCardActions.vue'
import ProductCardDetails from './ProductCardDetails.vue'
import ProductCardMedia from './ProductCardMedia.vue'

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
  addToCart: [product: StorefrontProduct]
}>()

const router = useRouter()
const productName = computed(() =>
  props.locale === 'ar' ? props.product.name : props.product.nameEn || props.product.name,
)

function navigateToProduct() {
  void router.push(`/products/${props.product.slug}`)
}
</script>

<template>
  <article
    class="group relative flex h-full flex-col gap-4 overflow-hidden rounded-[calc(var(--radius-large)+0.15rem)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-4 shadow-[var(--shadow-low)] transition hover:-translate-y-0.5 hover:border-[var(--color-outline)]"
  >
    <RouterLink
      :to="`/products/${props.product.slug}`"
      class="grid gap-4 rounded-[calc(var(--radius-large)+0.1rem)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-container)]"
      :aria-label="productName"
    >
      <ProductCardMedia :product="props.product" :locale="props.locale" />
      <ProductCardDetails :product="props.product" :locale="props.locale" />
    </RouterLink>
    <ProductCardActions
      :product="props.product"
      :locale="props.locale"
      @view-details="navigateToProduct"
      @add-to-cart="emit('addToCart', $event)"
    />
  </article>
</template>
