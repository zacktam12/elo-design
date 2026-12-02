<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { socialGalleryTiles } from '~/data/homepageData'
</script>

<template>
  <section
    class="border-t border-espresso/10 bg-cream/45 py-20 lg:py-24"
    aria-labelledby="social-gallery-heading"
  >
    <div class="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-10">
      <div class="flex flex-col justify-between gap-4 border-b border-espresso/12 pb-8 sm:flex-row sm:items-end">
        <div>
          <p class="editorial-kicker text-gold-dark">
            Lookbook Journal
          </p>
          <h2
            id="social-gallery-heading"
            class="mt-3 font-display text-4xl font-normal text-espresso sm:text-5xl"
          >
            From the Studio Feed
          </h2>
        </div>

        <div class="flex flex-wrap items-center gap-4">
          <span class="text-[10px] tracking-[0.18em] text-espresso-muted uppercase">
            Placeholder Lookbook Gallery
          </span>
          <NuxtLink
            to="/collections"
            class="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.2em] text-espresso uppercase hover:text-burgundy"
          >
            <span>View Archive</span>
            <ArrowUpRight class="h-3.5 w-3.5 text-gold-dark" />
          </NuxtLink>
        </div>
      </div>

      <div class="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        <NuxtLink
          v-for="tile in socialGalleryTiles"
          :key="tile.id"
          to="/collections"
          class="group relative aspect-[3/4] overflow-hidden border border-espresso/10 bg-cream"
        >
          <NuxtImg
            :src="tile.image"
            :alt="tile.imageAlt"
            width="540"
            height="720"
            loading="lazy"
            sizes="(max-width: 1023px) 46vw, 22vw"
            class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            :class="tile.objectPosition || 'object-top'"
          />
          <div
            class="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/75 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          />
          <div class="absolute inset-x-4 bottom-4 text-ivory">
            <span class="block text-[9px] tracking-[0.22em] text-gold uppercase">
              {{ tile.tag }}
            </span>
            <span class="mt-0.5 block font-display text-lg">
              {{ tile.title }}
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
