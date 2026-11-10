export function useReducedMotion() {
  const isReducedMotion = ref(false)
  let mediaQuery: MediaQueryList | null = null

  function handleChange(event: MediaQueryListEvent) {
    isReducedMotion.value = event.matches
  }

  onMounted(() => {
    mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    isReducedMotion.value = mediaQuery.matches
    mediaQuery.addEventListener('change', handleChange)
  })

  onUnmounted(() => {
    mediaQuery?.removeEventListener('change', handleChange)
  })

  return { isReducedMotion }
}
