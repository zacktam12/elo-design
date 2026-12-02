<script setup lang="ts">
import { brandConfig } from '~/data/siteConfig'

withDefaults(
  defineProps<{
    inverted?: boolean
    compact?: boolean
    light?: boolean
  }>(),
  {
    inverted: false,
    compact: false,
    light: false,
  },
)
</script>

<template>
  <NuxtLink
    to="/"
    class="group inline-flex items-center focus-visible:outline-gold"
    :aria-label="`${brandConfig.name} Home`"
  >
    <!-- Dark surfaces (Footer): Showcase full ELO DESIGN logo on a warm ivory atelier plaque -->
    <span
      v-if="inverted"
      class="inline-flex items-center border border-gold/35 bg-ivory px-4 py-2.5 transition-colors duration-300 group-hover:border-gold"
    >
      <img
        src="/images/brand/elo-design-logo.png"
        :alt="brandConfig.name"
        width="132"
        height="112"
        class="h-16 w-auto object-contain"
      >
    </span>

    <!-- Light surfaces (Header & Mobile Drawer): Crisp emblem + ELO DESIGN lockup -->
    <span v-else class="inline-flex items-center gap-3">
      <img
        src="/images/brand/elo-design-mark.png"
        :alt="`${brandConfig.name} emblem`"
        width="44"
        height="37"
        class="h-9 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-10"
        :class="{ 'brightness-0 invert': light }"
      >
      <span class="flex flex-col items-center leading-none">
        <span
          class="font-sans text-base font-semibold tracking-[0.34em] uppercase sm:text-lg"
          :class="light ? 'text-ivory' : 'text-burgundy'"
        >
          ELO
        </span>
        <span
          v-if="!compact"
          class="mt-1 flex items-center gap-1.5 text-[8px] font-medium tracking-[0.3em] uppercase"
          :class="light ? 'text-ivory/85' : 'text-burgundy'"
        >
          <span class="h-[1px] w-3 bg-gold" aria-hidden="true" />
          <span>DESIGN</span>
          <span class="h-[1px] w-3 bg-gold" aria-hidden="true" />
        </span>
      </span>
    </span>
  </NuxtLink>
</template>
