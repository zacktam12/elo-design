<script setup lang="ts">
import { ArrowRight, Calendar } from '@lucide/vue'
import type { RunwaySceneData } from '~~/shared/types/runway'

const props = defineProps<{
  scene: RunwaySceneData
  totalScenes: number
  compact?: boolean
}>()

const { $gsap } = useNuxtApp()
const { formatEtb } = useFormatCurrency()
const infoRef = ref<HTMLElement | null>(null)
let textCtx: gsap.Context | null = null

const animateTextEntrance = () => {
  if (!infoRef.value || !$gsap) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  textCtx?.revert()
  textCtx = $gsap.context(() => {
    $gsap.from('[data-runway-text]', {
      y: 10,
      opacity: 0,
      duration: 0.38,
      stagger: 0.04,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    })
  }, infoRef.value)
}

onMounted(() => {
  animateTextEntrance()
})

watch(
  () => props.scene.id,
  async () => {
    await nextTick()
    animateTextEntrance()
  },
)

onBeforeUnmount(() => {
  textCtx?.revert()
  textCtx = null
})
</script>

<template>
  <div ref="infoRef" class="flex flex-col justify-end">
    <div data-runway-text class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <p class="font-display text-3xl leading-none font-normal tracking-tight text-espresso sm:text-4xl">
        {{ scene.lookLabel }}
      </p>
      <span class="text-[10px] font-medium tracking-[0.22em] text-gold-dark uppercase">
        {{ scene.sceneNumber }} / 0{{ totalScenes }}
      </span>
      <span class="hidden h-3 w-[1px] bg-espresso/20 sm:inline-block" aria-hidden="true" />
      <h3 class="font-display text-xl text-espresso sm:text-2xl">
        {{ scene.dressName }}
      </h3>
    </div>

    <p
      v-if="!compact"
      data-runway-text
      class="mt-2 max-w-md text-xs leading-relaxed text-espresso-muted sm:text-sm"
    >
      {{ scene.shortDescription }}
    </p>

    <div
      data-runway-text
      class="mt-2.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs"
    >
      <span v-if="scene.salePriceEtb" class="font-medium text-espresso">
        Buy: <span class="font-display text-lg">{{ formatEtb(scene.salePriceEtb) }}</span>
      </span>
      <span v-if="scene.rentalPriceEtb" class="font-medium text-burgundy">
        Rent: <span class="font-display text-lg">{{ formatEtb(scene.rentalPriceEtb) }}</span>
      </span>

      <span class="hidden h-3.5 w-[1px] bg-espresso/15 sm:inline-block" aria-hidden="true" />

      <NuxtLink
        :to="scene.shopTo"
        class="group inline-flex items-center gap-2 border-b border-burgundy pb-0.5 text-[11px] font-medium tracking-[0.2em] text-burgundy uppercase transition-colors hover:border-espresso hover:text-espresso"
      >
        <span>Shop The Look</span>
        <ArrowRight class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </NuxtLink>

      <NuxtLink
        :to="scene.rentTo"
        class="inline-flex items-center gap-1.5 border-b border-espresso/30 pb-0.5 text-[11px] font-medium tracking-[0.2em] text-espresso-muted uppercase transition-colors hover:border-gold hover:text-espresso"
      >
        <Calendar class="h-3.5 w-3.5" />
        <span>Rent Look</span>
      </NuxtLink>
    </div>
  </div>
</template>
