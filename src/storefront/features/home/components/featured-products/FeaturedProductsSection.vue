<script setup lang="ts">
import { computed } from 'vue'

import type { StorefrontProduct } from '@/storefront/features/products/product.types'
import type { HeaderLocale } from '@/storefront/layout/header/header.types'
import FeaturedProductsEmptyState from './FeaturedProductsEmptyState.vue'
import FeaturedProductsGrid from './FeaturedProductsGrid.vue'
import FeaturedProductsHeader from './FeaturedProductsHeader.vue'
import FeaturedProductsLoadingState from './FeaturedProductsLoadingState.vue'

const props = withDefaults(
  defineProps<{
    products?: StorefrontProduct[]
    locale?: HeaderLocale
    loading?: boolean
    hasError?: boolean
  }>(),
  {
    products: () => [],
    locale: 'ar',
    loading: false,
    hasError: false,
  },
)

const emit = defineEmits<{
  addToCart: [product: StorefrontProduct]
  retry: []
}>()

const copy = computed(() =>
  props.locale === 'ar'
    ? {
        title: 'منتجات مميزة',
        description: 'مجموعة مختارة لتبدأ التصفح الفعلي وإضافة المنتجات بسرعة.',
        browseAll: 'تصفح المنتجات',
        empty: 'لا توجد منتجات حالياً',
        error: 'تعذر عرض المنتجات الآن.',
        retry: 'إعادة المحاولة',
      }
    : {
        title: 'Featured products',
        description:
          'A focused set of products to help users start browsing and adding items quickly.',
        browseAll: 'Browse products',
        empty: 'No products available right now',
        error: 'Unable to load products right now.',
        retry: 'Retry',
      },
)

const displayedProducts = computed(() => props.products.slice(0, 8))
</script>

<template>
  <section
    class="relative space-y-6 rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[linear-gradient(180deg,_var(--color-surface-container-low),_var(--color-surface))] p-6 shadow-[var(--shadow-low)] sm:p-7"
  >
    <FeaturedProductsHeader
      :title="copy.title"
      :description="copy.description"
      :browse-all-label="copy.browseAll"
    />

    <FeaturedProductsLoadingState v-if="loading" />

    <div
      v-else-if="hasError"
      class="rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-6 text-[var(--color-on-surface-variant)]"
    >
      <p>{{ copy.error }}</p>
      <button
        type="button"
        class="text-control mt-4 inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-5 font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
        @click="emit('retry')"
      >
        {{ copy.retry }}
      </button>
    </div>

    <FeaturedProductsEmptyState v-else-if="!products.length" :message="copy.empty" />

    <FeaturedProductsGrid
      v-else
      :products="displayedProducts"
      :locale="locale"
      @add-to-cart="emit('addToCart', $event)"
    />
  </section>
</template>
