<template>
  <template v-for="(word, index) in text.split(' ')" :key="index">
    {{ index ? ' ' : '' }}<span class="word" :style="{ '--order': index }">{{ word }}</span>
  </template>
</template>

<script setup lang="ts">
defineProps<{ text: string }>()
</script>

<style scoped>
.word {
  display: inline-block;
  max-width: 100%;
  overflow-wrap: anywhere;
}
</style>
