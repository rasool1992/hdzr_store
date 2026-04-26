<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'

import { cartCoupons } from '@/storefront/features/cart/coupon.data'
import { useCartStore } from '@/storefront/features/cart/cart.store'
import type { CartCoupon } from '@/storefront/features/cart/coupon.data'
import type { HeaderLocale } from '@/storefront/layout/header/header.types'

const props = withDefaults(
  defineProps<{
    locale?: HeaderLocale
  }>(),
  {
    locale: 'ar',
  },
)

const cartStore = useCartStore()
const couponCode = ref(cartStore.appliedCouponCode)
const areCouponSuggestionsOpen = ref(false)
const recentlyRemovedItem = ref<{ productId: string; quantity: number; name: string } | null>(null)
let removeToastTimer: ReturnType<typeof setTimeout> | null = null

const copy = computed(() =>
  props.locale === 'ar'
    ? {
        title: 'السلة',
        emptyTitle: 'السلة فارغة',
        emptyDescription: 'ابدأ بإضافة منتجات من صفحة المنتجات أو الفئات.',
        browseProducts: 'تصفح المنتجات',
        quantity: 'الكمية',
        remove: 'حذف',
        removeItem: 'حذف المنتج',
        removedFromCart: 'تم حذف {name} من السلة',
        undo: 'تراجع',
        clearConfirm: 'هل تريد تفريغ السلة بالكامل؟',
        subtotal: 'المجموع',
        orderSummary: 'ملخص الطلب',
        coupon: 'كوبون الخصم',
        couponPlaceholder: 'مثال: WELCOME10',
        applyCoupon: 'تطبيق الكوبون',
        removeCoupon: 'إزالة',
        availableCoupons: 'كوبونات متاحة',
        eligibleCoupon: 'جاهز للتطبيق',
        minimumLeft: 'باقي {amount} لتفعيل الكوبون',
        needsEligibleItems: 'أضف منتجات مناسبة لهذا الكوبون',
        useCoupon: 'استخدمه',
        couponDiscount: 'خصم الكوبون',
        total: 'الإجمالي',
        checkout: 'متابعة الطلب',
        clear: 'تفريغ السلة',
        unavailable: 'غير متوفر',
        couponApplied: 'تم تطبيق الكوبون',
        couponEmpty: 'اكتب رمز الكوبون أولًا.',
        couponNotFound: 'لم نجد هذا الكوبون. تأكد من الرمز أو اختر كوبونًا من القائمة.',
        couponMinimumSubtotal: 'أضف منتجات أكثر إلى السلة حتى يصل الطلب للحد المطلوب.',
        couponNoEligibleItems:
          'هذا الكوبون يحتاج منتجات محددة. اختر كوبونًا آخر أو أضف منتجًا مناسبًا.',
      }
    : {
        title: 'Cart',
        emptyTitle: 'Your cart is empty',
        emptyDescription: 'Start by adding products from the products or categories pages.',
        browseProducts: 'Browse products',
        quantity: 'Quantity',
        remove: 'Remove',
        removeItem: 'Remove item',
        removedFromCart: '{name} was removed from your cart',
        undo: 'Undo',
        clearConfirm: 'Clear the whole cart?',
        subtotal: 'Subtotal',
        orderSummary: 'Order summary',
        coupon: 'Discount coupon',
        couponPlaceholder: 'Example: WELCOME10',
        applyCoupon: 'Apply coupon',
        removeCoupon: 'Remove',
        availableCoupons: 'Available coupons',
        eligibleCoupon: 'Ready to apply',
        minimumLeft: '{amount} left to unlock',
        needsEligibleItems: 'Add eligible products for this coupon',
        useCoupon: 'Use it',
        couponDiscount: 'Coupon discount',
        total: 'Total',
        checkout: 'Continue order',
        clear: 'Clear cart',
        unavailable: 'Out of stock',
        couponApplied: 'Coupon applied',
        couponEmpty: 'Enter a coupon code first.',
        couponNotFound:
          'We could not find this coupon. Check the code or choose one from the list.',
        couponMinimumSubtotal: 'Add more products to reach this coupon minimum.',
        couponNoEligibleItems:
          'This coupon needs specific products. Choose another coupon or add an eligible item.',
      },
)

