
<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  type: {
    type: String,
    default: 'text',
    validator: (v) => ['text', 'email', 'password', 'number', 'search'].includes(v)
  },
  label: String,
  placeholder: String,
  disabled: Boolean,
  error: String,
  id: String
})

const emit = defineEmits(['update:modelValue'])

const inputId = computed(() => props.id || `input-${Math.random().toString(36).substr(2, 9)}`)
</script>

<template>
  <div class="base-input">
    <label v-if="label" :for="inputId" class="base-input__label">
      {{ label }}
    </label>
    <input
      :id="inputId"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="{ 'base-input__input--error': !!error }"
      class="base-input__input"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <p v-if="error" class="base-input__error">{{ error }}</p>
  </div>
</template>

<style scoped>
.base-input {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
}

.base-input__label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #525252;
}

.base-input__input {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  color: #0a0a0a;
  background: #fafafa;
  border: 1px solid #e5e5e5;
  border-radius: 0.75rem;
  transition: all 0.2s ease;
  font-family: inherit;
  box-sizing: border-box;
}

.base-input__input:hover:not(:disabled):hover {
  border-color: #d4d4d4;
}

.base-input__input:focus {
  outline: none;
  border-color: #0a0a0a;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.06);
}

.base-input__input--error {
  border-color: #dc2626;
}

.base-input__input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.base-input__error {
  margin: 0;
  font-size: 0.8125rem;
  color: #dc2626;
}
</style>
