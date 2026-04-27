<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

import { storefrontCategories } from '@/storefront/features/categories/category.data'
import ProductCard from '@/storefront/features/products/components/product-card/ProductCard.vue'
import { storefrontProducts } from '@/storefront/features/products/product.data'
import type {
  ProductAvailability,
  StorefrontProduct,
} from '@/storefront/features/products/product.types'
import type { HeaderLocale } from '@/storefront/layout/header/header.types'

type SortMode = 'recommended' | 'price-asc' | 'price-desc'
type AvailabilityFilter = 'all' | ProductAvailability
type PageSize = 12 | 24 | 50

const pageSizeOptions: PageSize[] = [12, 24, 50]
const defaultPageSize: PageSize = 12
const pageSizeStorageKey = 'storefront-products-page-size'

const props = withDefaults(
  defineProps<{
    locale?: HeaderLocale
    searchValue?: string
    onAddToCart?: (product: StorefrontProduct) => void
  }>(),
  {
    locale: 'ar',
    searchValue: '',
    onAddToCart: undefined,
  },
)

const route = useRoute()
const router = useRouter()

function getSingleQueryValue(value: unknown) {
  return Array.isArray(value) ? String(value[0] ?? '') : String(value ?? '')
}

function isAvailabilityFilter(value: string): value is AvailabilityFilter {
  return value === 'all' || value === 'in-stock' || value === 'out-of-stock'
}

function isSortMode(value: string): value is SortMode {
  return value === 'recommended' || value === 'price-asc' || value === 'price-desc'
}

function isPageSize(value: number): value is PageSize {
  return pageSizeOptions.includes(value as PageSize)
}

function getStoredPageSize() {
  if (typeof window === 'undefined') {
    return defaultPageSize
  }

  const storedPageSize = Number(window.localStorage.getItem(pageSizeStorageKey))

  return isPageSize(storedPageSize) ? storedPageSize : defaultPageSize
}

function getInitialPageSize() {
  const queryPageSize = Number(getSingleQueryValue(route.query.pageSize))

  return isPageSize(queryPageSize) ? queryPageSize : getStoredPageSize()
}

function getInitialPage() {
  const queryPage = Number(getSingleQueryValue(route.query.page))

  return Number.isInteger(queryPage) && queryPage > 0 ? queryPage : 1
}

function getInitialAvailabilityFilter(): AvailabilityFilter {
  const queryAvailability = getSingleQueryValue(route.query.availability)

  return isAvailabilityFilter(queryAvailability) ? queryAvailability : 'all'
}

function getInitialSortMode(): SortMode {
  const querySort = getSingleQueryValue(route.query.sort)

  return isSortMode(querySort) ? querySort : 'recommended'
}

const searchQuery = ref(String(route.query.q ?? props.searchValue ?? '').trim())
const availabilityFilter = ref<AvailabilityFilter>(getInitialAvailabilityFilter())
const sortMode = ref<SortMode>(getInitialSortMode())
const pageSize = ref<PageSize>(getInitialPageSize())
const currentPage = ref(getInitialPage())
const isMobileFiltersOpen = ref(false)

const activeCategory = computed(() => {
  const slug = String(route.params.slug ?? '').trim()

  return (
    storefrontCategories.find(
      (category) => category.status === 'active' && category.slug === slug,
    ) ?? null
  )
})

const categoryName = computed(() => {
  if (!activeCategory.value) {
    return ''
  }

  return props.locale === 'ar'
    ? activeCategory.value.name
    : activeCategory.value.nameEn || activeCategory.value.name
})

const categoryDescription = computed(() => {
  if (!activeCategory.value) {
    return ''
  }

  return props.locale === 'ar'
    ? activeCategory.value.description
    : activeCategory.value.descriptionEn || activeCategory.value.description
})

