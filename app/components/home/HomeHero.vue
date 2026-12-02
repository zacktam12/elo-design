<script setup lang="ts">
import { ArrowDown, ArrowRight } from '@lucide/vue'
import { brandConfig } from '~/data/siteConfig'

const { $gsap } = useNuxtApp()
const heroRef = ref<HTMLElement | null>(null)
let gsapCtx: gsap.Context | null = null

const scrollToRunway = () => {
  const el = document.getElementById('fashion-runway')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

onMounted(() => {
  if (!heroRef.value || !$gsap) return

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reducedMotion) return

  gsapCtx = $gsap.context(() => {
    $gsap.from('[data-hero-stagger]', {
      y: 26,
      opacity: 0,
      duration: 0.95,
      stagger: 0.11,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    })
  }, heroRef.value)
})

onBeforeUnmount(() => {
  gsapCtx?.revert()
  gsapCtx = null
})
</script>

<template>
  <section
    ref="heroRef"
    class="relative -mt-20 overflow-hidden pt-20"
    aria-labelledby="hero-heading"
  >
    <!-- Full-bleed video background -->
    <div class="absolute inset-0 z-0" aria-hidden="true">
      <video
        class="h-full w-full object-cover"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
        poster="/images/hero/hero-editorial.jpg"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>
      <!-- Readability overlays -->
      <div class="absolute inset-0 bg-gradient-to-r from-espresso/72 via-espresso/35 to-espresso/15" />
      <div class="absolute inset-0 bg-gradient-to-t from-espresso/30 via-transparent to-espresso/10" />
    </div>

    <div class="relative z-10 mx-auto grid min-h-[calc(100dvh-2.25rem)] max-w-[84rem] items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-12">
      <!-- Left Column: Editorial Typography -->
      <div class="relative z-10 flex flex-col justify-center lg:col-span-6 lg:py-8">
        <div
          data-hero-stagger
          class="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.26em] text-gold uppercase"
        >
          <span class="h-[1px] w-8 bg-gold" aria-hidden="true" />
          <span>Ethiopian Couture House • Addis Ababa</span>
        </div>

        <h1
          id="hero-heading"
          data-hero-stagger
          class="mt-6 font-display text-5xl leading-[1.03] font-normal text-ivory sm:text-6xl xl:text-[4.5rem]"
        >
          {{ brandConfig.tagline.replace('.', '') }}<span class="text-gold">.</span>
        </h1>

        <p
          data-hero-stagger
          class="mt-6 max-w-lg text-base leading-relaxed text-ivory/80 sm:text-[1.0625rem]"
        >
          Handspun Ethiopian shemma cotton and luminous tibeb artistry—curated for
          acquisition, ceremonial rental, and bespoke atelier commissioning.
        </p>

        <div
          data-hero-stagger
          class="mt-9 flex flex-wrap items-center gap-4"
        >
          <UiLuxuryButton variant="primary" size="lg" @click="scrollToRunway">
            <span>Enter the Runway</span>
            <ArrowDown class="h-3.5 w-3.5" />
          </UiLuxuryButton>

          <UiLuxuryButton to="/shop" variant="outline" size="lg">
            <span>Shop Collection</span>
            <ArrowRight class="h-3.5 w-3.5" />
          </UiLuxuryButton>
        </div>

        <!-- Subtle Atelier Pillars Strip -->
        <dl
          data-hero-stagger
          class="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-ivory/25 pt-6"
        >
          <div>
            <dt class="text-[10px] font-medium tracking-[0.22em] text-gold uppercase">
              01. Acquire
            </dt>
            <dd class="mt-1 font-display text-lg text-ivory">
              Ready-to-Wear
            </dd>
          </div>
          <div>
            <dt class="text-[10px] font-medium tracking-[0.22em] text-gold uppercase">
              02. Reserve
            </dt>
            <dd class="mt-1 font-display text-lg text-ivory">
              Occasion Rental
            </dd>
          </div>
          <div>
            <dt class="text-[10px] font-medium tracking-[0.22em] text-gold uppercase">
              03. Bespoke
            </dt>
            <dd class="mt-1 font-display text-lg text-ivory">
              Custom Design
            </dd>
          </div>
        </dl>
      </div>

      <!-- Right Column: Video shows through as backdrop -->
      <div class="hidden lg:col-span-6 lg:block" aria-hidden="true" />
    </div>
  </section>
</template>
