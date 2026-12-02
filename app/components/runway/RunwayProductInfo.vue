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
      y: 12,
      opacity: 0,
      duration: 0.42,
      stagger: 0.045,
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
    <div data-runway-text class="flex items-baseline gap-4">
      <p class="font-display text-4xl leading-none font-normal tracking-tight text-espresso sm:text-5xl">
        {{ scene.lookLabel }}
      </p>
      <span class="text-[10px] font-medium tracking-[0.22em] text-espresso-muted uppercase">
        {{ scene.sceneNumber }} / 0{{ totalScenes }}
      </span>
    </div>

    <h3
      data-runway-text
      class="mt-2 font-display text-2xl text-espresso sm:text-[1.75rem]"
    >
      {{ scene.dressName }}
    </h3>

    <p
      v-if="!compact"
      data-runway-text
      class="mt-1.5 max-w-sm text-xs leading-relaxed text-espresso-muted sm:text-sm"
    >
      {{ scene.shortDescription }}
    </p>

    <div
      data-runway-text
      class="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-1 text-xs"
    >
      <span v-if="scene.salePriceEtb" class="font-medium text-espresso">
        Buy: <span class="font-display text-lg">{{ formatEtb(scene.salePriceEtb) }}</span>
      </span>
      <span v-if="scene.rentalPriceEtb" class="font-medium text-burgundy">
        Rent: <span class="font-display text-lg">{{ formatEtb(scene.rentalPriceEtb) }}</span>
      </span>
    </div>

    <div
      data-runway-text
      class="mt-4 flex flex-wrap items-center gap-4"
    >
      <NuxtLink
        :to="scene.shopTo"
        class="group inline-flex items-center gap-2 border-b border-espresso pb-1 text-[11px] font-medium tracking-[0.2em] text-espresso uppercase transition-colors hover:border-burgundy hover:text-burgundy"
      >
        <span>Shop The Look</span>
        <ArrowRight class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </NuxtLink>

      <NuxtLink
        :to="scene.rentTo"
        class="inline-flex items-center gap-1.5 border-b border-espresso/30 pb-1 text-[11px] font-medium tracking-[0.2em] text-espresso-muted uppercase transition-colors hover:border-gold hover:text-espresso"
      >
        <Calendar class="h-3.5 w-3.5" />
        <span>Rent Look</span>
      </NuxtLink>
    </div>
  </div>
</template>
