<template>
  <article class="timeline-row" data-reveal="up" :style="{ '--reveal-delay': `${index * 90}` }">
    <p class="timeline-date mono">{{ date }}</p>

    <div class="timeline-identity">
      <h3 class="timeline-role">{{ role }}</h3>

      <p class="timeline-company mono">{{ company }}</p>
    </div>

    <p class="timeline-description">{{ description }}</p>

    <span class="timeline-arrow">
      <Icon name="lucide:arrow-up-right" :size="18" />
    </span>
  </article>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    role: string
    company: string
    date: string
    description: string
    index?: number
  }>(),
  {
    index: 0,
  },
)
</script>

<style scoped>
.timeline-row {
  display: grid;
  grid-template-columns: 150px minmax(0, 1.05fr) minmax(0, 1.15fr) 34px;
  gap: 36px;
  align-items: start;
  padding: 38px 0;
  border-top: 1px solid var(--line);
}

.timeline-row:last-child {
  border-bottom: 1px solid var(--line);
}

.timeline-date {
  padding-top: 8px;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--muted);
}

.timeline-role {
  font-family: var(--font-display);
  font-size: clamp(23px, 2vw, 30px);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.025em;
  color: var(--ink);
  transition:
    color 260ms ease,
    transform 320ms var(--ease-out);
}

.timeline-company {
  margin-top: 10px;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--violet);
}

.timeline-description {
  max-width: 48ch;
  padding-top: 6px;
  font-size: 15px;
  line-height: 1.65;
  color: var(--muted);
}

.timeline-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  margin-top: 2px;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--muted);
  opacity: 0;
  transform: translate(-6px, 6px);
  transition:
    opacity 260ms ease,
    transform 320ms var(--ease-out),
    color 260ms ease,
    border-color 260ms ease;
}

.timeline-row:hover .timeline-role {
  color: var(--violet);
  transform: translateX(6px);
}

.timeline-row:hover .timeline-arrow {
  opacity: 1;
  transform: translate(0, 0);
  color: var(--violet);
  border-color: var(--violet);
}

@media (pointer: coarse) {
  .timeline-row:hover .timeline-role {
    transform: none;
  }

  .timeline-arrow {
    display: none;
  }
}

@media (max-width: 1023px) {
  .timeline-row {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 28px 0;
  }

  .timeline-date {
    padding-top: 0;
  }

  .timeline-description {
    padding-top: 2px;
  }

  .timeline-arrow {
    display: none;
  }
}

.timeline-row {
  position: relative;
}
.timeline-row::before {
  content: '';
  position: absolute;
  top: 0;
  left: -24px;
  width: 9px;
  height: 9px;
  background: var(--violet);
  border-radius: 50%;
  box-shadow: 0 0 0 5px var(--violet-soft);
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .timeline-row {
      view-timeline: --node block;
      view-timeline-inset: 36% 60%;
    }
    .timeline-row::before {
      animation: lightNode linear both;
      animation-timeline: --node;
      animation-range: entry;
    }
  }
}
@keyframes lightNode {
  from {
    opacity: 0.25;
    transform: scale(0.6);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
