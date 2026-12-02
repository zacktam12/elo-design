<script setup lang="ts">
import { brandConfig } from '~/data/siteConfig'

useSeoMeta({
  title: `${brandConfig.name} — Ethiopian Habesha Kemis Couture`,
  ogTitle: `${brandConfig.name} — Ethiopian Habesha Kemis Couture`,
  description:
    'Tradition Woven Into Elegance. Luxury Ethiopian Habesha Kemis fashion house for purchase, ceremonial rental, and custom atelier designs.',
  ogDescription:
    'Tradition Woven Into Elegance. Explore our scroll-driven Ethiopian Habesha Kemis runway, curated collections, rentals, and bespoke design studio.',
})
</script>

<template>
  <div>
    <HomeHero />
    <RunwayFashionRunway />
    <HomeThreePillarsSection />
    <HomeFeaturedCollectionsSection />
    <HomeFeaturedProductsSection />
    <HomeCraftsmanshipStorySection />
    <HomeCustomDesignPromoSection />
    <HomeTestimonialsSection />
    <HomeSocialGallerySection />
  </div>
</template>