const subtotalLabel = computed(() => formatPrice(cartStore.subtotal))
const couponDiscountLabel = computed(() => formatPrice(cartStore.couponDiscount))
const grandTotalLabel = computed(() => formatPrice(cartStore.grandTotal))
const trimmedCouponCode = computed(() => couponCode.value.trim())
const couponSuggestions = computed(() =>
  cartCoupons.map((coupon) => {
    const eligibleSubtotal = getCouponEligibleSubtotal(coupon)
    const remainingSubtotal = Math.max((coupon.minimumSubtotal ?? 0) - cartStore.subtotal, 0)
    const hasEligibleItems = coupon.target === 'cart-total' || eligibleSubtotal > 0
    const isUnlocked = remainingSubtotal === 0 && hasEligibleItems
    const title = props.locale === 'ar' ? coupon.title : coupon.titleEn || coupon.title

    return {
      coupon,
      title,
      isUnlocked,
      status: couponSuggestionStatus(remainingSubtotal, hasEligibleItems),
      isApplied: cartStore.appliedCouponCode === coupon.code && cartStore.couponApplication.isValid,
    }
  }),
)
const couponMessage = computed(() => {
  const application = cartStore.couponApplication

  if (!cartStore.appliedCouponCode) {
    return ''
  }

  if (application.isValid) {
    const couponTitle =
      props.locale === 'ar'
        ? application.coupon?.title
        : application.coupon?.titleEn || application.coupon?.title

    return couponTitle ? `${copy.value.couponApplied}: ${couponTitle}` : copy.value.couponApplied
  }

  if (application.reason === 'empty') {
    return copy.value.couponEmpty
  }

  if (application.reason === 'minimum-subtotal') {
    return copy.value.couponMinimumSubtotal
  }

  if (application.reason === 'no-eligible-items') {
    return copy.value.couponNoEligibleItems
  }

  return copy.value.couponNotFound
})
const isCouponValid = computed(() => cartStore.couponApplication.isValid)

watch(
  () => cartStore.appliedCouponCode,
  (nextCouponCode) => {
    couponCode.value = nextCouponCode
  },
)

onBeforeUnmount(() => {
  clearRemoveToastTimer()
})

function formatPrice(price: number) {
  return new Intl.NumberFormat(props.locale === 'ar' ? 'ar' : 'en', {
    style: 'currency',
    currency: 'IQD',
    maximumFractionDigits: 0,
  }).format(price)
}

function getCouponEligibleSubtotal(coupon: CartCoupon) {
  if (coupon.target === 'cart-total') {
    return cartStore.subtotal
  }

  if (coupon.target === 'products') {
    return cartStore.detailedItems
      .filter((item) => coupon.productIds?.includes(item.product.id))
      .reduce((total, item) => total + item.lineTotal, 0)
  }

  return cartStore.detailedItems
    .filter((item) => coupon.categorySlugs?.includes(item.product.categorySlug))
    .reduce((total, item) => total + item.lineTotal, 0)
}

function couponSuggestionStatus(remainingSubtotal: number, hasEligibleItems: boolean) {
  if (!hasEligibleItems) {
    return copy.value.needsEligibleItems
  }

  if (remainingSubtotal > 0) {
    return copy.value.minimumLeft.replace('{amount}', formatPrice(remainingSubtotal))
  }

  return copy.value.eligibleCoupon
}

function submitCoupon() {
  cartStore.applyCoupon(couponCode.value)
}

function useSuggestedCoupon(code: string) {
  couponCode.value = code
  cartStore.applyCoupon(code)
}

function clearRemoveToastTimer() {
  if (!removeToastTimer) {
    return
  }

  clearTimeout(removeToastTimer)
  removeToastTimer = null
}

