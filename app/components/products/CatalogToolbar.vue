<script setup lang="ts">
import { SlidersHorizontal } from '@lucide/vue'
import type { CatalogSortOption } from '~~/shared/types/catalog'

defineProps<{
  shownCount: number
  totalCount: number
  activeFilterCount: number
  isMobileFiltersOpen: boolean
}>()

const sortBy = defineModel<CatalogSortOption>('sortBy', { required: true })

const emit = defineEmits<{
  toggleMobileFilters: []
}>()
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-4 border-b border-espresso/12 pb-5">
    <div class="flex items-center gap-4">
      <button
        type="button"
        class="inline-flex cursor-pointer items-center gap-2 border border-espresso/20 bg-cream/60 px-4 py-2 text-[11px] font-medium tracking-[0.18em] text-espresso uppercase transition-colors hover:border-gold lg:hidden"
        :aria-expanded="isMobileFiltersOpen"
        @click="emit('toggleMobileFilters')"
      >
        <SlidersHorizontal class="h-3.5 w-3.5" />
        <span>
          Filters<template v-if="activeFilterCount > 0"> ({{ activeFilterCount }})</template>
        </span>
      </button>

      <p class="text-xs tracking-[0.14em] text-espresso-muted uppercase">
        Showing <span class="font-medium text-espresso">{{ shownCount }}</span> of
        <span class="font-medium text-espresso">{{ totalCount }}</span> pieces
      </p>
    </div>

    <div class="flex items-center gap-3">
      <label
        for="catalog-sort"
        class="text-[10px] font-medium tracking-[0.2em] text-espresso-muted uppercase"
      >
        Sort
      </label>
      <select
        id="catalog-sort"
        v-model="sortBy"
        class="cursor-pointer border border-espresso/20 bg-ivory px-3 py-2 text-xs text-espresso focus:border-gold focus:outline-none"
      >
        <option value="featured">Featured Order</option>
        <option value="price-asc">Price: Low to High (ETB)</option>
        <option value="price-desc">Price: High to Low (ETB)</option>
        <option value="name-asc">Alphabetical (A–Z)</option>
      </select>
    </div>
  </div>
</template>
