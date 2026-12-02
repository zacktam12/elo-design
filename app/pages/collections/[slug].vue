<script setup lang="ts">
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import { catalogCollections, catalogProducts } from '~/data/catalogProducts'
import { brandConfig } from '~/data/siteConfig'
import type { ProductSummary } from '~~/shared/types/catalog'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))

const collection = computed(() =>
  catalogCollections.find((item) => item.slug === slug.value) ?? null,
)

const collectionProducts = computed(() =>
  catalogProducts.filter((item) => item.collectionSlug === slug.value),
)

const quickViewProduct = ref<ProductSummary | null>(null)

useSeoMeta({
  title: () =>
    collection.value
      ? `${collection.value.title} — ${brandConfig.name}`
      : `Collection Not Found — ${brandConfig.name}`,
  description: () =>
    collection.value?.description ||
    'Explore curated Ethiopian Habesha Kemis editions.',
})
</script>

<template>
  <div class="bg-ivory">
    <section
      v-if="!collection"
      class="mx-auto max-w-[84rem] px-4 py-20 sm:px-6 lg:px-10"
    >
      <div class="border border-espresso/12 bg-cream/45 p-10 text-center">
        <h1 class="font-display text-4xl text-espresso">
          Collection Not Found
        </h1>
        <p class="mt-3 text-sm text-espresso-muted">
          The requested collection could not be located.
        </p>
        <div class="mt-6">
          <UiLuxuryButton to="/collections" variant="primary" size="md">
            View All Collections
          </UiLuxuryButton>
        </div>
      </div>
    </section>

    <template v-else>
      <!-- Collection Editorial Header -->
      <section class="border-b border-espresso/12 bg-cream/50 py-14 lg:py-20">
        <div class="mx-auto grid max-w-[84rem] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div class="lg:col-span-7">
            <NuxtLink
              to="/collections"
              class="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-espresso-muted uppercase hover:text-espresso"
            >
              <ArrowLeft class="h-3.5 w-3.5" />
              <span>All Collections</span>
            </NuxtLink>

            <p class="mt-6 editorial-kicker text-gold-dark">
              {{ collection.subtitle }}
            </p>
            <h1 class="mt-2 font-display text-4xl font-normal text-espresso sm:text-5xl lg:text-6xl">
              {{ collection.title }}
            </h1>
            <p class="mt-5 max-w-xl text-base leading-relaxed text-espresso-muted">
              {{ collection.editorialStory }}
            </p>

            <div class="mt-8 flex flex-wrap gap-4">
              <UiLuxuryButton
                :to="`/shop?collection=${collection.slug}`"
                variant="primary"
                size="md"
              >
                <span>Filter in Shop</span>
                <ArrowRight class="h-3.5 w-3.5" />
              </UiLuxuryButton>
              <UiLuxuryButton to="/custom-design" variant="outline" size="md">
                <span>Commission Bespoke Piece</span>
              </UiLuxuryButton>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="aspect-[4/3] overflow-hidden border border-espresso/12 bg-cream">
              <NuxtImg
                :src="collection.coverImage"
                :alt="collection.coverAlt"
                width="760"
                height="570"
                class="h-full w-full object-cover"
                :class="collection.objectPosition || 'object-top'"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Collection Pieces -->
      <section class="mx-auto max-w-[84rem] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div class="flex items-baseline justify-between border-b border-espresso/12 pb-5">
          <h2 class="font-display text-3xl text-espresso">
            Pieces in This Edition
          </h2>
          <span class="text-xs tracking-[0.16em] text-espresso-muted uppercase">
            {{ collectionProducts.length }} Curated Looks
          </span>
        </div>

        <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ProductsProductCard
            v-for="product in collectionProducts"
            :key="product.id"
            :product="product"
            @quick-view="quickViewProduct = $event"
          />
        </div>
      </section>

      <ProductsProductQuickViewModal
        :product="quickViewProduct"
        @close="quickViewProduct = null"
      />
    </template>
  </div>
</template>
