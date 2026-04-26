<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

import { storefrontCategories } from '@/storefront/features/categories/category.data'
import { storefrontProducts } from '@/storefront/features/products/product.data'
import type { ProductImage, StorefrontProduct } from '@/storefront/features/products/product.types'
import type { HeaderLocale } from '@/storefront/layout/header/header.types'

const props = withDefaults(
  defineProps<{
    locale?: HeaderLocale
    onAddToCart?: (product: StorefrontProduct) => void
  }>(),
  {
    locale: 'ar',
    onAddToCart: undefined,
  },
)

const route = useRoute()
const router = useRouter()
const selectedImageIndex = ref(0)

const product = computed(() => {
  const slug = String(route.params.slug ?? '').trim()

  return storefrontProducts.find((item) => item.slug === slug) ?? null
})

const category = computed(() => {
  if (!product.value) {
    return null
  }

  return storefrontCategories.find((item) => item.slug === product.value?.categorySlug) ?? null
})

const productName = computed(() => {
  if (!product.value) {
    return ''
  }

  return props.locale === 'ar' ? product.value.name : product.value.nameEn || product.value.name
})

const productDescription = computed(() => {
  if (!product.value) {
    return ''
  }

  return props.locale === 'ar'
    ? product.value.description
    : product.value.descriptionEn || product.value.description
})

const productImageAlt = computed(() => {
  if (!selectedImage.value) {
    return ''
  }

  return props.locale === 'ar'
    ? selectedImage.value.alt
    : selectedImage.value.altEn || selectedImage.value.alt
})

const galleryImages = computed<ProductImage[]>(() => {
  if (!product.value) {
    return []
  }

  if (product.value.galleryImages?.length) {
    return product.value.galleryImages
  }

  if (!product.value.imageUrl) {
    return []
  }

  return [
    {
      url: product.value.imageUrl,
      alt: product.value.imageAlt,
      altEn: product.value.imageAltEn,
    },
  ]
})

const selectedImage = computed(() => galleryImages.value[selectedImageIndex.value] ?? null)
const hasMultipleImages = computed(() => galleryImages.value.length > 1)

const categoryName = computed(() => {
  if (!category.value) {
    return ''
  }

  return props.locale === 'ar' ? category.value.name : category.value.nameEn || category.value.name
})

const priceLabel = computed(() => {
  if (!product.value) {
    return ''
  }

  return new Intl.NumberFormat(props.locale === 'ar' ? 'ar' : 'en', {
    style: 'currency',
    currency: product.value.currencyCode,
    maximumFractionDigits: 0,
  }).format(product.value.price)
})

const isOutOfStock = computed(() => product.value?.availability === 'out-of-stock')

const copy = computed(() =>
  props.locale === 'ar'
    ? {
        eyebrow: 'تفاصيل المنتج',
        category: 'الفئة',
        availability: 'التوفر',
        inStock: 'متوفر',
        outOfStock: 'غير متوفر',
        addToCart: 'أضف للسلة',
        browseProducts: 'كل المنتجات',
        missingTitle: 'المنتج غير موجود',
        missingDescription: 'قد يكون المنتج محذوفًا أو الرابط غير صحيح.',
        backToProducts: 'العودة للمنتجات',
        imagePreview: 'عرض الصورة',
      }
    : {
        eyebrow: 'Product details',
        category: 'Category',
        availability: 'Availability',
        inStock: 'In stock',
        outOfStock: 'Out of stock',
        addToCart: 'Add to cart',
        browseProducts: 'All products',
        missingTitle: 'Product not found',
        missingDescription: 'This product may have been removed or the link is incorrect.',
        backToProducts: 'Back to products',
        imagePreview: 'View image',
      },
)

watch(
  () => product.value?.id,
  () => {
    selectedImageIndex.value = 0
  },
)

function showPreviousImage() {
  if (!hasMultipleImages.value) {
    return
  }

  selectedImageIndex.value =
    selectedImageIndex.value === 0 ? galleryImages.value.length - 1 : selectedImageIndex.value - 1
}

function showNextImage() {
  if (!hasMultipleImages.value) {
    return
  }

  selectedImageIndex.value =
    selectedImageIndex.value === galleryImages.value.length - 1 ? 0 : selectedImageIndex.value + 1
}

function addToCart() {
  if (!product.value || isOutOfStock.value) {
    return
  }

  props.onAddToCart?.(product.value)
}

function goBack() {
  if (window.history.length > 1) {
    router.back()
    return
  }

  void router.push('/products')
}
</script>

