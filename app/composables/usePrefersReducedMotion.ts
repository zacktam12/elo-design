export function usePrefersReducedMotion() {
  const prefersReducedMotion = ref(false)

  onMounted(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotion.value = mediaQuery.matches

    const onChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion.value = event.matches
    }

    mediaQuery.addEventListener('change', onChange)

    onBeforeUnmount(() => {
      mediaQuery.removeEventListener('change', onChange)
    })
  })

  return {
    prefersReducedMotion,
  }
}
