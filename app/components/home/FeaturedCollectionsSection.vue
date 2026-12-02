<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { featuredCollections } from '~/data/homepageData'

const heroCollections = computed(() => featuredCollections.slice(0, 2))
const secondaryCollections = computed(() => featuredCollections.slice(2))
</script>

<template>
  <section
    class="border-t border-espresso/10 bg-cream/45 py-20 lg:py-28"
    aria-labelledby="featured-collections-heading"
  >
    <div class="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-10">
      <div class="flex flex-col justify-between gap-6 border-b border-espresso/12 pb-8 md:flex-row md:items-end">
        <div>
          <p class="editorial-kicker text-gold-dark">
            Curated Editions
          </p>
          <h2
            id="featured-collections-heading"
            class="mt-3 font-display text-4xl font-normal text-espresso sm:text-5xl"
          >
            Featured Collections
          </h2>
        </div>

        <NuxtLink
          to="/collections"
          class="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-espresso uppercase"
        >
          <span>View All Collections</span>
          <ArrowRight class="h-3.5 w-3.5 text-gold-dark transition-transform duration-300 group-hover:translate-x-1" />
        </NuxtLink>
      </div>

      <!-- Top Asymmetric Editorial Pair -->
      <div class="mt-12 grid gap-8 lg:grid-cols-12">
        <NuxtLink
          v-for="(collection, index) in heroCollections"
          :key="collection.id"
          :to="collection.to"
          class="group relative overflow-hidden border border-espresso/10 bg-ivory"
          :class="index === 0 ? 'lg:col-span-7' : 'lg:col-span-5'"
        >
          <div class="relative aspect-[4/3] overflow-hidden bg-cream lg:aspect-[16/11]">
            <NuxtImg
              :src="collection.coverImage"
              :alt="collection.coverAlt"
              width="900"
              height="680"
              loading="lazy"
              sizes="(max-width: 1023px) 94vw, 52vw"
              class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              :class="collection.objectPosition || 'object-top'"
            />
            <div
              class="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/20 to-transparent"
              aria-hidden="true"
            />
          </div>

          <div class="absolute inset-x-0 bottom-0 p-6 text-ivory sm:p-8">
            <p class="text-[10px] font-medium tracking-[0.24em] text-gold uppercase">
              {{ collection.subtitle }}
            </p>
            <div class="mt-2 flex items-end justify-between gap-4">
              <div>
                <h3 class="font-display text-3xl sm:text-4xl">
                  {{ collection.title }}
                </h3>
                <p class="mt-2 max-w-md text-xs leading-relaxed text-ivory/80 sm:text-sm">
                  {{ collection.description }}
                </p>
              </div>
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-ivory/35 text-ivory transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-espresso">
                <ArrowRight class="h-4 w-4" />
              </span>
            </div>
          </div>
        </NuxtLink>
      </div>

      <!-- Bottom 4-Card Collection Grid -->
      <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <NuxtLink
          v-for="collection in secondaryCollections"
          :key="collection.id"
          :to="collection.to"
          class="group flex flex-col border border-espresso/10 bg-ivory transition-colors duration-300 hover:border-gold/75"
        >
          <div class="relative aspect-[4/5] overflow-hidden bg-cream">
            <NuxtImg
              :src="collection.coverImage"
              :alt="collection.coverAlt"
              width="560"
              height="700"
              loading="lazy"
              sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 22vw"
              class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              :class="collection.objectPosition || 'object-top'"
            />
          </div>

          <div class="flex flex-1 flex-col justify-between p-5">
            <div>
              <p class="text-[10px] font-medium tracking-[0.22em] text-gold-dark uppercase">
                {{ collection.subtitle }}
              </p>
              <h3 class="mt-1.5 font-display text-2xl text-espresso">
                {{ collection.title }}
              </h3>
              <p class="mt-2 text-xs leading-relaxed text-espresso-muted">
                {{ collection.description }}
              </p>
            </div>

            <div class="mt-5 flex items-center justify-between border-t border-espresso/10 pt-3.5 text-[10px] font-medium tracking-[0.2em] text-espresso uppercase">
              <span>Explore Edition</span>
              <ArrowRight class="h-3.5 w-3.5 text-gold-dark transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
