<script setup lang="ts">
import { computed } from 'vue'

import ProductCardSkeleton from '@/storefront/features/products/components/product-card/ProductCardSkeleton.vue'

const skeletonItems = computed(() =>
  Array.from({ length: 4 }, (_, index) => `product-skeleton-${index}`),
)
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <ProductCardSkeleton v-for="item in skeletonItems" :key="item" />
  </div>
</template>
