<template>
  <div class="education" data-reveal="up">
    <p class="education-label mono">{{ $t('education.label') }}</p>

    <div class="education-list">
      <div v-for="item in items" :key="`${item.company}-${item.title}`" class="education-row">
        <span class="education-date mono">{{ item.date }}</span>

        <span class="education-title">{{ item.title }}</span>

        <span class="education-company">{{ item.company }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { EducationTranslation } from '~/types/project'

const { tm, rt } = useI18n()

const items = computed(() => {
  const translated = tm('education.items') as EducationTranslation[]
  if (!Array.isArray(translated)) return []
  return translated.map((item) => ({
    title: rt(item.title),
    company: rt(item.company),
    date: rt(item.date),
  }))
})
</script>

<style scoped>
.education {
  margin-top: clamp(56px, 7vw, 88px);
  padding-top: 30px;
  border-top: 1px solid var(--line);
}

.education-label {
  display: block;
  margin-bottom: 22px;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--muted);
}

.education-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.education-row {
  display: grid;
  grid-template-columns: 82px minmax(0, 1.4fr) minmax(0, 1fr);
  gap: 24px;
  padding: 12px 0;
  border-bottom: 1px solid color-mix(in srgb, var(--line) 60%, transparent);
  font-size: 14px;
}

.education-row:last-child {
  border-bottom: 0;
}

.education-date {
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--muted);
}

.education-title {
  font-weight: 600;
  color: var(--ink-soft);
}

.education-company {
  color: var(--muted);
}

@media (max-width: 767px) {
  .education-row {
    grid-template-columns: 52px minmax(0, 1fr);
    gap: 14px;
  }

  .education-company {
    grid-column: 2;
    font-size: 13px;
  }
}
</style>
