<script setup lang="ts">
import type { HeaderLocale } from '@/storefront/layout/header/header.types'

import type { FeaturedCategoryItem } from '../../featured-categories.types'
import CategoryCard from './CategoryCard.vue'

defineProps<{
  categories: FeaturedCategoryItem[]
  locale?: HeaderLocale
}>()
</script>

<template>
  <div class="-mx-4 overflow-x-auto px-4 pb-1 pt-1 sm:mx-0 sm:overflow-visible sm:px-0 sm:pt-0">
    <div class="flex gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4">
      <CategoryCard
        v-for="category in categories"
        :key="category.id"
        :category="category"
        :locale="locale"
      />
    </div>
  </div>
</template>
