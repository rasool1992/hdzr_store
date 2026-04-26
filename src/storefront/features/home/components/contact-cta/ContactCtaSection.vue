<script setup lang="ts">
import { computed } from 'vue'

import type { HeaderLocale } from '@/storefront/layout/header/header.types'

import type { ContactCtaData } from '../../contact-cta.types'
import ContactCtaContent from './ContactCtaContent.vue'
import ContactPageLink from './ContactPageLink.vue'
import WhatsAppButton from './WhatsAppButton.vue'

const props = withDefaults(
  defineProps<{
    cta: ContactCtaData
    locale?: HeaderLocale
    loading?: boolean
  }>(),
  {
    locale: 'ar',
    loading: false,
  },
)

const whatsappLabel = computed(() =>
  props.locale === 'ar' ? 'تواصل عبر واتساب' : 'Contact on WhatsApp',
)
const contactPageLabel = computed(() => (props.locale === 'ar' ? 'تواصل معنا' : 'Contact us'))
const whatsappHref = computed(() => {
  const rawNumber = props.cta.whatsappNumber?.replace(/\D/g, '')

  if (!rawNumber) {
    return ''
  }

  const message = encodeURIComponent(props.cta.whatsappMessage ?? '')
  return message ? `https://wa.me/${rawNumber}?text=${message}` : `https://wa.me/${rawNumber}`
})
</script>

<template>
  <section
    class="relative overflow-hidden rounded-[calc(var(--radius-large)+0.15rem)] border border-[var(--color-outline-variant)] bg-[linear-gradient(135deg,_var(--color-surface-container),_var(--color-surface-container-high))] p-6 shadow-[var(--shadow-medium)] sm:p-8"
  >
    <div
      class="absolute inset-y-0 w-56 bg-[radial-gradient(circle,_var(--hero-glow),_transparent_65%)]"
      :class="locale === 'ar' ? '-left-16' : '-right-16'"
      aria-hidden="true"
    />
    <div v-if="loading" class="space-y-4" aria-busy="true">
      <div class="h-8 w-52 rounded-full bg-[var(--color-surface-container-high)]" />
      <div class="h-5 max-w-2xl rounded-full bg-[var(--color-surface-container-high)]" />
      <div class="h-5 max-w-xl rounded-full bg-[var(--color-surface-container-highest)]" />
      <div class="flex flex-col gap-3 sm:flex-row">
        <div class="h-12 w-48 rounded-full bg-[var(--color-surface-container-high)]" />
        <div class="h-12 w-40 rounded-full bg-[var(--color-surface-container-highest)]" />
      </div>
    </div>

    <div v-else class="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <ContactCtaContent :title="cta.title" :description="cta.description" />

      <div class="flex flex-col gap-3 sm:flex-row">
        <WhatsAppButton v-if="whatsappHref" :href="whatsappHref" :label="whatsappLabel" />

        <ContactPageLink :to="cta.contactPageUrl" :label="contactPageLabel" />
      </div>
    </div>
  </section>
</template>
