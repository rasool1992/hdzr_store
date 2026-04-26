export type StorefrontCategoryStatus = 'active' | 'hidden'

export interface StorefrontCategory {
  id: string
  name: string
  nameEn?: string
  slug: string
  description?: string
  descriptionEn?: string
  imageUrl?: string
  icon?: string
  productsCount: number
  status: StorefrontCategoryStatus
  isFeatured?: boolean
  parentId?: string
}