<template>
  <main class="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
    <section v-if="product" class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-start">
      <div
        class="overflow-hidden rounded-[calc(var(--radius-large)+0.15rem)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] shadow-[var(--shadow-low)]"
      >
        <div class="relative">
          <img
            v-if="selectedImage"
            :src="selectedImage.url"
            :alt="productImageAlt"
            class="h-[22rem] w-full object-cover sm:h-[30rem] lg:h-[34rem]"
            loading="eager"
            decoding="async"
          />
          <div
            v-else
            class="text-hero-card-title flex h-[22rem] items-center justify-center bg-[linear-gradient(135deg,_var(--color-primary),_var(--color-tertiary))] font-semibold text-[var(--color-on-primary)] sm:h-[30rem] lg:h-[34rem]"
            aria-hidden="true"
          >
            {{ productName.charAt(0) }}
          </div>

          <template v-if="hasMultipleImages">
            <button
              type="button"
              class="absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] shadow-[var(--shadow-low)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              :class="props.locale === 'ar' ? 'right-4' : 'left-4'"
              :aria-label="props.locale === 'ar' ? 'الصورة السابقة' : 'Previous image'"
              @click="showPreviousImage"
            >
              <svg class="h-6 w-6" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  :d="props.locale === 'ar' ? 'M8 4 14 10 8 16' : 'M12 4 6 10 12 16'"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                />
              </svg>
            </button>

            <button
              type="button"
              class="absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] shadow-[var(--shadow-low)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              :class="props.locale === 'ar' ? 'left-4' : 'right-4'"
              :aria-label="props.locale === 'ar' ? 'الصورة التالية' : 'Next image'"
              @click="showNextImage"
            >
              <svg class="h-6 w-6" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  :d="props.locale === 'ar' ? 'M12 4 6 10 12 16' : 'M8 4 14 10 8 16'"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                />
              </svg>
            </button>
          </template>
        </div>

        <div
          v-if="hasMultipleImages"
          class="grid grid-cols-3 gap-3 border-t border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] p-3"
        >
          <button
            v-for="(image, index) in galleryImages"
            :key="`${image.url}-${index}`"
            type="button"
            class="overflow-hidden rounded-[var(--radius-medium)] border bg-[var(--color-surface-container)] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            :class="
              selectedImageIndex === index
                ? 'border-[var(--color-primary)]'
                : 'border-[var(--color-outline-variant)] hover:border-[var(--color-outline)]'
            "
            :aria-label="`${copy.imagePreview} ${index + 1}`"
            :aria-current="selectedImageIndex === index ? 'true' : undefined"
            :aria-pressed="selectedImageIndex === index"
            @click="selectedImageIndex = index"
          >
            <img
              :src="image.url"
              :alt="props.locale === 'ar' ? image.alt : image.altEn || image.alt"
              class="h-24 w-full object-cover sm:h-28"
              loading="lazy"
              decoding="async"
            />
          </button>
        </div>
      </div>

      <aside
        class="rounded-[calc(var(--radius-large)+0.15rem)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-5 shadow-[var(--shadow-low)] lg:sticky lg:top-28"
      >
        <p class="text-label font-medium text-[var(--color-primary)]">
          {{ copy.eyebrow }}
        </p>
        <h1 class="text-section-title mt-3 font-semibold text-[var(--color-on-surface)]">
          {{ productName }}
        </h1>

        <p class="text-price mt-5 font-semibold text-[var(--color-primary)] tabular-nums">
          {{ priceLabel }}
        </p>

        <div class="mt-5 flex flex-wrap gap-2">
          <span
            class="text-label inline-flex rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-3 py-1 font-medium text-[var(--color-on-surface-variant)]"
          >
            {{ copy.availability }}:
            {{ isOutOfStock ? copy.outOfStock : copy.inStock }}
          </span>

          <RouterLink
            v-if="category"
            :to="`/categories/${category.slug}`"
            class="text-label inline-flex rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-3 py-1 font-medium text-[var(--color-on-surface-variant)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            {{ copy.category }}: {{ categoryName }}
          </RouterLink>
        </div>

        <p
          v-if="productDescription"
          class="text-body-md mt-5 text-[var(--color-on-surface-variant)]"
        >
          {{ productDescription }}
        </p>

        <div class="mt-6 grid gap-3">
          <button
            type="button"
            class="text-control inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold transition disabled:cursor-not-allowed disabled:bg-[var(--color-surface-container-high)] disabled:text-[var(--color-on-surface-variant)]"
            :class="
              isOutOfStock
                ? ''
                : 'bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:opacity-90'
            "
            :disabled="isOutOfStock"
            @click="addToCart"
          >
            {{ copy.addToCart }}
          </button>

          <div class="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              class="text-control inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-5 font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              @click="goBack"
            >
              {{ props.locale === 'ar' ? 'رجوع' : 'Back' }}
            </button>
            <RouterLink
              to="/products"
              class="text-control inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-5 font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              {{ copy.browseProducts }}
            </RouterLink>
          </div>
        </div>
      </aside>
    </section>

    <section
      v-else
      class="grid min-h-72 place-items-center rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-8 text-center shadow-[var(--shadow-low)]"
    >
      <div class="max-w-md">
        <p class="text-page-title font-semibold text-[var(--color-on-surface)]">
          {{ copy.missingTitle }}
        </p>
        <p class="text-body-sm mt-3 text-[var(--color-on-surface-variant)]">
          {{ copy.missingDescription }}
        </p>
        <RouterLink
          to="/products"
          class="text-control mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--color-primary)] px-5 font-semibold text-[var(--color-on-primary)] transition hover:opacity-90"
        >
          {{ copy.backToProducts }}
        </RouterLink>
      </div>
    </section>
  </main>
</template>
