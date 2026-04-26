<script setup lang="ts">
defineProps<{
  copyrightLabel: string
}>()
</script>

<template>
  <div
    class="text-body-sm mt-8 border-t border-[var(--color-outline-variant)] pt-5 text-[var(--color-on-surface-variant)]"
  >
    {{ copyrightLabel }}
  </div>
</template>
