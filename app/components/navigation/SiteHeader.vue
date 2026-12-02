<script setup lang="ts">
import { Heart, Menu, Search, ShoppingBag, User } from '@lucide/vue'
import { primaryNavLinks } from '~/data/siteConfig'

const route = useRoute()
const { isScrolled, openMobileDrawer } = useNavigationState()
const { wishlistCount } = useWishlist()

const isSearchOpen = ref(false)
const searchQuery = ref('')

const isHomePage = computed(() => route.path === '/')

// Transparent header floating over the hero video (home page, top of scroll)
const isHeaderTransparent = computed(() => isHomePage.value && !isScrolled.value)

const headerClasses = computed(() => {
  if (isScrolled.value || !isHomePage.value) {
    return 'bg-ivory/95 backdrop-blur-md border-b border-espresso/10 shadow-[0_4px_24px_rgba(41,35,31,0.04)]'
  }
  return 'bg-transparent border-b border-ivory/10'
})

const navLinkClasses = computed(() =>
  isHeaderTransparent.value
    ? 'text-ivory/85 hover:text-ivory'
    : 'text-espresso/85 hover:text-espresso',
)

const iconClasses = computed(() =>
  isHeaderTransparent.value
    ? 'text-ivory/80 hover:text-ivory'
    : 'text-espresso/80 hover:text-espresso',
)

const activeLinkClass = computed(() =>
  isHeaderTransparent.value ? 'text-ivory' : 'text-espresso',
)

const handleSearchSubmit = () => {
  const query = searchQuery.value.trim()
  isSearchOpen.value = false
  if (!query) {
    navigateTo('/shop')
    return
  }
  navigateTo({ path: '/shop', query: { q: query } })
}

onMounted(() => {
  const onScroll = () => {
    isScrolled.value = window.scrollY > 28
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
  })
})
</script>

<template>
  <header
    class="sticky top-0 z-40 transition-all duration-500"
    :class="headerClasses"
  >
    <div class="mx-auto flex h-20 max-w-[84rem] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
      <!-- Left: Mobile trigger + Brand Logo -->
      <div class="flex items-center gap-3">
        <button
          type="button"
          class="inline-flex h-10 w-10 cursor-pointer items-center justify-center border transition-colors lg:hidden"
          :class="isHeaderTransparent
            ? 'border-ivory/30 text-ivory hover:border-gold'
            : 'border-espresso/15 text-espresso hover:border-gold'"
          aria-label="Open navigation menu"
          @click="openMobileDrawer"
        >
          <Menu class="h-4.5 w-4.5" />
        </button>

        <UiBrandLogo :light="isHeaderTransparent" />
      </div>

      <!-- Center: Editorial Navigation Links -->
      <nav class="hidden items-center gap-7 xl:gap-9 lg:flex" aria-label="Primary navigation">
        <NuxtLink
          v-for="item in primaryNavLinks"
          :key="item.to"
          :to="item.to"
          class="group relative py-1 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors"
          :class="navLinkClasses"
          :active-class="activeLinkClass"
        >
          <span>{{ item.label }}</span>
          <span
            class="absolute inset-x-0 -bottom-0.5 h-[1px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
            :class="{ '!scale-x-100': route.path === item.to }"
          />
        </NuxtLink>
      </nav>

      <!-- Right: Utility Actions -->
      <div class="flex items-center gap-1 sm:gap-2">
        <button
          type="button"
          class="inline-flex h-10 w-10 cursor-pointer items-center justify-center transition-colors"
          :class="iconClasses"
          aria-label="Search catalog"
          :aria-expanded="isSearchOpen"
          @click="isSearchOpen = !isSearchOpen"
        >
          <Search class="h-[18px] w-[18px] stroke-[1.6]" />
        </button>

        <NuxtLink
          to="/account?tab=wishlist"
          class="relative hidden h-10 w-10 items-center justify-center transition-colors sm:inline-flex"
          :class="iconClasses"
          aria-label="Wishlist"
        >
          <Heart class="h-[18px] w-[18px] stroke-[1.6]" />
          <span
            v-if="wishlistCount > 0"
            class="absolute top-1.5 right-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy px-1 text-[9px] font-medium text-ivory"
          >
            {{ wishlistCount }}
          </span>
        </NuxtLink>

        <NuxtLink
          to="/account"
          class="hidden h-10 w-10 items-center justify-center transition-colors sm:inline-flex"
          :class="iconClasses"
          aria-label="Customer account"
        >
          <User class="h-[18px] w-[18px] stroke-[1.6]" />
        </NuxtLink>

        <NuxtLink
          to="/cart"
          class="inline-flex h-10 items-center gap-2 border px-3 transition-colors"
          :class="isHeaderTransparent
            ? 'border-ivory/40 bg-transparent text-ivory hover:border-gold hover:bg-ivory/10'
            : 'border-espresso/15 bg-ivory/60 text-espresso hover:border-gold hover:bg-cream'"
          aria-label="Shopping bag"
        >
          <ShoppingBag class="h-[17px] w-[17px] stroke-[1.6]" />
          <span class="text-[10px] font-medium tracking-[0.16em] uppercase">Bag (0)</span>
        </NuxtLink>
      </div>
    </div>

    <!-- Subtle Expandable Editorial Search Bar -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div
        v-if="isSearchOpen"
        class="border-t border-espresso/10 bg-ivory/98 backdrop-blur-md"
      >
        <form
          class="mx-auto flex max-w-[84rem] items-center gap-4 px-4 py-3.5 sm:px-6 lg:px-10"
          @submit.prevent="handleSearchSubmit"
        >
          <Search class="h-4 w-4 shrink-0 text-espresso-muted" />
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Search Traditional Kemis, Bridal Silhouettes, Tibeb Designs..."
            class="w-full bg-transparent text-sm text-espresso placeholder:text-espresso-muted/70 focus:outline-none"
            autofocus
          >
          <button
            type="submit"
            class="shrink-0 cursor-pointer border border-espresso/20 px-4 py-1.5 text-[10px] font-medium tracking-[0.2em] text-espresso uppercase transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
          >
            Search
          </button>
        </form>
      </div>
    </Transition>
  </header>
</template>
