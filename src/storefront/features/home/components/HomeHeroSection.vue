<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'

import type { HeaderDirection, HeaderLocale } from '@/storefront/layout/header/header.types'
import {
  getOptimizedImageUrl,
  getResponsiveImageSrcset,
} from '@/storefront/utils/image-optimization'

import type { HomeHeroSlide } from '../hero.types'

const props = withDefaults(
  defineProps<{
    slides?: HomeHeroSlide[]
    locale?: HeaderLocale
    direction?: HeaderDirection
    loading?: boolean
  }>(),
  {
    slides: () => [],
    locale: 'ar',
    direction: 'rtl',
    loading: false,
  },
)

const currentSlideIndex = ref(0)
const dragStartX = ref<number | null>(null)
const dragStartY = ref<number | null>(null)
const isDraggingSlide = ref(false)

const activeSlide = computed(() => props.slides[currentSlideIndex.value] ?? null)
const hasMultipleSlides = computed(() => props.slides.length > 1)
const previousArrowPositionClass = computed(() =>
  props.direction === 'rtl' ? 'right-5' : 'left-5',
)
const nextArrowPositionClass = computed(() => (props.direction === 'rtl' ? 'left-5' : 'right-5'))
const slideCopySpacingClass = computed(() => (props.direction === 'rtl' ? 'lg:pr-14' : 'lg:pl-14'))
const mobileCtaAlignmentClass = computed(() =>
  props.direction === 'rtl'
    ? 'bottom-5 left-4 sm:bottom-7 sm:left-6 lg:static'
    : 'bottom-5 right-4 sm:bottom-7 sm:right-6 lg:static',
)
const carouselRegionLabel = computed(() =>
  props.locale === 'ar' ? 'سلايدر العروض الرئيسية' : 'Main promotions carousel',
)
const previousLabel = computed(() => (props.locale === 'ar' ? 'السابق' : 'Previous'))
const nextLabel = computed(() => (props.locale === 'ar' ? 'التالي' : 'Next'))
const slidePositionLabel = computed(() => {
  const totalSlides = props.slides.length
  const currentPosition = currentSlideIndex.value + 1

  return props.locale === 'ar'
    ? `الشريحة ${currentPosition} من ${totalSlides}`
    : `Slide ${currentPosition} of ${totalSlides}`
})
const heroImageSizes = '(min-width: 1280px) 35rem, (min-width: 1024px) 42vw, calc(100vw - 3rem)'
const fallbackCopy = computed(() =>
  props.locale === 'ar'
    ? {
        title: 'اكتشف منتجات المتجر بسهولة',
        description: 'ابدأ التصفح من الأقسام والمنتجات الأبرز بدون أي تعقيد.',
        ctaLabel: 'تصفح المنتجات',
        ctaTarget: '/products',
      }
    : {
        title: 'Discover the store with less friction',
        description: 'Start browsing key products and categories without any extra complexity.',
        ctaLabel: 'Browse products',
        ctaTarget: '/products',
      },
)

function goToSlide(index: number) {
  if (!props.slides.length) {
    return
  }

  const lastIndex = props.slides.length - 1

  if (index < 0) {
    currentSlideIndex.value = lastIndex
    return
  }

  if (index > lastIndex) {
    currentSlideIndex.value = 0
    return
  }

  currentSlideIndex.value = index
}

function goToPreviousSlide() {
  goToSlide(currentSlideIndex.value - 1)
}

function goToNextSlide() {
  goToSlide(currentSlideIndex.value + 1)
}

function goToSlideFromDrag(dragDistanceX: number) {
  const shouldGoToNext = props.direction === 'rtl' ? dragDistanceX > 0 : dragDistanceX < 0

  if (shouldGoToNext) {
    goToNextSlide()
    return
  }

  goToPreviousSlide()
}

function getHeroImageSrcset(imageUrl: string) {
  return getResponsiveImageSrcset(imageUrl, [640, 960, 1280, 1600], {
    fit: 'crop',
    quality: 76,
  })
}

function slideIndicatorLabel(index: number) {
  const position = index + 1

  return props.locale === 'ar' ? `الانتقال إلى الشريحة ${position}` : `Go to slide ${position}`
}

