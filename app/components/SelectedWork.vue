<template>
  <section id="work" class="selected-work">
    <div class="shell work-head">
      <ChapterHeading index="02" tone="dark" :label="$t('work.label')" :title="$t('work.title')" :subtitle="$t('work.subtitle')" />

      <NuxtLink :to="localePath('/portfolio')" class="archive-link" data-reveal="up">
        {{ $t('work.viewAll') }}

        <Icon name="lucide:arrow-right" :size="16" />
      </NuxtLink>
    </div>

    <div ref="stageElement" class="work-stage" :class="{ 'is-interactive': isInteractive }" :style="isInteractive ? { height: `${projects.length * 100}svh` } : undefined">
      <div class="work-sticky">
        <ProjectCard v-for="(project, index) in projects" :key="project.name" :project="project" :active="activeIndex === index" :interactive="isInteractive" :scene-progress="activeIndex === index ? sceneProgress : 0" />

        <div v-if="isInteractive" class="work-rail" aria-hidden="true">
          <span class="rail-count mono">
            <span class="counter">
              <span :style="{ transform: 'translateY(-' + activeIndex * 1.5 + 'em)' }">
                <span v-for="number in projects.length" :key="number">{{ String(number).padStart(2, '0') }}</span>
              </span>
            </span>
            / {{ String(projects.length).padStart(2, '0') }}</span
          >

          <span class="rail-track">
            <span class="rail-fill" :style="{ transform: `scaleY(${progress})` }" />
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { WorkProject } from '~/types/project'

const props = withDefaults(
  defineProps<{
    projects?: WorkProject[]
  }>(),
  {
    projects: () => [],
  },
)

const localePath = useLocalePath()
const { isReducedMotion } = useReducedMotion()

const stageElement = ref<HTMLElement | null>(null)
const activeIndex = ref(0)
const progress = ref(0)
const sceneProgress = ref(0)
const isInteractive = ref(false)
let frame = 0

function updateProgress() {
  const element = stageElement.value
  const count = props.projects.length
  if (!element || !isInteractive.value || !count) return
  const rect = element.getBoundingClientRect()
  const distance = element.offsetHeight - window.innerHeight
  const scrolled = Math.min(Math.max(-rect.top, 0), distance)
  const ratio = distance > 0 ? scrolled / distance : 0
  progress.value = Math.min(Math.max(ratio, 0), 1)
  const scaled = progress.value * count
  const index = Math.min(Math.floor(scaled), count - 1)
  activeIndex.value = index
  sceneProgress.value = Math.min(Math.max(scaled - index, 0), 1)
}

function updateMode() {
  const isCompact = window.matchMedia('(max-width: 1023px), (max-height: 739px)').matches
  isInteractive.value = !isCompact && !isReducedMotion.value

  if (!isInteractive.value) {
    progress.value = 0
    activeIndex.value = 0
    sceneProgress.value = 0
  }

  nextTick(updateProgress)
}

function handleScroll() {
  if (frame) return

  frame = requestAnimationFrame(() => {
    updateProgress()
    frame = 0
  })
}

onMounted(() => {
  updateMode()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', updateMode)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', updateMode)
  if (frame) cancelAnimationFrame(frame)
})

watch(isReducedMotion, updateMode)
</script>

<style scoped>
.selected-work {
  position: relative;
  background: var(--night);
  color: var(--night-text);
  border-top: 1px solid var(--night-line);
}

.work-head {
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding-top: clamp(104px, 12vw, 168px);
  padding-bottom: clamp(56px, 7vw, 96px);
}

.archive-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  align-self: flex-start;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--night-line);
  font-family: var(--font-body);
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--night-text);
  transition:
    color 220ms ease,
    border-color 220ms ease;
}

.archive-link:hover {
  color: var(--night-violet);
  border-color: var(--night-violet);
}

.work-stage {
  position: relative;
}

.work-sticky {
  position: relative;
}

.work-stage.is-interactive .work-sticky {
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  height: 100svh;
  overflow: hidden;
}

.work-stage.is-interactive {
  padding-bottom: 0;
}

.work-stage:not(.is-interactive) {
  padding-bottom: clamp(48px, 8vw, 96px);
}

.work-rail {
  position: absolute;
  top: 50%;
  right: clamp(16px, 3vw, 44px);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  transform: translateY(-50%);
  color: var(--night-muted);
}

.rail-count {
  font-size: 12px;
  color: var(--night-violet);
}

.rail-track {
  position: relative;
  display: block;
  width: 2px;
  height: 34vh;
  background: var(--night-line);
  overflow: hidden;
}

.rail-fill {
  position: absolute;
  inset: 0;
  background: var(--night-violet);
  transform-origin: top;
}

@media (max-width: 1023px) {
  .work-rail {
    display: none;
  }
}

.rail-count {
  display: flex;
  gap: 4px;
  line-height: 1.5;
}
.counter {
  height: 1.5em;
  overflow: hidden;
}
.counter span {
  display: block;
  transition: transform 520ms var(--ease-soft);
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .selected-work {
      animation: expandNight linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 62%;
    }
  }
}
@keyframes expandNight {
  from {
    clip-path: inset(0 9% 0 round 60px);
  }
  to {
    clip-path: inset(0 0 0 round 0);
  }
}
</style>
