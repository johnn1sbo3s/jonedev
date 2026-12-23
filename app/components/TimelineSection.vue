<template>
  <section id="journey" class="journey-section">
    <div class="shell">
      <ChapterHeading index="01" :label="$t('journey.label')" :title="$t('journey.title')" :subtitle="$t('journey.subtitle')" />

      <div class="timeline-list">
        <TimelineItem v-for="(item, index) in experiences" :key="`${item.company}-${item.role}`" :role="item.role" :company="item.company" :date="item.date" :description="item.description" :index="index" />
      </div>

      <AcademicSection />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ExperienceTranslation } from '~/types/project'

const { tm, rt } = useI18n()

const experiences = computed(() => {
  const translated = tm('journey.experiences') as ExperienceTranslation[]
  if (!Array.isArray(translated)) return []
  return translated.map((item) => ({
    role: rt(item.role),
    company: rt(item.company),
    date: rt(item.date),
    description: rt(item.description),
  }))
})
</script>

<style scoped>
.journey-section {
  padding: clamp(96px, 11vw, 160px) 0 clamp(72px, 8vw, 120px);
  background: var(--paper);
}

.timeline-list {
  position: relative;
  padding-left: 24px;
  margin-top: clamp(48px, 6vw, 76px);
}

.timeline-list::before,
.timeline-list::after {
  content: '';
  position: absolute;
  inset: 0 auto 0 4px;
  width: 1px;
  background: var(--line-strong);
}
.timeline-list::after {
  background: var(--violet);
  transform-origin: top;
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .timeline-list {
      view-timeline: --journey block;
      view-timeline-inset: 39% 60%;
    }
    .timeline-list::after {
      animation: drawLine linear both;
      animation-timeline: --journey;
    }
  }
}
@keyframes drawLine {
  from {
    transform: scaleY(0);
  }
  to {
    transform: scaleY(1);
  }
}
</style>
