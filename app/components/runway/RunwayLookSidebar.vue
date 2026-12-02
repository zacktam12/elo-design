<script setup lang="ts">
import { ArrowRight, Eye, Heart } from '@lucide/vue'
import { catalogProducts } from '~/data/catalogProducts'
import type { ProductSummary } from '~~/shared/types/catalog'

const props = defineProps<{
  productSlugs: string[]
  lookLabel: string
}>()

const emit = defineEmits<{
  quickView: [product: ProductSummary]
}>()

const { formatEtb } = useFormatCurrency()
const { isWishlisted, toggleWishlist } = useWishlist()

const railProducts = computed(() =>
  props.productSlugs
    .map((slug) => catalogProducts.find((item) => item.slug === slug))
    .filter((item): item is ProductSummary => Boolean(item))
    .slice(0, 3),
)
</script>

<template>
  <aside
    class="flex h-full flex-col justify-between border-t border-espresso/12 bg-ivory/90 p-5 lg:border-t-0 lg:border-l lg:px-6 lg:pt-24 lg:pb-8"
    aria-label="Shop pieces from this runway look"
  >
    <div>
      <div class="flex items-center justify-between border-b border-espresso/12 pb-3">
        <div>
          <p class="text-[10px] font-medium tracking-[0.22em] text-gold-dark uppercase">
            Shop The Look
          </p>
          <p class="mt-0.5 font-display text-xl text-espresso">
            {{ lookLabel }} Pieces
          </p>
        </div>
        <NuxtLink
          to="/shop"
          class="text-[10px] font-medium tracking-[0.18em] text-espresso-muted uppercase hover:text-espresso"
        >
          View All
        </NuxtLink>
      </div>

      <TransitionGroup
        tag="div"
        name="rail-fade"
        class="mt-4 grid gap-3.5 sm:grid-cols-3 lg:grid-cols-1"
      >
        <article
          v-for="product in railProducts"
          :key="`${lookLabel}-${product.id}`"
          class="group relative flex items-center gap-3.5 border border-espresso/10 bg-cream/40 p-2.5 transition-colors hover:border-gold/80 lg:items-start"
        >
          <NuxtLink
            :to="`/shop/${product.slug}`"
            class="relative h-20 w-16 shrink-0 overflow-hidden bg-cream"
          >
            <NuxtImg
              :src="product.primaryImage"
              :alt="product.imageAlt"
              width="128"
              height="160"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              :class="product.imageObjectPosition || 'object-top'"
            />
          </NuxtLink>

          <div class="min-w-0 flex-1 pr-6">
            <p class="text-[9px] font-medium tracking-[0.2em] text-gold-dark uppercase">
              {{ product.category }}
            </p>
            <h3 class="mt-0.5 truncate font-display text-lg leading-tight text-espresso">
              <NuxtLink :to="`/shop/${product.slug}`" class="hover:text-burgundy">
                {{ product.name }}
              </NuxtLink>
            </h3>
            <p class="mt-1 text-xs font-medium text-espresso">
              {{ formatEtb(product.salePriceEtb) }}
            </p>

            <div class="mt-2 flex items-center gap-3">
              <button
                type="button"
                class="inline-flex cursor-pointer items-center gap-1 text-[9px] font-medium tracking-[0.16em] text-espresso-muted uppercase hover:text-espresso"
                @click="emit('quickView', product)"
              >
                <Eye class="h-3 w-3" />
                <span>Quick View</span>
              </button>
              <NuxtLink
                :to="`/shop/${product.slug}`"
                class="inline-flex items-center gap-1 text-[9px] font-medium tracking-[0.16em] text-burgundy uppercase hover:text-espresso"
              >
                <span>Shop</span>
                <ArrowRight class="h-2.5 w-2.5" />
              </NuxtLink>
            </div>
          </div>

          <button
            type="button"
            class="absolute top-2.5 right-2.5 inline-flex h-7 w-7 cursor-pointer items-center justify-center text-espresso/60 transition-colors hover:text-burgundy"
            :aria-label="
              isWishlisted(product.id)
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            "
            @click="toggleWishlist(product.id)"
          >
            <Heart
              class="h-3.5 w-3.5"
              :class="isWishlisted(product.id) ? 'fill-burgundy text-burgundy' : ''"
            />
          </button>
        </article>
      </TransitionGroup>
    </div>

    <div class="mt-5 hidden border-t border-espresso/10 pt-3 lg:block">
      <p class="text-[10px] leading-relaxed tracking-[0.12em] text-espresso-muted uppercase">
        Scroll down to walk through the collection
      </p>
    </div>
  </aside>
</template>
