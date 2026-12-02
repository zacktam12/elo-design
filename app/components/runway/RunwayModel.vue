<script setup lang="ts">
import type { RunwayModelAsset } from '~~/shared/types/runway'

withDefaults(
  defineProps<{
    asset: RunwayModelAsset
    sceneNumber: string
    collectionName: string
    priority?: boolean
    active?: boolean
  }>(),
  {
    priority: false,
    active: false,
  },
)
</script>

<template>
  <figure class="relative flex h-full w-full flex-col items-center justify-end">
    <div
      data-runway-model-media
      class="relative h-full w-full overflow-hidden border border-espresso/15 bg-cream shadow-[0_24px_56px_rgba(41,35,31,0.14)]"
    >
      <video
        v-if="asset.videoSrc"
        :src="asset.videoSrc"
        :poster="asset.src"
        :aria-label="asset.alt"
        autoplay
        muted
        loop
        playsinline
        class="h-full w-full object-cover"
        :class="asset.objectPosition || 'object-top'"
      />
      <NuxtImg
        v-else
        :src="asset.src"
        :alt="asset.alt"
        :width="asset.width"
        :height="asset.height"
        :preload="priority"
        loading="eager"
        decoding="async"
        sizes="(max-width: 1023px) 84vw, 34vw"
        class="h-full w-full object-cover"
        :class="asset.objectPosition || 'object-top'"
      />

      <!-- Composited Atmospheric Ivory Depth Scrim (replaces expensive per-frame blur) -->
      <div
        data-runway-scrim
        class="pointer-events-none absolute inset-0 bg-ivory opacity-0 will-change-[opacity]"
        aria-hidden="true"
      />

      <!-- Subtle bottom gradient & Look badge -->
      <div
        class="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-espresso/30 via-transparent to-transparent"
        aria-hidden="true"
      />
      <figcaption class="pointer-events-none absolute top-3 left-3 border border-espresso/10 bg-ivory/92 px-2.5 py-1">
        <span class="text-[9px] font-medium tracking-[0.22em] text-burgundy uppercase">
          Look {{ sceneNumber }}
        </span>
      </figcaption>
    </div>

    <!-- Ground Contact Shadow anchored on the runway baseline -->
    <div
      class="pointer-events-none -mt-1.5 h-3 w-[68%] rounded-full bg-espresso/16 blur-sm"
      aria-hidden="true"
    />
  </figure>
</template>
