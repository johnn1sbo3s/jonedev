<template>
  <span v-for="(word, index) in text.split(' ')" :key="index" class="word" :style="{ '--order': index }">{{ word }}{{ ' ' }}</span>
</template>

<script setup lang="ts">
defineProps<{ text: string }>()
</script>

<style scoped>
.word {
  display: inline-block;
  white-space: pre;
}
</style>
