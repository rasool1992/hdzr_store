<script setup lang="ts">
import type { TrustItem } from '../../trust.types'
import TrustItemCard from './TrustItemCard.vue'

defineProps<{
  items: TrustItem[]
}>()
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <TrustItemCard v-for="item in items" :key="item.id" :item="item" />
  </div>
</template>
