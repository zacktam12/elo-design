<script setup lang="ts">
import { ArrowRight, Sparkles } from '@lucide/vue'
</script>

<template>
  <section
    class="relative overflow-hidden border-t border-gold/25 bg-espresso py-20 text-ivory lg:py-28"
    aria-labelledby="custom-promo-heading"
  >
    <!-- Subtle Geometric Architectural Border Accents -->
    <div
      class="pointer-events-none absolute inset-6 border border-gold/20 sm:inset-8"
      aria-hidden="true"
    />

    <div class="relative mx-auto grid max-w-[84rem] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-14">
      <div class="lg:col-span-7">
        <div class="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.26em] text-gold uppercase">
          <Sparkles class="h-3.5 w-3.5" />
          <span>Bespoke Atelier Commission</span>
        </div>

        <h2
          id="custom-promo-heading"
          class="mt-5 font-display text-4xl leading-[1.04] font-normal text-ivory sm:text-5xl lg:text-6xl"
        >
          Your Vision.<br>
          <span class="text-gold italic">Our Craftsmanship.</span>
        </h2>

        <p class="mt-6 max-w-xl text-base leading-relaxed text-ivory/75">
          Select your preferred silhouette, tibeb palette, handwoven textile weight, and
          personal measurements—or share inspiration imagery for a custom Habesha Kemis crafted
          exclusively for your occasion.
        </p>

        <div class="mt-9 flex flex-wrap items-center gap-4">
          <UiLuxuryButton to="/custom-design" variant="gold" size="lg">
            <span>Create Your Design</span>
            <ArrowRight class="h-3.5 w-3.5" />
          </UiLuxuryButton>

          <NuxtLink
            to="/designs"
            class="inline-flex items-center gap-2 border border-ivory/30 px-7 py-4 text-xs font-medium tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold"
          >
            <span>Browse Design Gallery</span>
          </NuxtLink>
        </div>
      </div>

      <div class="lg:col-span-5">
        <div class="relative mx-auto aspect-[4/5] max-w-md overflow-hidden border border-gold/30 bg-espresso">
          <NuxtImg
            src="/images/runway/elo-bridal-crimson-ballgown.png"
            alt="Bespoke ceremonial Habesha ball gown with crimson and gold embroidery"
            width="640"
            height="800"
            loading="lazy"
            sizes="(max-width: 1023px) 90vw, 35vw"
            class="h-full w-full object-cover object-top"
          />
          <div
            class="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent"
            aria-hidden="true"
          />
          <div class="absolute right-5 bottom-5 left-5 border-t border-gold/35 pt-3">
            <p class="text-[10px] tracking-[0.22em] text-gold uppercase">
              Tailored to Measure
            </p>
            <p class="mt-0.5 font-display text-xl text-ivory">
              Private Consultations &amp; Reference Uploads
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
