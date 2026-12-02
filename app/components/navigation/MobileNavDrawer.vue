<script setup lang="ts">
import { ArrowRight, Heart, ShoppingBag, User, X } from '@lucide/vue'
import { brandConfig, primaryNavLinks } from '~/data/siteConfig'

const route = useRoute()
const { isMobileDrawerOpen, closeMobileDrawer } = useNavigationState()

watch(
  () => route.fullPath,
  () => {
    closeMobileDrawer()
  },
)

onMounted(() => {
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && isMobileDrawerOpen.value) {
      closeMobileDrawer()
    }
  }
  window.addEventListener('keydown', onKeyDown)
  onBeforeUnmount(() => {
    window.removeEventListener('keydown', onKeyDown)
  })
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isMobileDrawerOpen"
        class="fixed inset-0 z-50 flex lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <!-- Backdrop -->
        <div
          class="fixed inset-0 bg-espresso/45 backdrop-blur-xs"
          @click="closeMobileDrawer"
        />

        <!-- Drawer Panel -->
        <div class="relative z-10 flex h-full w-full max-w-sm flex-col justify-between bg-ivory px-6 py-6 shadow-2xl">
          <div>
            <div class="flex items-center justify-between border-b border-espresso/12 pb-5">
              <UiBrandLogo compact />
              <button
                type="button"
                class="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-espresso/15 text-espresso transition-colors hover:border-gold"
                aria-label="Close navigation menu"
                @click="closeMobileDrawer"
              >
                <X class="h-4.5 w-4.5" />
              </button>
            </div>

            <nav class="mt-8 flex flex-col gap-1" aria-label="Mobile links">
              <NuxtLink
                v-for="(item, index) in primaryNavLinks"
                :key="item.to"
                :to="item.to"
                class="group flex items-center justify-between border-b border-espresso/8 py-3.5 font-display text-2xl text-espresso transition-colors hover:text-burgundy"
              >
                <span class="flex items-baseline gap-3">
                  <span class="font-sans text-[10px] tracking-[0.2em] text-gold-dark">
                    0{{ index + 1 }}
                  </span>
                  <span>{{ item.label }}</span>
                </span>
                <ArrowRight class="h-4 w-4 text-espresso/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gold-dark" />
              </NuxtLink>
            </nav>
          </div>

          <div class="space-y-4 border-t border-espresso/12 pt-6">
            <div class="grid grid-cols-3 gap-2">
              <NuxtLink
                to="/account?tab=wishlist"
                class="flex flex-col items-center justify-center gap-1.5 border border-espresso/12 bg-cream/60 py-3 text-[10px] tracking-[0.16em] text-espresso uppercase"
              >
                <Heart class="h-4 w-4 stroke-[1.5]" />
                <span>Wishlist</span>
              </NuxtLink>
              <NuxtLink
                to="/account"
                class="flex flex-col items-center justify-center gap-1.5 border border-espresso/12 bg-cream/60 py-3 text-[10px] tracking-[0.16em] text-espresso uppercase"
              >
                <User class="h-4 w-4 stroke-[1.5]" />
                <span>Account</span>
              </NuxtLink>
              <NuxtLink
                to="/cart"
                class="flex flex-col items-center justify-center gap-1.5 border border-espresso/12 bg-cream/60 py-3 text-[10px] tracking-[0.16em] text-espresso uppercase"
              >
                <ShoppingBag class="h-4 w-4 stroke-[1.5]" />
                <span>Bag (0)</span>
              </NuxtLink>
            </div>

            <p class="text-[11px] tracking-[0.14em] text-espresso-muted uppercase">
              {{ brandConfig.tagline }}
            </p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
