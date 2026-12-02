<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import type { RunwaySceneData } from '~~/shared/types/runway'

const props = defineProps<{
  scenes: RunwaySceneData[]
  activeIndex: number
  progress: number
}>()

const emit = defineEmits<{
  selectScene: [index: number]
}>()

const handleKeyDown = (event: KeyboardEvent, index: number) => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    event.preventDefault()
    emit('selectScene', Math.min(props.scenes.length - 1, index + 1))
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    event.preventDefault()
    emit('selectScene', Math.max(0, index - 1))
  }
}
</script>

<template>
  <div
    class="flex items-center gap-4"
    aria-label="Runway scene progress"
  >
    <button
      type="button"
      class="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-espresso/20 bg-ivory/90 text-espresso transition-colors hover:border-gold disabled:opacity-40"
      aria-label="Previous runway look"
      :disabled="activeIndex === 0"
      @click="emit('selectScene', Math.max(0, activeIndex - 1))"
    >
      <ChevronLeft class="h-3.5 w-3.5" />
    </button>

    <div class="flex items-center gap-2.5">
      <button
        v-for="(scene, index) in scenes"
        :key="scene.id"
        type="button"
        class="group flex cursor-pointer items-center gap-1.5"
        :aria-label="`Jump to ${scene.lookLabel}: ${scene.dressName}`"
        :aria-current="activeIndex === index ? 'step' : undefined"
        @click="emit('selectScene', index)"
        @keydown="handleKeyDown($event, index)"
      >
        <span
          class="block h-1.5 transition-all duration-300"
          :class="
            activeIndex === index
              ? 'w-8 bg-espresso'
              : 'w-3 bg-espresso/25 group-hover:bg-gold'
          "
        />
      </button>
    </div>

    <!-- Subtle Continuous Scrub Progress Readout -->
    <div class="hidden items-center gap-2 sm:flex">
      <div class="relative h-[2px] w-16 bg-espresso/15" aria-hidden="true">
        <div
          class="absolute top-0 left-0 h-full bg-gold transition-[width] duration-100 ease-out"
          :style="{ width: `${Math.round(progress * 100)}%` }"
        />
      </div>
    </div>

    <button
      type="button"
      class="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-espresso/20 bg-ivory/90 text-espresso transition-colors hover:border-gold disabled:opacity-40"
      aria-label="Next runway look"
      :disabled="activeIndex === scenes.length - 1"
      @click="emit('selectScene', Math.min(scenes.length - 1, activeIndex + 1))"
    >
      <ChevronRight class="h-3.5 w-3.5" />
    </button>
  </div>
</template>
