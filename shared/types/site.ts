export interface NavLinkItem {
  label: string
  to: string
  description?: string
}

export interface AnnouncementConfig {
  enabled: boolean
  message: string
  ctaLabel?: string
  ctaTo?: string
}

export interface BrandConfig {
  /** Configurable placeholder name until final brand identity is set */
  name: string
  shortMark: string
  tagline: string
  isPlaceholderName: boolean
  currency: 'ETB'
  city: string
  country: string
}

export interface FooterLinkGroup {
  title: string
  links: NavLinkItem[]
}
