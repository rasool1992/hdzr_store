<script setup lang="ts">
import { computed, ref } from 'vue'

import type { HeaderLocale } from '@/storefront/layout/header/header.types'

const props = withDefaults(
  defineProps<{
    locale?: HeaderLocale
  }>(),
  {
    locale: 'ar',
  },
)

const copy = computed(() =>
  props.locale === 'ar'
    ? {
        eyebrow: 'تواصل معنا',
        title: 'نحن قريبون قبل الطلب وبعده',
        description:
          'أرسل استفسارك عن المنتجات أو الطلبات، وسنساعدك بأوضح طريقة ممكنة خلال ساعات العمل.',
        phone: 'اتصال مباشر',
        whatsapp: 'واتساب',
        email: 'البريد الإلكتروني',
        address: 'العنوان',
        hours: 'أوقات العمل',
        phoneValue: '0770 123 4567',
        whatsappValue: 'مراسلة عبر واتساب',
        emailValue: 'hello@modernhome.iq',
        addressValue: 'بغداد، العراق',
        hoursValue: 'السبت إلى الخميس، 10 صباحًا حتى 8 مساءً',
        formTitle: 'أرسل رسالة',
        name: 'الاسم',
        message: 'الرسالة',
        namePlaceholder: 'اكتب اسمك',
        messagePlaceholder: 'كيف يمكننا مساعدتك؟',
        send: 'إرسال عبر واتساب',
      }
    : {
        eyebrow: 'Contact us',
        title: 'We are close before and after the order',
        description:
          'Send your product or order question, and we will help with a clear answer during working hours.',
        phone: 'Direct call',
        whatsapp: 'WhatsApp',
        email: 'Email',
        address: 'Address',
        hours: 'Working hours',
        phoneValue: '0770 123 4567',
        whatsappValue: 'Message on WhatsApp',
        emailValue: 'hello@modernhome.iq',
        addressValue: 'Baghdad, Iraq',
        hoursValue: 'Saturday to Thursday, 10 AM to 8 PM',
        formTitle: 'Send a message',
        name: 'Name',
        message: 'Message',
        namePlaceholder: 'Your name',
        messagePlaceholder: 'How can we help?',
        send: 'Send on WhatsApp',
      },
)

const senderName = ref('')
const messageText = ref('')

const whatsappHref = computed(() => {
  const message =
    props.locale === 'ar'
      ? 'مرحباً، لدي استفسار بخصوص المتجر.'
      : 'Hello, I have a question about the store.'

  return `https://wa.me/9647701234567?text=${encodeURIComponent(message)}`
})

const whatsappSubmitHref = computed(() => {
  const fallbackMessage =
    props.locale === 'ar'
      ? 'مرحباً، لدي استفسار بخصوص المتجر.'
      : 'Hello, I have a question about the store.'
  const name = senderName.value.trim()
  const message = messageText.value.trim()
  const parts = [
    name ? (props.locale === 'ar' ? `الاسم: ${name}` : `Name: ${name}`) : '',
    message || fallbackMessage,
  ].filter(Boolean)

  return `https://wa.me/9647701234567?text=${encodeURIComponent(parts.join('\n'))}`
})

const contactItems = computed(() => [
  {
    id: 'phone',
    title: copy.value.phone,
    value: copy.value.phoneValue,
    href: 'tel:07701234567',
    iconPath:
      'M6.6 3.8 8.2 7c.2.5.1 1-.3 1.3l-.9.7a10.2 10.2 0 0 0 4 4l.7-.9c.3-.4.8-.5 1.3-.3l3.2 1.6c.5.2.8.8.6 1.4-.4 1.4-1.7 2.3-3.2 2.1C8 16.2 3.8 12 3.1 6.4 2.9 4.9 3.8 3.6 5.2 3.2c.6-.2 1.2.1 1.4.6Z',
  },
  {
    id: 'whatsapp',
    title: copy.value.whatsapp,
    value: copy.value.whatsappValue,
    href: whatsappHref.value,
    iconPath:
      'M10 3.2a6.8 6.8 0 0 0-5.8 10.3l-.8 3.1 3.2-.8A6.8 6.8 0 1 0 10 3.2Zm-2.1 4c.2 0 .4 0 .5.3l.6 1.3c.1.2 0 .4-.1.5l-.4.5c.5 1 1.3 1.8 2.4 2.3l.5-.6c.1-.2.4-.2.6-.1l1.3.6c.2.1.3.3.3.5 0 .7-.6 1.3-1.3 1.3-2.7-.1-6-3.1-6.1-6 0-.7.5-1.3 1.2-1.3Z',
  },
  {
    id: 'email',
    title: copy.value.email,
    value: copy.value.emailValue,
    href: 'mailto:hello@modernhome.iq',
    iconPath:
      'M3.5 5.5h13v9h-13v-9Zm.7.6 5.8 4.3 5.8-4.3M4.5 14l3.8-3.2M15.5 14l-3.8-3.2',
  },
])
</script>

