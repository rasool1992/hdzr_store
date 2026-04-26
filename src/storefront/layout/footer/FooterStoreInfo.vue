<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  storeName: string
  storeLogoUrl?: string
  shortDescription?: string
}>()

const brandInitial = computed(() => props.storeName.trim().charAt(0).toUpperCase())
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center gap-3">
      <img
        v-if="storeLogoUrl"
        :src="storeLogoUrl"
        :alt="storeName"
        class="h-12 w-12 rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] object-cover"
      />
      <div
        v-else
        class="text-card-title flex h-12 w-12 items-center justify-center rounded-[var(--radius-medium)] bg-[var(--color-surface-container-high)] font-semibold text-[var(--color-primary)]"
        aria-hidden="true"
      >
        {{ brandInitial }}
      </div>

      <h2 class="text-card-title font-semibold text-[var(--color-on-surface)]">
        {{ storeName }}
      </h2>
    </div>

    <p v-if="shortDescription" class="text-body-sm max-w-sm text-[var(--color-on-surface-variant)]">
      {{ shortDescription }}
    </p>
  </div>
</template>
