<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { catalogCollections, catalogProducts } from '~/data/catalogProducts'
import { brandConfig } from '~/data/siteConfig'

useSeoMeta({
  title: `Atelier Collections — ${brandConfig.name}`,
  description:
    'Explore curated Ethiopian Habesha Kemis collections across Traditional, Modern, Bridal, and Contemporary editions.',
})

const getPieceCount = (slug: string) =>
  catalogProducts.filter((item) => item.collectionSlug === slug).length
</script>

<template>
  <div class="bg-ivory">
    <section class="border-b border-espresso/12 bg-cream/45 py-14 lg:py-20">
      <div class="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <p class="editorial-kicker text-gold-dark">
          Curated Editions
        </p>
        <div class="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h1 class="font-display text-4xl font-normal text-espresso sm:text-5xl lg:text-6xl">
            Atelier Collections
          </h1>
          <p class="max-w-lg text-sm leading-relaxed text-espresso-muted sm:text-base">
            Six signature chapters celebrating Ethiopian weaving heritage, tailored modernity, and
            ceremonial craftsmanship.
          </p>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-[84rem] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <NuxtLink
          v-for="collection in catalogCollections"
          :key="collection.id"
          :to="`/collections/${collection.slug}`"
          class="group flex flex-col border border-espresso/12 bg-cream/30 transition-colors duration-300 hover:border-gold"
        >
          <div class="relative aspect-[4/5] overflow-hidden bg-cream">
            <NuxtImg
              :src="collection.coverImage"
              :alt="collection.coverAlt"
              width="700"
              height="875"
              loading="lazy"
              sizes="(max-width: 767px) 94vw, (max-width: 1023px) 46vw, 30vw"
              class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              :class="collection.objectPosition || 'object-top'"
            />
            <span class="absolute top-4 left-4 bg-ivory/92 px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-espresso uppercase">
              {{ getPieceCount(collection.slug) }} Pieces
            </span>
          </div>

          <div class="flex flex-1 flex-col justify-between p-6">
            <div>
              <p class="text-[10px] font-medium tracking-[0.22em] text-gold-dark uppercase">
                {{ collection.subtitle }}
              </p>
              <h2 class="mt-1.5 font-display text-3xl text-espresso">
                {{ collection.title }}
              </h2>
              <p class="mt-3 text-sm leading-relaxed text-espresso-muted">
                {{ collection.editorialStory }}
              </p>
            </div>

            <div class="mt-6 flex items-center justify-between border-t border-espresso/10 pt-4 text-[11px] font-medium tracking-[0.2em] text-espresso uppercase">
              <span>Explore Collection</span>
              <ArrowRight class="h-4 w-4 text-gold-dark transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
