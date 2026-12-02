<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { runwayScenes } from '~/data/runwayScenes'
import type { ProductSummary } from '~~/shared/types/catalog'

const stageRef = ref<HTMLElement | null>(null)
const activeIndex = ref(0)
const scrollProgress = ref(0)
const quickViewProduct = ref<ProductSummary | null>(null)

const touchStartX = ref<number | null>(null)
const touchStartY = ref<number | null>(null)

const { prefersReducedMotion } = usePrefersReducedMotion()

const activeScene = computed(() => runwayScenes[activeIndex.value] ?? runwayScenes[0]!)

const ambientGlowClass = computed(() => {
  switch (activeScene.value.accentTone) {
    case 'burgundy':
      return 'bg-[radial-gradient(circle_at_58%_50%,rgba(107,14,33,0.07),transparent_62%)]'
    case 'gold':
      return 'bg-[radial-gradient(circle_at_58%_50%,rgba(200,151,74,0.12),transparent_62%)]'
    case 'espresso':
    default:
      return 'bg-[radial-gradient(circle_at_58%_50%,rgba(41,35,31,0.05),transparent_62%)]'
  }
})

const { init, scrollToScene, destroy } = useRunwayAnimation({
  stageRef,
  sceneCount: runwayScenes.length,
  onSceneChange: (index) => {
    activeIndex.value = index
  },
  onProgressChange: (progress) => {
    scrollProgress.value = progress
  },
})

const handleSelectScene = (index: number) => {
  const clamped = Math.max(0, Math.min(runwayScenes.length - 1, index))
  activeIndex.value = clamped
  scrollProgress.value = clamped / Math.max(1, runwayScenes.length - 1)
  scrollToScene(clamped)
}

const stepScene = (delta: number) => {
  const next = (activeIndex.value + delta + runwayScenes.length) % runwayScenes.length
  handleSelectScene(next)
}

const onTouchStart = (event: TouchEvent) => {
  const touch = event.changedTouches[0]
  if (!touch) return
  touchStartX.value = touch.clientX
  touchStartY.value = touch.clientY
}

const onTouchEnd = (event: TouchEvent) => {
  const touch = event.changedTouches[0]
  if (!touch || touchStartX.value === null || touchStartY.value === null) return

  const deltaX = touch.clientX - touchStartX.value
  const deltaY = touch.clientY - touchStartY.value

  touchStartX.value = null
  touchStartY.value = null

  if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
    if (deltaX < 0) {
      stepScene(1)
    } else {
      stepScene(-1)
    }
  }
}

onMounted(() => {
  nextTick(() => {
    init()
  })
})

onBeforeUnmount(() => {
  destroy()
})
</script>

