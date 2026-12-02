# ELO DESIGN — Ethiopian Habesha Kemis Fashion Platform

A luxury Ethiopian Habesha Kemis fashion e-commerce platform for **ELO DESIGN** (*"Tradition Woven Into Elegance."*), built with **Nuxt 4**, **Vue 3 Composition API**, **TypeScript**, **Tailwind CSS v4**, and **GSAP ScrollTrigger**.

## Core Business Pillars

1. **Sell** — Ready-to-wear traditional and contemporary Habesha Kemis priced in ETB.
2. **Rent** — Date-validated ceremonial and bridal gown reservations.
3. **Custom Design** — Bespoke Habesha Kemis commissions with measurements and reference uploads.

## Phase 1–4 Implementation (Current)

- **Nuxt 4 Modular Architecture** (`app/`, `shared/`, `public/`)
- **Design System** (`app/assets/css/main.css`):
  - Warm Ivory (`#F5F0E8`), Soft Cream (`#EAE2D5`), Antique Gold (`#C5A36A`), Deep Espresso (`#29231F`), Burgundy (`#8C373B`), White (`#FFFFFF`)
  - Typography: `Cormorant Garamond` (display) & `Inter` (body/UI) via `@nuxt/fonts`
  - Icons: `@lucide/vue`
- **Responsive Navigation**:
  - Configurable `AnnouncementBar`
  - Transparent-to-ivory sticky `SiteHeader` with expandable catalog search and live wishlist badge
  - Accessible `MobileNavDrawer`
- **Complete Luxury Homepage**:
  - `HomeHero.vue` with GSAP entrance choreography
  - `FashionRunway.vue` (`RunwayScene`, `RunwayModel`, `RunwayProductInfo`, `RunwayProgressIndicator`) powered by GSAP `ScrollTrigger` pinning on desktop (`>= 1024px`) and touch-friendly tabbed lookbook navigation on mobile and `prefers-reduced-motion`
  - `ThreePillarsSection.vue` (Shop, Rent, Custom Design)
  - `FeaturedCollectionsSection.vue` (6 curated Ethiopian Habesha collections)
  - `FeaturedProductsSection.vue` with `ProductCard.vue` (secondary image hover transition, ETB pricing, wishlist persistence via `useWishlist`) and `ProductQuickViewModal.vue`
  - `CraftsmanshipStorySection.vue` (GSAP scroll reveal & parallax + interactive textile craft stages)
  - `CustomDesignPromoSection.vue` (*"Your Vision. Our Craftsmanship."*)
  - `TestimonialsSection.vue` (clearly marked demo client feedback) & `SocialGallerySection.vue` (placeholder lookbook grid)
- **Development Placeholder Assets**:
  - Visuals in `public/images/hero/` and `public/images/runway/` and catalog items in `app/data/runwayScenes.ts` and `app/data/homepageData.ts` are development placeholders pending genuine atelier studio photography and Supabase CMS data.

## Prerequisites & Setup

- **Node.js** `24.x` (verified with `v24.22.1`)
- **pnpm** `9.x` (or `npm`)

```bash
# 1. Install dependencies
pnpm install

# 2. Copy environment template (optional for Phase 1)
cp .env.example .env

# 3. Start development server
pnpm dev

# 4. Type-check & production build
pnpm typecheck
pnpm build
```

> **Windows PowerShell Note:** If PowerShell execution policy restricts `.ps1` scripts, run `pnpm.cmd dev` or `npm.cmd run dev`.

## Deploying to Vercel

This project is pre-configured for **Vercel** (Nuxt 4 + Nitro `vercel` preset + `@nuxt/image` Vercel Image Optimization + `vercel.json`):

1. **Git Integration (Recommended):**
   - Push the repository to GitHub/GitLab/Bitbucket and import it in [Vercel](https://vercel.com/new).
   - Vercel automatically detects `vercel.json` (`framework: "nuxtjs"`, `pnpm install --frozen-lockfile`, `pnpm build`).
   - Add public environment variables (`NUXT_PUBLIC_BRAND_NAME`, `NUXT_PUBLIC_DEFAULT_CURRENCY`, `NUXT_PUBLIC_SITE_URL`) in Vercel Project Settings as needed.
2. **Vercel CLI:**
   ```bash
   npx vercel
   # Or deploy a verified production build:
   npx vercel --prod
   ```
3. **Health Check:**
   - Verify serverless Nitro routing after deployment at `GET /api/health`.
