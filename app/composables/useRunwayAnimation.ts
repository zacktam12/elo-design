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
  blur: number
  zIndex: number
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/**
 * Computes perspective promenade coordinates for large full-height models (`78vh–82vh`).
 * Trailing models scale down and lift gently along the horizon perspective line so they
 * sit cleanly in the middle band between the top-left title and bottom-left Look readout.
 */
function sampleDepthCurve(offset: number): DepthSample {
  if (offset < 0) {
    const past = Math.min(1, Math.abs(offset))
    return {
      xPercent: lerp(46, 155, past),
      yPercent: lerp(0, 2, past),
      scale: lerp(1.0, 1.08, past),
      opacity: Math.max(0, 1 - past / 0.62),
      blur: past * 2.5,
      zIndex: 60,
    }
  }

  if (offset <= 1) {
    return {
      xPercent: lerp(46, -24, offset),
      yPercent: lerp(0, -8, offset),
      scale: lerp(1.0, 0.7, offset),
      opacity: lerp(1.0, 0.9, offset),
      blur: lerp(0, 0.5, offset),
      zIndex: Math.round(lerp(50, 40, offset)),
    }
  }

  if (offset <= 2) {
    const t = offset - 1
    return {
      xPercent: lerp(-24, -76, t),
      yPercent: lerp(-8, -17, t),
      scale: lerp(0.7, 0.48, t),
      opacity: lerp(0.9, 0.68, t),
      blur: lerp(0.5, 1.4, t),
      zIndex: Math.round(lerp(40, 30, t)),
    }
  }

  if (offset <= 3) {
    const t = offset - 2
    return {
      xPercent: lerp(-76, -112, t),
      yPercent: lerp(-17, -24, t),
      scale: lerp(0.48, 0.34, t),
      opacity: lerp(0.68, 0.36, t),
      blur: lerp(1.4, 2.4, t),
      zIndex: Math.round(lerp(30, 20, t)),
    }
  }

  const t = Math.min(1, offset - 3)
  return {
    xPercent: lerp(-112, -138, t),
    yPercent: lerp(-24, -29, t),
    scale: lerp(0.34, 0.24, t),
    opacity: lerp(0.36, 0, t),
    blur: lerp(2.4, 3.5, t),
    zIndex: 10,
  }
}

export function useRunwayAnimation(options: UseRunwayAnimationOptions) {
  const { $gsap, $ScrollTrigger } = useNuxtApp()

  let mm: gsap.MatchMedia | null = null
  let activeTrigger: ScrollTrigger | null = null
  let isDestroyed = false

  const applyPromenade = (modelEls: HTMLElement[], virtualIndex: number) => {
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
        filter: sample.blur > 0.15 ? `blur(${sample.blur.toFixed(2)}px)` : 'blur(0px)',
        pointerEvents: sample.opacity > 0.25 ? 'auto' : 'none',
      })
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

        const proxy = { virtualIndex: 0 }
        applyPromenade(modelEls, 0)

        const maxIndex = Math.max(1, options.sceneCount - 1)

        const tween = $gsap.to(proxy, {
          virtualIndex: maxIndex,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: `+=${maxIndex * 95}%`,
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              activeTrigger = self
              options.onProgressChange(self.progress)
              const nearest = Math.min(
                maxIndex,
                Math.max(0, Math.round(proxy.virtualIndex)),
              )
              options.onSceneChange(nearest)
            },
          },
          onUpdate: () => {
            applyPromenade(modelEls, proxy.virtualIndex)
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
