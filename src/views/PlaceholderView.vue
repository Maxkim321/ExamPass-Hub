<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const title = computed(() => {
  const map = { materials: '资料', practice: '刷题', messages: '消息' }
  return map[route.name] || '页面'
})
</script>

<template>
  <main class="placeholder">
    <p class="placeholder-title">{{ title }}</p>
    <p class="placeholder-desc">功能开发中，敬请期待</p>
  </main>
</template>

<style scoped>
.placeholder {
  padding: 4rem 1.5rem;
  text-align: center;
  min-height: 100%;
  background: #fafafa;
}
.placeholder-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #0a0a0a;
  margin: 0 0 0.5rem;
}
.placeholder-desc {
  color: #525252;
  margin: 0;
}
</style>
