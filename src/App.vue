<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { RouterView, useRouter } from 'vue-router'

import { useCartStore } from '@/storefront/features/cart/cart.store'
import { storefrontCategories } from '@/storefront/features/categories/category.data'
import StorefrontHeader from '@/storefront/layout/header/StorefrontHeader.vue'
import type {
  HeaderCategoryItem,
  HeaderDirection,
  HeaderLocale,
  HeaderNavItem,
  HeaderThemeMode,
} from '@/storefront/layout/header/header.types'
import type { StorefrontProduct } from '@/storefront/features/products/product.types'

const router = useRouter()
const cartStore = useCartStore()

const locale = ref<HeaderLocale>('ar')
const themeMode = ref<HeaderThemeMode>('light')
const searchValue = ref('')
const cartItemCount = computed(() => cartStore.totalQuantity)

const direction = computed<HeaderDirection>(() => (locale.value === 'ar' ? 'rtl' : 'ltr'))

const storeName = computed(() =>
  locale.value === 'ar' ? 'متجر البيت الحديث' : 'Modern Home Store',
)

const searchPlaceholder = computed(() =>
  locale.value === 'ar' ? 'ابحث عن منتج أو فئة' : 'Search products or categories',
)

watchEffect(() => {
  document.documentElement.lang = locale.value
  document.documentElement.dir = direction.value
  document.documentElement.dataset.theme = themeMode.value
  document.title = storeName.value
})

const navItems = computed<HeaderNavItem[]>(() =>
  locale.value === 'ar'
    ? [
        { label: 'الرئيسية', href: '/' },
        { label: 'المنتجات', href: '/products' },
        { label: 'تواصل', href: '/contact' },
      ]
    : [
        { label: 'Home', href: '/' },
        { label: 'Products', href: '/products' },
        { label: 'Contact', href: '/contact' },
      ],
)

const categories = computed<HeaderCategoryItem[]>(() =>
  storefrontCategories
    .filter((category) => category.status === 'active' && category.isFeatured)
    .slice(0, 6)
    .map((category) => ({
      id: category.id,
      name: locale.value === 'ar' ? category.name : category.nameEn || category.name,
      href: `/categories/${category.slug}`,
    })),
)

function toggleLocale() {
  locale.value = locale.value === 'ar' ? 'en' : 'ar'
}

function toggleTheme() {
  themeMode.value = themeMode.value === 'light' ? 'dark' : 'light'
}

async function handleSearch(value: string) {
  searchValue.value = value

  await router.push({
    path: '/products',
    query: value ? { q: value } : {},
  })
}

function handleAddToCart(_product: StorefrontProduct) {
  cartStore.addProduct(_product)
}
</script>

<template>
  <div
    :dir="direction"
    :data-theme="themeMode"
    class="store-shell min-h-screen bg-[var(--color-surface)]"
  >
    <StorefrontHeader
      :store="{
        name: storeName,
        homeHref: '/',
      }"
      :nav-items="navItems"
      :categories="categories"
      :locale="locale"
      :theme-mode="themeMode"
      :direction="direction"
      :cart-item-count="cartItemCount"
      :search-placeholder="searchPlaceholder"
      @toggle-locale="toggleLocale"
      @toggle-theme="toggleTheme"
      @search="handleSearch"
    />

    <RouterView v-slot="{ Component }">
      <component
        :is="Component"
        :locale="locale"
        :search-value="searchValue"
        :on-add-to-cart="handleAddToCart"
      />
    </RouterView>
  </div>
</template>
