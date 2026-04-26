<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{
  title: string
  description?: string
  browseAllLabel: string
}>()
</script>

<template>
  <div
    class="flex flex-col gap-4 rounded-[var(--radius-large)] bg-[var(--color-surface)] sm:flex-row sm:items-end sm:justify-between"
  >
    <div class="max-w-[42rem]">
      <h2 class="text-section-title font-semibold text-[var(--color-on-surface)]">
        {{ title }}
      </h2>
      <p
        v-if="description"
        class="text-body-md mt-3 max-w-[38rem] text-[var(--color-on-surface-variant)]"
      >
        {{ description }}
      </p>
    </div>

    <RouterLink
      to="/products"
      class="text-control inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-5 font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
    >
      {{ browseAllLabel }}
    </RouterLink>
  </div>
</template>
