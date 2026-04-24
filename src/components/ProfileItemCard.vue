
<script setup>
import { computed } from 'vue'
import BaseButton from './BaseButton.vue'
import { materialsAPI } from '../api'

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  showRemove: Boolean,
  showDownload: Boolean
})

const emit = defineEmits(['remove', 'download'])

const fileIcon = computed(() => {
  return props.item.type === 'pdf' || props.item.fileType === 'pdf' ? '📄' : '📝'
})

const handleRemove = () => {
  emit('remove', props.item.id)
}

const handleDownload = () => {
  materialsAPI.download(props.item.id)
  emit('download')
}
</script>

<template>
  <div class="profile-item-card">
    <div class="profile-item-card__icon">
      {{ fileIcon }}
    </div>
    <div class="profile-item-card__content">
      <h3 class="profile-item-card__title">{{ item.title }}</h3>
      <p class="profile-item-card__meta">
        {{ item.school }} · {{ item.subject }}
      </p>
    </div>
    <div v-if="showRemove" class="profile-item-card__actions">
      <button class="profile-item-card__remove" @click="handleRemove">
        移除
      </button>
    </div>
    <div v-else-if="showDownload" class="profile-item-card__actions">
      <BaseButton variant="outline" size="sm" @click="handleDownload">
        再次下载
      </BaseButton>
    </div>
    <span v-else-if="item.time" class="profile-item-card__time">
      {{ item.time }}
    </span>
  </div>
</template>

<style scoped>
.profile-item-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 0.75rem;
  transition: all 0.2s ease;
}

.profile-item-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.profile-item-card__icon {
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  flex-shrink: 0;
}

.profile-item-card__content {
  flex: 1;
  min-width: 0;
}

.profile-item-card__title {
  font-size: 1rem;
  margin: 0 0 0.25rem;
  font-weight: 600;
  color: #0a0a0a;
}

.profile-item-card__meta {
  font-size: 0.875rem;
  color: #525252;
  margin: 0;
}

.profile-item-card__remove {
  background: none;
  border: none;
  color: #dc2626;
  font-size: 0.875rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 0.5rem;
  transition: all 0.2s ease;
}

.profile-item-card__remove:hover {
  background: rgba(220, 38, 38, 0.1);
}

.profile-item-card__time {
  font-size: 0.875rem;
  color: #9ca3af;
  flex-shrink: 0;
}
</style>