const copy = computed(() =>
  props.locale === 'ar'
    ? {
        searchPlaceholder: 'ابحث باسم منتج داخل الفئة',
        availability: 'حالة التوفر',
        allAvailability: 'كل حالات التوفر',
        inStock: 'متوفر',
        outOfStock: 'غير متوفر',
        sort: 'الترتيب',
        recommended: 'الموصى بها',
        priceAsc: 'السعر: الأقل أولًا',
        priceDesc: 'السعر: الأعلى أولًا',
        resultPrefix: 'عدد النتائج:',
        pageSize: 'منتجات في الصفحة',
        page: 'صفحة',
        of: 'من',
        previous: 'السابق',
        next: 'التالي',
        filters: 'الفلاتر',
        allCategories: 'كل الفئات',
        emptyTitle: 'لا توجد منتجات في هذه الفئة',
        emptyDescription: 'غيّر كلمة البحث أو أزل فلتر التوفر لعرض منتجات أكثر.',
        missingTitle: 'الفئة غير موجودة',
        missingDescription: 'قد تكون الفئة محذوفة أو الرابط غير صحيح.',
        reset: 'إزالة الفلاتر',
      }
    : {
        searchPlaceholder: 'Search products in this category',
        availability: 'Availability status',
        allAvailability: 'All availability statuses',
        inStock: 'In stock',
        outOfStock: 'Out of stock',
        sort: 'Sort',
        recommended: 'Recommended',
        priceAsc: 'Price: low to high',
        priceDesc: 'Price: high to low',
        resultPrefix: 'Results count:',
        pageSize: 'Products per page',
        page: 'Page',
        of: 'of',
        previous: 'Previous',
        next: 'Next',
        filters: 'Filters',
        allCategories: 'All categories',
        emptyTitle: 'No products in this category',
        emptyDescription:
          'Change your search term or remove the availability filter to see more products.',
        missingTitle: 'Category not found',
        missingDescription: 'This category may have been removed or the link is incorrect.',
        reset: 'Reset filters',
      },
)

const visibleProducts = computed(() => {
  if (!activeCategory.value) {
    return []
  }

  const normalizedSearch = searchQuery.value.trim().toLocaleLowerCase()

  const filtered = storefrontProducts.filter((product) => {
    const productName = props.locale === 'ar' ? product.name : product.nameEn || product.name
    const productDescription =
      props.locale === 'ar' ? product.description : product.descriptionEn || product.description
    const matchesSearch =
      !normalizedSearch ||
      productName.toLocaleLowerCase().includes(normalizedSearch) ||
      product.slug.toLocaleLowerCase().includes(normalizedSearch) ||
      (productDescription?.toLocaleLowerCase().includes(normalizedSearch) ?? false)
    const matchesCategory = product.categorySlug === activeCategory.value?.slug
    const matchesAvailability =
      availabilityFilter.value === 'all' || product.availability === availabilityFilter.value

    return matchesSearch && matchesCategory && matchesAvailability
  })

  return [...filtered].sort((firstProduct, secondProduct) => {
    if (sortMode.value === 'price-asc') {
      return firstProduct.price - secondProduct.price
    }

    if (sortMode.value === 'price-desc') {
      return secondProduct.price - firstProduct.price
    }

    return Number(secondProduct.isFeatured ?? false) - Number(firstProduct.isFeatured ?? false)
  })
})

const resultLabel = computed(() =>
  props.locale === 'ar'
    ? `${visibleProducts.value.length} منتج`
    : `${visibleProducts.value.length} products`,
)
const totalPages = computed(() =>
  Math.max(1, Math.ceil(visibleProducts.value.length / pageSize.value)),
)
const paginatedProducts = computed(() => {
  const startIndex = (currentPage.value - 1) * pageSize.value

  return visibleProducts.value.slice(startIndex, startIndex + pageSize.value)
})
const pageStatusLabel = computed(
  () => `${copy.value.page} ${currentPage.value} ${copy.value.of} ${totalPages.value}`,
)
const canGoToPreviousPage = computed(() => currentPage.value > 1)
const canGoToNextPage = computed(() => currentPage.value < totalPages.value)
const activeFiltersCount = computed(
  () =>
    Number(availabilityFilter.value !== 'all') +
    Number(sortMode.value !== 'recommended') +
    Number(pageSize.value !== defaultPageSize),
)
const hasActiveFilters = computed(
  () => Boolean(searchQuery.value.trim()) || activeFiltersCount.value > 0 || currentPage.value > 1,
)

watch(
  () => route.query,
  (query) => {
    const nextAvailability = getSingleQueryValue(query.availability)
    const nextSort = getSingleQueryValue(query.sort)
    const nextPageSize = Number(getSingleQueryValue(query.pageSize))

    searchQuery.value = getSingleQueryValue(query.q).trim()
    availabilityFilter.value = isAvailabilityFilter(nextAvailability) ? nextAvailability : 'all'
    sortMode.value = isSortMode(nextSort) ? nextSort : 'recommended'
    pageSize.value = isPageSize(nextPageSize) ? nextPageSize : defaultPageSize
    currentPage.value = getInitialPage()
  },
)

watch(pageSize, (nextPageSize) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(pageSizeStorageKey, String(nextPageSize))
  }
})

