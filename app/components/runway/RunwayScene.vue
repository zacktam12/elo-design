<script setup lang="ts">
import type { RunwaySceneData } from '~~/shared/types/runway'

defineProps<{
  scene: RunwaySceneData
  totalScenes: number
  isPriority?: boolean
}>()
</script>

<template>
  <article
    class="grid h-full w-full items-center gap-6 lg:grid-cols-12 lg:gap-10"
    :aria-label="`Runway scene ${scene.sceneNumber}: ${scene.dressName}`"
  >
    <div class="order-2 lg:order-1 lg:col-span-5">
      <RunwayProductInfo
        :scene="scene"
        :total-scenes="totalScenes"
      />
    </div>

    <div class="order-1 flex h-[48vh] items-center justify-center sm:h-[56vh] lg:order-2 lg:col-span-7 lg:h-[76vh]">
      <div class="h-full w-full max-w-[30rem]">
        <RunwayModel
          :asset="scene.asset"
          :scene-number="scene.sceneNumber"
          :collection-name="scene.collectionName"
          :priority="isPriority"
        />
      </div>
    </div>
  </article>
</template>
