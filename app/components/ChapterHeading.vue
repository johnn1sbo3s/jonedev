<template>
  <div class="chapter-heading" :class="tone === 'dark' ? 'is-dark' : ''">
    <p class="chapter-kicker" data-reveal="up">
      <span class="chapter-index">{{ index }}</span>

      <span class="chapter-rule" />

      <span class="mono">{{ label }}</span>
    </p>

    <div class="chapter-title-wrap" data-reveal="words" style="--reveal-delay: 80">
      <h2 class="chapter-title"><MotionWords :text="title" /></h2>
    </div>

    <p v-if="subtitle" class="chapter-subtitle" data-reveal="up" style="--reveal-delay: 180">
      {{ subtitle }}
    </p>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    index: string
    label: string
    title: string
    subtitle?: string
    tone?: 'light' | 'dark'
  }>(),
  {
    subtitle: '',
    tone: 'light',
  },
)
</script>

<style scoped>
.chapter-heading {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.chapter-kicker {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--muted);
}

.chapter-index {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--violet);
}

.chapter-heading.is-dark .chapter-kicker {
  color: var(--night-muted);
}

.chapter-heading.is-dark .chapter-index {
  color: var(--night-violet);
}

.chapter-rule {
  width: 44px;
  height: 1px;
  background: currentColor;
  opacity: 0.45;
}

.chapter-title {
  max-width: 17ch;
  text-wrap: balance;
  font-family: var(--font-display);
  font-size: clamp(38px, 5.4vw, 78px);
  font-weight: 650;
  line-height: 0.98;
  letter-spacing: -0.045em;
  color: var(--ink);
}

.chapter-heading.is-dark .chapter-title {
  color: var(--night-text);
}

.chapter-subtitle {
  max-width: 54ch;
  font-size: 17px;
  line-height: 1.6;
  color: var(--muted);
}

.chapter-heading.is-dark .chapter-subtitle {
  color: var(--night-muted);
}
</style>
