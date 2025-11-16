<template>
  <div v-if="show" class="alert" :class="`alert-${type}`">
    <span class="alert-icon">{{ icon }}</span>
    <span class="alert-message">{{ message }}</span>
    <button v-if="closable" class="alert-close" @click="$emit('close')">
      ×
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  type: {
    type: String,
    default: 'info',
    validator: (value) => ['success', 'error', 'warning', 'info'].includes(value)
  },
  message: {
    type: String,
    required: true
  },
  show: {
    type: Boolean,
    default: true
  },
  closable: {
    type: Boolean,
    default: false
  }
})

defineEmits(['close'])

const icon = computed(() => {
  const icons = {
    success: '✓',
    error: '✗',
    warning: '⚠',
    info: 'ℹ'
  }
  return icons[props.type] || icons.info
})
</script>

<style scoped>
.alert {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  font-size: 0.95rem;
}

.alert-icon {
  font-size: 1.25rem;
  font-weight: bold;
}

.alert-message {
  flex: 1;
}

.alert-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: inherit;
  opacity: 0.6;
  transition: opacity 0.3s;
}

.alert-close:hover {
  opacity: 1;
}

.alert-success {
  background: #c6f6d5;
  color: #22543d;
  border-left: 4px solid #48bb78;
}

.alert-error {
  background: #fed7d7;
  color: #742a2a;
  border-left: 4px solid #f56565;
}

.alert-warning {
  background: #feebc8;
  color: #7c2d12;
  border-left: 4px solid #ed8936;
}

.alert-info {
  background: #bee3f8;
  color: #2c5282;
  border-left: 4px solid #4299e1;
}
</style>


