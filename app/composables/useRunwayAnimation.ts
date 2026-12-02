import type { Ref } from 'vue'

interface UseRunwayAnimationOptions {
  stageRef: Ref<HTMLElement | null>
  sceneCount: number
  onSceneChange: (index: number) => void
  onProgressChange: (progress: number) => void
}

interface DepthSample {
  xPercent: number
  yPercent: number
  scale: number
  opacity: number
  scrimOpacity: number
  zIndex: number
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

const smoothstep = (t: number) => {
  const c = Math.max(0, Math.min(1, t))
  return c * c * (3 - 2 * c)
}

/**
 * Computes C1-continuous GPU-composited coordinates for each model at `offset = i - virtualIndex`.
 * Uses strictly monotonic z-index (`50 - offset * 10`) and an atmospheric ivory scrim instead of
 * dynamic CSS `filter: blur(...)` to prevent layer-promotion flicker and repaints during scroll.
 */
function sampleDepthCurve(offset: number): DepthSample {
  const zIndex = Math.max(1, Math.round(50 - offset * 10))

  if (offset < 0) {
    const past = Math.min(1, Math.abs(offset))
    const easedExit = smoothstep(past)
    return {
      xPercent: lerp(44, 155, past),
      yPercent: lerp(0, 1.5, past),
      scale: lerp(1.0, 1.08, past),
      opacity: Math.max(0, 1 - smoothstep(past / 0.65)),
      scrimOpacity: lerp(0, 0.2, easedExit),
      zIndex,
    }
  }

  if (offset <= 1) {
    return {
      xPercent: lerp(44, -24, offset),
      yPercent: lerp(0, -8, offset),
      scale: lerp(1.0, 0.7, offset),
      opacity: lerp(1.0, 0.92, offset),
      scrimOpacity: lerp(0, 0.16, offset),
      zIndex,
    }
  }

  if (offset <= 2) {
    const t = offset - 1
    return {
      xPercent: lerp(-24, -76, t),
      yPercent: lerp(-8, -17, t),
      scale: lerp(0.7, 0.48, t),
      opacity: lerp(0.92, 0.72, t),
      scrimOpacity: lerp(0.16, 0.34, t),
      zIndex,
    }
  }

  if (offset <= 3) {
    const t = offset - 2
    return {
      xPercent: lerp(-76, -112, t),
      yPercent: lerp(-17, -24, t),
      scale: lerp(0.48, 0.34, t),
      opacity: lerp(0.72, 0.4, t),
      scrimOpacity: lerp(0.34, 0.52, t),
      zIndex,
    }
  }

  const t = Math.min(1, offset - 3)
  return {
    xPercent: lerp(-112, -138, t),
    yPercent: lerp(-24, -29, t),
    scale: lerp(0.34, 0.24, t),
    opacity: lerp(0.4, 0, smoothstep(t)),
    scrimOpacity: lerp(0.52, 0.65, t),
    zIndex,
  }
}

export function useRunwayAnimation(options: UseRunwayAnimationOptions) {
  const { $gsap, $ScrollTrigger } = useNuxtApp()

  let mm: gsap.MatchMedia | null = null
  let activeTrigger: ScrollTrigger | null = null
  let isDestroyed = false
  let lastReportedScene = 0

    const applyPromenade = (
      modelEls: HTMLElement[],
      scrimEls: (HTMLElement | null)[],
      virtualIndex: number,
    ) => {
      for (let i = 0; i < modelEls.length; i++) {
        const el = modelEls[i]
        if (!el) continue
        const sample = sampleDepthCurve(i - virtualIndex)

        $gsap.set(el, {
          xPercent: sample.xPercent,
          yPercent: sample.yPercent,
          scale: sample.scale,
          opacity: sample.opacity,
          zIndex: sample.zIndex,
          force3D: true,
          pointerEvents: sample.opacity > 0.2 ? 'auto' : 'none',
        })

        const scrim = scrimEls[i]
        if (scrim) {
          $gsap.set(scrim, {
            opacity: sample.scrimOpacity,
          })
        }
      }
    }

    const init = () => {
      if (!options.stageRef.value || !$gsap || !$ScrollTrigger) return
      isDestroyed = false

      mm = $gsap.matchMedia()

      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        (context) => {
          const stage = options.stageRef.value
          if (!stage) return

          const modelEls = $gsap.utils.toArray<HTMLElement>(
            '[data-runway-model]',
            stage,
          )
          if (modelEls.length < 2) return

          const scrimEls = modelEls.map((el) =>
            el.querySelector<HTMLElement>('[data-runway-scrim]'),
          )

          const proxy = { virtualIndex: 0 }
          lastReportedScene = 0
          applyPromenade(modelEls, scrimEls, 0)

          const maxIndex = Math.max(1, options.sceneCount - 1)

          const tween = $gsap.to(proxy, {
            virtualIndex: maxIndex,
            ease: 'none',
            scrollTrigger: {
              trigger: stage,
              start: 'top top',
              end: `+=${maxIndex * 95}%`,
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                activeTrigger = self
                options.onProgressChange(self.progress)
                const nearest = Math.min(
                  maxIndex,
                  Math.max(0, Math.round(proxy.virtualIndex)),
                )
                if (nearest !== lastReportedScene) {
                  lastReportedScene = nearest
                  options.onSceneChange(nearest)
                }
              },
            },
            onUpdate: () => {
              applyPromenade(modelEls, scrimEls, proxy.virtualIndex)
            },
          })

          activeTrigger = tween.scrollTrigger ?? null

          if (typeof document !== 'undefined' && document.fonts?.ready) {
            document.fonts.ready.then(() => {
              if (!isDestroyed) {
                $ScrollTrigger.refresh()
              }
            })
          }

          return () => {
            activeTrigger = null
            context.kill()
          }
        },
      )
    }

    const scrollToScene = (index: number) => {
      const maxIndex = Math.max(1, options.sceneCount - 1)
      const clamped = Math.max(0, Math.min(maxIndex, index))
      lastReportedScene = clamped
      options.onSceneChange(clamped)

      if (activeTrigger) {
        const targetProgress = clamped / maxIndex
        const targetScroll =
          activeTrigger.start +
          (activeTrigger.end - activeTrigger.start) * targetProgress

        window.scrollTo({
          top: targetScroll,
          behavior: 'smooth',
        })
      }
    }

    const destroy = () => {
      isDestroyed = true
      activeTrigger = null
      mm?.revert()
      mm = null
    }

    return {
      init,
      scrollToScene,
      destroy,
    }
  }
