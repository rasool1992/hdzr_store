<script setup lang="ts">
import type { TrustItem } from '../../trust.types'

defineProps<{
  item: TrustItem
}>()
</script>

<template>
  <article
    class="rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-5 shadow-[var(--shadow-low)]"
  >
    <div
      class="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-surface-container-high)] text-xl text-[var(--color-primary)]"
      aria-hidden="true"
    >
      {{ item.icon }}
    </div>

    <h3 class="text-card-title mt-4 font-semibold text-[var(--color-on-surface)]">
      {{ item.title }}
    </h3>

    <p v-if="item.description" class="text-body-sm mt-2 text-[var(--color-on-surface-variant)]">
      {{ item.description }}
    </p>
  </article>
</template>
