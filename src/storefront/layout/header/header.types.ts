export type HeaderDirection = 'rtl' | 'ltr'
export type HeaderThemeMode = 'light' | 'dark'
export type HeaderLocale = 'ar' | 'en'

export interface HeaderStoreInfo {
  name: string
  logoUrl?: string
  homeHref: string
}

export interface HeaderNavItem {
  label: string
  href: string
}

export interface HeaderCategoryItem {
  id: string
  name: string
  href: string
}