watch(totalPages, (nextTotalPages) => {
  if (currentPage.value <= nextTotalPages) {
    return
  }

  currentPage.value = nextTotalPages
  updateRoute()
})

function buildQuery() {
  return {
    ...(searchQuery.value.trim() ? { q: searchQuery.value.trim() } : {}),
    ...(availabilityFilter.value !== 'all' ? { availability: availabilityFilter.value } : {}),
    ...(sortMode.value !== 'recommended' ? { sort: sortMode.value } : {}),
    ...(currentPage.value > 1 ? { page: String(currentPage.value) } : {}),
    ...(pageSize.value !== defaultPageSize ? { pageSize: String(pageSize.value) } : {}),
  }
}

function updateRoute() {
  void router.replace({
    path: route.path,
    query: buildQuery(),
  })
}

function submitSearch() {
  currentPage.value = 1
  updateRoute()
}

function updateFilters() {
  currentPage.value = 1
  updateRoute()
}

function updatePageSize() {
  currentPage.value = 1
  updateRoute()
}

function goToPreviousPage() {
  if (!canGoToPreviousPage.value) {
    return
  }

  currentPage.value -= 1
  updateRoute()
}

function goToNextPage() {
  if (!canGoToNextPage.value) {
    return
  }

  currentPage.value += 1
  updateRoute()
}

function resetFilters() {
  searchQuery.value = ''
  availabilityFilter.value = 'all'
  sortMode.value = 'recommended'
  pageSize.value = defaultPageSize
  currentPage.value = 1
  isMobileFiltersOpen.value = false
  updateRoute()
}

function handleAddToCart(product: StorefrontProduct) {
  props.onAddToCart?.(product)
}

function toggleMobileFilters() {
  isMobileFiltersOpen.value = !isMobileFiltersOpen.value
}
</script>

