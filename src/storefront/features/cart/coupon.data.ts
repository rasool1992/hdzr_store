export type CouponTarget = 'cart-total' | 'products' | 'categories'
export type CouponDiscountType = 'percentage' | 'fixed-amount'

export interface CartCoupon {
  code: string
  title: string
  titleEn?: string
  target: CouponTarget
  discountType: CouponDiscountType
  discountValue: number
  minimumSubtotal?: number
  productIds?: string[]
  categorySlugs?: string[]
}

export const cartCoupons: CartCoupon[] = [
  {
    code: 'WELCOME10',
    title: 'خصم 10% على السلة',
    titleEn: '10% off the cart',
    target: 'cart-total',
    discountType: 'percentage',
    discountValue: 10,
    minimumSubtotal: 100000,
  },
  {
    code: 'SAVE25000',
    title: 'خصم 25,000 د.ع على الطلبات الكبيرة',
    titleEn: 'IQD 25,000 off larger orders',
    target: 'cart-total',
    discountType: 'fixed-amount',
    discountValue: 25000,
    minimumSubtotal: 250000,
  },
  {
    code: 'SOFA15',
    title: 'خصم 15% على الكنبة العصرية',
    titleEn: '15% off the modern sofa',
    target: 'products',
    discountType: 'percentage',
    discountValue: 15,
    productIds: ['prod-1'],
  },
  {
    code: 'HOME20',
    title: 'خصم 20% على أساسيات البيت',
    titleEn: '20% off home essentials',
    target: 'categories',
    discountType: 'percentage',
    discountValue: 20,
    categorySlugs: ['home-essentials'],
  },
]
