<script setup lang="ts">
import { ArrowRight, X } from '@lucide/vue'
import { announcementConfig } from '~/data/siteConfig'

const { isAnnouncementVisible, dismissAnnouncement } = useNavigationState()
</script>

<template>
  <div
    v-if="announcementConfig.enabled && isAnnouncementVisible"
    class="relative z-50 border-b border-gold/30 bg-burgundy text-ivory"
    role="region"
    aria-label="Atelier Announcement"
  >
    <div class="mx-auto flex max-w-[84rem] items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-10">
      <div class="hidden w-6 sm:block" aria-hidden="true" />
      <p class="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[11px] tracking-[0.14em] text-ivory/90 uppercase">
        <span>{{ announcementConfig.message }}</span>
        <NuxtLink
          v-if="announcementConfig.ctaLabel && announcementConfig.ctaTo"
          :to="announcementConfig.ctaTo"
          class="inline-flex items-center gap-1 font-medium text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:text-ivory"
        >
          <span>{{ announcementConfig.ctaLabel }}</span>
          <ArrowRight class="h-3 w-3" />
        </NuxtLink>
      </p>
      <button
        type="button"
        class="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center text-ivory/60 transition-colors hover:text-ivory"
        aria-label="Dismiss announcement"
        @click="dismissAnnouncement"
      >
        <X class="h-3.5 w-3.5" />
      </button>
    </div>
  </div>
</template>
