<template>
  <div class="marquee" :class="tone === 'dark' ? 'is-dark' : ''" aria-hidden="true">
    <div ref="track" class="marquee-track">
      <div v-for="group in 2" :key="group" class="marquee-group">
        <span v-for="item in items" :key="`${group}-${item}`" class="marquee-item">
          {{ item }}

          <span class="marquee-star">✳</span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    items: string[]
    tone?: 'light' | 'dark'
  }>(),
  {
    tone: 'light',
  },
)
const track = ref<HTMLElement>()
let last = 0
let timer: ReturnType<typeof setTimeout>

function respond() {
  const delta = scrollY - last
  last = scrollY
  const animation = track.value?.getAnimations()[0]
  if (!animation || !delta) return
  animation.updatePlaybackRate(Math.sign(delta) * Math.min(5, 1 + Math.abs(delta) / 12))
  clearTimeout(timer)
  timer = setTimeout(() => animation.updatePlaybackRate(1), 180)
}

onMounted(() => {
  last = scrollY
  window.addEventListener('scroll', respond, { passive: true })
})
onUnmounted(() => {
  clearTimeout(timer)
  window.removeEventListener('scroll', respond)
})
</script>

<style scoped>
.marquee {
  overflow: hidden;
  border-block: 1px solid var(--line);
}

.marquee.is-dark {
  border-color: var(--night-line);
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marqueeMove 46s linear infinite;
}

.marquee:hover .marquee-track {
  animation-play-state: paused;
}

.marquee-group {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.marquee-item {
  display: inline-flex;
  align-items: center;
  gap: 26px;
  padding: 17px 26px 18px;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.015em;
  white-space: nowrap;
  color: var(--ink);
}

.marquee.is-dark .marquee-item {
  color: var(--night-text);
}

.marquee-star {
  font-size: 14px;
  color: var(--violet);
}

.marquee.is-dark .marquee-star {
  color: var(--night-violet);
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track {
    animation: none;
  }
}

@media (max-width: 640px) {
  .marquee-item {
    gap: 18px;
    padding: 14px 18px 15px;
    font-size: 16px;
  }
}
</style>
