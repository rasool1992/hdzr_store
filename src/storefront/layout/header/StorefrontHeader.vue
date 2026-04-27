<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import type {
  HeaderCategoryItem,
  HeaderDirection,
  HeaderLocale,
  HeaderNavItem,
  HeaderStoreInfo,
  HeaderThemeMode,
} from './header.types'

const route = useRoute()

const props = withDefaults(
  defineProps<{
    store: HeaderStoreInfo
    navItems: HeaderNavItem[]
    categories?: HeaderCategoryItem[]
    locale?: HeaderLocale
    themeMode?: HeaderThemeMode
    direction?: HeaderDirection
    cartItemCount?: number
    cartHref?: string
    searchPlaceholder?: string
  }>(),
  {
    categories: () => [],
    locale: 'ar',
    themeMode: 'light',
    direction: 'rtl',
    cartItemCount: 0,
    cartHref: '/cart',
    searchPlaceholder: 'ابحث عن منتج',
  },
)

const emit = defineEmits<{
  toggleLocale: []
  toggleTheme: []
  search: [value: string]
}>()

const isMobileMenuOpen = ref(false)
const isMobileSearchOpen = ref(false)
const isTabletSearchOpen = ref(false)
const isScrolled = ref(false)
const isCategoriesOpen = ref(false)
const searchQuery = ref('')

const headerClasses = computed(() => [
  'sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-200 md:relative md:z-40',
  isScrolled.value
    ? 'border-[var(--color-outline-variant)] bg-[color-mix(in_srgb,var(--color-surface-container)_96%,transparent)] shadow-[var(--shadow-low)]'
    : 'border-transparent bg-[color-mix(in_srgb,var(--color-surface)_94%,transparent)]',
])
const navigationRowClasses = computed(() =>
  isScrolled.value
    ? 'fixed inset-x-0 top-0 z-50 border-b border-[var(--color-outline-variant)] bg-[color-mix(in_srgb,var(--color-surface-container)_98%,transparent)] py-1.5 shadow-[var(--shadow-low)]'
    : '-mx-4 pb-3 sm:-mx-6',
)

const brandInitial = computed(() => props.store.name.trim().charAt(0).toUpperCase())
const localeLabel = computed(() => (props.locale === 'ar' ? 'AR | EN' : 'EN | AR'))
const themeLabel = computed(() =>
  props.direction === 'rtl'
    ? props.themeMode === 'light'
      ? 'الوضع الداكن'
      : 'الوضع الفاتح'
    : props.themeMode === 'light'
      ? 'Dark'
      : 'Light',
)
const mobileThemeLabel = computed(() =>
  props.direction === 'rtl'
    ? props.themeMode === 'light'
      ? 'الوضع الداكن'
      : 'الوضع الفاتح'
    : props.themeMode === 'light'
      ? 'Dark mode'
      : 'Light mode',
)
const categoriesLabel = computed(() => (props.direction === 'rtl' ? 'الفئات' : 'Categories'))
const allCategoriesLabel = computed(() =>
  props.direction === 'rtl' ? 'عرض كل الفئات' : 'View all categories',
)
const categoriesButtonLabel = computed(() =>
  props.direction === 'rtl'
    ? isCategoriesOpen.value
      ? 'إغلاق قائمة الفئات'
      : 'فتح قائمة الفئات'
    : isCategoriesOpen.value
      ? 'Close categories list'
      : 'Open categories list',
)
const categoriesPanelLabel = computed(() =>
  props.direction === 'rtl' ? 'روابط الفئات' : 'Category links',
)
const primaryNavigationLabel = computed(() =>
  props.direction === 'rtl' ? 'التنقل الرئيسي' : 'Primary navigation',
)
const secondaryNavigationLabel = computed(() =>
  props.direction === 'rtl' ? 'التنقل الثانوي' : 'Secondary navigation',
)
const cartCountLabel = computed(() =>
  props.cartItemCount > 99 ? '99+' : String(props.cartItemCount),
)
const cartBadgePositionClass = computed(() =>
  props.direction === 'rtl' ? '-left-1.5' : '-right-1.5',
)
const mobileActionsAriaLabel = computed(() =>
  props.direction === 'rtl' ? 'إجراءات الهيدر' : 'Header actions',
)
const desktopCategoriesMenuAlignmentClass = computed(() =>
  props.direction === 'rtl' ? 'right-0' : 'left-0',
)
const desktopSearchLabel = computed(() =>
  props.direction === 'rtl' ? 'ابحث في منتجات المتجر' : 'Search store products',
)
const mobileSearchLabel = computed(() =>
  props.direction === 'rtl' ? 'ابحث من الجوال في منتجات المتجر' : 'Search store products on mobile',
)
const mobileMenuButtonLabel = computed(() =>
  props.direction === 'rtl'
    ? isMobileMenuOpen.value
      ? 'إغلاق القائمة'
      : 'فتح القائمة'
    : isMobileMenuOpen.value
      ? 'Close menu'
      : 'Open menu',
)
const firstNavItem = computed(() => props.navItems[0] ?? null)
const remainingNavItems = computed(() => props.navItems.slice(1))

