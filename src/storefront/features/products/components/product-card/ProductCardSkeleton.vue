<template>
  <div
    class="rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-4 shadow-[var(--shadow-low)]"
    aria-busy="true"
  >
    <div class="h-56 rounded-[var(--radius-large)] bg-[var(--color-surface-container-high)]" />
    <div class="mt-4 h-6 w-24 rounded-full bg-[var(--color-surface-container-high)]" />
    <div class="mt-3 h-5 w-full rounded-full bg-[var(--color-surface-container-high)]" />
    <div class="mt-2 h-5 w-2/3 rounded-full bg-[var(--color-surface-container-highest)]" />
    <div class="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
      <div class="h-11 rounded-full bg-[var(--color-surface-container-high)]" />
      <div class="h-11 rounded-full bg-[var(--color-surface-container-highest)]" />
    </div>
  </div>
</template>
