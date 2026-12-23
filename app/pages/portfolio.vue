<template>
  <div class="archive-page">
    <a class="skip-link" href="#main">{{ $t('nav.skip') }}</a>

    <NavigationMenu active-nav-item="archive" force-dark />

    <main id="main" class="archive-main">
      <section class="archive-head">
        <div class="shell">
          <p class="eyebrow is-dark" data-reveal="up">{{ $t('portfolio.label') }}</p>

          <div class="archive-title-wrap" data-reveal="words">
            <h1 class="archive-title"><MotionWords :text="$t('portfolio.title')" /></h1>
          </div>

          <div class="archive-intro">
            <p class="archive-subtitle" data-reveal="up" style="--reveal-delay: 120">
              {{ $t('portfolio.subtitle') }}
            </p>

            <span class="archive-count mono" data-reveal="up" style="--reveal-delay: 180"> {{ projects.length }} {{ $t('portfolio.countLabel') }} </span>
          </div>
        </div>
      </section>

      <section class="archive-list-section" :aria-label="$t('portfolio.archiveLabel')">
        <div class="shell">
          <p v-if="canPreview" class="archive-hint mono">{{ $t('portfolio.hint') }}</p>

          <div class="archive-list" @pointermove="handlePointerMove" @pointerleave="hidePreview">
            <ProjectIndexRow v-for="(project, index) in projects" :key="project.name" :project="project" :index="index" @preview="showPreview" @clear="hidePreview" />
          </div>
        </div>

        <div ref="previewElement" class="pointer-preview" :class="{ 'is-visible': previewVisible }" aria-hidden="true">
          <Transition name="swap">
            <img v-if="previewProject" :key="previewProject.image" :src="previewProject.image" alt="" >
          </Transition>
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
const { canPreview } = useCanPreview()

const previewElement = ref<HTMLElement | null>(null)
const previewProject = ref<WorkProject | null>(null)
const previewVisible = ref(false)
let frame = 0
let pointerX = 0
let pointerY = 0
let currentX = 0
let currentY = 0

let vx = 0
let vy = 0

function animatePreview() {
  frame = 0
  vx = (vx + (pointerX - currentX) * 0.14) * 0.64
  vy = (vy + (pointerY - currentY) * 0.14) * 0.64
  currentX += vx
  currentY += vy
  const tilt = Math.max(-9, Math.min(9, vx * 0.34 + vy * 0.12))

  if (previewElement.value) {
    previewElement.value.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(${tilt}deg)`
  }

  if (previewVisible.value && Math.hypot(vx, vy, pointerX - currentX, pointerY - currentY) > 0.1) {
    frame = requestAnimationFrame(animatePreview)
  }
}

function handlePointerMove(event: PointerEvent) {
  if (!canPreview.value) return
  pointerX = Math.max(134, Math.min(innerWidth - 198, event.clientX))
  pointerY = Math.max(88, Math.min(innerHeight - 134, event.clientY))
  if (previewVisible.value) startPreviewLoop()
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
  if (!canPreview.value) return
  previewProject.value = project
  previewVisible.value = true
  startPreviewLoop()
}

function hidePreview() {
  previewVisible.value = false
  stopPreviewLoop()
}

onMounted(() => {
  pointerX = window.innerWidth / 2
  pointerY = window.innerHeight / 2
  currentX = pointerX
  currentY = pointerY
})

onUnmounted(() => {
  stopPreviewLoop()
})

watch(canPreview, (can) => {
  if (!can) hidePreview()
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

.swap-enter-active,
.swap-leave-active {
  transition:
    opacity 260ms,
    transform 420ms var(--ease-out),
    filter 260ms;
}
.pointer-preview .swap-enter-from,
.pointer-preview .swap-leave-to {
  opacity: 0;
  filter: blur(2px);
  transform: scale(0.94);
}
.pointer-preview img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;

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
