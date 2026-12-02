<script setup lang="ts">
import { ArrowRight, Calendar, Heart, Sparkles, X } from '@lucide/vue'
import type { ProductSummary } from '~~/shared/types/catalog'

const props = defineProps<{
  product: ProductSummary | null
}>()

const emit = defineEmits<{
  close: []
}>()

const { formatEtb } = useFormatCurrency()
const { isWishlisted, toggleWishlist } = useWishlist()

const activeImage = ref('')

watch(
  () => props.product,
  (next) => {
    activeImage.value = next?.primaryImage ?? ''
  },
  { immediate: true },
)

onMounted(() => {
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && props.product) {
      emit('close')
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
      enter-active-class="transition-opacity duration-250"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="product"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        role="dialog"
        aria-modal="true"
        :aria-label="`Quick view: ${product.name}`"
      >
        <div
          class="fixed inset-0 bg-espresso/55 backdrop-blur-xs"
          @click="emit('close')"
        />

        <div class="relative z-10 grid max-h-[90dvh] w-full max-w-4xl overflow-y-auto border border-espresso/15 bg-ivory shadow-2xl md:grid-cols-12">
          <!-- Close Button -->
          <button
            type="button"
            class="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-espresso/15 bg-ivory/95 text-espresso transition-colors hover:border-gold"
            aria-label="Close quick view"
            @click="emit('close')"
          >
            <X class="h-4.5 w-4.5" />
          </button>

          <!-- Left: Editorial Photo Viewer -->
          <div class="bg-cream md:col-span-6">
            <div class="relative aspect-[3/4] w-full overflow-hidden">
              <NuxtImg
                :src="activeImage || product.primaryImage"
                :alt="product.imageAlt"
                width="720"
                height="960"
                class="h-full w-full object-cover object-top"
              />
            </div>

            <div
              v-if="product.secondaryImage"
              class="flex gap-2 border-t border-espresso/10 bg-ivory p-3"
            >
              <button
                type="button"
                class="h-16 w-14 cursor-pointer overflow-hidden border transition-colors"
                :class="activeImage === product.primaryImage ? 'border-espresso' : 'border-espresso/15 opacity-70 hover:opacity-100'"
                aria-label="Primary photograph"
                @click="activeImage = product.primaryImage"
              >
                <NuxtImg
                  :src="product.primaryImage"
                  :alt="product.name"
                  width="112"
                  height="128"
                  class="h-full w-full object-cover object-top"
                />
              </button>
              <button
                type="button"
                class="h-16 w-14 cursor-pointer overflow-hidden border transition-colors"
                :class="activeImage === product.secondaryImage ? 'border-espresso' : 'border-espresso/15 opacity-70 hover:opacity-100'"
                aria-label="Alternate photograph"
                @click="activeImage = product.secondaryImage!"
              >
                <NuxtImg
                  :src="product.secondaryImage"
                  :alt="`${product.name} alternate view`"
                  width="112"
                  height="128"
                  class="h-full w-full object-cover object-top"
                />
              </button>
            </div>
          </div>

          <!-- Right: Garment Details & Actions -->
          <div class="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <div class="flex items-center gap-3 pr-10">
                <span class="editorial-kicker text-gold-dark">
                  {{ product.category }}
                </span>
                <span class="text-[10px] tracking-[0.16em] text-espresso-muted uppercase">
                  • {{ product.availability }}
                </span>
              </div>

              <h2 class="mt-2 font-display text-3xl leading-tight text-espresso sm:text-4xl">
                {{ product.name }}
              </h2>

              <p class="mt-4 text-sm leading-relaxed text-espresso-muted">
                {{ product.shortDescription }}
              </p>

              <div class="mt-5 border-y border-espresso/12 py-4">
                <div class="flex flex-wrap gap-8">
                  <div v-if="product.salePriceEtb">
                    <span class="block text-[10px] tracking-[0.2em] text-espresso-muted uppercase">
                      Purchase Price
                    </span>
                    <span class="font-display text-2xl font-medium text-espresso">
                      {{ formatEtb(product.salePriceEtb) }}
                    </span>
                  </div>
                  <div v-if="product.rentalPriceEtb">
                    <span class="block text-[10px] tracking-[0.2em] text-espresso-muted uppercase">
                      Rental From
                    </span>
                    <span class="font-display text-2xl font-medium text-burgundy">
                      {{ formatEtb(product.rentalPriceEtb) }}
                    </span>
                  </div>
                </div>
              </div>

              <dl class="mt-5 space-y-3 text-xs">
                <div>
                  <dt class="tracking-[0.18em] text-espresso-muted uppercase">
                    Material &amp; Weave
                  </dt>
                  <dd class="mt-1 text-espresso">
                    {{ product.fabricSummary }}
                  </dd>
                </div>

                <div>
                  <dt class="tracking-[0.18em] text-espresso-muted uppercase">
                    Available Sizes
                  </dt>
                  <dd class="mt-1.5 flex flex-wrap gap-1.5">
                    <span
                      v-for="size in product.sizes"
                      :key="size"
                      class="border border-espresso/15 bg-cream/60 px-2.5 py-1 text-[11px] font-medium text-espresso"
                    >
                      {{ size }}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            <div class="mt-8 space-y-3">
              <div class="flex flex-wrap gap-3">
                <UiLuxuryButton
                  v-if="product.salePriceEtb"
                  :to="`/shop/${product.slug}`"
                  variant="primary"
                  size="md"
                  class="flex-1"
                  @click="emit('close')"
                >
                  <span>View Details</span>
                  <ArrowRight class="h-3.5 w-3.5" />
                </UiLuxuryButton>

                <UiLuxuryButton
                  v-if="product.rentalPriceEtb"
                  :to="`/rent?look=${product.slug}`"
                  variant="outline"
                  size="md"
                  class="flex-1"
                  @click="emit('close')"
                >
                  <Calendar class="h-3.5 w-3.5" />
                  <span>Check Rental</span>
                </UiLuxuryButton>
              </div>

              <div class="flex items-center justify-between gap-3 pt-1">
                <NuxtLink
                  :to="`/custom-design?inspiration=${product.slug}`"
                  class="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.18em] text-burgundy uppercase underline decoration-burgundy/40 underline-offset-4 hover:text-espresso"
                  @click="emit('close')"
                >
                  <Sparkles class="h-3.5 w-3.5" />
                  <span>Commission Custom Variation</span>
                </NuxtLink>

                <button
                  type="button"
                  class="inline-flex cursor-pointer items-center gap-1.5 text-[11px] tracking-[0.16em] text-espresso uppercase hover:text-burgundy"
                  @click="toggleWishlist(product.id)"
                >
                  <Heart
                    class="h-3.5 w-3.5"
                    :class="isWishlisted(product.id) ? 'fill-burgundy text-burgundy' : ''"
                  />
                  <span>{{ isWishlisted(product.id) ? 'Saved' : 'Save' }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
