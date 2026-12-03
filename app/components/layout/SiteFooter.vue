<script setup lang="ts">
import { MapPin, Phone } from '@lucide/vue'
import { brandConfig, footerLinkGroups } from '~/data/siteConfig'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-espresso/12 bg-espresso text-ivory">
    <div class="mx-auto max-w-[84rem] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
      <div class="grid gap-12 lg:grid-cols-12">
        <!-- Brand Column -->
        <div class="lg:col-span-4">
          <UiBrandLogo inverted />
          <p class="mt-5 max-w-sm font-display text-xl leading-relaxed text-ivory/90 italic">
            “{{ brandConfig.tagline }}”
          </p>
          <p class="mt-4 max-w-sm text-sm leading-relaxed text-ivory/65">
            Ethiopian traditional and contemporary Habesha Kemis couture — curated for purchase,
            ceremonial rental, and bespoke atelier commissioning.
          </p>
          <p class="mt-6 text-[11px] tracking-[0.2em] text-gold/85 uppercase">
            {{ brandConfig.city }}, {{ brandConfig.country }} • Currency: {{ brandConfig.currency }}
          </p>
          <div class="mt-6 space-y-3">
            <a
              href="tel:+251920846511"
              class="flex items-center gap-3 text-sm text-ivory/75 transition-colors hover:text-ivory"
            >
              <Phone class="h-4 w-4 shrink-0 text-gold" />
              <span>+251 920 846 511</span>
            </a>
            <a
              href="https://www.tiktok.com/@elodesign1"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-3 text-sm text-ivory/75 transition-colors hover:text-ivory"
            >
              <svg
                class="h-4 w-4 shrink-0 text-gold"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
              </svg>
              <span>@elodesign1</span>
            </a>
            <p class="flex items-start gap-3 text-sm text-ivory/75">
              <MapPin class="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>Sebeta, beside Zowi Cafe &middot; above Cooperative Bank</span>
            </p>
          </div>
        </div>

        <!-- Navigation Columns -->
        <div class="grid gap-8 sm:grid-cols-3 lg:col-span-8">
          <div v-for="group in footerLinkGroups" :key="group.title">
            <h3 class="text-[11px] font-medium tracking-[0.24em] text-gold uppercase">
              {{ group.title }}
            </h3>
            <ul class="mt-5 space-y-3">
              <li v-for="link in group.links" :key="link.to">
                <NuxtLink
                  :to="link.to"
                  class="text-sm text-ivory/75 transition-colors hover:text-ivory"
                >
                  {{ link.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Bottom Legal & Placeholder Notice -->
      <div class="mt-14 flex flex-col justify-between gap-4 border-t border-ivory/12 pt-8 text-xs text-ivory/55 sm:flex-row sm:items-center">
        <p>
          © {{ currentYear }} {{ brandConfig.name }}.
          <span v-if="brandConfig.isPlaceholderName">
            (Configurable brand placeholder — update via Site Settings.)
          </span>
        </p>
        <div class="flex flex-wrap gap-6">
          <NuxtLink to="/faq#privacy" class="transition-colors hover:text-ivory">
            Privacy Policy
          </NuxtLink>
          <NuxtLink to="/faq#terms" class="transition-colors hover:text-ivory">
            Terms &amp; Conditions
          </NuxtLink>
          <NuxtLink to="/faq#delivery" class="transition-colors hover:text-ivory">
            Delivery &amp; Returns
          </NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
