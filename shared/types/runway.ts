export interface RunwayModelAsset {
  src: string
  alt: string
  width: number
  height: number
  /** Optional focal crop position for studio framing */
  objectPosition?: string
  /** Optional short muted ambient lookbook clip */
  videoSrc?: string
  isPlaceholder?: boolean
}

export interface RunwaySceneData {
  id: string
  sceneNumber: string
  lookLabel: string
  chapterLabel: string
  collectionName: string
  dressName: string
  shortDescription: string
  craftDetail: string
  fabricNote: string
  salePriceEtb: number | null
  rentalPriceEtb: number | null
  shopTo: string
  rentTo: string
  accentTone: 'gold' | 'burgundy' | 'espresso'
  /** Product slugs featured in the right-hand Shop the Look rail */
  relatedProductSlugs: string[]
  asset: RunwayModelAsset
}
