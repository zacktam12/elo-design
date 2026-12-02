<script setup lang="ts">
import { Quote } from '@lucide/vue'
import { demoTestimonials } from '~/data/homepageData'
</script>

<template>
  <section
    class="border-t border-espresso/10 bg-ivory py-20 lg:py-24"
    aria-labelledby="testimonials-heading"
  >
    <div class="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-10">
      <div class="flex flex-col justify-between gap-4 border-b border-espresso/12 pb-8 sm:flex-row sm:items-end">
        <div>
          <p class="editorial-kicker text-gold-dark">
            Client Notes
          </p>
          <h2
            id="testimonials-heading"
            class="mt-3 font-display text-4xl font-normal text-espresso sm:text-5xl"
          >
            Moments in the Atelier
          </h2>
        </div>

        <!-- Explicit Demo Data Notice per Spec Section 7 & 23 -->
        <span class="inline-flex self-start border border-burgundy/30 bg-cream/70 px-3 py-1.5 text-[10px] font-medium tracking-[0.18em] text-burgundy uppercase sm:self-auto">
          Demo Testimonials — Placeholder Content
        </span>
      </div>

      <div class="mt-12 grid gap-8 md:grid-cols-3">
        <article
          v-for="item in demoTestimonials"
          :key="item.id"
          class="flex flex-col justify-between border border-espresso/10 bg-cream/40 p-7"
        >
          <div>
            <div class="flex items-center justify-between gap-3">
              <Quote class="h-5 w-5 text-gold-dark" />
              <span class="text-[10px] tracking-[0.2em] text-espresso-muted uppercase">
                {{ item.serviceUsed }}
              </span>
            </div>

            <blockquote class="mt-5 font-display text-xl leading-relaxed text-espresso italic sm:text-2xl">
              “{{ item.quote }}”
            </blockquote>
          </div>

          <footer class="mt-7 border-t border-espresso/10 pt-4">
            <p class="text-xs font-medium tracking-[0.14em] text-espresso uppercase">
              {{ item.clientLabel }}
            </p>
            <p class="mt-1 text-[11px] text-espresso-muted">
              {{ item.occasion }}
            </p>
          </footer>
        </article>
      </div>
    </div>
  </section>
</template>
