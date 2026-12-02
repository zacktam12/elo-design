import type {
  CraftsmanshipStep,
  DemoTestimonial,
  SocialGalleryTile,
} from '~~/shared/types/catalog'
import { catalogCollections, catalogProducts } from '~/data/catalogProducts'

/**
 * Phase 2 Homepage Data derived from single-source catalog placeholders.
 */
export const featuredCollections = catalogCollections

export const featuredProducts = catalogProducts.slice(0, 4)

export const craftsmanshipSteps: CraftsmanshipStep[] = [
  {
    id: 'craft-shemma',
    number: '01',
    title: 'Handspun Shemma Cotton',
    subtitle: 'Breathable Weight & Natural Drape',
    description:
      'Selected Ethiopian cotton fibers are spun and woven into airy, tactile cloth that carries warmth in cool evenings and effortless grace in motion.',
    detailNote: 'Natural unbleached & ivory cotton weave',
    image: '/images/runway/elo-traditional-gold-netela.jpg',
    imageAlt: 'Close-up drape of handspun Ethiopian ivory shemma cotton with gold tibeb border',
    objectPosition: 'object-[68%_45%]',
  },
  {
    id: 'craft-tibeb',
    number: '02',
    title: 'Geometric Tibeb Embroidery',
    subtitle: 'Signature Border Artistry',
    description:
      'Intricate geometric bands in antique gold, deep espresso, and burgundy threads are woven directly into the border, cuff, and neckline panels.',
    detailNote: 'Precision thread tension & balanced color harmony',
    image: '/images/runway/elo-bridal-crimson-ballgown.png',
    imageAlt: 'Detailed view of crimson and gold geometric tibeb border embroidery on a ceremonial gown',
    objectPosition: 'object-[50%_75%]',
  },
  {
    id: 'craft-tailoring',
    number: '03',
    title: 'Atelier Dressmaking',
    subtitle: 'Traditional Soul, Contemporary Fit',
    description:
      'Each garment is patterned, pleated, and hand-finished in our Addis Ababa studio so heritage motifs align seamlessly across every seam.',
    detailNote: 'Individual fitting & silhouette refinement',
    image: '/images/runway/elo-cultural-beaded-cape.png',
    imageAlt: 'Tailored beaded cape and structured neckline of a contemporary ceremonial Habesha gown',
    objectPosition: 'object-[50%_22%]',
  },
]

/**
 * Clearly labeled demo testimonials per Section 7 & 23.
 * Must be replaced with verified customer reviews from Supabase `reviews` table.
 */
export const demoTestimonials: DemoTestimonial[] = [
  {
    id: 'demo-rev-1',
    quote:
      'The drape of the shemma fabric and the precision of the gold tibeb along the hem exceeded every expectation for my sister’s ceremony.',
    clientLabel: 'Demo Client — Addis Ababa',
    occasion: 'Wedding Reception',
    serviceUsed: 'Custom Design',
    isDemo: true,
  },
  {
    id: 'demo-rev-2',
    quote:
      'Reserving a ceremonial gown by date was effortless, and the dress arrived steamed, tailored, and paired with a matching netela.',
    clientLabel: 'Demo Client — Diaspora Guest',
    occasion: 'Cultural Celebration',
    serviceUsed: 'Rental',
    isDemo: true,
  },
  {
    id: 'demo-rev-3',
    quote:
      'I wanted a contemporary silhouette that still felt unmistakably Habesha. The tailored pleats and understated cuff embroidery were timeless.',
    clientLabel: 'Demo Client — Bole',
    occasion: 'Evening Gala',
    serviceUsed: 'Purchase',
    isDemo: true,
  },
]

export const socialGalleryTiles: SocialGalleryTile[] = [
  {
    id: 'gal-1',
    title: 'Shemma & Gold Detail',
    tag: 'Atelier Study',
    image: '/images/runway/elo-traditional-gold-netela.jpg',
    imageAlt: 'Editorial portrait in ivory Habesha Kemis with gold tibeb',
    objectPosition: 'object-[62%_20%]',
  },
  {
    id: 'gal-2',
    title: 'Heritage Cross Tibeb',
    tag: 'Traditional',
    image: '/images/runway/elo-gold-ball-gown.jpg',
    imageAlt: 'Ivory ball gown with elaborate gold cross-motif tibeb embroidery',
    objectPosition: 'object-top',
  },
  {
    id: 'gal-3',
    title: 'Architectural Pleats',
    tag: 'Contemporary',
    image: '/images/runway/elo-strapless-bronze-gown.jpg',
    imageAlt: 'Strapless bronze-embroidered gown with pleated ivory skirt',
    objectPosition: 'object-top',
  },
  {
    id: 'gal-4',
    title: 'Bridal Netela Cape',
    tag: 'Ceremonial',
    image: '/images/runway/elo-cultural-beaded-cape.png',
    imageAlt: 'Ceremonial Habesha gown with beaded cape and necklace',
    objectPosition: 'object-top',
  },
]
