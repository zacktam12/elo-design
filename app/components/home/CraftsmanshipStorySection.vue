<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { craftsmanshipSteps } from '~/data/homepageData'

const { $gsap } = useNuxtApp()
const sectionRef = ref<HTMLElement | null>(null)
const activeStepIndex = ref(0)
let gsapCtx: gsap.Context | null = null

const activeStep = computed(
  () => craftsmanshipSteps[activeStepIndex.value] ?? craftsmanshipSteps[0]!,
)

onMounted(() => {
  if (!sectionRef.value || !$gsap) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  gsapCtx = $gsap.context(() => {
    $gsap.from('[data-craft-reveal]', {
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 76%',
        once: true,
      },
    })

    $gsap.to('[data-craft-parallax]', {
      yPercent: -6,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
      },
    })
  }, sectionRef.value)
})

onBeforeUnmount(() => {
  gsapCtx?.revert()
  gsapCtx = null
})
</script>

<template>
  <section
    ref="sectionRef"
    class="border-t border-espresso/10 bg-cream/60 py-20 lg:py-28"
    aria-labelledby="craftsmanship-heading"
  >
    <div class="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-10">
      <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <!-- Left: Tactile Editorial Photography with Subtle Parallax -->
        <div class="relative lg:col-span-6" data-craft-reveal>
          <div class="relative aspect-[4/5] overflow-hidden border border-espresso/12 bg-cream">
            <Transition
              mode="out-in"
              enter-active-class="transition duration-350 ease-out"
              enter-from-class="opacity-0 scale-[1.03]"
              enter-to-class="opacity-100 scale-100"
              leave-active-class="transition duration-200 ease-in"
              leave-from-class="opacity-100"
              leave-to-class="opacity-0"
            >
              <NuxtImg
                :key="activeStep.id"
                data-craft-parallax
                :src="activeStep.image"
                :alt="activeStep.imageAlt"
                width="820"
                height="1025"
                loading="lazy"
                sizes="(max-width: 1023px) 94vw, 45vw"
                class="h-[112%] w-full scale-105 object-cover"
                :class="activeStep.objectPosition || 'object-center'"
              />
            </Transition>

            <div
              class="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div class="absolute inset-x-6 bottom-6 text-ivory">
              <p class="text-[10px] tracking-[0.24em] text-gold uppercase">
                Craft Study {{ activeStep.number }}
              </p>
              <p class="mt-1 font-display text-2xl">
                {{ activeStep.detailNote }}
              </p>
            </div>
          </div>
        </div>

        <!-- Right: Craftsmanship Storytelling Accordion/Selector -->
        <div class="lg:col-span-6" data-craft-reveal>
          <p class="editorial-kicker text-gold-dark">
            Heritage &amp; Craftsmanship
          </p>
          <h2
            id="craftsmanship-heading"
            class="mt-3 font-display text-4xl leading-[1.06] font-normal text-espresso sm:text-5xl"
          >
            Every Thread Carries Intention.
          </h2>
          <p class="mt-5 text-base leading-relaxed text-espresso-muted">
            Our garments celebrate the tactile honesty of handspun Ethiopian cotton and the
            disciplined symmetry of tibeb border weaving—finished for modern poise.
          </p>

          <div class="mt-9 divide-y divide-espresso/12 border-y border-espresso/12">
            <button
              v-for="(step, index) in craftsmanshipSteps"
              :key="step.id"
              type="button"
              class="group w-full cursor-pointer py-5 text-left transition-colors"
              :aria-expanded="activeStepIndex === index"
              @click="activeStepIndex = index"
            >
              <div class="flex items-baseline justify-between gap-4">
                <div class="flex items-baseline gap-4">
                  <span
                    class="text-[11px] font-medium tracking-[0.2em]"
                    :class="activeStepIndex === index ? 'text-burgundy' : 'text-gold-dark'"
                  >
                    {{ step.number }}
                  </span>
                  <h3 class="font-display text-2xl text-espresso transition-colors group-hover:text-burgundy">
                    {{ step.title }}
                  </h3>
                </div>
                <span class="text-[10px] tracking-[0.2em] text-espresso-muted uppercase">
                  {{ step.subtitle }}
                </span>
              </div>

              <p
                v-if="activeStepIndex === index"
                class="mt-3 pl-9 text-sm leading-relaxed text-espresso-muted"
              >
                {{ step.description }}
              </p>
            </button>
          </div>

          <div class="mt-8">
            <UiLuxuryButton to="/about" variant="outline" size="md">
              <span>Explore Our Craft</span>
              <ArrowRight class="h-3.5 w-3.5" />
            </UiLuxuryButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
