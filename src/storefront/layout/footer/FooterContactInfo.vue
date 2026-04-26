<script setup lang="ts">
defineProps<{
  title: string
  phoneLabel: string
  whatsappLabel: string
  emailLabel?: string
  phoneNumber: string
  whatsappHref: string
  email?: string
}>()
</script>

<template>
  <div class="space-y-4">
    <h3 class="text-label font-semibold uppercase text-[var(--color-on-surface)]">
      {{ title }}
    </h3>

    <div class="text-body-sm flex flex-col gap-3 text-[var(--color-on-surface-variant)]">
      <a
        :href="`tel:${phoneNumber}`"
        class="rounded-[var(--radius-small)] transition hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
      >
        {{ phoneLabel }}
      </a>

      <a
        :href="whatsappHref"
        target="_blank"
        rel="noreferrer"
        class="rounded-[var(--radius-small)] transition hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
      >
        {{ whatsappLabel }}
      </a>

      <a
        v-if="email"
        :href="`mailto:${email}`"
        class="rounded-[var(--radius-small)] transition hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
      >
        {{ emailLabel }}
      </a>
    </div>
  </div>
</template>