function isInteractiveTarget(target: EventTarget | null) {
  return (
    target instanceof Element &&
    Boolean(target.closest('a, button, input, textarea, select, label'))
  )
}

function resetDragState() {
  dragStartX.value = null
  dragStartY.value = null
  isDraggingSlide.value = false
}

function handleSlidePointerDown(event: PointerEvent) {
  if (!hasMultipleSlides.value || isInteractiveTarget(event.target)) {
    return
  }

  if (event.pointerType === 'mouse' && event.button !== 0) {
    return
  }

  dragStartX.value = event.clientX
  dragStartY.value = event.clientY
  isDraggingSlide.value = true

  if (event.currentTarget instanceof HTMLElement) {
    event.currentTarget.setPointerCapture(event.pointerId)
  }
}

function handleSlidePointerUp(event: PointerEvent) {
  if (dragStartX.value === null || dragStartY.value === null) {
    return
  }

  const dragDistanceX = event.clientX - dragStartX.value
  const dragDistanceY = event.clientY - dragStartY.value
  const horizontalDistance = Math.abs(dragDistanceX)
  const verticalDistance = Math.abs(dragDistanceY)

  resetDragState()

  if (event.currentTarget instanceof HTMLElement) {
    event.currentTarget.releasePointerCapture(event.pointerId)
  }

  if (horizontalDistance < 52 || horizontalDistance < verticalDistance) {
    return
  }

  goToSlideFromDrag(dragDistanceX)
}

function handleCarouselKeydown(event: KeyboardEvent) {
  if (!hasMultipleSlides.value) {
    return
  }

  if (event.key === 'Home') {
    event.preventDefault()
    goToSlide(0)
    return
  }

  if (event.key === 'End') {
    event.preventDefault()
    goToSlide(props.slides.length - 1)
    return
  }

  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    props.direction === 'rtl' ? goToNextSlide() : goToPreviousSlide()
    return
  }

  if (event.key === 'ArrowRight') {
    event.preventDefault()
    props.direction === 'rtl' ? goToPreviousSlide() : goToNextSlide()
  }
}

watch(
  () => props.slides,
  (slides) => {
    if (!slides.length) {
      currentSlideIndex.value = 0
      return
    }

    if (currentSlideIndex.value > slides.length - 1) {
      currentSlideIndex.value = 0
    }
  },
)
</script>

