<template>
  <div class="language-switcher" role="group" :aria-label="$t('nav.languageLabel')">
    <button v-for="item in availableLocales" :key="item.code" class="language-button" :class="{ 'is-active': locale === item.code }" :aria-pressed="locale === item.code" @click="switchLocale(item.code)">
      {{ item.code.toUpperCase() }}
    </button>
  </div>
</template>

<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()

const availableLocales = computed(() => {
  return (locales.value as Array<{ code: string; name: string }>).filter((item) => typeof item === 'object')
})

function switchLocale(code: string) {
  if (locale.value === code) return
  const change = () => setLocale(code as 'en' | 'pt' | 'es')
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.startViewTransition(change)
  } else {
    change()
  }
}
</script>

<style scoped>
.language-switcher {
  display: flex;
  align-items: center;
  gap: 2px;
}

.language-button {
  position: relative;
  padding: 6px 7px;
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--header-muted, var(--muted));
  transition: color 200ms ease;
}

.language-button:hover {
  color: var(--header-ink, var(--ink));
}

.language-button.is-active {
  color: var(--lang-active, var(--violet));
}

.language-button.is-active::after {
  content: '';
  position: absolute;
  right: 7px;
  bottom: 2px;
  left: 7px;
  height: 1px;
  background: currentColor;
}
</style>
