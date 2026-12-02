import type {
  AnnouncementConfig,
  BrandConfig,
  FooterLinkGroup,
  NavLinkItem,
} from '~~/shared/types/site'

/**
 * Configurable brand & site metadata (Development Placeholder).
 * In Phase 9 (Admin Dashboard), these values will be hydrated from Supabase `site_settings`.
 */
export const brandConfig: BrandConfig = {
  name: 'ELO DESIGN',
  shortMark: 'ELO',
  tagline: 'Tradition Woven Into Elegance.',
  isPlaceholderName: false,
  currency: 'ETB',
  city: 'Addis Ababa',
  country: 'Ethiopia',
}

export const announcementConfig: AnnouncementConfig = {
  enabled: true,
  message: 'Discover the beauty of Ethiopian craftsmanship — New Heritage & Bridal Atelier Editions',
  ctaLabel: 'Explore Collections',
  ctaTo: '/collections',
}

export const primaryNavLinks: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Rent', to: '/rent' },
  { label: 'Collections', to: '/collections' },
  { label: 'Custom Design', to: '/custom-design' },
  { label: 'About', to: '/about' },
]

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: 'Atelier Services',
    links: [
      { label: 'Shop Habesha Kemis', to: '/shop' },
      { label: 'Ceremonial Rentals', to: '/rent' },
      { label: 'Bespoke Custom Design', to: '/custom-design' },
      { label: 'Design Gallery', to: '/designs' },
    ],
  },
  {
    title: 'Collections',
    links: [
      { label: 'All Collections', to: '/collections' },
      { label: 'Traditional Habesha', to: '/collections/traditional-habesha-kemis' },
      { label: 'Modern Habesha', to: '/collections/modern-habesha-kemis' },
      { label: 'Wedding & Ceremonial', to: '/collections/wedding-collection' },
    ],
  },
  {
    title: 'Client Care',
    links: [
      { label: 'About the Atelier', to: '/about' },
      { label: 'Contact & Appointments', to: '/contact' },
      { label: 'Frequently Asked Questions', to: '/faq' },
      { label: 'Delivery & Returns', to: '/faq#delivery' },
    ],
  },
]
