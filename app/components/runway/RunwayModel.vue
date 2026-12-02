<script setup lang="ts">
import type { RunwayModelAsset } from '~~/shared/types/runway'

withDefaults(
  defineProps<{
    asset: RunwayModelAsset
    sceneNumber: string
    collectionName: string
    priority?: boolean
    seamless?: boolean
  }>(),
  {
    priority: false,
    seamless: true,
  },
)
</script>

<template>
  <figure
    class="relative flex h-full w-full flex-col items-center justify-end"
    :class="seamless ? '' : 'overflow-hidden border border-espresso/12 bg-cream'"
  >
    <div
      data-runway-model-media
      class="relative h-full w-full will-change-transform"
      :style="
        seamless
          ? {
              maskImage:
                'radial-gradient(ellipse 52% 84% at 50% 48%, #000 44%, rgba(0,0,0,0.65) 66%, transparent 94%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 52% 84% at 50% 48%, #000 44%, rgba(0,0,0,0.65) 66%, transparent 94%)',
            }
          : undefined
      "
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
        sizes="(max-width: 1023px) 84vw, 24vw"
        class="h-full w-full object-cover"
        :class="asset.objectPosition || 'object-top'"
      />
    </div>

    <!-- Ground Contact Shadow for Perspective Runway Depth -->
    <div
      v-if="seamless"
      class="pointer-events-none -mt-3 h-4 w-[52%] rounded-full bg-espresso/18 blur-md"
      aria-hidden="true"
    />

    <!-- Optional Framed Caption when not in seamless promenade mode -->
    <figcaption
      v-if="!seamless"
      class="pointer-events-none absolute top-4 left-4 flex items-center gap-2 border border-espresso/10 bg-ivory/92 px-3 py-1.5 backdrop-blur-xs"
    >
      <span class="text-[10px] font-medium tracking-[0.22em] text-gold-dark uppercase">
        Look {{ sceneNumber }}
      </span>
      <span class="h-2.5 w-[1px] bg-espresso/20" aria-hidden="true" />
      <span class="text-[10px] tracking-[0.16em] text-espresso uppercase">
        {{ collectionName }}
      </span>
    </figcaption>
  </figure>
</template>
