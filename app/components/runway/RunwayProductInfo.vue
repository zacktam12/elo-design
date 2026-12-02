<script setup lang="ts">
import { ArrowRight, Calendar } from '@lucide/vue'
import type { RunwaySceneData } from '~~/shared/types/runway'

defineProps<{
  scene: RunwaySceneData
  totalScenes: number
  compact?: boolean
}>()

const { formatEtb } = useFormatCurrency()
</script>

<template>
  <div class="flex flex-col justify-end">
    <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <p class="font-display text-3xl leading-none font-normal tracking-tight text-espresso sm:text-4xl">
        {{ scene.lookLabel }}
      </p>
      <span class="text-[10px] font-medium tracking-[0.22em] text-gold-dark uppercase">
        {{ scene.sceneNumber }} / 0{{ totalScenes }}
      </span>
    </div>

    <h3 class="mt-1 truncate font-display text-xl text-espresso sm:text-2xl">
      {{ scene.dressName }}
    </h3>

    <p
      v-if="!compact"
      class="mt-2 max-w-md text-xs leading-relaxed text-espresso-muted sm:text-sm"
    >
      {{ scene.shortDescription }}
    </p>

    <div class="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs">
      <span v-if="scene.salePriceEtb" class="font-medium text-espresso">
        Buy: <span class="font-display text-lg">{{ formatEtb(scene.salePriceEtb) }}</span>
      </span>
      <span v-if="scene.rentalPriceEtb" class="font-medium text-burgundy">
        Rent: <span class="font-display text-lg">{{ formatEtb(scene.rentalPriceEtb) }}</span>
      </span>
    </div>

    <div class="mt-2.5 flex flex-wrap items-center gap-5">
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
