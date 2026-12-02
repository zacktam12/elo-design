<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { featuredProducts } from '~/data/homepageData'
import type { ProductSummary } from '~~/shared/types/catalog'

type FilterTab = 'all' | 'sale' | 'rental'

const activeFilter = ref<FilterTab>('all')
const quickViewProduct = ref<ProductSummary | null>(null)

const filteredProducts = computed(() => {
  if (activeFilter.value === 'all') return featuredProducts
  if (activeFilter.value === 'sale') {
    return featuredProducts.filter((item) => item.mode === 'sale' || item.mode === 'both')
  }
  return featuredProducts.filter((item) => item.mode === 'rental' || item.mode === 'both')
})

const filterTabs: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Pieces' },
  { id: 'sale', label: 'Ready to Buy' },
  { id: 'rental', label: 'Available to Rent' },
]
</script>

<template>
  <section
    class="border-t border-espresso/10 bg-ivory py-20 lg:py-28"
    aria-labelledby="featured-products-heading"
  >
    <div class="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-10">
      <div class="flex flex-col justify-between gap-6 border-b border-espresso/12 pb-8 lg:flex-row lg:items-end">
        <div>
          <p class="editorial-kicker text-gold-dark">
            Atelier Selection
          </p>
          <h2
            id="featured-products-heading"
            class="mt-3 font-display text-4xl font-normal text-espresso sm:text-5xl"
          >
            Featured Habesha Kemis
          </h2>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-4">
          <div
            class="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter featured products"
          >
            <button
              v-for="tab in filterTabs"
              :key="tab.id"
              type="button"
              role="tab"
              :aria-selected="activeFilter === tab.id"
              class="cursor-pointer border px-4 py-2 text-[10px] font-medium tracking-[0.2em] uppercase transition-colors"
              :class="
                activeFilter === tab.id
                  ? 'border-espresso bg-espresso text-ivory'
                  : 'border-espresso/20 bg-cream/40 text-espresso hover:border-gold'
              "
              @click="activeFilter = tab.id"
            >
              {{ tab.label }}
            </button>
          </div>

          <NuxtLink
            to="/shop"
            class="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-espresso uppercase"
          >
            <span>Full Catalog</span>
            <ArrowRight class="h-3.5 w-3.5 text-gold-dark transition-transform duration-300 group-hover:translate-x-1" />
          </NuxtLink>
        </div>
      </div>

      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <ProductsProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
          @quick-view="quickViewProduct = $event"
        />
      </div>
    </div>

    <ProductsProductQuickViewModal
      :product="quickViewProduct"
      @close="quickViewProduct = null"
    />
  </section>
</template>
