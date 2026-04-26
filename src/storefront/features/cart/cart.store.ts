import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

import { cartCoupons } from '@/storefront/features/cart/coupon.data'
import type { CartCoupon } from '@/storefront/features/cart/coupon.data'
import { storefrontProducts } from '@/storefront/features/products/product.data'
import type { StorefrontProduct } from '@/storefront/features/products/product.types'

export interface CartItem {
  productId: string
  quantity: number
}

export type CouponRejectionReason = 'empty' | 'not-found' | 'minimum-subtotal' | 'no-eligible-items'

const cartStorageKey = 'storefront-cart-items'
const couponStorageKey = 'storefront-cart-coupon'

function loadCartItems(): CartItem[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const parsedValue = JSON.parse(window.localStorage.getItem(cartStorageKey) ?? '[]')

    if (!Array.isArray(parsedValue)) {
      return []
    }

    return parsedValue
      .filter(
        (item): item is CartItem =>
          typeof item?.productId === 'string' &&
          Number.isInteger(item.quantity) &&
          item.quantity > 0,
      )
      .map((item) => ({
        productId: item.productId,
        quantity: Math.min(item.quantity, 99),
      }))
  } catch {
    return []
  }
}

function loadCouponCode() {
  if (typeof window === 'undefined') {
    return ''
  }

  return window.localStorage.getItem(couponStorageKey) ?? ''
}

