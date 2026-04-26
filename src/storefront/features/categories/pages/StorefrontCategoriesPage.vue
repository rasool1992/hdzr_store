<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

import type { HeaderLocale } from '@/storefront/layout/header/header.types'

import CategoryDirectoryCard from '../components/CategoryDirectoryCard.vue'
import { storefrontCategories } from '../category.data'

const props = withDefaults(
  defineProps<{
    locale?: HeaderLocale
  }>(),
  {
    locale: 'ar',
  },
)

const route = useRoute()
const searchQuery = ref('')
const viewMode = ref<'all' | 'featured'>('all')

const copy = computed(() =>
  props.locale === 'ar'
    ? {
        searchPlaceholder: 'ابحث باسم الفئة',
        all: 'كل الفئات',
        featured: 'المميزة',
        empty: 'لا توجد فئات مطابقة. غيّر كلمة البحث أو اعرض كل الفئات.',
        selectedPrefix: 'الفئة الحالية:',
        backToAll: 'عرض كل الفئات',
      }
    : {
        searchPlaceholder: 'Search by category name',
        all: 'All categories',
        featured: 'Featured',
        empty: 'No categories match. Change your search or show all categories.',
        selectedPrefix: 'Current category:',
        backToAll: 'Show all categories',
      },
)

const activeCategories = computed(() =>
  storefrontCategories.filter((category) => category.status === 'active'),
)

const selectedCategory = computed(() => {
  const slug = String(route.params.slug ?? '').trim()

  if (!slug) {
    return null
  }

  return activeCategories.value.find((category) => category.slug === slug) ?? null
})

const visibleCategories = computed(() => {
  const normalizedSearch = searchQuery.value.trim().toLocaleLowerCase()

  return activeCategories.value.filter((category) => {
    const localizedName = props.locale === 'ar' ? category.name : category.nameEn || category.name
    const localizedDescription =
      props.locale === 'ar' ? category.description : category.descriptionEn || category.description
    const matchesMode = viewMode.value === 'all' || category.isFeatured
    const matchesSearch =
      !normalizedSearch ||
      localizedName.toLocaleLowerCase().includes(normalizedSearch) ||
      category.slug.toLocaleLowerCase().includes(normalizedSearch) ||
      (localizedDescription?.toLocaleLowerCase().includes(normalizedSearch) ?? false)

    return matchesMode && matchesSearch
  })
})

function resetFilters() {
  searchQuery.value = ''
  viewMode.value = 'all'
}
</script>

<template>
  <main class="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
    <section class="space-y-8">
      <div
        class="flex flex-col gap-3 rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-4 shadow-[var(--shadow-low)] md:flex-row md:items-center md:justify-between"
      >
        <form
          class="flex min-h-12 flex-1 items-center gap-2 rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-4 transition focus-within:border-[var(--color-primary)]"
          role="search"
          @submit.prevent
        >
          <svg
            class="h-5 w-5 shrink-0 text-[var(--color-on-surface-variant)]"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="9" cy="9" r="5.5" stroke="currentColor" stroke-width="1.8" />
            <path d="m13 13 4 4" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" />
          </svg>
          <input
            v-model="searchQuery"
            type="search"
            class="text-control w-full border-0 bg-transparent text-[var(--color-on-surface)] outline-none placeholder:text-[var(--color-on-surface-variant)]"
            :placeholder="copy.searchPlaceholder"
            :aria-label="copy.searchPlaceholder"
          />
        </form>

        <div
          class="grid grid-cols-2 gap-2 rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] p-1.5"
        >
          <button
            type="button"
            class="text-control min-h-10 rounded-full px-4 font-medium transition"
            :class="
              viewMode === 'all'
                ? 'bg-[var(--color-surface-container-high)] text-[var(--color-primary)]'
                : 'text-[var(--color-on-surface)] hover:text-[var(--color-primary)]'
            "
            :aria-pressed="viewMode === 'all'"
            @click="viewMode = 'all'"
          >
            {{ copy.all }}
          </button>
          <button
            type="button"
            class="text-control min-h-10 rounded-full px-4 font-medium transition"
            :class="
              viewMode === 'featured'
                ? 'bg-[var(--color-surface-container-high)] text-[var(--color-primary)]'
                : 'text-[var(--color-on-surface)] hover:text-[var(--color-primary)]'
            "
            :aria-pressed="viewMode === 'featured'"
            @click="viewMode = 'featured'"
          >
            {{ copy.featured }}
          </button>
        </div>
      </div>

      <div
        v-if="selectedCategory"
        class="rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] p-4"
      >
        <p class="text-body-sm text-[var(--color-on-surface-variant)]">
          {{ copy.selectedPrefix }}
          <span class="font-semibold text-[var(--color-on-surface)]">
            {{
              locale === 'ar'
                ? selectedCategory.name
                : selectedCategory.nameEn || selectedCategory.name
            }}
          </span>
        </p>
      </div>

      <div v-if="visibleCategories.length" class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <CategoryDirectoryCard
          v-for="category in visibleCategories"
          :key="category.id"
          :category="category"
          :locale="locale"
        />
      </div>

      <div
        v-else
        class="grid min-h-56 place-items-center rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-8 text-center shadow-[var(--shadow-low)]"
      >
        <div>
          <p class="text-page-title font-semibold text-[var(--color-on-surface)]">
            {{ copy.empty }}
          </p>
          <button
            type="button"
            class="text-control mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-5 font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            @click="resetFilters"
          >
            {{ copy.backToAll }}
          </button>
        </div>
      </div>
    </section>
  </main>
</template>
