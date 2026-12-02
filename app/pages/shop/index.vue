<script setup lang="ts">
import { catalogProducts } from '~/data/catalogProducts'
import { brandConfig } from '~/data/siteConfig'
import type { ProductSummary } from '~~/shared/types/catalog'

useSeoMeta({
  title: `Shop Habesha Kemis — ${brandConfig.name}`,
  description:
    'Browse traditional, modern, and bridal Ethiopian Habesha Kemis gowns priced in ETB.',
})

const saleCatalog = computed(() =>
  catalogProducts.filter((item) => item.mode === 'sale' || item.mode === 'both'),
)

const {
  searchQuery,
  selectedCategory,
  priceRange,
  availability,
  sortBy,
  categories,
  filteredProducts,
  visibleProducts,
  hasMore,
  activeFilterCount,
  loadMore,
  resetFilters,
} = useCatalogFilter(saleCatalog)

const isMobileFiltersOpen = ref(false)
const quickViewProduct = ref<ProductSummary | null>(null)
</script>

<template>
  <div class="bg-ivory">
    <!-- Editorial Catalog Header -->
    <section class="border-b border-espresso/12 bg-cream/45 py-14 lg:py-20">
      <div class="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <p class="editorial-kicker text-gold-dark">
          Ready-to-Acquire
        </p>
        <div class="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h1 class="font-display text-4xl font-normal text-espresso sm:text-5xl lg:text-6xl">
            Shop Habesha Kemis
          </h1>
          <p class="max-w-lg text-sm leading-relaxed text-espresso-muted sm:text-base">
            Handwoven Ethiopian cotton and silk-blend garments priced transparently in ETB—ready
            for immediate dispatch or tailored to order.
          </p>
        </div>
      </div>
    </section>

    <!-- Main Catalog Grid & Sidebar -->
    <section class="mx-auto max-w-[84rem] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div class="grid gap-10 lg:grid-cols-12">
        <!-- Desktop Filter Sidebar -->
        <div class="hidden lg:col-span-3 lg:block">
          <div class="sticky top-28">
            <ProductsCatalogFilterSidebar
              v-model:search-query="searchQuery"
              v-model:selected-category="selectedCategory"
              v-model:price-range="priceRange"
              v-model:availability="availability"
              :categories="categories"
              :active-filter-count="activeFilterCount"
              @reset="resetFilters"
            />
          </div>
        </div>

        <!-- Product Catalog Content -->
        <div class="lg:col-span-9">
          <ProductsCatalogToolbar
            v-model:sort-by="sortBy"
            :shown-count="visibleProducts.length"
            :total-count="filteredProducts.length"
            :active-filter-count="activeFilterCount"
            :is-mobile-filters-open="isMobileFiltersOpen"
            @toggle-mobile-filters="isMobileFiltersOpen = !isMobileFiltersOpen"
          />

          <!-- Collapsible Mobile Filters -->
          <div v-if="isMobileFiltersOpen" class="mt-6 lg:hidden">
            <ProductsCatalogFilterSidebar
              v-model:search-query="searchQuery"
              v-model:selected-category="selectedCategory"
              v-model:price-range="priceRange"
              v-model:availability="availability"
              :categories="categories"
              :active-filter-count="activeFilterCount"
              @reset="resetFilters"
            />
          </div>

          <!-- Empty State -->
          <div
            v-if="visibleProducts.length === 0"
            class="mt-10 border border-espresso/12 bg-cream/40 px-6 py-16 text-center"
          >
            <p class="editorial-kicker text-gold-dark">
              No Matching Pieces
            </p>
            <h2 class="mt-3 font-display text-3xl text-espresso">
              Adjust Your Catalog Filters
            </h2>
            <p class="mx-auto mt-3 max-w-md text-sm text-espresso-muted">
              No Habesha Kemis garments matched your current search or price selection.
            </p>
            <div class="mt-7">
              <UiLuxuryButton variant="outline" size="md" @click="resetFilters">
                Reset All Filters
              </UiLuxuryButton>
            </div>
          </div>

          <!-- Responsive Grid -->
          <div
            v-else
            class="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
          >
            <ProductsProductCard
              v-for="product in visibleProducts"
              :key="product.id"
              :product="product"
              @quick-view="quickViewProduct = $event"
            />
          </div>

          <!-- Load More Pagination -->
          <div
            v-if="hasMore"
            class="mt-12 flex flex-col items-center gap-3 border-t border-espresso/12 pt-10"
          >
            <UiLuxuryButton variant="outline" size="lg" @click="loadMore">
              Load More Pieces
            </UiLuxuryButton>
            <p class="text-[11px] tracking-[0.16em] text-espresso-muted uppercase">
              Showing {{ visibleProducts.length }} of {{ filteredProducts.length }} pieces
            </p>
          </div>
        </div>
      </div>
    </section>

    <ProductsProductQuickViewModal
      :product="quickViewProduct"
      @close="quickViewProduct = null"
    />
  </div>
</template>
