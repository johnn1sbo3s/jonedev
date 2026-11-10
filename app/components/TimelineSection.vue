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
  margin-top: clamp(48px, 6vw, 76px);
}
</style>
