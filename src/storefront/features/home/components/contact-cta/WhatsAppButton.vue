<script setup lang="ts">
defineProps<{
  href: string
  label: string
}>()
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noreferrer"
    class="text-control inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 font-semibold text-[var(--color-on-primary)] transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
  >
    <span aria-hidden="true">◉</span>
    <span>{{ label }}</span>
  </a>
</template>
