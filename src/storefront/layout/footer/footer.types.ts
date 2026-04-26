export interface FooterLinkItem {
  label: string
  href: string
}

export interface StorefrontFooterData {
  storeName: string
  storeLogoUrl?: string
  shortDescription?: string
  phoneNumber: string
  whatsappNumber: string
  email?: string
  quickLinks: FooterLinkItem[]
  policyLinks?: FooterLinkItem[]
  currentYear: number
}