<template>
  <main class="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
    <section v-if="activeCategory" class="space-y-6">
      <div
        class="rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-5 shadow-[var(--shadow-low)]"
      >
        <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div class="max-w-3xl">
            <p class="text-label font-medium text-[var(--color-primary)]">
              {{ props.locale === 'ar' ? 'الفئة' : 'Category' }}
            </p>
            <h1 class="text-section-title mt-2 font-semibold text-[var(--color-on-surface)]">
              {{ categoryName }}
            </h1>
            <p
              v-if="categoryDescription"
              class="text-body-md mt-3 text-[var(--color-on-surface-variant)]"
            >
              {{ categoryDescription }}
            </p>
          </div>

          <RouterLink
            to="/categories"
            class="text-control inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-5 font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            {{ copy.allCategories }}
          </RouterLink>
        </div>
      </div>

      <div
        class="rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-4 shadow-[var(--shadow-low)]"
      >
        <form
          class="grid gap-3 lg:grid-cols-[minmax(16rem,1fr)_12rem_12rem_9rem]"
          role="search"
          @submit.prevent="submitSearch"
        >
          <div class="grid grid-cols-[minmax(0,1fr)_auto] gap-2 lg:contents">
            <label
              class="flex min-h-12 items-center gap-2 rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-4 transition focus-within:border-[var(--color-primary)]"
            >
              <span class="sr-only">{{ copy.searchPlaceholder }}</span>
              <svg
                class="h-5 w-5 shrink-0 text-[var(--color-on-surface-variant)]"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="9" cy="9" r="5.5" stroke="currentColor" stroke-width="1.8" />
                <path
                  d="m13 13 4 4"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-width="1.8"
                />
              </svg>
              <input
                v-model="searchQuery"
                type="search"
                class="text-control w-full border-0 bg-transparent text-[var(--color-on-surface)] outline-none placeholder:text-[var(--color-on-surface-variant)]"
                :placeholder="copy.searchPlaceholder"
                :aria-label="copy.searchPlaceholder"
              />
            </label>

            <button
              type="button"
              class="relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] lg:hidden"
              :aria-label="copy.filters"
              :aria-expanded="isMobileFiltersOpen"
              aria-controls="category-products-filter-panel"
              @click="toggleMobileFilters"
            >
              <svg class="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M3 5h14M6 10h8M8.5 15h3"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-width="1.8"
                />
              </svg>
              <span
                v-if="activeFiltersCount"
                class="absolute -top-1 -end-1 min-w-5 rounded-full bg-[var(--color-primary)] px-1.5 py-0.5 text-center text-caption font-semibold leading-none text-[var(--color-on-primary)]"
              >
                {{ activeFiltersCount }}
              </span>
            </button>
          </div>

          <div
            id="category-products-filter-panel"
            class="gap-3 lg:contents"
            :class="isMobileFiltersOpen ? 'grid' : 'hidden'"
          >
            <label class="grid gap-1.5">
              <span class="text-label px-2 font-medium text-[var(--color-on-surface-variant)]">
                {{ copy.availability }}
              </span>
              <select
                v-model="availabilityFilter"
                class="text-control min-h-12 rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-4 text-[var(--color-on-surface)] outline-none transition focus:border-[var(--color-primary)]"
                @change="updateFilters"
              >
                <option value="all">{{ copy.allAvailability }}</option>
                <option value="in-stock">{{ copy.inStock }}</option>
                <option value="out-of-stock">{{ copy.outOfStock }}</option>
              </select>
            </label>

            <label class="grid gap-1.5">
              <span class="text-label px-2 font-medium text-[var(--color-on-surface-variant)]">
                {{ copy.sort }}
              </span>
              <select
                v-model="sortMode"
                class="text-control min-h-12 rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-4 text-[var(--color-on-surface)] outline-none transition focus:border-[var(--color-primary)]"
                @change="updateFilters"
              >
                <option value="recommended">{{ copy.recommended }}</option>
                <option value="price-asc">{{ copy.priceAsc }}</option>
                <option value="price-desc">{{ copy.priceDesc }}</option>
              </select>
            </label>

            <label class="grid gap-1.5">
              <span class="text-label px-2 font-medium text-[var(--color-on-surface-variant)]">
                {{ copy.pageSize }}
              </span>
              <select
                v-model.number="pageSize"
                class="text-control min-h-12 rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-4 text-[var(--color-on-surface)] outline-none transition focus:border-[var(--color-primary)]"
                @change="updatePageSize"
              >
                <option v-for="option in pageSizeOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </label>
          </div>
        </form>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-3">
          <p class="text-body-sm text-[var(--color-on-surface-variant)]">
            <span class="font-semibold text-[var(--color-on-surface)]">
              {{ copy.resultPrefix }}
            </span>
            {{ resultLabel }}
          </p>
          <p
            v-if="visibleProducts.length"
            class="text-body-sm text-[var(--color-on-surface-variant)]"
          >
            {{ pageStatusLabel }}
          </p>
        </div>
        <button
          v-if="hasActiveFilters"
          type="button"
          class="text-control min-h-11 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-5 font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] lg:inline-flex"
          :class="isMobileFiltersOpen ? 'hidden' : 'inline-flex'"
          @click="resetFilters"
        >
          {{ copy.reset }}
        </button>
      </div>

      <div v-if="visibleProducts.length" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ProductCard
          v-for="product in paginatedProducts"
          :key="product.id"
          :product="product"
          :locale="locale"
          @add-to-cart="handleAddToCart"
        />
      </div>

      <div
        v-if="visibleProducts.length"
        class="flex flex-wrap items-center justify-center gap-3 rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-3 shadow-[var(--shadow-low)]"
      >
        <button
          type="button"
          class="text-control inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-5 font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50"
          :disabled="!canGoToPreviousPage"
          @click="goToPreviousPage"
        >
          {{ copy.previous }}
        </button>
        <p class="text-body-sm min-w-28 text-center text-[var(--color-on-surface-variant)]">
          {{ pageStatusLabel }}
        </p>
        <button
          type="button"
          class="text-control inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-5 font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50"
          :disabled="!canGoToNextPage"
          @click="goToNextPage"
        >
          {{ copy.next }}
        </button>
      </div>

      <div
        v-else
        class="grid min-h-64 place-items-center rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-8 text-center shadow-[var(--shadow-low)]"
      >
        <div class="max-w-md">
          <p class="text-page-title font-semibold text-[var(--color-on-surface)]">
            {{ copy.emptyTitle }}
          </p>
          <p class="text-body-sm mt-3 text-[var(--color-on-surface-variant)]">
            {{ copy.emptyDescription }}
          </p>
          <button
            v-if="hasActiveFilters"
            type="button"
            class="text-control mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--color-primary)] px-5 font-semibold text-[var(--color-on-primary)] transition hover:opacity-90"
            @click="resetFilters"
          >
            {{ copy.reset }}
          </button>
        </div>
      </div>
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
          to="/categories"
          class="text-control mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--color-primary)] px-5 font-semibold text-[var(--color-on-primary)] transition hover:opacity-90"
        >
          {{ copy.allCategories }}
        </RouterLink>
      </div>
    </section>
  </main>
</template>
