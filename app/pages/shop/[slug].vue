<script setup lang="ts">
import { ArrowLeft, Calendar, Heart, Sparkles } from '@lucide/vue'
import { catalogProducts } from '~/data/catalogProducts'
import { brandConfig } from '~/data/siteConfig'

const route = useRoute()
const { formatEtb } = useFormatCurrency()
const { isWishlisted, toggleWishlist } = useWishlist()

const slug = computed(() => String(route.params.slug || ''))
const product = computed(() =>
  catalogProducts.find((item) => item.slug === slug.value) ?? null,
)

const activeImage = ref('')

watch(
  product,
  (next) => {
    activeImage.value = next?.primaryImage ?? ''
  },
  { immediate: true },
)

useSeoMeta({
  title: () =>
    product.value
      ? `${product.value.name} — ${brandConfig.name}`
      : `Piece Not Found — ${brandConfig.name}`,
  description: () =>
    product.value?.shortDescription ||
    'Explore Ethiopian Habesha Kemis couture pieces at our atelier.',
})
</script>

<template>
  <section class="mx-auto max-w-[84rem] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
    <NuxtLink
      to="/shop"
      class="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-espresso-muted uppercase transition-colors hover:text-espresso"
    >
      <ArrowLeft class="h-3.5 w-3.5" />
      <span>Back to Shop Catalog</span>
    </NuxtLink>

    <div
      v-if="!product"
      class="mt-8 border border-espresso/12 bg-cream/45 p-10 text-center"
    >
      <h1 class="font-display text-4xl text-espresso">
        Garment Not Found
      </h1>
      <p class="mt-3 text-sm text-espresso-muted">
        This piece is currently unavailable or may have been archived.
      </p>
      <div class="mt-6">
        <UiLuxuryButton to="/shop" variant="primary" size="md">
          Browse All Pieces
        </UiLuxuryButton>
      </div>
    </div>

    <div v-else class="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
      <!-- Gallery -->
      <div class="lg:col-span-6">
        <div class="aspect-[3/4] overflow-hidden border border-espresso/12 bg-cream">
          <NuxtImg
            :src="activeImage || product.primaryImage"
            :alt="product.imageAlt"
            width="840"
            height="1120"
            class="h-full w-full object-cover object-top"
          />
        </div>
        <div
          v-if="product.galleryImages && product.galleryImages.length > 1"
          class="mt-3 flex gap-3"
        >
          <button
            v-for="img in product.galleryImages"
            :key="img"
            type="button"
            class="h-20 w-16 cursor-pointer overflow-hidden border transition-colors"
            :class="activeImage === img ? 'border-espresso' : 'border-espresso/15 opacity-70 hover:opacity-100'"
            @click="activeImage = img"
          >
            <NuxtImg
              :src="img"
              :alt="product.name"
              width="128"
              height="160"
              class="h-full w-full object-cover object-top"
            />
          </button>
        </div>
      </div>

      <!-- Details Preview (Full Variant Selection & Add-to-Cart arrives in Phase 5) -->
      <div class="flex flex-col justify-center lg:col-span-6">
        <div class="flex items-center gap-3">
          <span class="editorial-kicker text-gold-dark">
            {{ product.category }}
          </span>
          <span class="text-[11px] tracking-[0.16em] text-espresso-muted uppercase">
            • {{ product.availability }}
          </span>
        </div>

        <h1 class="mt-3 font-display text-4xl font-normal text-espresso sm:text-5xl">
          {{ product.name }}
        </h1>

        <p class="mt-5 text-base leading-relaxed text-espresso-muted">
          {{ product.shortDescription }}
        </p>

        <div class="mt-6 border-y border-espresso/12 py-5">
          <div class="flex flex-wrap gap-10">
            <div v-if="product.salePriceEtb">
              <span class="block text-[10px] tracking-[0.2em] text-espresso-muted uppercase">
                Purchase Price
              </span>
              <span class="font-display text-3xl text-espresso">
                {{ formatEtb(product.salePriceEtb) }}
              </span>
            </div>
            <div v-if="product.rentalPriceEtb">
              <span class="block text-[10px] tracking-[0.2em] text-espresso-muted uppercase">
                Rental From
              </span>
              <span class="font-display text-3xl text-burgundy">
                {{ formatEtb(product.rentalPriceEtb) }}
              </span>
            </div>
          </div>
        </div>

        <dl class="mt-6 space-y-4 text-sm">
          <div>
            <dt class="text-[10px] font-medium tracking-[0.2em] text-espresso-muted uppercase">
              Fabric &amp; Craft
            </dt>
            <dd class="mt-1 text-espresso">
              {{ product.fabricSummary }}
            </dd>
          </div>
          <div v-if="product.materialCare">
            <dt class="text-[10px] font-medium tracking-[0.2em] text-espresso-muted uppercase">
              Care Guidance
            </dt>
            <dd class="mt-1 text-espresso-muted">
              {{ product.materialCare }}
            </dd>
          </div>
          <div>
            <dt class="text-[10px] font-medium tracking-[0.2em] text-espresso-muted uppercase">
              Available Sizes
            </dt>
            <dd class="mt-2 flex flex-wrap gap-2">
              <span
                v-for="size in product.sizes"
                :key="size"
                class="border border-espresso/20 bg-cream/60 px-3 py-1.5 text-xs font-medium text-espresso"
              >
                {{ size }}
              </span>
            </dd>
          </div>
        </dl>

        <div class="mt-8 border border-gold/45 bg-cream/55 p-4 text-xs tracking-[0.12em] text-espresso">
          Interactive size/quantity selection and persistent shopping bag checkout will be enabled in
          <span class="font-medium text-burgundy">Phase 5 (Product Detail &amp; Shopping Cart)</span>.
        </div>

        <div class="mt-6 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-2 border border-espresso bg-espresso px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-ivory uppercase transition-colors hover:border-burgundy hover:bg-burgundy"
            @click="toggleWishlist(product.id)"
          >
            <Heart
              class="h-4 w-4"
              :class="isWishlisted(product.id) ? 'fill-gold text-gold' : ''"
            />
            <span>{{ isWishlisted(product.id) ? 'Saved in Wishlist' : 'Save to Wishlist' }}</span>
          </button>

          <UiLuxuryButton
            v-if="product.rentalPriceEtb"
            :to="`/rent?look=${product.slug}`"
            variant="outline"
            size="md"
          >
            <Calendar class="h-3.5 w-3.5" />
            <span>Check Rental</span>
          </UiLuxuryButton>

          <NuxtLink
            :to="`/custom-design?inspiration=${product.slug}`"
            class="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.18em] text-burgundy uppercase underline decoration-burgundy/40 underline-offset-4 hover:text-espresso"
          >
            <Sparkles class="h-3.5 w-3.5" />
            <span>Custom Variation</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
