import type { CatalogSortOption, ProductSummary } from '~~/shared/types/catalog'

export type PriceRangePreset =
  | 'all'
  | 'under-20000'
  | '20000-30000'
  | 'above-30000'

export type AvailabilityFilter =
  | 'all'
  | 'In Stock'
  | 'Made to Order'
  | 'rental-available'

export const PAGE_STEP = 6

export function useCatalogFilter(sourceProducts: Ref<ProductSummary[]> | ProductSummary[]) {
  const route = useRoute()

  const searchQuery = ref('')
  const selectedCategory = ref('all')
  const selectedCollection = ref('all')
  const priceRange = ref<PriceRangePreset>('all')
  const availability = ref<AvailabilityFilter>('all')
  const sortBy = ref<CatalogSortOption>('featured')
  const visibleLimit = ref(PAGE_STEP)

  const productsList = computed(() =>
    Array.isArray(sourceProducts) ? sourceProducts : sourceProducts.value,
  )

  // Hydrate initial filter values from URL query params (e.g. from header search or homepage links)
  const syncFromQuery = () => {
    const q = typeof route.query.q === 'string' ? route.query.q : ''
    const cat = typeof route.query.category === 'string' ? route.query.category : 'all'
    const col = typeof route.query.collection === 'string' ? route.query.collection : 'all'
    const look = typeof route.query.look === 'string' ? route.query.look : ''

    searchQuery.value = q || (look ? look.replace(/-/g, ' ') : '')
    selectedCategory.value = cat || 'all'
    selectedCollection.value = col || 'all'
  }

  syncFromQuery()

  watch(
    () => route.query,
    () => {
      syncFromQuery()
    },
  )

  const categories = computed(() => {
    const unique = new Set(productsList.value.map((p) => p.category))
    return ['all', ...Array.from(unique)]
  })

  const filteredProducts = computed(() => {
    const q = searchQuery.value.trim().toLowerCase()

    const matches = productsList.value.filter((product) => {
      if (q) {
        const haystack = [
          product.name,
          product.category,
          product.fabricSummary,
          product.shortDescription,
          product.slug.replace(/-/g, ' '),
        ]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(q)) return false
      }

      if (
        selectedCategory.value !== 'all' &&
        product.category.toLowerCase() !== selectedCategory.value.toLowerCase()
      ) {
        return false
      }

      if (
        selectedCollection.value !== 'all' &&
        product.collectionSlug !== selectedCollection.value
      ) {
        return false
      }

      const price = product.salePriceEtb ?? product.rentalPriceEtb ?? 0
      if (priceRange.value === 'under-20000' && price >= 20000) return false
      if (priceRange.value === '20000-30000' && (price < 20000 || price > 30000)) {
        return false
      }
      if (priceRange.value === 'above-30000' && price <= 30000) return false

      if (availability.value === 'In Stock' && product.availability !== 'In Stock') {
        return false
      }
      if (
        availability.value === 'Made to Order' &&
        product.availability !== 'Made to Order'
      ) {
        return false
      }
      if (
        availability.value === 'rental-available' &&
        product.mode !== 'both' &&
        product.mode !== 'rental'
      ) {
        return false
      }

      return true
    })

    const sorted = [...matches]
    switch (sortBy.value) {
      case 'price-asc':
        sorted.sort(
          (a, b) => (a.salePriceEtb ?? 0) - (b.salePriceEtb ?? 0),
        )
        break
      case 'price-desc':
        sorted.sort(
          (a, b) => (b.salePriceEtb ?? 0) - (a.salePriceEtb ?? 0),
        )
        break
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'featured':
      default:
        sorted.sort(
          (a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99),
        )
        break
    }

    return sorted
  })

  const visibleProducts = computed(() =>
    filteredProducts.value.slice(0, visibleLimit.value),
  )

  const hasMore = computed(
    () => visibleLimit.value < filteredProducts.value.length,
  )

  const activeFilterCount = computed(() => {
    let count = 0
    if (searchQuery.value.trim()) count++
    if (selectedCategory.value !== 'all') count++
    if (selectedCollection.value !== 'all') count++
    if (priceRange.value !== 'all') count++
    if (availability.value !== 'all') count++
    return count
  })

  watch(
    [searchQuery, selectedCategory, selectedCollection, priceRange, availability, sortBy],
    () => {
      visibleLimit.value = PAGE_STEP
    },
  )

  const loadMore = () => {
    visibleLimit.value += PAGE_STEP
  }

  const resetFilters = () => {
    searchQuery.value = ''
    selectedCategory.value = 'all'
    selectedCollection.value = 'all'
    priceRange.value = 'all'
    availability.value = 'all'
    sortBy.value = 'featured'
    visibleLimit.value = PAGE_STEP
  }

  return {
    searchQuery,
    selectedCategory,
    selectedCollection,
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
  }
}