function normalizeCouponCode(code: string) {
  return code.trim().toUpperCase()
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>(loadCartItems())
  const appliedCouponCode = ref(normalizeCouponCode(loadCouponCode()))

  const detailedItems = computed(() =>
    items.value
      .map((item) => {
        const product = storefrontProducts.find((candidate) => candidate.id === item.productId)

        if (!product) {
          return null
        }

        return {
          product,
          quantity: item.quantity,
          lineTotal: product.price * item.quantity,
        }
      })
      .filter((item): item is { product: StorefrontProduct; quantity: number; lineTotal: number } =>
        Boolean(item),
      ),
  )

  const totalQuantity = computed(() =>
    detailedItems.value.reduce((total, item) => total + item.quantity, 0),
  )
  const subtotal = computed(() =>
    detailedItems.value.reduce((total, item) => total + item.lineTotal, 0),
  )
  const appliedCoupon = computed(
    () =>
      cartCoupons.find((coupon) => coupon.code === normalizeCouponCode(appliedCouponCode.value)) ??
      null,
  )
  const couponApplication = computed(() => {
    if (!appliedCouponCode.value) {
      return {
        coupon: null,
        discountAmount: 0,
        eligibleSubtotal: 0,
        reason: 'empty' as CouponRejectionReason,
        isValid: false,
      }
    }

    const coupon = appliedCoupon.value

    if (!coupon) {
      return {
        coupon: null,
        discountAmount: 0,
        eligibleSubtotal: 0,
        reason: 'not-found' as CouponRejectionReason,
        isValid: false,
      }
    }

    if (coupon.minimumSubtotal && subtotal.value < coupon.minimumSubtotal) {
      return {
        coupon,
        discountAmount: 0,
        eligibleSubtotal: 0,
        reason: 'minimum-subtotal' as CouponRejectionReason,
        isValid: false,
      }
    }

    const eligibleSubtotal = getEligibleSubtotal(coupon)

    if (eligibleSubtotal <= 0) {
      return {
        coupon,
        discountAmount: 0,
        eligibleSubtotal,
        reason: 'no-eligible-items' as CouponRejectionReason,
        isValid: false,
      }
    }

    const discountAmount =
      coupon.discountType === 'percentage'
        ? Math.floor((eligibleSubtotal * coupon.discountValue) / 100)
        : Math.min(coupon.discountValue, eligibleSubtotal)

    return {
      coupon,
      discountAmount,
      eligibleSubtotal,
      reason: null,
      isValid: true,
    }
  })
  const couponDiscount = computed(() => couponApplication.value.discountAmount)
  const grandTotal = computed(() => Math.max(subtotal.value - couponDiscount.value, 0))

  watch(
    items,
    (nextItems) => {
      if (typeof window === 'undefined') {
        return
      }

      window.localStorage.setItem(cartStorageKey, JSON.stringify(nextItems))
    },
    { deep: true },
  )

  watch(appliedCouponCode, (nextCouponCode) => {
    if (typeof window === 'undefined') {
      return
    }

    const normalizedCode = normalizeCouponCode(nextCouponCode)

    if (!normalizedCode) {
      window.localStorage.removeItem(couponStorageKey)
      return
    }

    window.localStorage.setItem(couponStorageKey, normalizedCode)
  })

  function getEligibleSubtotal(coupon: CartCoupon) {
    if (coupon.target === 'cart-total') {
      return subtotal.value
    }

    if (coupon.target === 'products') {
      return detailedItems.value
        .filter((item) => coupon.productIds?.includes(item.product.id))
        .reduce((total, item) => total + item.lineTotal, 0)
    }

    return detailedItems.value
      .filter((item) => coupon.categorySlugs?.includes(item.product.categorySlug))
      .reduce((total, item) => total + item.lineTotal, 0)
  }

  function applyCoupon(code: string) {
    const normalizedCode = normalizeCouponCode(code)

    if (!normalizedCode) {
      appliedCouponCode.value = ''
      return {
        ok: false,
        reason: 'empty' as CouponRejectionReason,
      }
    }

    appliedCouponCode.value = normalizedCode

    if (!couponApplication.value.isValid) {
      return {
        ok: false,
        reason: couponApplication.value.reason,
      }
    }

    return {
      ok: true,
      reason: null,
    }
  }

  function removeCoupon() {
    appliedCouponCode.value = ''
  }

  function addProduct(product: StorefrontProduct, quantity = 1) {
    if (product.availability === 'out-of-stock') {
      return
    }

    const nextQuantity = Math.max(1, Math.min(quantity, 99))
    const existingItem = items.value.find((item) => item.productId === product.id)

    if (existingItem) {
      existingItem.quantity = Math.min(existingItem.quantity + nextQuantity, 99)
      return
    }

    items.value.push({
      productId: product.id,
      quantity: nextQuantity,
    })
  }

  function updateQuantity(productId: string, quantity: number) {
    const existingItem = items.value.find((item) => item.productId === productId)

    if (!existingItem) {
      return
    }

    if (quantity <= 0) {
      removeProduct(productId)
      return
    }

    existingItem.quantity = Math.min(Math.max(Math.round(quantity), 1), 99)
  }

  function increment(productId: string) {
    const existingItem = items.value.find((item) => item.productId === productId)

    if (!existingItem) {
      return
    }

    updateQuantity(productId, existingItem.quantity + 1)
  }

  function decrement(productId: string) {
    const existingItem = items.value.find((item) => item.productId === productId)

    if (!existingItem) {
      return
    }

    updateQuantity(productId, existingItem.quantity - 1)
  }

  function removeProduct(productId: string) {
    items.value = items.value.filter((item) => item.productId !== productId)
  }

  function restoreProduct(productId: string, quantity: number) {
    const nextQuantity = Math.max(1, Math.min(Math.round(quantity), 99))
    const existingItem = items.value.find((item) => item.productId === productId)

    if (existingItem) {
      existingItem.quantity = nextQuantity
      return
    }

    items.value.push({
      productId,
      quantity: nextQuantity,
    })
  }

  function clearCart() {
    items.value = []
    removeCoupon()
  }

  return {
    items,
    detailedItems,
    totalQuantity,
    subtotal,
    appliedCouponCode,
    appliedCoupon,
    couponApplication,
    couponDiscount,
    grandTotal,
    applyCoupon,
    removeCoupon,
    addProduct,
    updateQuantity,
    increment,
    decrement,
    removeProduct,
    restoreProduct,
    clearCart,
  }
})