function removeCartItem(item: {
  product: { id: string; name: string; nameEn?: string }
  quantity: number
}) {
  clearRemoveToastTimer()

  recentlyRemovedItem.value = {
    productId: item.product.id,
    quantity: item.quantity,
    name: productName(item.product),
  }

  cartStore.removeProduct(item.product.id)

  removeToastTimer = setTimeout(() => {
    recentlyRemovedItem.value = null
    removeToastTimer = null
  }, 5000)
}

function undoRemoveCartItem() {
  if (!recentlyRemovedItem.value) {
    return
  }

  cartStore.restoreProduct(recentlyRemovedItem.value.productId, recentlyRemovedItem.value.quantity)
  recentlyRemovedItem.value = null
  clearRemoveToastTimer()
}

function confirmClearCart() {
  if (!window.confirm(copy.value.clearConfirm)) {
    return
  }

  clearRemoveToastTimer()
  recentlyRemovedItem.value = null
  cartStore.clearCart()
}

function removeCoupon() {
  cartStore.removeCoupon()
  couponCode.value = ''
}

function productName(product: { name: string; nameEn?: string }) {
  return props.locale === 'ar' ? product.name : product.nameEn || product.name
}

function productAlt(product: { imageAlt: string; imageAltEn?: string }) {
  return props.locale === 'ar' ? product.imageAlt : product.imageAltEn || product.imageAlt
}
</script>

