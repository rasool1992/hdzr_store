export type ProductAvailability = 'in-stock' | 'out-of-stock'

export interface ProductImage {
  url: string
  alt: string
  altEn?: string
}

export interface StorefrontProduct {
  id: string
  slug: string
  name: string
  nameEn?: string
  imageUrl?: string
  imageAlt: string
  imageAltEn?: string
  galleryImages?: ProductImage[]
  description?: string
  descriptionEn?: string
  categorySlug: string
  price: number
  currencyCode: string
  availability: ProductAvailability
  isFeatured?: boolean
}
