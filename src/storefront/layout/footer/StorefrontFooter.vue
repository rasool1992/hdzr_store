<script setup lang="ts">
import { computed } from 'vue'

import type { HeaderLocale } from '../header/header.types'
import FooterBottomBar from './FooterBottomBar.vue'
import FooterContactInfo from './FooterContactInfo.vue'
import FooterPolicies from './FooterPolicies.vue'
import FooterQuickLinks from './FooterQuickLinks.vue'
import FooterStoreInfo from './FooterStoreInfo.vue'
import type { StorefrontFooterData } from './footer.types'

const props = withDefaults(
  defineProps<{
    footer: StorefrontFooterData
    locale?: HeaderLocale
  }>(),
  {
    locale: 'ar',
  },
)

const copy = computed(() =>
  props.locale === 'ar'
    ? {
        quickLinks: 'روابط سريعة',
        contactInfo: 'معلومات التواصل',
        policies: 'السياسات',
        phone: `الهاتف: ${props.footer.phoneNumber}`,
        whatsapp: 'تواصل عبر واتساب',
        email: props.footer.email ? `البريد: ${props.footer.email}` : '',
        copyright: `© ${props.footer.currentYear} ${props.footer.storeName} - جميع الحقوق محفوظة`,
      }
    : {
        quickLinks: 'Quick links',
        contactInfo: 'Contact info',
        policies: 'Policies',
        phone: `Phone: ${props.footer.phoneNumber}`,
        whatsapp: 'Contact on WhatsApp',
        email: props.footer.email ? `Email: ${props.footer.email}` : '',
        copyright: `© ${props.footer.currentYear} ${props.footer.storeName} - All rights reserved`,
      },
)

const whatsappHref = computed(() => {
  const rawNumber = props.footer.whatsappNumber.replace(/\D/g, '')
  return `https://wa.me/${rawNumber}`
})
</script>

<template>
  <footer
    class="relative mt-12 overflow-hidden rounded-[calc(var(--radius-large)+0.15rem)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-6 shadow-[var(--shadow-low)] sm:p-8"
  >
    <div class="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
      <FooterStoreInfo
        :store-name="footer.storeName"
        :store-logo-url="footer.storeLogoUrl"
        :short-description="footer.shortDescription"
      />

      <FooterQuickLinks :title="copy.quickLinks" :links="footer.quickLinks" />

      <FooterContactInfo
        :title="copy.contactInfo"
        :phone-label="copy.phone"
        :whatsapp-label="copy.whatsapp"
        :email-label="copy.email"
        :phone-number="footer.phoneNumber"
        :whatsapp-href="whatsappHref"
        :email="footer.email"
      />

      <FooterPolicies :title="copy.policies" :links="footer.policyLinks ?? []" />
    </div>

    <FooterBottomBar :copyright-label="copy.copyright" />
  </footer>
</template>