function closeMobileOverlays() {
  isMobileMenuOpen.value = false
  isMobileSearchOpen.value = false
}

function closeTabletOverlays() {
  isTabletSearchOpen.value = false
}

function closeDesktopOverlays() {
  isCategoriesOpen.value = false
}

function closeAllOverlays() {
  closeMobileOverlays()
  closeTabletOverlays()
  closeDesktopOverlays()
}

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value

  if (isMobileMenuOpen.value) {
    isMobileSearchOpen.value = false
    closeDesktopOverlays()
  }
}

function toggleMobileSearch() {
  isMobileSearchOpen.value = !isMobileSearchOpen.value

  if (isMobileSearchOpen.value) {
    isMobileMenuOpen.value = false
    closeTabletOverlays()
    closeDesktopOverlays()
  }
}

function toggleTabletSearch() {
  isTabletSearchOpen.value = !isTabletSearchOpen.value

  if (isTabletSearchOpen.value) {
    closeMobileOverlays()
    closeDesktopOverlays()
  }
}

function toggleCategoriesMenu() {
  if (!props.categories.length) {
    return
  }

  isCategoriesOpen.value = !isCategoriesOpen.value
}

function updateSearchQuery(value: string) {
  searchQuery.value = value
}

function onSearchInput(event: Event) {
  updateSearchQuery((event.target as HTMLInputElement).value)
}

function submitSearch() {
  emit('search', searchQuery.value.trim())
  isMobileSearchOpen.value = false
  isTabletSearchOpen.value = false
  closeDesktopOverlays()
}

function handleScroll() {
  isScrolled.value = window.scrollY > 8
}

function isCurrentRoute(path: string) {
  if (path === '/categories') {
    return route.path === path || route.path.startsWith('/categories/')
  }

  return route.path === path
}

function isCategoryActive(path: string) {
  return route.path === path || route.path.startsWith('/categories/')
}

function onWindowClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null

  if (!target?.closest('[data-header-categories]')) {
    closeDesktopOverlays()
  }

  if (!target?.closest('[data-header-tablet-search]')) {
    closeTabletOverlays()
  }
}

watch(
  () => props.direction,
  () => {
    closeAllOverlays()
  },
)

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('click', onWindowClick)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('click', onWindowClick)
})
</script>

