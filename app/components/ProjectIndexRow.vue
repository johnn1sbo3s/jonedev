<template>
  <component :is="project.link ? 'a' : 'div'" class="index-row" :class="{ 'is-internal': !project.link }" data-reveal="up" :style="{ '--reveal-delay': `${(index ?? 0) * 55}` }" v-bind="project.link ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' } : {}" @mouseenter="handleEnter" @mouseleave="handleLeave" @focus="handleEnter" @blur="handleLeave">
    <span class="row-number mono">{{ projectNumber }}</span>

    <span class="row-name">{{ project.name }}</span>

    <span class="row-thumb">
      <img :src="project.image" :alt="$t('portfolio.projectPreviewShort', { name: project.name })" loading="lazy" decoding="async" >
    </span>

    <span class="row-meta">
      <span class="mono">{{ project.role }}</span>

      <span class="mono">{{ project.year }}</span>
    </span>

    <span v-if="project.link" class="row-arrow">
      <Icon name="lucide:arrow-up-right" :size="18" />
    </span>

    <span v-else class="row-internal mono">{{ $t('portfolio.internal') }}</span>
  </component>
</template>

<script setup lang="ts">
import type { WorkProject } from '~/types/project'

const props = withDefaults(
  defineProps<{
    project: WorkProject
    index?: number
  }>(),
  {
    index: 0,
  },
)

const emit = defineEmits<{
  preview: [project: WorkProject]
  clear: []
}>()

const projectNumber = computed(() => String(props.index + 1).padStart(2, '0'))

function handleEnter() {
  emit('preview', props.project)
}

function handleLeave() {
  emit('clear')
}
</script>

<style scoped>
.index-row {
  display: grid;
  grid-template-columns: 54px minmax(0, 1fr) auto 44px;
  align-items: center;
  gap: 26px;
  padding: 30px 0;
  border-top: 1px solid var(--night-line);
  color: var(--night-text);
}

.index-row:last-child {
  border-bottom: 1px solid var(--night-line);
}

.index-row:focus-visible {
  outline-offset: -2px;
  outline-color: var(--night-violet);
}

.row-number {
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--night-muted);
  transition: color 220ms ease;
}

.row-name {
  font-family: var(--font-display);
  font-size: clamp(25px, 3.2vw, 44px);
  font-weight: 550;
  line-height: 1.05;
  letter-spacing: -0.03em;
  transition:
    color 260ms ease,
    transform 320ms var(--ease-out);
}

.row-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--night-muted);
  text-align: right;
}

.row-meta .mono {
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0;
}

.row-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--night-line);
  border-radius: 50%;
  color: var(--night-muted);
  transition:
    color 220ms ease,
    border-color 220ms ease,
    transform 320ms var(--ease-out);
}

.row-thumb {
  display: none;
}

.row-internal {
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--night-muted);
  text-align: right;
}

@media (hover: hover) and (pointer: fine) {
.index-row:hover .row-name {
  color: var(--night-violet);
  transform: translateX(10px);
}

.index-row:hover .row-number {
  color: var(--night-violet);
}

.index-row:hover .row-arrow {
  color: var(--night-violet);
  background: var(--night-violet);
  color: var(--night);
  border-color: var(--night-violet);
  transform: translate(2px, -2px);
}

.is-internal {
  cursor: default;
}

}
.is-internal:hover .row-name {
  transform: none;
}

@media (hover: none) {
  .index-row:hover .row-name {
    transform: none;
  }
}

@media (max-width: 767px), (hover: none), (prefers-reduced-motion: reduce) {
  .index-row {
    grid-template-columns: 34px minmax(0, 1fr) 62px;
    gap: 14px;
    padding: 22px 0;
  }

  .row-meta,
  .row-internal {
    display: none;
  }

  .row-thumb {
    display: block;
    width: 62px;
    height: 42px;
    overflow: hidden;
    border: 1px solid var(--night-line);
    border-radius: 5px;
    background: var(--night-raised);
  }

  .row-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.9;
  }

  .row-arrow {
    display: none;
  }

  .row-name {
    font-size: clamp(22px, 6.4vw, 30px);
  }
}
</style>
