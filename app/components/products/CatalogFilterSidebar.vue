<script setup lang="ts">
import { RotateCcw, Search } from '@lucide/vue'
import type {
  AvailabilityFilter,
  PriceRangePreset,
} from '~/composables/useCatalogFilter'

defineProps<{
  categories: string[]
  activeFilterCount: number
}>()

const searchQuery = defineModel<string>('searchQuery', { required: true })
const selectedCategory = defineModel<string>('selectedCategory', { required: true })
const priceRange = defineModel<PriceRangePreset>('priceRange', { required: true })
const availability = defineModel<AvailabilityFilter>('availability', { required: true })

const emit = defineEmits<{
  reset: []
}>()

const priceOptions: { value: PriceRangePreset; label: string }[] = [
  { value: 'all', label: 'All Prices (ETB)' },
  { value: 'under-20000', label: 'Under 20,000 ETB' },
  { value: '20000-30000', label: '20,000 – 30,000 ETB' },
  { value: 'above-30000', label: 'Above 30,000 ETB' },
]

const availabilityOptions: { value: AvailabilityFilter; label: string }[] = [
  { value: 'all', label: 'All Pieces' },
  { value: 'In Stock', label: 'In Stock (Ready to Ship)' },
  { value: 'Made to Order', label: 'Made to Order' },
  { value: 'rental-available', label: 'Also Available to Rent' },
]
</script>

<template>
  <aside
    class="space-y-8 border border-espresso/12 bg-cream/35 p-6"
    aria-label="Catalog filters"
  >
    <div class="flex items-center justify-between border-b border-espresso/12 pb-4">
      <h2 class="font-display text-2xl text-espresso">
        Refine Selection
      </h2>
      <button
        v-if="activeFilterCount > 0"
        type="button"
        class="inline-flex cursor-pointer items-center gap-1.5 text-[10px] font-medium tracking-[0.18em] text-burgundy uppercase hover:text-espresso"
        @click="emit('reset')"
      >
        <RotateCcw class="h-3 w-3" />
        <span>Clear ({{ activeFilterCount }})</span>
      </button>
    </div>

    <!-- Search Input -->
    <div>
      <label
        for="catalog-search"
        class="block text-[10px] font-medium tracking-[0.22em] text-espresso-muted uppercase"
      >
        Search Pieces
      </label>
      <div class="relative mt-2.5">
        <Search class="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-espresso-muted" />
        <input
          id="catalog-search"
          v-model="searchQuery"
          type="search"
          placeholder="Name, fabric, tibeb..."
          class="w-full border border-espresso/18 bg-ivory py-2.5 pr-3 pl-9 text-sm text-espresso placeholder:text-espresso-muted/65 focus:border-gold focus:outline-none"
        >
      </div>
    </div>

    <!-- Category -->
    <div>
      <p class="text-[10px] font-medium tracking-[0.22em] text-espresso-muted uppercase">
        Category
      </p>
      <div class="mt-3 flex flex-col gap-1.5">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="flex cursor-pointer items-center justify-between border px-3 py-2 text-left text-xs tracking-[0.12em] uppercase transition-colors"
          :class="
            selectedCategory.toLowerCase() === cat.toLowerCase()
              ? 'border-espresso bg-espresso text-ivory'
              : 'border-espresso/12 bg-ivory/75 text-espresso hover:border-gold'
          "
          @click="selectedCategory = cat"
        >
          <span>{{ cat === 'all' ? 'All Categories' : cat }}</span>
        </button>
      </div>
    </div>

    <!-- ETB Price Range -->
    <div>
      <p class="text-[10px] font-medium tracking-[0.22em] text-espresso-muted uppercase">
        Price Range
      </p>
      <div class="mt-3 space-y-2">
        <label
          v-for="option in priceOptions"
          :key="option.value"
          class="flex cursor-pointer items-center gap-2.5 text-xs text-espresso"
        >
          <input
            v-model="priceRange"
            type="radio"
            name="price-range"
            :value="option.value"
            class="h-3.5 w-3.5 accent-espresso"
          >
          <span>{{ option.label }}</span>
        </label>
      </div>
    </div>

    <!-- Availability -->
    <div>
      <p class="text-[10px] font-medium tracking-[0.22em] text-espresso-muted uppercase">
        Availability
      </p>
      <div class="mt-3 space-y-2">
        <label
          v-for="option in availabilityOptions"
          :key="option.value"
          class="flex cursor-pointer items-center gap-2.5 text-xs text-espresso"
        >
          <input
            v-model="availability"
            type="radio"
            name="availability"
            :value="option.value"
            class="h-3.5 w-3.5 accent-espresso"
          >
          <span>{{ option.label }}</span>
        </label>
      </div>
    </div>
  </aside>
</template>
