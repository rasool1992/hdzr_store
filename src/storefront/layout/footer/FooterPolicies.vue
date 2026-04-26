<script setup lang="ts">
import { RouterLink } from 'vue-router'

import type { FooterLinkItem } from './footer.types'

defineProps<{
  title: string
  links: FooterLinkItem[]
}>()
</script>

<template>
  <div v-if="links.length" class="space-y-4">
    <h3 class="text-label font-semibold uppercase text-[var(--color-on-surface)]">
      {{ title }}
    </h3>

    <nav class="flex flex-col gap-3">
      <RouterLink
        v-for="link in links"
        :key="link.href"
        :to="link.href"
        class="text-body-sm text-[var(--color-on-surface-variant)] transition hover:text-[var(--color-primary)]"
      >
        {{ link.label }}
      </RouterLink>
    </nav>
  </div>
</template>
