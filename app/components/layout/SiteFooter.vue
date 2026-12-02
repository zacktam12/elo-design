<script setup lang="ts">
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
          <div class="mt-4 space-y-1 text-xs text-ivory/65">
            <p>Atelier Concierge (Placeholder): +251 9XX XXX XXX</p>
            <p>Social: Instagram / TikTok / WhatsApp Business (Configurable)</p>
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
