
<script setup>
import { computed } from 'vue'
import BaseButton from './BaseButton.vue'
import { materialsAPI } from '../api'

const props = defineProps({
  material: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['download'])

const schoolOptions = {
  tsinghua: '清华大学',
  pku: '北京大学',
  zju: '浙江大学',
  fudan: '复旦大学',
  sjtu: '上海交通大学',
  njxu: '南京大学'
}

const schoolLabel = computed(() => {
  return schoolOptions[props.material.school] || props.material.school
})

const fileIcon = computed(() => {
  return props.material.fileType === 'pdf' ? '📄' : '📝'
})

const uploadTime = computed(() => {
  if (!props.material.createdAt) return ''
  return new Date(props.material.createdAt).toLocaleDateString('zh-CN')
})

const handleDownload = () => {
  materialsAPI.download(props.material.id)
  emit('download')
}
</script>

<template>
  <div class="material-card">
    <div class="material-card__icon">
      {{ fileIcon }}
    </div>
    <div class="material-card__content">
      <h3 class="material-card__title">{{ material.title }}</h3>
      <div class="material-card__tags">
        <span class="material-card__tag">{{ schoolLabel }}</span>
        <span v-if="material.major" class="material-card__tag">{{ material.major }}</span>
        <span v-if="material.grade" class="material-card__tag">{{ material.grade }}</span>
        <span v-if="material.subject" class="material-card__tag">{{ material.subject }}</span>
      </div>
      <div class="material-card__meta">
        <span v-if="uploadTime">{{ uploadTime }}</span>
        <span v-if="uploadTime" class="material-card__dot">·</span>
        <span>下载 {{ material.downloads || 0 }}</span>
      </div>
    </div>
    <div class="material-card__actions">
      <BaseButton variant="primary" size="sm" @click="handleDownload">
        下载
      </BaseButton>
    </div>
  </div>
</template>

<style scoped>
.material-card {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 0.75rem 1rem;
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 0.75rem;
  transition: all 0.2s ease;
}

.material-card:hover {
  border-color: #0a0a0a;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.material-card__icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  background: #f5f5f5;
  border-radius: 0.75rem;
  flex-shrink: 0;
}

.material-card__content {
  flex: 1;
  min-width: 0;
}

.material-card__title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #0a0a0a;
  margin: 0 0 0.35rem;
  line-height: 1.35;
}

.material-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.5rem;
  margin-bottom: 0.2rem;
}

.material-card__tag {
  font-size: 0.6875rem;
  color: #525252;
  padding: 0.15rem 0.4rem;
  background: #f5f5f5;
  border-radius: 0.25rem;
}

.material-card__meta {
  font-size: 0.75rem;
  color: #525252;
}

.material-card__dot {
  margin: 0 0.35rem;
  opacity: 0.6;
}

.material-card__actions {
  flex-shrink: 0;
}
</style>