<template>
  <section
    class="relative overflow-hidden rounded-[calc(var(--radius-large)+0.25rem)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] shadow-[var(--shadow-low)]"
  >
    <div
      v-if="loading"
      class="relative grid min-h-[28rem] gap-8 px-6 py-7 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-10"
      aria-busy="true"
    >
      <div class="space-y-4">
        <div class="h-6 w-32 rounded-full bg-[var(--color-surface-container-high)]" />
        <div
          class="h-14 max-w-xl rounded-[var(--radius-medium)] bg-[var(--color-surface-container-high)]"
        />
        <div
          class="h-20 max-w-2xl rounded-[var(--radius-medium)] bg-[var(--color-surface-container-high)]"
        />
        <div class="h-12 w-44 rounded-full bg-[var(--color-surface-container-highest)]" />
      </div>
      <div
        class="hidden h-72 rounded-[calc(var(--radius-large)+0.25rem)] bg-[var(--color-surface-container-high)] lg:block"
      />
    </div>

    <template v-else-if="activeSlide">
      <div
        class="relative min-h-[23rem] touch-pan-y select-none overflow-hidden sm:min-h-[27rem] lg:grid lg:min-h-[28rem] lg:gap-10 lg:overflow-visible lg:px-10 lg:py-7 lg:grid-cols-[1.08fr_0.92fr] lg:items-start"
        :class="hasMultipleSlides ? (isDraggingSlide ? 'cursor-grabbing' : 'cursor-grab') : ''"
        role="region"
        aria-roledescription="carousel"
        :aria-label="carouselRegionLabel"
        :tabindex="hasMultipleSlides ? 0 : -1"
        @pointerdown="handleSlidePointerDown"
        @pointerup="handleSlidePointerUp"
        @pointercancel="resetDragState"
        @keydown="handleCarouselKeydown"
      >
        <template v-if="hasMultipleSlides">
          <button
            type="button"
            class="absolute top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] shadow-[var(--shadow-low)] transition hover:border-[var(--color-primary)] hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] lg:flex"
            :class="previousArrowPositionClass"
            :aria-label="previousLabel"
            @click="goToPreviousSlide"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              class="h-7 w-7"
              fill="none"
              stroke="currentColor"
              stroke-width="2.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                :d="direction === 'rtl' ? 'M8 12h8 M12 8l4 4-4 4' : 'M16 12H8 M12 8l-4 4 4 4'"
              />
            </svg>
          </button>

          <button
            type="button"
            class="absolute top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] shadow-[var(--shadow-low)] transition hover:border-[var(--color-primary)] hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] lg:flex"
            :class="nextArrowPositionClass"
            :aria-label="nextLabel"
            @click="goToNextSlide"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              class="h-7 w-7"
              fill="none"
              stroke="currentColor"
              stroke-width="2.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                :d="direction === 'rtl' ? 'M16 12H8 M12 8l-4 4 4 4' : 'M8 12h8 M12 8l4 4-4 4'"
              />
            </svg>
          </button>
        </template>

        <div
          class="relative z-10 flex min-h-[23rem] max-w-md flex-col justify-start px-4 pb-24 pt-7 text-start sm:min-h-[27rem] sm:px-6 sm:pb-28 sm:pt-9 lg:block lg:min-h-0 lg:max-w-2xl lg:p-0"
          :class="slideCopySpacingClass"
        >
          <div
            class="w-fit max-w-[min(22rem,calc(100vw-3rem))] rounded-[var(--radius-large)] border border-[color-mix(in_srgb,var(--color-outline-variant)_72%,transparent)] bg-[color-mix(in_srgb,var(--color-surface)_88%,transparent)] p-3 shadow-[var(--shadow-low)] backdrop-blur-[2px] lg:max-w-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none"
          >
            <p
              class="text-label inline-flex w-fit rounded-full border border-[color-mix(in_srgb,var(--color-on-primary)_22%,transparent)] bg-[color-mix(in_srgb,var(--color-surface)_86%,transparent)] px-3 py-1.5 font-medium text-[var(--color-primary)] shadow-[var(--shadow-low)] lg:border-[var(--color-outline-variant)] lg:bg-[var(--color-surface-container-low)] lg:px-4 lg:py-2 lg:shadow-none"
            >
              {{ activeSlide.supportingLabel }}
            </p>

            <h1
              class="text-card-title mt-3 line-clamp-2 max-w-[18ch] break-words font-semibold text-[var(--color-on-surface)] sm:text-section-title lg:mt-6 lg:line-clamp-3 lg:min-h-[3.48em] lg:max-w-[15ch] lg:text-hero-title"
            >
              {{ activeSlide.title }}
            </h1>
          </div>

          <p
            v-if="activeSlide.description"
            class="text-body-lg mt-6 hidden line-clamp-3 min-h-[5.2rem] max-w-[36rem] text-[var(--color-on-surface-variant)] lg:block"
          >
            {{ activeSlide.description }}
          </p>

          <div
            class="absolute z-20 flex max-w-[calc(100%-2rem)] flex-wrap items-center gap-3 lg:mt-6 sm:max-w-[calc(100%-3rem)]"
            :class="[
              mobileCtaAlignmentClass,
              hasMultipleSlides ? 'bottom-20 sm:bottom-24 lg:bottom-auto' : '',
            ]"
          >
            <RouterLink
              :to="activeSlide.ctaTarget"
              class="text-control inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-primary)] px-5 font-semibold text-[var(--color-on-primary)] transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 sm:px-6"
            >
              {{ activeSlide.ctaLabel }}
            </RouterLink>

            <RouterLink
              to="/products"
              class="text-control hidden min-h-12 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-5 font-medium text-[var(--color-on-surface)] shadow-[var(--shadow-low)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] lg:inline-flex"
            >
              {{ locale === 'ar' ? 'كل المنتجات' : 'All products' }}
            </RouterLink>
          </div>
        </div>

        <div class="absolute inset-0 z-0 lg:relative lg:inset-auto">
          <div
            class="relative h-full overflow-hidden bg-[var(--color-surface-container-high)] lg:rounded-[calc(var(--radius-large)+0.4rem)] lg:border lg:border-[var(--color-outline-variant)] lg:p-3 lg:shadow-[var(--shadow-low)]"
          >
            <img
              v-if="activeSlide.imageUrl"
              :src="getOptimizedImageUrl(activeSlide.imageUrl, 1200, { fit: 'crop', quality: 76 })"
              :srcset="getHeroImageSrcset(activeSlide.imageUrl)"
              :sizes="heroImageSizes"
              :alt="activeSlide.imageAlt"
              loading="eager"
              fetchpriority="high"
              decoding="async"
              class="h-full w-full object-cover lg:h-[25rem] lg:rounded-[var(--radius-large)]"
              draggable="false"
            />
            <div
              v-else
              class="flex h-full flex-col justify-end bg-[var(--color-surface-container-low)] p-6 text-[var(--color-on-surface)] lg:h-[25rem] lg:rounded-[var(--radius-large)]"
            >
              <p class="text-caption font-medium uppercase text-[var(--color-on-surface-variant)]">
                {{ activeSlide.type }}
              </p>
              <p
                class="text-hero-card-title mt-3 line-clamp-3 min-h-[3.36em] max-w-[11ch] font-semibold"
              >
                {{ activeSlide.title }}
              </p>
            </div>
            <div
              class="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,_transparent,_color-mix(in_srgb,var(--color-surface)_30%,transparent))] lg:hidden"
              aria-hidden="true"
            />
          </div>
        </div>

        <div
          v-if="hasMultipleSlides"
          class="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center justify-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--color-outline-variant)_72%,transparent)] bg-[color-mix(in_srgb,var(--color-surface)_70%,transparent)] px-2 py-1.5 backdrop-blur-[4px] lg:hidden"
        >
          <button
            type="button"
            class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            :aria-label="previousLabel"
            @click="goToPreviousSlide"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              class="h-5 w-5"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                :d="direction === 'rtl' ? 'M8 12h8 M12 8l4 4-4 4' : 'M16 12H8 M12 8l-4 4 4 4'"
              />
            </svg>
          </button>

          <div class="flex items-center gap-1.5 px-1.5 py-1">
            <button
              v-for="(_, index) in slides"
              :key="`mobile-slide-dot-${index}`"
              type="button"
              class="h-2.5 rounded-full transition duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface)]"
              :class="
                index === currentSlideIndex
                  ? 'w-6 bg-[var(--color-primary)]'
                  : 'w-2.5 bg-[var(--color-outline-variant)] hover:bg-[var(--color-primary)]'
              "
              :aria-label="slideIndicatorLabel(index)"
              :aria-current="index === currentSlideIndex ? 'true' : undefined"
              @click="goToSlide(index)"
            />
          </div>

          <button
            type="button"
            class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            :aria-label="nextLabel"
            @click="goToNextSlide"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              class="h-5 w-5"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                :d="direction === 'rtl' ? 'M16 12H8 M12 8l-4 4 4 4' : 'M8 12h8 M12 8l4 4-4 4'"
              />
            </svg>
          </button>

          <p class="sr-only" aria-live="polite" aria-atomic="true">{{ slidePositionLabel }}</p>
        </div>
      </div>
    </template>

    <div v-else class="grid min-h-[22rem] place-items-center px-6 py-10 text-center sm:px-8">
      <div class="max-w-xl">
        <h1
          class="text-hero-title line-clamp-3 min-h-[3.42em] max-w-[15ch] font-semibold text-[var(--color-on-surface)]"
        >
          {{ fallbackCopy.title }}
        </h1>
        <p
          class="text-body-lg mt-6 line-clamp-3 min-h-[6rem] max-w-[40rem] text-[var(--color-on-surface-variant)] sm:min-h-[6.4rem]"
        >
          {{ fallbackCopy.description }}
        </p>
        <RouterLink
          :to="fallbackCopy.ctaTarget"
          class="text-control mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-primary)] px-6 font-semibold text-[var(--color-on-primary)] transition hover:opacity-90"
        >
          {{ fallbackCopy.ctaLabel }}
        </RouterLink>
      </div>
    </div>
  </section>
</template>
