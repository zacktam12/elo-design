const STORAGE_KEY = 'elo-design-wishlist'

export function useWishlist() {
  const wishlistIds = useState<string[]>('atelier-wishlist-ids', () => [])
  const hydrated = useState<boolean>('atelier-wishlist-hydrated', () => false)

  onMounted(() => {
    if (hydrated.value) return
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          wishlistIds.value = parsed.filter((id): id is string => typeof id === 'string')
        }
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    } finally {
      hydrated.value = true
    }
  })

  const persist = () => {
    if (!import.meta.client) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistIds.value))
    } catch {
      // Ignore quota/storage errors
    }
  }

  const isWishlisted = (productId: string): boolean =>
    wishlistIds.value.includes(productId)

  const toggleWishlist = (productId: string): boolean => {
    if (isWishlisted(productId)) {
      wishlistIds.value = wishlistIds.value.filter((id) => id !== productId)
      persist()
      return false
    }
    wishlistIds.value = [...wishlistIds.value, productId]
    persist()
    return true
  }

  const wishlistCount = computed(() => wishlistIds.value.length)

  return {
    wishlistIds,
    wishlistCount,
    isWishlisted,
    toggleWishlist,
  }
}