<template>
  <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
    <section class="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
      <div class="space-y-6">
        <div>
          <p class="text-label font-medium text-[var(--color-primary)]">
            {{ copy.eyebrow }}
          </p>
          <h1 class="text-page-title mt-3 max-w-2xl font-semibold text-[var(--color-on-surface)]">
            {{ copy.title }}
          </h1>
          <p class="text-body-md mt-4 max-w-2xl text-[var(--color-on-surface-variant)]">
            {{ copy.description }}
          </p>
        </div>

        <div class="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          <a
            v-for="item in contactItems"
            :key="item.id"
            :href="item.href"
            class="group flex min-h-24 items-center gap-4 rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-4 text-[var(--color-on-surface)] shadow-[var(--shadow-low)] transition hover:border-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            :target="item.id === 'whatsapp' ? '_blank' : undefined"
            :rel="item.id === 'whatsapp' ? 'noreferrer' : undefined"
          >
            <span
              class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-container-high)] text-[var(--color-primary)] transition group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-on-primary)]"
              aria-hidden="true"
            >
              <svg class="h-5 w-5" viewBox="0 0 20 20" fill="none">
                <path
                  :d="item.iconPath"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.55"
                />
              </svg>
            </span>
            <span class="min-w-0">
              <span class="text-label block font-semibold">{{ item.title }}</span>
              <span class="text-body-sm mt-1 block break-words text-[var(--color-on-surface-variant)]">
                {{ item.value }}
              </span>
            </span>
          </a>
        </div>

        <div
          class="rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] p-4"
        >
          <div class="grid gap-4 sm:grid-cols-2">
            <div>
              <p class="text-label font-semibold text-[var(--color-on-surface)]">
                {{ copy.address }}
              </p>
              <p class="text-body-sm mt-1 text-[var(--color-on-surface-variant)]">
                {{ copy.addressValue }}
              </p>
            </div>
            <div>
              <p class="text-label font-semibold text-[var(--color-on-surface)]">
                {{ copy.hours }}
              </p>
              <p class="text-body-sm mt-1 text-[var(--color-on-surface-variant)]">
                {{ copy.hoursValue }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <form
        class="rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-5 shadow-[var(--shadow-low)] sm:p-6"
        @submit.prevent
      >
        <h2 class="text-section-title font-semibold text-[var(--color-on-surface)]">
          {{ copy.formTitle }}
        </h2>

        <div class="mt-5 grid gap-4">
          <label class="grid gap-2">
            <span class="text-label font-medium text-[var(--color-on-surface-variant)]">
              {{ copy.name }}
            </span>
            <input
              v-model="senderName"
              name="name"
              type="text"
              class="text-control min-h-12 rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-4 text-[var(--color-on-surface)] outline-none transition placeholder:text-[var(--color-on-surface-variant)] focus:border-[var(--color-primary)]"
              :placeholder="copy.namePlaceholder"
            />
          </label>

          <label class="grid gap-2">
            <span class="text-label font-medium text-[var(--color-on-surface-variant)]">
              {{ copy.message }}
            </span>
            <textarea
              v-model="messageText"
              name="text"
              rows="6"
              class="text-control rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-4 py-3 text-[var(--color-on-surface)] outline-none transition placeholder:text-[var(--color-on-surface-variant)] focus:border-[var(--color-primary)]"
              :placeholder="copy.messagePlaceholder"
            />
          </label>
        </div>

        <a
          :href="whatsappSubmitHref"
          target="_blank"
          rel="noreferrer"
          class="text-control mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--color-primary)] px-6 font-semibold text-[var(--color-on-primary)] transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 sm:w-auto"
        >
          {{ copy.send }}
        </a>
      </form>
    </section>
  </main>
</template>
