<template>
  <div class="archive-page">
    <a class="skip-link" href="#main">{{ $t('nav.skip') }}</a>

    <NavigationMenu active-nav-item="archive" force-dark />

    <main id="main" class="archive-main">
      <section class="archive-head">
        <div class="shell">
          <p class="eyebrow is-dark" data-reveal="up">{{ $t('portfolio.label') }}</p>

          <div class="archive-title-wrap" data-reveal="mask">
            <h1 class="archive-title">{{ $t('portfolio.title') }}</h1>
          </div>

          <div class="archive-intro">
            <p class="archive-subtitle" data-reveal="up" style="--reveal-delay: 120">
              {{ $t('portfolio.subtitle') }}
            </p>

            <span class="archive-count mono" data-reveal="up" style="--reveal-delay: 180"> {{ projects.length }} {{ $t('portfolio.countLabel') }} </span>
          </div>
        </div>
      </section>

      <section class="archive-list-section" aria-label="Project archive">
        <div class="shell">
          <p class="archive-hint mono">{{ $t('portfolio.hint') }}</p>

          <div class="archive-list" @pointermove="handlePointerMove" @pointerleave="hidePreview">
            <ProjectIndexRow v-for="(project, index) in projects" :key="project.name" :project="project" :index="index" @preview="showPreview" @clear="hidePreview" />
          </div>
        </div>

        <div ref="previewElement" class="pointer-preview" :class="{ 'is-visible': previewVisible }" aria-hidden="true">
          <img v-if="previewProject" :src="previewProject.image" alt="" >
        </div>
      </section>

      <SiteFooter tone="dark" />
    </main>
  </div>
</template>

<script setup lang="ts">
import type { WorkProject } from '~/types/project'

useScrollAnimation()

const { t } = useI18n()
const { projects } = useProjects()
const { isReducedMotion } = useReducedMotion()

const previewElement = ref<HTMLElement | null>(null)
const previewProject = ref<WorkProject | null>(null)
const previewVisible = ref(false)
let frame = 0
let canPreview = false
let pointerX = 0
let pointerY = 0
let currentX = 0
let currentY = 0

function animatePreview() {
  frame = 0
  currentX += (pointerX - currentX) * 0.16
  currentY += (pointerY - currentY) * 0.16

  if (previewElement.value) {
    previewElement.value.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
  }

  if (previewVisible.value) {
    frame = requestAnimationFrame(animatePreview)
  }
}

function handlePointerMove(event: PointerEvent) {
  pointerX = event.clientX
  pointerY = event.clientY
}

function startPreviewLoop() {
  if (frame) return
  frame = requestAnimationFrame(animatePreview)
}

function stopPreviewLoop() {
  if (!frame) return
  cancelAnimationFrame(frame)
  frame = 0
}

function showPreview(project: WorkProject) {
  if (!canPreview) return
  previewProject.value = project
  previewVisible.value = true
  startPreviewLoop()
}

function hidePreview() {
  previewVisible.value = false
  stopPreviewLoop()
}

onMounted(() => {
  canPreview = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !isReducedMotion.value
  pointerX = window.innerWidth / 2
  pointerY = window.innerHeight / 2
  currentX = pointerX
  currentY = pointerY
})

onUnmounted(() => {
  stopPreviewLoop()
})

watch(isReducedMotion, (isReduced) => {
  canPreview = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !isReduced
  if (!canPreview) hidePreview()
})

useHead(() => ({
  title: `${t('portfolio.title')} — João Paulo Castro`,
  meta: [
    { name: 'description', content: t('portfolio.subtitle') },
    { property: 'og:title', content: `${t('portfolio.title')} — João Paulo Castro` },
    { property: 'og:description', content: t('portfolio.subtitle') },
  ],
}))
</script>

<style scoped>
.archive-page {
  min-height: 100svh;
  background: var(--night);
  color: var(--night-text);
}

.archive-main {
  overflow: hidden;
}

.archive-head {
  padding-top: calc(var(--header-height) + clamp(64px, 9vw, 120px));
  padding-bottom: clamp(48px, 6vw, 80px);
}

.archive-title {
  max-width: 12ch;
  font-family: var(--font-display);
  font-size: clamp(62px, 12vw, 168px);
  font-weight: 700;
  line-height: 0.86;
  letter-spacing: -0.06em;
  color: var(--night-text);
}

.archive-intro {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-top: clamp(30px, 4vw, 52px);
  padding-top: 24px;
  border-top: 1px solid var(--night-line);
}

.archive-subtitle {
  max-width: 52ch;
  font-size: 17px;
  line-height: 1.6;
  color: var(--night-muted);
}

.archive-count {
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--night-muted);
}

.archive-list-section {
  padding-bottom: clamp(80px, 10vw, 140px);
}

.archive-hint {
  margin-bottom: 16px;
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--night-muted);
}

.archive-list {
  display: flex;
  flex-direction: column;
}

.pointer-preview {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 30;
  width: 300px;
  height: 190px;
  margin-top: -72px;
  margin-left: -118px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 220ms ease;
}

.pointer-preview.is-visible {
  opacity: 1;
}

.pointer-preview img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: drop-shadow(0 26px 40px rgba(0, 0, 0, 0.55));
  transform: rotate(-2deg);
}

@media (hover: none), (max-width: 767px) {
  .pointer-preview {
    display: none;
  }
}

@media (max-width: 1023px) {
  .archive-title {
    max-width: 10ch;
  }
}
</style>
