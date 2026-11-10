<template>
  <a ref="buttonElement" class="simple-button" :class="[`is-${variant}`, { 'is-inverse': inverse }]" :href="link" :target="linkTarget" :rel="linkRel" :download="download || undefined" @pointermove="handlePointerMove" @pointerleave="resetPosition">
    <span class="button-label">
      <slot name="icon" />

      {{ title }}
    </span>

    <Icon v-if="arrow" class="button-arrow" :name="arrow" :size="16" />
  </a>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    link: string
    title: string
    variant?: 'primary' | 'ghost'
    inverse?: boolean
    download?: boolean
    arrow?: string
  }>(),
  {
    variant: 'primary',
    inverse: false,
    download: false,
    arrow: '',
  },
)

const buttonElement = ref<HTMLAnchorElement | null>(null)

const isExternal = computed(() => /^https?:\/\//.test(props.link))
const linkTarget = computed(() => (props.download ? undefined : isExternal.value ? '_blank' : undefined))
const linkRel = computed(() => (isExternal.value && !props.download ? 'noopener noreferrer' : undefined))

function handlePointerMove(event: PointerEvent) {
  const element = buttonElement.value
  if (!element) return
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rect = element.getBoundingClientRect()
  const offsetX = (event.clientX - rect.left - rect.width / 2) * 0.14
  const offsetY = (event.clientY - rect.top - rect.height / 2) * 0.2
  element.style.transform = `translate(${offsetX}px, ${offsetY}px)`
}

function resetPosition() {
  if (!buttonElement.value) return
  buttonElement.value.style.transform = ''
}
</script>

<style scoped>
.simple-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 15px 26px;
  border: 1px solid var(--ink);
  border-radius: 999px;
  font-family: var(--font-body);
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  white-space: nowrap;
  transition:
    transform 260ms var(--ease-out),
    background-color 260ms ease,
    color 260ms ease,
    border-color 260ms ease;
}

.simple-button:hover {
  transform: translateY(-2px);
}

.simple-button:active {
  transform: scale(0.97);
}

.is-primary {
  background: var(--ink);
  color: var(--paper);
}

.is-primary:hover {
  background: var(--violet);
  border-color: var(--violet);
}

.is-ghost {
  background: transparent;
  border-color: color-mix(in srgb, var(--ink) 30%, transparent);
  color: var(--ink);
}

.is-ghost:hover {
  border-color: var(--violet);
  color: var(--violet);
}

.is-inverse {
  border-color: color-mix(in srgb, var(--night-text) 32%, transparent);
  color: var(--night-text);
}

.is-inverse.is-primary {
  background: var(--night-text);
  border-color: var(--night-text);
  color: var(--night);
}

.is-inverse.is-primary:hover {
  background: var(--night-violet);
  border-color: var(--night-violet);
  color: var(--night);
}

.is-inverse.is-ghost:hover {
  border-color: var(--night-violet);
  color: var(--night-violet);
}

.button-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.button-arrow {
  transition: transform 260ms var(--ease-out);
}

.simple-button:hover .button-arrow {
  transform: translate(2px, -2px);
}

@media (prefers-reduced-motion: reduce) {
  .simple-button,
  .button-arrow {
    transition: none;
  }
}
</style>
