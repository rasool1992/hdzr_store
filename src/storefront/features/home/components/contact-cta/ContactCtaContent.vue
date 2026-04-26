<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <div class="max-w-2xl">
    <h2 class="text-section-title font-semibold text-[var(--color-on-surface)]">
      {{ title }}
    </h2>
    <p v-if="description" class="text-body-md mt-3 text-[var(--color-on-surface-variant)]">
      {{ description }}
    </p>
  </div>
</template>