<template>
  <header :dir="direction" :class="headerClasses">
    <div class="mx-auto max-w-7xl px-4 sm:px-6">
      <div class="hidden min-h-20 items-center gap-6 xl:flex">
        <RouterLink
          :to="store.homeHref"
          class="inline-flex min-w-0 shrink-0 items-center gap-3 rounded-[calc(var(--radius-medium)+0.2rem)] px-3 py-2 text-[var(--color-on-surface)] transition hover:bg-[var(--color-surface-container-low)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
          :aria-label="store.name"
        >
          <img
            v-if="store.logoUrl"
            :src="store.logoUrl"
            :alt="store.name"
            class="h-11 w-11 rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] object-cover"
          />
          <div
            v-else
            class="flex h-11 w-11 items-center justify-center rounded-[var(--radius-medium)] bg-[var(--color-surface-container-high)] text-card-title font-semibold text-[var(--color-on-surface)]"
            aria-hidden="true"
          >
            {{ brandInitial }}
          </div>

          <div class="min-w-0">
            <p class="text-brand-title truncate font-semibold">
              {{ store.name }}
            </p>
            <p class="text-caption truncate font-medium text-[var(--color-on-surface-variant)]">
              متجر إلكتروني واضح وسريع
            </p>
          </div>
        </RouterLink>

        <div class="flex min-w-0 flex-1 items-center justify-end gap-6">
          <nav
            class="hidden items-center gap-1.5 rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-2 py-1.5"
            :aria-label="primaryNavigationLabel"
          >
            <RouterLink
              v-if="firstNavItem"
              :to="firstNavItem.href"
              class="rounded-full px-4 py-2.5 text-control font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              :class="
                isCurrentRoute(firstNavItem.href)
                  ? 'bg-[var(--color-surface-container-high)] text-[var(--color-primary)]'
                  : 'text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-low)] hover:text-[var(--color-primary)]'
              "
            >
              {{ firstNavItem.label }}
            </RouterLink>

            <div v-if="categories.length" class="relative" data-header-categories>
              <button
                type="button"
                class="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-control font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                :class="
                  isCategoriesOpen || isCategoryActive('/categories')
                    ? 'bg-[var(--color-surface-container-high)] text-[var(--color-primary)]'
                    : 'text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-low)] hover:text-[var(--color-primary)]'
                "
                :aria-expanded="isCategoriesOpen"
                :aria-label="categoriesButtonLabel"
                aria-controls="header-categories-panel"
                @click.stop="toggleCategoriesMenu"
              >
                <span>{{ categoriesLabel }}</span>
                <svg
                  class="h-4 w-4 transition"
                  :class="{ 'rotate-180': isCategoriesOpen }"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 7.5 10 12.5 15 7.5"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.8"
                  />
                </svg>
              </button>

              <nav
                v-if="isCategoriesOpen"
                id="header-categories-panel"
                class="absolute top-full z-20 mt-3 min-w-56 overflow-hidden rounded-[calc(var(--radius-large)+0.1rem)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-2 shadow-[var(--shadow-low)]"
                :class="desktopCategoriesMenuAlignmentClass"
                :aria-label="categoriesPanelLabel"
              >
                <ul class="flex flex-col gap-1">
                  <li>
                    <RouterLink
                      to="/categories"
                      class="block rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-3 py-2.5 text-control font-semibold text-[var(--color-primary)] transition hover:border-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                      @click="closeDesktopOverlays"
                    >
                      {{ allCategoriesLabel }}
                    </RouterLink>
                  </li>
                  <li v-for="category in categories" :key="category.id">
                    <RouterLink
                      :to="category.href"
                      class="block rounded-[var(--radius-medium)] px-3 py-2.5 text-control transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                      :class="
                        isCurrentRoute(category.href)
                          ? 'bg-[var(--color-surface-container-high)] text-[var(--color-primary)]'
                          : 'text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-high)] hover:text-[var(--color-primary)]'
                      "
                      @click="closeDesktopOverlays"
                    >
                      {{ category.name }}
                    </RouterLink>
                  </li>
                </ul>
              </nav>
            </div>

            <RouterLink
              v-for="item in remainingNavItems"
              :key="item.href"
              :to="item.href"
              class="rounded-full px-4 py-2.5 text-control font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              :class="
                isCurrentRoute(item.href)
                  ? 'bg-[var(--color-surface-container-high)] text-[var(--color-primary)]'
                  : 'text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-low)] hover:text-[var(--color-primary)]'
              "
            >
              {{ item.label }}
            </RouterLink>
          </nav>

          <div class="flex min-w-0 items-center gap-3">
            <div class="w-[24rem] max-w-full">
              <form
                class="flex w-full items-center gap-2 rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-4 py-2.5 transition focus-within:border-[var(--color-primary)] focus-within:bg-[var(--color-surface-container)]"
                role="search"
                @submit.prevent="submitSearch"
              >
                <label for="desktop-store-search" class="sr-only">
                  {{ desktopSearchLabel }}
                </label>
                <svg
                  class="h-5 w-5 shrink-0 text-[var(--color-on-surface-variant)]"
                  viewBox="0 0 20 20"
                  fill="none"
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
                  id="desktop-store-search"
                  :value="searchQuery"
                  :placeholder="searchPlaceholder"
                  :aria-label="desktopSearchLabel"
                  class="w-full border-0 bg-transparent text-control text-[var(--color-on-surface)] outline-none placeholder:text-[var(--color-on-surface-variant)]"
                  type="search"
                  @input="onSearchInput"
                />
              </form>
            </div>

            <div
              class="flex items-center gap-2 rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] p-1.5"
            >
              <RouterLink
                :to="cartHref"
                class="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-transparent bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                :aria-label="direction === 'rtl' ? 'السلة' : 'Cart'"
              >
                <svg class="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M3 4h1.1c.4 0 .8.3.9.7L5.8 8h8.9c.7 0 1.2.7 1 1.4l-1 3.3a1 1 0 0 1-1 .7H7.2a1 1 0 0 1-1-.7L4.4 5.5M7.5 16a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.6"
                  />
                </svg>

                <span
                  v-if="cartItemCount > 0"
                  class="absolute -top-1.5 min-w-5 rounded-full bg-[var(--color-primary)] px-1.5 py-0.5 text-center text-caption font-semibold leading-none text-[var(--color-on-primary)]"
                  :class="cartBadgePositionClass"
                >
                  {{ cartCountLabel }}
                </span>
              </RouterLink>

              <button
                type="button"
                class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-transparent bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                :aria-label="themeMode === 'light' ? 'تفعيل الوضع الداكن' : 'تفعيل الوضع الفاتح'"
                @click="emit('toggleTheme')"
              >
                <svg
                  v-if="themeMode === 'light'"
                  class="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M10 2.5v2M10 15.5v2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M2.5 10h2M15.5 10h2M4.7 15.3l1.4-1.4M13.9 6.1l1.4-1.4M13 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.6"
                  />
                </svg>
                <svg v-else class="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M15.1 12.7A6.9 6.9 0 0 1 7.3 4.9a7 7 0 1 0 7.8 7.8Z"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.6"
                  />
                </svg>
                <span class="sr-only">{{ themeLabel }}</span>
              </button>

              <button
                type="button"
                class="inline-flex h-11 items-center justify-center rounded-full border border-transparent bg-[var(--color-surface-container-low)] px-3 text-label font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                :aria-label="direction === 'rtl' ? 'تغيير اللغة' : 'Change language'"
                @click="emit('toggleLocale')"
              >
                {{ localeLabel }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="hidden md:block">
        <div class="flex min-h-16 items-center justify-between gap-3 py-2.5 xl:hidden">
          <RouterLink
            :to="store.homeHref"
            class="inline-flex min-w-0 items-center gap-2.5 rounded-[calc(var(--radius-medium)+0.15rem)] px-1.5 py-1 text-[var(--color-on-surface)] transition hover:bg-[var(--color-surface-container-low)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            :aria-label="store.name"
          >
            <img
              v-if="store.logoUrl"
              :src="store.logoUrl"
              :alt="store.name"
              class="h-10 w-10 rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] object-cover"
            />
            <div
              v-else
              class="flex h-10 w-10 items-center justify-center rounded-[var(--radius-medium)] bg-[var(--color-surface-container-high)] text-card-title font-semibold text-[var(--color-on-surface)]"
              aria-hidden="true"
            >
              {{ brandInitial }}
            </div>

            <div class="min-w-0">
              <p class="text-brand-title truncate font-semibold">
                {{ store.name }}
              </p>
              <p class="text-caption truncate font-medium text-[var(--color-on-surface-variant)]">
                متجر إلكتروني واضح وسريع
              </p>
            </div>
          </RouterLink>

          <div
            class="flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] p-1"
            role="group"
            :aria-label="mobileActionsAriaLabel"
          >
            <button
              type="button"
              class="order-3 inline-flex h-10 items-center justify-center rounded-full border border-transparent bg-[var(--color-surface-container-low)] px-3 text-label font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              :aria-label="direction === 'rtl' ? 'تغيير اللغة' : 'Change language'"
              @click="emit('toggleLocale')"
            >
              {{ localeLabel }}
            </button>

            <div class="relative order-4" data-header-tablet-search>
              <button
                type="button"
                class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                :aria-label="direction === 'rtl' ? 'فتح البحث' : 'Open search'"
                :aria-expanded="isTabletSearchOpen"
                aria-controls="tablet-store-search-panel"
                @click.stop="toggleTabletSearch"
              >
                <svg class="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="9" cy="9" r="5.5" stroke="currentColor" stroke-width="1.8" />
                  <path
                    d="m13 13 4 4"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-width="1.8"
                  />
                </svg>
              </button>

              <div
                v-if="isTabletSearchOpen"
                id="tablet-store-search-panel"
                class="absolute top-full z-20 mt-3 w-[22rem] max-w-[calc(100vw-4rem)] overflow-hidden rounded-[calc(var(--radius-large)+0.1rem)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-3 shadow-[var(--shadow-low)]"
                :class="direction === 'rtl' ? 'left-0' : 'right-0'"
              >
                <form
                  class="flex w-full items-center gap-2 rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-4 py-2.5 transition focus-within:border-[var(--color-primary)] focus-within:bg-[var(--color-surface-container)]"
                  role="search"
                  @submit.prevent="submitSearch"
                >
                  <label for="tablet-store-search" class="sr-only">
                    {{ desktopSearchLabel }}
                  </label>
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
                    id="tablet-store-search"
                    :value="searchQuery"
                    :placeholder="searchPlaceholder"
                    :aria-label="desktopSearchLabel"
                    class="w-full border-0 bg-transparent text-control text-[var(--color-on-surface)] outline-none placeholder:text-[var(--color-on-surface-variant)]"
                    type="search"
                    @input="onSearchInput"
                  />
                </form>
              </div>
            </div>

            <button
              type="button"
              class="order-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              :aria-label="themeMode === 'light' ? 'تفعيل الوضع الداكن' : 'تفعيل الوضع الفاتح'"
              @click="emit('toggleTheme')"
            >
              <svg
                v-if="themeMode === 'light'"
                class="h-5 w-5"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 2.5v2M10 15.5v2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M2.5 10h2M15.5 10h2M4.7 15.3l1.4-1.4M13.9 6.1l1.4-1.4M13 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.6"
                />
              </svg>
              <svg v-else class="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M15.1 12.7A6.9 6.9 0 0 1 7.3 4.9a7 7 0 1 0 7.8 7.8Z"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.6"
                />
              </svg>
              <span class="sr-only">{{ themeLabel }}</span>
            </button>

            <RouterLink
              :to="cartHref"
              class="relative order-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              :aria-label="direction === 'rtl' ? 'السلة' : 'Cart'"
            >
              <svg class="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M3 4h1.1c.4 0 .8.3.9.7L5.8 8h8.9c.7 0 1.2.7 1 1.4l-1 3.3a1 1 0 0 1-1 .7H7.2a1 1 0 0 1-1-.7L4.4 5.5M7.5 16a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.6"
                />
              </svg>

              <span
                v-if="cartItemCount > 0"
                class="absolute -top-1.5 min-w-5 rounded-full bg-[var(--color-primary)] px-1.5 py-0.5 text-center text-caption font-semibold leading-none text-[var(--color-on-primary)]"
                :class="cartBadgePositionClass"
              >
                {{ cartCountLabel }}
              </span>
            </RouterLink>
          </div>
        </div>

        <div class="hidden md:block xl:block" :class="navigationRowClasses">
          <div class="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6">
            <nav
              class="flex items-center gap-1 rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-1.5 py-1"
              :class="isScrolled ? 'min-w-full justify-between' : 'min-w-max'"
              :aria-label="primaryNavigationLabel"
            >
              <div class="flex min-w-max items-center gap-1">
                <RouterLink
                  v-if="firstNavItem"
                  :to="firstNavItem.href"
                  class="rounded-full px-3.5 py-2 text-control font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  :class="
                    isCurrentRoute(firstNavItem.href)
                      ? 'bg-[var(--color-surface-container-high)] text-[var(--color-primary)]'
                      : 'text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-low)] hover:text-[var(--color-primary)]'
                  "
                >
                  {{ firstNavItem.label }}
                </RouterLink>

                <div v-if="categories.length" class="shrink-0" data-header-categories>
                  <button
                    type="button"
                    class="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-control font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                    :class="
                      isCategoriesOpen || isCategoryActive('/categories')
                        ? 'bg-[var(--color-surface-container-high)] text-[var(--color-primary)]'
                        : 'text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-low)] hover:text-[var(--color-primary)]'
                    "
                    :aria-expanded="isCategoriesOpen"
                    :aria-label="categoriesButtonLabel"
                    aria-controls="header-categories-panel-tablet"
                    @click.stop="toggleCategoriesMenu"
                  >
                    <span>{{ categoriesLabel }}</span>
                    <svg
                      class="h-4 w-4 transition"
                      :class="{ 'rotate-180': isCategoriesOpen }"
                      viewBox="0 0 20 20"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 7.5 10 12.5 15 7.5"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="1.8"
                      />
                    </svg>
                  </button>
                </div>

                <RouterLink
                  v-for="item in remainingNavItems"
                  :key="item.href"
                  :to="item.href"
                  class="rounded-full px-3.5 py-2 text-control font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  :class="
                    isCurrentRoute(item.href)
                      ? 'bg-[var(--color-surface-container-high)] text-[var(--color-primary)]'
                      : 'text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-low)] hover:text-[var(--color-primary)]'
                  "
                >
                  {{ item.label }}
                </RouterLink>
              </div>

              <div v-if="isScrolled" class="flex shrink-0 items-center gap-1">
                <RouterLink
                  :to="cartHref"
                  class="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-surface-container-high)] text-[var(--color-on-surface)] transition hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  :aria-label="direction === 'rtl' ? 'السلة' : 'Cart'"
                >
                  <svg class="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path
                      d="M3 4h1.1c.4 0 .8.3.9.7L5.8 8h8.9c.7 0 1.2.7 1 1.4l-1 3.3a1 1 0 0 1-1 .7H7.2a1 1 0 0 1-1-.7L4.4 5.5M7.5 16a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="1.6"
                    />
                  </svg>

                  <span
                    v-if="cartItemCount > 0"
                    class="absolute -top-1.5 min-w-5 rounded-full bg-[var(--color-primary)] px-1.5 py-0.5 text-center text-caption font-semibold leading-none text-[var(--color-on-primary)]"
                    :class="cartBadgePositionClass"
                  >
                    {{ cartCountLabel }}
                  </span>
                </RouterLink>

                <RouterLink
                  :to="store.homeHref"
                  class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--color-surface-container-high)] py-0.5 pe-2.5 ps-0.5 text-[var(--color-on-surface)] transition hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  :aria-label="store.name"
                >
                  <img
                    v-if="store.logoUrl"
                    :src="store.logoUrl"
                    :alt="store.name"
                    class="h-7 w-7 rounded-full object-cover"
                  />
                  <span
                    v-else
                    class="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-surface-container-low)] text-label font-semibold text-[var(--color-primary)]"
                    aria-hidden="true"
                  >
                    {{ brandInitial }}
                  </span>
                  <span class="max-w-36 truncate text-label font-semibold">
                    {{ store.name }}
                  </span>
                </RouterLink>
              </div>
            </nav>
          </div>

          <div v-if="categories.length && isCategoriesOpen" class="mt-3 px-1">
            <nav
              id="header-categories-panel-tablet"
              class="overflow-hidden rounded-[calc(var(--radius-large)+0.1rem)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-2 shadow-[var(--shadow-low)]"
              :aria-label="categoriesPanelLabel"
            >
              <ul class="grid grid-cols-2 gap-2">
                <li>
                  <RouterLink
                    to="/categories"
                    class="block rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-3 py-2.5 text-control font-semibold text-[var(--color-primary)] transition hover:border-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                    @click="closeDesktopOverlays"
                  >
                    {{ allCategoriesLabel }}
                  </RouterLink>
                </li>
                <li v-for="category in categories" :key="category.id">
                  <RouterLink
                    :to="category.href"
                    class="block rounded-[var(--radius-medium)] px-3 py-2.5 text-control transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                    :class="
                      isCurrentRoute(category.href)
                        ? 'bg-[var(--color-surface-container-high)] text-[var(--color-primary)]'
                        : 'text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-high)] hover:text-[var(--color-primary)]'
                    "
                    @click="closeDesktopOverlays"
                  >
                    {{ category.name }}
                  </RouterLink>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>

      <div class="flex min-h-14 items-center justify-between gap-2 py-2 md:hidden">
        <RouterLink
          :to="store.homeHref"
          class="inline-flex min-w-0 items-center gap-2 rounded-[calc(var(--radius-medium)+0.15rem)] px-1 py-1 text-[var(--color-on-surface)] transition hover:bg-[var(--color-surface-container-low)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
          :aria-label="store.name"
        >
          <img
            v-if="store.logoUrl"
            :src="store.logoUrl"
            :alt="store.name"
            class="h-9 w-9 rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] object-cover"
          />
          <div
            v-else
            class="flex h-9 w-9 items-center justify-center rounded-[var(--radius-medium)] bg-[var(--color-surface-container-high)] text-card-title font-semibold text-[var(--color-on-surface)]"
            aria-hidden="true"
          >
            {{ brandInitial }}
          </div>

          <div class="min-w-0">
            <p class="text-brand-title truncate font-semibold">
              {{ store.name }}
            </p>
            <p class="text-caption truncate font-medium text-[var(--color-on-surface-variant)]">
              متجر واضح وسريع
            </p>
          </div>
        </RouterLink>

        <div
          class="flex items-center gap-1 rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] p-1"
          role="group"
          :aria-label="mobileActionsAriaLabel"
        >
          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            :aria-label="direction === 'rtl' ? 'فتح البحث' : 'Open search'"
            @click="toggleMobileSearch"
          >
            <svg class="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="9" cy="9" r="5.5" stroke="currentColor" stroke-width="1.8" />
              <path
                d="m13 13 4 4"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-width="1.8"
              />
            </svg>
          </button>

          <RouterLink
            :to="cartHref"
            class="relative inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            :aria-label="direction === 'rtl' ? 'السلة' : 'Cart'"
          >
            <svg class="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M3 4h1.1c.4 0 .8.3.9.7L5.8 8h8.9c.7 0 1.2.7 1 1.4l-1 3.3a1 1 0 0 1-1 .7H7.2a1 1 0 0 1-1-.7L4.4 5.5M7.5 16a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.6"
              />
            </svg>

            <span
              v-if="cartItemCount > 0"
              class="absolute -top-1.5 min-w-5 rounded-full bg-[var(--color-primary)] px-1.5 py-0.5 text-center text-caption font-semibold leading-none text-[var(--color-on-primary)]"
              :class="cartBadgePositionClass"
            >
              {{ cartCountLabel }}
            </span>
          </RouterLink>

          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            :aria-label="mobileMenuButtonLabel"
            :aria-expanded="isMobileMenuOpen"
            aria-controls="mobile-store-menu"
            @click="toggleMobileMenu"
          >
            <svg
              v-if="!isMobileMenuOpen"
              class="h-5 w-5"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 5h14M3 10h14M3 15h14"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-width="1.8"
              />
            </svg>
            <svg v-else class="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="m5 5 10 10M15 5 5 15"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-width="1.8"
              />
            </svg>
          </button>
        </div>
      </div>

      <div v-if="isMobileSearchOpen" class="pb-4 md:hidden">
        <form
          class="flex w-full items-center gap-2 rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-3 py-2 transition focus-within:border-[var(--color-primary)] focus-within:bg-[var(--color-surface-container)]"
          role="search"
          @submit.prevent="submitSearch"
        >
          <label for="mobile-store-search" class="sr-only">
            {{ mobileSearchLabel }}
          </label>
          <svg
            class="h-5 w-5 shrink-0 text-[var(--color-on-surface-variant)]"
            viewBox="0 0 20 20"
            fill="none"
          >
            <circle cx="9" cy="9" r="5.5" stroke="currentColor" stroke-width="1.8" />
            <path d="m13 13 4 4" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" />
          </svg>

          <input
            id="mobile-store-search"
            :value="searchQuery"
            :placeholder="searchPlaceholder"
            :aria-label="mobileSearchLabel"
            class="w-full border-0 bg-transparent text-control text-[var(--color-on-surface)] outline-none placeholder:text-[var(--color-on-surface-variant)]"
            type="search"
            @input="onSearchInput"
          />
        </form>
      </div>
    </div>

    <transition name="mobile-menu">
      <div
        id="mobile-store-menu"
        v-if="isMobileMenuOpen"
        class="border-t border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] md:hidden"
      >
        <div class="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-4 sm:px-6">
          <nav class="flex flex-col gap-2" :aria-label="primaryNavigationLabel">
            <RouterLink
              v-if="firstNavItem"
              :to="firstNavItem.href"
              class="rounded-[var(--radius-medium)] px-3 py-3 text-control font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              :class="
                isCurrentRoute(firstNavItem.href)
                  ? 'bg-[var(--color-surface-container-high)] text-[var(--color-primary)]'
                  : 'text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-high)] hover:text-[var(--color-primary)]'
              "
              @click="closeMobileOverlays"
            >
              {{ firstNavItem.label }}
            </RouterLink>
          </nav>

          <section
            v-if="categories.length"
            class="flex flex-col gap-2 rounded-[var(--radius-medium)] bg-[var(--color-surface-container-low)] px-3 py-3"
          >
            <h2 class="text-label font-semibold text-[var(--color-on-surface-variant)]">
              {{ categoriesLabel }}
            </h2>

            <div class="flex flex-wrap gap-2">
              <RouterLink
                to="/categories"
                class="rounded-full border border-[var(--color-primary)] bg-[var(--color-surface-container-low)] px-3 py-2 text-label font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-surface-container-high)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                @click="closeMobileOverlays"
              >
                {{ allCategoriesLabel }}
              </RouterLink>
              <RouterLink
                v-for="category in categories"
                :key="category.id"
                :to="category.href"
                class="rounded-full border px-3 py-2 text-label font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                :class="
                  isCurrentRoute(category.href)
                    ? 'border-[var(--color-primary)] bg-[var(--color-surface-container-high)] text-[var(--color-primary)]'
                    : 'border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
                "
                @click="closeMobileOverlays"
              >
                {{ category.name }}
              </RouterLink>
            </div>
          </section>

          <nav class="flex flex-col gap-2" :aria-label="secondaryNavigationLabel">
            <RouterLink
              v-for="item in remainingNavItems"
              :key="item.href"
              :to="item.href"
              class="rounded-[var(--radius-medium)] px-3 py-3 text-control font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              :class="
                isCurrentRoute(item.href)
                  ? 'bg-[var(--color-surface-container-high)] text-[var(--color-primary)]'
                  : 'text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-high)] hover:text-[var(--color-primary)]'
              "
              @click="closeMobileOverlays"
            >
              {{ item.label }}
            </RouterLink>
          </nav>

          <div class="grid grid-cols-2 gap-3">
            <button
              type="button"
              class="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-3 text-label font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              @click="emit('toggleTheme')"
            >
              {{ mobileThemeLabel }}
            </button>

            <button
              type="button"
              class="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-3 text-label font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              @click="emit('toggleLocale')"
            >
              {{ localeLabel }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
