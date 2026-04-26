<script setup lang="ts">
import ProductCard from '@/storefront/features/products/components/product-card/ProductCard.vue'
import type { StorefrontProduct } from '@/storefront/features/products/product.types'
import type { HeaderLocale } from '@/storefront/layout/header/header.types'

defineProps<{
  products: StorefrontProduct[]
  locale?: HeaderLocale
}>()

const emit = defineEmits<{
  addToCart: [product: StorefrontProduct]
}>()
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      :locale="locale"
      @add-to-cart="emit('addToCart', $event)"
    />
  </div>
</template>
