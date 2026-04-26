<script setup lang="ts">
defineProps<{
  message: string
}>()
</script>

<template>
  <div
    class="rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-6 text-[var(--color-on-surface-variant)]"
  >
    {{ message }}
  </div>
</template>
