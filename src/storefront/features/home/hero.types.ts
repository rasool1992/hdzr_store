export type HomeHeroSlideType = 'product' | 'promotion' | 'brand-message'

export interface HomeHeroSlide {
  id: string
  type: HomeHeroSlideType
  title: string
  description?: string
  imageUrl?: string
  imageAlt: string
  ctaLabel: string
  ctaTarget: string
  supportingLabel?: string
}