<template>
  <section
    id="fashion-runway"
    class="relative border-t border-espresso/10 bg-ivory"
    aria-label="Cinematic Ethiopian Fashion Runway"
  >
    <!-- Desktop Scroll-Driven Perspective Depth Promenade (Full-Height Stage) -->
    <div
      v-if="!prefersReducedMotion"
      ref="stageRef"
      class="relative hidden h-[100dvh] w-full overflow-hidden lg:grid lg:grid-cols-12"
    >
      <!-- Left 9 Columns: Full-Height Perspective Promenade Canvas -->
      <div class="relative col-span-9 h-full overflow-hidden">
        <!-- Ambient Scene Radial Glow -->
        <div
          class="pointer-events-none absolute inset-0 transition-all duration-700"
          :class="ambientGlowClass"
          aria-hidden="true"
        />

        <!-- Top-Left Editorial Collection Header (Clear of trailing smaller looks) -->
        <header class="pointer-events-none absolute top-22 left-8 z-20 max-w-[290px] xl:left-12 xl:max-w-[330px]">
          <p class="editorial-kicker text-gold-dark">
            Scroll Runway Promenade
          </p>
          <h2 class="mt-1.5 font-display text-2xl tracking-wide text-espresso uppercase xl:text-3xl">
            {{ activeScene.collectionName }}
          </h2>
          <p class="mt-1.5 text-xs leading-relaxed text-espresso-muted">
            Handspun Ethiopian cotton and luminous tibeb artistry stepping forward across five
            silhouettes.
          </p>
        </header>

        <!-- Full-Height Stage: Large Foreground & Perspective Depth Models -->
        <div class="absolute inset-x-0 top-16 bottom-6 flex items-end justify-center">
          <!-- Perspective Runway Baseline -->
          <div
            class="pointer-events-none absolute inset-x-0 bottom-3 h-[1px] bg-gradient-to-r from-transparent via-gold/45 to-transparent"
            aria-hidden="true"
          />

          <div
            v-for="(scene, index) in runwayScenes"
            :key="scene.id"
            data-runway-model
            class="absolute bottom-2 aspect-[3/4] h-[78vh] max-h-[820px] origin-bottom cursor-pointer will-change-transform xl:h-[82vh]"
            @click="handleSelectScene(index)"
          >
            <RunwayModel
              :asset="scene.asset"
              :scene-number="scene.sceneNumber"
              :collection-name="scene.collectionName"
              :priority="index < 2"
              :active="activeIndex === index"
            />
          </div>
        </div>

        <!-- Bottom-Left Look Title, Pricing & CTAs (Sits cleanly below elevated left looks) -->
        <div class="absolute bottom-5 left-8 z-20 max-w-[330px] rounded-xs bg-ivory/85 px-3 py-2 backdrop-blur-xs xl:left-12">
          <RunwayProductInfo
            :scene="activeScene"
            :total-scenes="runwayScenes.length"
            compact
          />
        </div>

        <!-- Bottom-Right Progress Scrub Controls -->
        <div class="absolute right-8 bottom-6 z-20">
          <RunwayProgressIndicator
            :scenes="runwayScenes"
            :active-index="activeIndex"
            :progress="scrollProgress"
            @select-scene="handleSelectScene"
          />
        </div>
      </div>

      <!-- Right 3 Columns: Shop-the-Look Synced Sidebar -->
      <div class="col-span-3 h-full">
        <RunwayLookSidebar
          :product-slugs="activeScene.relatedProductSlugs"
          :look-label="activeScene.lookLabel"
          @quick-view="quickViewProduct = $event"
        />
      </div>
    </div>

    <!-- Mobile & Reduced-Motion Interactive Runway Showcase -->
    <div
      class="mx-auto max-w-[84rem] px-4 py-14 sm:px-6 sm:py-16"
      :class="prefersReducedMotion ? 'block' : 'lg:hidden'"
      @touchstart.passive="onTouchStart"
      @touchend.passive="onTouchEnd"
    >
      <div class="mb-6 flex flex-col gap-4 border-b border-espresso/12 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="editorial-kicker text-gold-dark">
            Editorial Runway
          </p>
          <h2 class="mt-2 font-display text-3xl text-espresso sm:text-4xl">
            {{ activeScene.collectionName }}
          </h2>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3">
          <div
            class="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Runway collection looks"
          >
            <button
              v-for="(scene, index) in runwayScenes"
              :key="scene.id"
              type="button"
              role="tab"
              :aria-selected="activeIndex === index"
              class="cursor-pointer border px-3 py-1.5 text-[10px] font-medium tracking-[0.18em] uppercase transition-colors"
              :class="
                activeIndex === index
                  ? 'border-burgundy bg-burgundy text-ivory'
                  : 'border-espresso/20 bg-ivory text-espresso hover:border-gold'
              "
              @click="handleSelectScene(index)"
            >
              {{ scene.sceneNumber }}
            </button>
          </div>

          <div class="flex items-center gap-1.5">
            <button
              type="button"
              class="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-espresso/20 bg-ivory text-espresso hover:border-gold"
              aria-label="Previous runway look"
              @click="stepScene(-1)"
            >
              <ChevronLeft class="h-4 w-4" />
            </button>
            <button
              type="button"
              class="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-espresso/20 bg-ivory text-espresso hover:border-gold"
              aria-label="Next runway look"
              @click="stepScene(1)"
            >
              <ChevronRight class="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Depth-Peek Stage -->
      <div class="grid items-center gap-8 md:grid-cols-12">
        <div class="relative flex h-[48vh] min-h-[340px] items-end justify-center overflow-hidden pb-2 md:col-span-6">
          <div
            v-if="runwayScenes[activeIndex + 1]"
            class="pointer-events-none absolute bottom-2 left-2 aspect-[3/4] h-[72%] opacity-60 blur-[1px] sm:left-6"
            aria-hidden="true"
          >
            <RunwayModel
              :asset="runwayScenes[activeIndex + 1]!.asset"
              :scene-number="runwayScenes[activeIndex + 1]!.sceneNumber"
              :collection-name="runwayScenes[activeIndex + 1]!.collectionName"
            />
          </div>

          <Transition
            mode="out-in"
            enter-active-class="transition duration-300 ease-out"
            enter-from-class="translate-x-4 opacity-0 scale-95"
            enter-to-class="translate-x-0 opacity-100 scale-100"
            leave-active-class="transition duration-200 ease-in"
            leave-from-class="opacity-100 scale-100"
            leave-to-class="-translate-x-4 opacity-0"
          >
            <div
              :key="activeScene.id"
              class="relative z-10 aspect-[3/4] h-[94%] max-w-[19rem] translate-x-4 sm:translate-x-6"
            >
              <RunwayModel
                :asset="activeScene.asset"
                :scene-number="activeScene.sceneNumber"
                :collection-name="activeScene.collectionName"
                :priority="activeIndex === 0"
                active
              />
            </div>
          </Transition>
        </div>

        <div class="md:col-span-6">
          <RunwayProductInfo
            :scene="activeScene"
            :total-scenes="runwayScenes.length"
          />
        </div>
      </div>

      <div class="mt-8">
        <RunwayLookSidebar
          :product-slugs="activeScene.relatedProductSlugs"
          :look-label="activeScene.lookLabel"
          @quick-view="quickViewProduct = $event"
        />
      </div>
    </div>

    <ProductsProductQuickViewModal
      :product="quickViewProduct"
      @close="quickViewProduct = null"
    />
  </section>
</template>
