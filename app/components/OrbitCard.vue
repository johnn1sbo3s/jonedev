<template>
  <div class="orbit-card">
    <span class="orbit-index">{{ index }}</span>

    <span class="orbit-title">{{ title }}</span>

    <span class="orbit-detail">{{ detail }}</span>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    detail: string
    index?: string
  }>(),
  {
    index: '01',
  },
)
</script>

<style scoped>
.orbit-card {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: max-content;
  padding: 13px 18px 14px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--paper-raised);
  box-shadow: 0 18px 44px rgba(23, 20, 27, 0.09);
  text-align: left;
  transition:
    border-color 240ms ease,
    box-shadow 240ms ease;
}

.orbit-card:hover {
  border-color: var(--violet);
  box-shadow: 0 22px 56px rgba(124, 58, 237, 0.16);
}

.orbit-index {
  font-family: var(--font-body);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--violet);
}

.orbit-title {
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.01em;
  color: var(--ink);
}

.orbit-detail {
  font-family: var(--font-body);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--muted);
  white-space: nowrap;
}
</style>
