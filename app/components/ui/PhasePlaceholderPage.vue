<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'

defineProps<{
  kicker: string
  title: string
  description: string
  phaseNote: string
}>()
</script>

<template>
  <section class="mx-auto max-w-[84rem] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
    <div class="max-w-2xl border border-espresso/12 bg-cream/45 p-8 sm:p-12">
      <p class="editorial-kicker text-gold-dark">
        {{ kicker }}
      </p>
      <h1 class="mt-4 font-display text-4xl font-normal text-espresso sm:text-5xl">
        {{ title }}
      </h1>
      <p class="mt-5 text-base leading-relaxed text-espresso-muted">
        {{ description }}
      </p>
      <p class="mt-6 border-t border-espresso/12 pt-5 text-xs tracking-[0.16em] text-burgundy uppercase">
        {{ phaseNote }}
      </p>
      <div class="mt-8">
        <UiLuxuryButton to="/" variant="outline" size="md">
          <ArrowLeft class="h-3.5 w-3.5" />
          <span>Return to Runway</span>
        </UiLuxuryButton>
      </div>
    </div>
  </section>
</template>