<template>
  <main class="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
    <section v-if="cartStore.detailedItems.length" class="grid gap-6 lg:grid-cols-[1fr_24rem]">
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h1 class="text-section-title font-semibold text-[var(--color-on-surface)]">
            {{ copy.title }}
          </h1>
          <button
            type="button"
            class="text-control inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-5 font-medium text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            @click="confirmClearCart"
          >
            {{ copy.clear }}
          </button>
        </div>

        <article
          v-for="item in cartStore.detailedItems"
          :key="item.product.id"
          class="grid gap-4 rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-4 shadow-[var(--shadow-low)] sm:grid-cols-[9rem_1fr]"
        >
          <RouterLink
            :to="`/products/${item.product.slug}`"
            class="overflow-hidden rounded-[var(--radius-medium)] bg-[var(--color-surface-container-low)]"
          >
            <img
              v-if="item.product.imageUrl"
              :src="item.product.imageUrl"
              :alt="productAlt(item.product)"
              class="h-36 w-full object-cover sm:h-full"
              loading="lazy"
              decoding="async"
            />
          </RouterLink>

          <div class="grid gap-4 md:grid-cols-[1fr_auto]">
            <div>
              <RouterLink
                :to="`/products/${item.product.slug}`"
                class="text-card-title font-semibold text-[var(--color-on-surface)] transition hover:text-[var(--color-primary)]"
              >
                {{ productName(item.product) }}
              </RouterLink>
              <p class="text-price mt-2 font-semibold text-[var(--color-primary)] tabular-nums">
                {{ formatPrice(item.product.price) }}
              </p>
              <p
                v-if="item.product.availability === 'out-of-stock'"
                class="text-label mt-2 text-[var(--color-on-surface-variant)]"
              >
                {{ copy.unavailable }}
              </p>
            </div>

            <div class="flex flex-col gap-3 md:items-end">
              <div
                class="inline-flex w-fit items-center rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] p-1"
                :aria-label="copy.quantity"
              >
                <button
                  type="button"
                  class="flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-on-surface)] transition hover:bg-[var(--color-surface-container-high)] hover:text-[var(--color-primary)]"
                  @click="cartStore.decrement(item.product.id)"
                >
                  -
                </button>
                <input
                  :value="item.quantity"
                  class="text-control h-10 w-14 border-0 bg-transparent text-center font-semibold text-[var(--color-on-surface)] outline-none"
                  type="number"
                  min="1"
                  max="99"
                  @change="
                    cartStore.updateQuantity(
                      item.product.id,
                      Number(($event.target as HTMLInputElement).value),
                    )
                  "
                />
                <button
                  type="button"
                  class="flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-on-surface)] transition hover:bg-[var(--color-surface-container-high)] hover:text-[var(--color-primary)]"
                  @click="cartStore.increment(item.product.id)"
                >
                  +
                </button>
              </div>

              <p class="text-body-sm font-semibold text-[var(--color-on-surface)]">
                {{ formatPrice(item.lineTotal) }}
              </p>
              <button
                type="button"
                class="text-label inline-flex min-h-9 items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--color-error)_34%,var(--color-outline-variant))] bg-[color-mix(in_srgb,var(--color-error)_5%,transparent)] px-3 font-medium text-[var(--color-error)] transition hover:border-[var(--color-error)] hover:bg-[color-mix(in_srgb,var(--color-error)_12%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-error)]"
                :aria-label="`${copy.removeItem}: ${productName(item.product)}`"
                @click="removeCartItem(item)"
              >
                <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M7.5 4.5h5M4.5 6.5h11M6 6.5l.5 8.2c.1.8.7 1.3 1.5 1.3h4c.8 0 1.4-.5 1.5-1.3l.5-8.2M8.5 8.8v4.4M11.5 8.8v4.4"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.6"
                  />
                </svg>
                <span>{{ copy.remove }}</span>
              </button>
            </div>
          </div>
        </article>
      </div>

      <aside
        class="h-fit rounded-[calc(var(--radius-large)+0.15rem)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-5 shadow-[var(--shadow-low)] lg:sticky lg:top-28"
      >
        <h2 class="text-card-title font-semibold text-[var(--color-on-surface)]">
          {{ copy.orderSummary }}
        </h2>
        <div class="mt-4 space-y-3 border-b border-[var(--color-outline-variant)] pb-4">
          <div class="flex items-center justify-between gap-4">
            <span class="text-body-sm text-[var(--color-on-surface-variant)]">
              {{ copy.subtotal }}
            </span>
            <span class="text-body-sm font-semibold text-[var(--color-on-surface)] tabular-nums">
              {{ subtotalLabel }}
            </span>
          </div>
          <div
            v-if="cartStore.couponDiscount > 0"
            class="flex items-center justify-between gap-4 text-[var(--color-primary)]"
          >
            <span class="text-body-sm">
              {{ copy.couponDiscount }}
            </span>
            <span class="text-body-sm font-semibold tabular-nums">
              -{{ couponDiscountLabel }}
            </span>
          </div>
        </div>

        <form class="mt-4" @submit.prevent="submitCoupon">
          <label
            for="cart-coupon-code"
            class="text-label font-semibold text-[var(--color-on-surface)]"
          >
            {{ copy.coupon }}
          </label>
          <div
            class="mt-2 flex min-h-12 overflow-hidden rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] focus-within:border-[var(--color-primary)]"
          >
            <input
              id="cart-coupon-code"
              v-model="couponCode"
              type="text"
              dir="ltr"
              autocomplete="off"
              :placeholder="copy.couponPlaceholder"
              class="text-control min-w-0 flex-1 border-0 bg-transparent px-4 text-left font-semibold uppercase text-[var(--color-on-surface)] outline-none placeholder:text-[var(--color-on-surface-variant)]"
            />
            <button
              type="submit"
              class="text-control min-w-20 bg-[var(--color-primary)] px-4 font-semibold text-[var(--color-on-primary)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-55"
              :disabled="!trimmedCouponCode"
            >
              {{ copy.applyCoupon }}
            </button>
          </div>
          <div v-if="couponMessage" class="mt-2 flex items-start justify-between gap-3">
            <p
              class="text-label"
              :class="isCouponValid ? 'text-[var(--color-primary)]' : 'text-[var(--color-error)]'"
            >
              {{ couponMessage }}
            </p>
            <button
              type="button"
              class="text-label shrink-0 font-medium text-[var(--color-on-surface-variant)] transition hover:text-[var(--color-error)]"
              @click="removeCoupon"
            >
              {{ copy.removeCoupon }}
            </button>
          </div>
        </form>

        <div class="mt-5">
          <button
            type="button"
            class="text-label flex min-h-11 w-full items-center justify-between gap-3 rounded-[var(--radius-medium)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-3 font-semibold text-[var(--color-on-surface)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            :aria-expanded="areCouponSuggestionsOpen"
            aria-controls="available-cart-coupons"
            @click="areCouponSuggestionsOpen = !areCouponSuggestionsOpen"
          >
            <span>{{ copy.availableCoupons }}</span>
            <span
              class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-container-high)] text-control font-semibold"
              aria-hidden="true"
            >
              {{ areCouponSuggestionsOpen ? '-' : '+' }}
            </span>
          </button>

          <div v-if="areCouponSuggestionsOpen" id="available-cart-coupons" class="mt-3 grid gap-2">
            <button
              v-for="suggestion in couponSuggestions"
              :key="suggestion.coupon.code"
              type="button"
              class="group grid min-h-16 grid-cols-[1fr_auto] items-center gap-3 rounded-[var(--radius-medium)] border bg-[var(--color-surface-container-low)] px-3 py-2 text-start transition hover:border-[var(--color-primary)] hover:bg-[var(--color-surface)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
              :class="
                suggestion.isApplied
                  ? 'border-[var(--color-primary)]'
                  : 'border-[var(--color-outline-variant)]'
              "
              @click="useSuggestedCoupon(suggestion.coupon.code)"
            >
              <span class="min-w-0">
                <span
                  class="block text-control font-semibold text-[var(--color-on-surface)]"
                  dir="ltr"
                >
                  {{ suggestion.coupon.code }}
                </span>
                <span class="text-label mt-1 block text-[var(--color-on-surface-variant)]">
                  {{ suggestion.title }}
                </span>
                <span
                  class="text-label mt-1 block"
                  :class="
                    suggestion.isUnlocked
                      ? 'text-[var(--color-primary)]'
                      : 'text-[var(--color-on-surface-variant)]'
                  "
                >
                  {{ suggestion.status }}
                </span>
              </span>
              <span
                class="text-label inline-flex min-h-9 items-center justify-center rounded-full border border-[var(--color-outline-variant)] px-3 font-semibold text-[var(--color-on-surface)] transition group-hover:border-[var(--color-primary)] group-hover:text-[var(--color-primary)]"
              >
                {{ copy.useCoupon }}
              </span>
            </button>
          </div>
        </div>

        <div class="mt-5 flex items-end justify-between gap-4">
          <span class="text-body-sm font-semibold text-[var(--color-on-surface)]">
            {{ copy.total }}
          </span>
          <p class="text-section-title font-semibold text-[var(--color-primary)] tabular-nums">
            {{ grandTotalLabel }}
          </p>
        </div>
        <RouterLink
          to="/contact"
          class="text-control mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--color-primary)] px-6 font-semibold text-[var(--color-on-primary)] transition hover:opacity-90"
        >
          {{ copy.checkout }}
        </RouterLink>
      </aside>
    </section>

    <section
      v-else
      class="grid min-h-72 place-items-center rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] p-8 text-center shadow-[var(--shadow-low)]"
    >
      <div class="max-w-md">
        <p class="text-page-title font-semibold text-[var(--color-on-surface)]">
          {{ copy.emptyTitle }}
        </p>
        <p class="text-body-sm mt-3 text-[var(--color-on-surface-variant)]">
          {{ copy.emptyDescription }}
        </p>
        <RouterLink
          to="/products"
          class="text-control mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--color-primary)] px-5 font-semibold text-[var(--color-on-primary)] transition hover:opacity-90"
        >
          {{ copy.browseProducts }}
        </RouterLink>
      </div>
    </section>

    <div
      v-if="recentlyRemovedItem"
      class="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md items-center justify-between gap-3 rounded-[var(--radius-large)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-high)] p-3 shadow-[var(--shadow-medium)]"
      role="status"
    >
      <p class="text-label min-w-0 text-[var(--color-on-surface)]">
        {{ copy.removedFromCart.replace('{name}', recentlyRemovedItem.name) }}
      </p>
      <button
        type="button"
        class="text-label shrink-0 rounded-full bg-[var(--color-primary)] px-4 py-2 font-semibold text-[var(--color-on-primary)] transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
        @click="undoRemoveCartItem"
      >
        {{ copy.undo }}
      </button>
    </div>
  </main>
</template>
