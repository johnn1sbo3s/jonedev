export function useCanPreview() {
  const { isReducedMotion } = useReducedMotion()
  const hasFineHover = ref(false)
  let mediaQuery: MediaQueryList | null = null

  function handleChange(event: MediaQueryListEvent) {
    hasFineHover.value = event.matches
  }

  onMounted(() => {
    mediaQuery = window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)')
    hasFineHover.value = mediaQuery.matches
    mediaQuery.addEventListener('change', handleChange)
  })

  onUnmounted(() => {
    mediaQuery?.removeEventListener('change', handleChange)
  })

  const canPreview = computed(() => hasFineHover.value && !isReducedMotion.value)

  return { canPreview }
}
