<template>
  <span class="status-badge" :class="`badge-${status}`">
    {{ label }}
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: {
    type: String,
    required: true,
    validator: (value) => ['present', 'absent', 'late'].includes(value)
  }
})

const label = computed(() => {
  return props.status.charAt(0).toUpperCase() + props.status.slice(1)
})
</script>

<style scoped>
.status-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 600;
}

.badge-present {
  background: #c6f6d5;
  color: #22543d;
}

.badge-absent {
  background: #fed7d7;
  color: #742a2a;
}

.badge-late {
  background: #feebc8;
  color: #7c2d12;
}
</style>


