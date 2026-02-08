<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <div>
    <h1>ExamPass Hub</h1>
    <p class="read-the-docs">Vue 3 + Vite</p>
    <div class="card">
      <button type="button" @click="count++">count is {{ count }}</button>
    </div>
  </div>
</template>

<style scoped>
h1 {
  font-size: 2em;
  line-height: 1.1;
}
.card {
  padding: 2em;
}
</style>
