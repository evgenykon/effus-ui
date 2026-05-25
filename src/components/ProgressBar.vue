<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  value: number
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error'
  size?: 'sm' | 'default' | 'lg'
  showLabel?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'default',
  showLabel: false,
})

const clamped = computed(() => Math.max(0, Math.min(100, props.value)))
</script>

<template>
  <div class="progress" :class="[`progress--${size}`, `progress--${variant}`]">
    <div class="progress-track">
      <div class="progress-fill" :style="{ width: `${clamped}%` }" />
    </div>
    <span v-if="showLabel" class="progress-label">{{ clamped }}%</span>
  </div>
</template>

<style scoped>
.progress {
  display: flex;
  align-items: center;
  gap: 10px;
}

.progress-track {
  flex: 1;
  background: var(--muted);
  border-radius: 9999px;
  overflow: hidden;
}

.progress--sm .progress-track {
  height: 4px;
}

.progress--default .progress-track {
  height: 8px;
}

.progress--lg .progress-track {
  height: 12px;
}

.progress-fill {
  height: 100%;
  border-radius: 9999px;
  transition: width 0.3s ease;
}

.progress--default .progress-fill {
  background: var(--muted-foreground);
}

.progress--primary .progress-fill {
  background: var(--primary);
}

.progress--success .progress-fill {
  background: #22c55e;
}

.progress--warning .progress-fill {
  background: #f59e0b;
}

.progress--error .progress-fill {
  background: #ef4444;
}

.progress-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--muted-foreground);
  min-width: 36px;
  text-align: right;
}
</style>
