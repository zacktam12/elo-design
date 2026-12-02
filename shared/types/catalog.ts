export type ProductServiceMode = 'sale' | 'rental' | 'both'

export type ProductAvailability =
  | 'In Stock'
  | 'Made to Order'
  | 'Rental Available'

export type CatalogSortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'name-asc'

export interface CollectionSummary {
  id: string
  slug: string
  title: string
  subtitle: string
  description: string
  editorialStory: string
  coverImage: string
  coverAlt: string
  objectPosition?: string
  to: string
  isPlaceholder?: boolean
}

export interface ProductSummary {
  id: string
  slug: string
  name: string
  category: string
  collectionSlug: string
  mode: ProductServiceMode
  availability: ProductAvailability
  salePriceEtb: number | null
  rentalPriceEtb: number | null
  primaryImage: string
  secondaryImage?: string
  galleryImages?: string[]
  imageAlt: string
  imageObjectPosition?: string
  fabricSummary: string
  materialCare?: string
  leadTimeNote?: string
  sizes: string[]
  colors: string[]
  shortDescription: string
  featuredRank?: number
  isPlaceholder?: boolean
}

export interface CraftsmanshipStep {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  detailNote: string
  image: string
  imageAlt: string
  objectPosition?: string
}

export interface DemoTestimonial {
  id: string
  quote: string
  clientLabel: string
  occasion: string
  serviceUsed: 'Purchase' | 'Rental' | 'Custom Design'
  isDemo: true
}

export interface SocialGalleryTile {
  id: string
  title: string
  tag: string
  image: string
  imageAlt: string
  objectPosition?: string
}
