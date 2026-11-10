<template>
  <div class="home-page">
    <a class="skip-link" href="#main">{{ $t('nav.skip') }}</a>

    <NavigationMenu active-nav-item="home" />

    <main id="main">
      <section class="hero">
        <div class="shell hero-grid">
          <HeroLeftContent />

          <HeroIllustration />
        </div>

        <div class="shell hero-marquee">
          <MarqueeStrip :items="marqueeItems" />
        </div>
      </section>

      <TimelineSection />

      <SelectedWork :projects="featuredProjects" />

      <SiteFooter />
    </main>
  </div>
</template>

<script setup lang="ts">
useScrollAnimation()

const { t, tm, rt } = useI18n()
const { featuredProjects } = useProjects()

const marqueeItems = computed(() => {
  const translated = tm('marquee')
  if (!Array.isArray(translated)) return []
  return translated.map((item) => rt(item))
})

useHead(() => ({
  title: `João Paulo Castro — ${t('hero.title')}`,
  meta: [
    { name: 'description', content: t('hero.description') },
    { property: 'og:title', content: `João Paulo Castro — ${t('hero.title')}` },
    { property: 'og:description', content: t('hero.description') },
  ],
}))
</script>

<style scoped>
.hero {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100svh;
  padding-top: calc(var(--header-height) + clamp(32px, 5vw, 64px));
  background: var(--paper);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 600px;
  align-items: center;
  gap: clamp(24px, 4vw, 56px);
  flex: 1;
  padding-bottom: clamp(40px, 5vw, 72px);
}

.hero-marquee {
  padding-bottom: 0;
}

@media (max-width: 1359px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 1023px) {
  .hero {
    min-height: auto;
    padding-top: calc(var(--header-height) + 48px);
  }

  .hero-grid {
    padding-bottom: 48px;
  }
}
</style>
