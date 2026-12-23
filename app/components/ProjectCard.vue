<template>
  <article class="work-scene" :class="{ 'is-active': active, 'is-static': !interactive }" :style="{ '--scene-shift': `${sceneShift}px` }" :inert="interactive && !active" :aria-hidden="interactive && !active">
    <div class="scene-grid">
      <div class="scene-copy">
        <p class="scene-kicker">
          <span class="scene-rule" />

          <span class="mono">{{ $t('work.label') }}</span>
        </p>

        <h3 class="scene-title">{{ project.name }}</h3>

        <dl class="scene-meta">
          <div class="scene-meta-item">
            <dt class="mono">{{ $t('work.roleLabel') }}</dt>

            <dd>{{ project.role }}</dd>
          </div>

          <div class="scene-meta-item">
            <dt class="mono">{{ $t('work.yearLabel') }}</dt>

            <dd>{{ project.year }}</dd>
          </div>
        </dl>

        <p class="scene-summary">{{ project.summary }}</p>

        <p class="scene-impact" :style="{ '--accent': project.accent }">
          <span class="mono">{{ $t('work.impactLabel') }}</span>

          {{ project.result }}
        </p>

        <div class="scene-footer">
          <SimpleButton v-if="project.link" :link="project.link" variant="ghost" inverse :title="$t('work.openProject')" arrow="lucide:arrow-up-right" />

          <span class="scene-stack mono">{{ project.stack }}</span>
        </div>
      </div>

      <div class="scene-media" :style="{ '--accent': project.accent }">
        <span class="scene-glow" />

        <img class="scene-image" :src="project.image" :alt="$t('portfolio.projectPreview', { name: project.name })" width="1600" height="800" loading="lazy" decoding="async" >
      </div>
    </div>
  </article>
</template>
<script setup lang="ts">
import type { WorkProject } from '~/types/project'

const props = withDefaults(
  defineProps<{
    project: WorkProject
    active?: boolean
    interactive?: boolean
    sceneProgress?: number
  }>(),
  {
    active: false,
    interactive: false,
    sceneProgress: 0,
  },
)

const sceneShift = computed(() => (props.interactive && props.active ? (0.5 - props.sceneProgress) * 56 : 0))
</script>

<style scoped>
.work-scene {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  opacity: 0;
  visibility: hidden;
  transform: translateY(54px);
  pointer-events: none;
  transition:
    opacity 620ms var(--ease-out),
    transform 620ms var(--ease-out),
    visibility 620ms;
}

.work-scene.is-active {
  opacity: 1;
  visibility: visible;
  transform: none;
  pointer-events: auto;
}

.work-scene.is-static {
  position: relative;
  inset: auto;
  opacity: 1;
  visibility: visible;
  transform: none;
  pointer-events: auto;
  padding: clamp(40px, 6vw, 64px) 0;
  border-top: 1px solid var(--night-line);
}

.scene-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  align-items: center;
  gap: clamp(36px, 5vw, 84px);
  width: min(var(--shell), calc(100% - var(--gutter) * 2));
  margin-inline: auto;
}

.scene-copy {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 560px;
  transform: translateY(calc(var(--scene-shift, 0px) * -0.16));
}

.scene-kicker {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--night-muted);
}

.scene-rule {
  width: 36px;
  height: 1px;
  background: currentColor;
  opacity: 0.4;
}

.scene-title {
  font-family: var(--font-display);
  font-size: clamp(38px, 4.6vw, 74px);
  font-weight: 650;
  line-height: 0.96;
  letter-spacing: -0.04em;
  color: var(--night-text);
}

.scene-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 34px;
  margin: 0;
}

.scene-meta-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.scene-meta-item dt {
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--night-muted);
}

.scene-meta-item dd {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--night-text);
}

.scene-summary {
  max-width: 48ch;
  font-size: 16px;
  line-height: 1.66;
  color: var(--night-muted);
}

.scene-impact {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-left: 14px;
  border-left: 2px solid var(--accent);
  font-size: 15px;
  font-weight: 600;
  color: var(--night-text);
}

.scene-impact .mono {
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--accent);
}

.scene-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  margin-top: 4px;
}

.scene-stack {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--night-muted);
}

.scene-media {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: clamp(280px, 60vh, 560px);
  transform: translateY(var(--scene-shift, 0px));
}

.scene-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 74%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 26%, transparent) 0%, transparent 68%);
  filter: blur(28px);
  opacity: 0.55;
  transform: translate(-50%, -50%);
}

.scene-image {
  position: relative;
  z-index: 1;
  width: auto;
  max-width: 100%;
  max-height: 62vh;
  filter: drop-shadow(0 40px 60px rgba(0, 0, 0, 0.45));
  transform: rotate(-1.2deg);
  transition: transform 700ms var(--ease-out);
}

.work-scene.is-active:hover .scene-image {
  transform: rotate(0deg) scale(1.012);
}

@media (max-width: 1023px) {
  .work-scene {
    position: relative;
    inset: auto;
    opacity: 1;
    visibility: visible;
    transform: none;
    pointer-events: auto;
    padding: 48px 0;
    border-top: 1px solid var(--night-line);
  }

  .scene-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .scene-copy {
    max-width: none;
  }

  .scene-media {
    min-height: 0;
  }

  .scene-image {
    max-height: 46vh;
  }
}

@media (pointer: coarse) {
  .work-scene.is-active:hover .scene-image {
    transform: rotate(-1.2deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .work-scene {
    transition: none;
  }

  .scene-image {
    transition: none;
  }
}

.is-active:not(.is-static) .scene-copy > * {
  animation: fadeUp 600ms var(--ease-out) both;
}
.is-active:not(.is-static) .scene-copy .scene-title {
  animation: titleRise 720ms var(--ease-out) both;
}
.is-active .scene-copy > :nth-child(3) {
  animation-delay: 80ms;
}
.is-active .scene-copy > :nth-child(4) {
  animation-delay: 130ms;
}
.is-active .scene-copy > :nth-child(5) {
  animation-delay: 180ms;
}
.is-active .scene-copy > :nth-child(6) {
  animation-delay: 230ms;
}
@keyframes titleRise {
  from {
    clip-path: inset(0 0 100%);
    transform: translateY(20px);
  }
  to {
    clip-path: inset(-10%);
    transform: none;
  }
}
</style>
