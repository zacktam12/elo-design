<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

interface PillarCard {
  number: string
  kicker: string
  title: string
  description: string
  ctaLabel: string
  to: string
  image: string
  imageAlt: string
}

const pillars: PillarCard[] = [
  {
    number: '01',
    kicker: 'Acquire',
    title: 'Shop Habesha Kemis',
    description:
      'Ready-to-wear heirloom cotton and contemporary silhouettes crafted for timeless ownership.',
    ctaLabel: 'Browse Shop',
    to: '/shop',
    image: '/images/runway/elo-traditional-gold-netela.jpg',
    imageAlt: 'Traditional handwoven Ethiopian Habesha Kemis with gold tibeb available to purchase',
  },
  {
    number: '02',
    kicker: 'Reserve',
    title: 'Rent for Your Occasion',
    description:
      'Reserve signature ceremonial and wedding ensembles by date for weddings, holidays, and cultural gatherings.',
    ctaLabel: 'Explore Rentals',
    to: '/rent',
    image: '/images/runway/elo-bridal-crimson-ballgown.png',
    imageAlt: 'Ceremonial bridal Habesha ball gown available for date-based rental reservation',
  },
  {
    number: '03',
    kicker: 'Commission',
    title: 'Create Your Custom Design',
    description:
      'Collaborate with our Addis Ababa atelier on bespoke measurements, tibeb patterns, and textile pairings.',
    ctaLabel: 'Start Custom Request',
    to: '/custom-design',
    image: '/images/runway/elo-cultural-beaded-cape.png',
    imageAlt: 'Contemporary custom-tailored ceremonial Habesha gown with beaded cape',
  },
]
</script>

<template>
  <section
    class="border-t border-espresso/10 bg-ivory py-20 lg:py-28"
    aria-labelledby="atelier-pillars-heading"
  >
    <div class="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-10">
      <div class="flex flex-col justify-between gap-6 border-b border-espresso/12 pb-8 md:flex-row md:items-end">
        <div>
          <p class="editorial-kicker text-gold-dark">
            The House Services
          </p>
          <h2
            id="atelier-pillars-heading"
            class="mt-3 font-display text-4xl font-normal text-espresso sm:text-5xl"
          >
            Three Ways to Experience the Atelier
          </h2>
        </div>
        <p class="max-w-md text-sm leading-relaxed text-espresso-muted">
          Whether acquiring a lifelong garment, reserving a ceremonial look, or commissioning a
          one-of-one dress, every piece honors Ethiopian weaving heritage.
        </p>
      </div>

      <div class="mt-12 grid gap-8 md:grid-cols-3">
        <NuxtLink
          v-for="pillar in pillars"
          :key="pillar.number"
          :to="pillar.to"
          class="group flex flex-col border border-espresso/10 bg-cream/40 transition-colors duration-300 hover:border-gold/70 hover:bg-cream/80"
        >
          <div class="relative aspect-[4/5] overflow-hidden bg-cream">
            <NuxtImg
              :src="pillar.image"
              :alt="pillar.imageAlt"
              width="720"
              height="900"
              loading="lazy"
              sizes="(max-width: 767px) 94vw, 30vw"
              class="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <span class="absolute top-4 left-4 bg-ivory/92 px-3 py-1 text-[10px] font-medium tracking-[0.22em] text-espresso uppercase">
              {{ pillar.number }} · {{ pillar.kicker }}
            </span>
          </div>

          <div class="flex flex-1 flex-col justify-between p-6 sm:p-7">
            <div>
              <h3 class="font-display text-2xl text-espresso sm:text-[1.75rem]">
                {{ pillar.title }}
              </h3>
              <p class="mt-3 text-sm leading-relaxed text-espresso-muted">
                {{ pillar.description }}
              </p>
            </div>

            <div class="mt-6 flex items-center justify-between border-t border-espresso/10 pt-4 text-[11px] font-medium tracking-[0.2em] text-espresso uppercase">
              <span>{{ pillar.ctaLabel }}</span>
              <ArrowRight class="h-4 w-4 text-gold-dark transition-transform duration-300 group-hover:translate-x-1.5" />
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
