<script setup lang="ts">
import { ArrowRight, Eye, Heart } from '@lucide/vue'
import type { ProductSummary } from '~~/shared/types/catalog'

const props = defineProps<{
  product: ProductSummary
}>()

const emit = defineEmits<{
  quickView: [product: ProductSummary]
}>()

const { formatEtb } = useFormatCurrency()
const { isWishlisted, toggleWishlist } = useWishlist()

const wishlisted = computed(() => isWishlisted(props.product.id))

const modeLabel = computed(() => {
  switch (props.product.mode) {
    case 'both':
      return 'Buy & Rent'
    case 'rental':
      return 'Rental'
    case 'sale':
    default:
      return 'Purchase'
  }
})

const detailsTo = computed(() =>
  props.product.mode === 'rental'
    ? `/rent?look=${props.product.slug}`
    : `/shop/${props.product.slug}`,
)
</script>

<template>
  <article
    class="group flex flex-col border border-espresso/10 bg-ivory transition-colors duration-300 hover:border-gold/75"
  >
    <!-- Image Stage with Secondary Hover Reveal -->
    <div class="relative aspect-[3/4] overflow-hidden bg-cream">
      <NuxtImg
        :src="product.primaryImage"
        :alt="product.imageAlt"
        width="640"
        height="853"
        loading="lazy"
        sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 22vw"
        class="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.03]"
        :class="[product.imageObjectPosition || 'object-top', product.secondaryImage ? 'group-hover:opacity-0' : '']"
      />

      <NuxtImg
        v-if="product.secondaryImage"
        :src="product.secondaryImage"
        :alt="`${product.name} alternate view`"
        width="640"
        height="853"
        loading="lazy"
        sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 22vw"
        class="absolute inset-0 h-full w-full scale-[1.04] object-cover object-top opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100"
      />

      <!-- Top Indicators -->
      <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
        <span class="bg-espresso/90 px-2.5 py-1 text-[9px] font-medium tracking-[0.2em] text-ivory uppercase">
          {{ modeLabel }}
        </span>
        <span class="bg-ivory/92 px-2.5 py-1 text-[9px] font-medium tracking-[0.16em] text-espresso uppercase">
          {{ product.availability }}
        </span>
      </div>

      <!-- Wishlist Button -->
      <button
        type="button"
        class="absolute top-3 right-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-espresso/12 bg-ivory/92 text-espresso transition-all duration-300 hover:border-gold"
        :aria-label="wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`"
        :aria-pressed="wishlisted"
        @click="toggleWishlist(product.id)"
      >
        <Heart
          class="h-4 w-4 transition-colors"
          :class="wishlisted ? 'fill-burgundy text-burgundy' : 'text-espresso'"
        />
      </button>

      <!-- Action Overlay (Visible on hover on desktop, crisp bar on touch) -->
      <div class="absolute inset-x-3 bottom-3 flex gap-2 transition-all duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
        <button
          type="button"
          class="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 border border-espresso/15 bg-ivory/95 px-3 py-2.5 text-[10px] font-medium tracking-[0.18em] text-espresso uppercase backdrop-blur-xs transition-colors hover:bg-espresso hover:text-ivory"
          @click="emit('quickView', product)"
        >
          <Eye class="h-3.5 w-3.5" />
          <span>Quick View</span>
        </button>

        <NuxtLink
          :to="detailsTo"
          class="inline-flex items-center justify-center border border-espresso bg-espresso px-3 py-2.5 text-[10px] font-medium tracking-[0.18em] text-ivory uppercase transition-colors hover:border-burgundy hover:bg-burgundy"
          :aria-label="`View details for ${product.name}`"
        >
          <ArrowRight class="h-3.5 w-3.5" />
        </NuxtLink>
      </div>
    </div>

    <!-- Product Metadata -->
    <div class="flex flex-1 flex-col justify-between p-5">
      <div>
        <p class="text-[10px] font-medium tracking-[0.22em] text-gold-dark uppercase">
          {{ product.category }}
        </p>
        <h3 class="mt-1.5 font-display text-2xl leading-snug text-espresso">
          <NuxtLink :to="detailsTo" class="transition-colors hover:text-burgundy">
            {{ product.name }}
          </NuxtLink>
        </h3>
        <p class="mt-2 line-clamp-2 text-xs leading-relaxed text-espresso-muted">
          {{ product.fabricSummary }}
        </p>
      </div>

      <div class="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-espresso/10 pt-3.5">
        <div v-if="product.salePriceEtb">
          <span class="block text-[9px] tracking-[0.18em] text-espresso-muted uppercase">
            Buy
          </span>
          <span class="font-display text-xl font-medium text-espresso">
            {{ formatEtb(product.salePriceEtb) }}
          </span>
        </div>

        <div v-if="product.rentalPriceEtb" class="text-right">
          <span class="block text-[9px] tracking-[0.18em] text-espresso-muted uppercase">
            Rent
          </span>
          <span class="font-display text-lg font-medium text-burgundy">
            {{ formatEtb(product.rentalPriceEtb) }}
          </span>
        </div>
      </div>
    </div>
  </article>
</template>
