<script setup lang="ts">
interface Props {
  variant?: 'info' | 'success' | 'warning' | 'error'
  closable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'info',
  closable: true,
})

const emit = defineEmits<{
  (e: 'close'): void
}>()
</script>

<template>
  <div class="notification" :class="`notification--${variant}`" role="alert">
    <span class="notification-icon">
      <template v-if="variant === 'success'">✓</template>
      <template v-else-if="variant === 'warning'">⚠</template>
      <template v-else-if="variant === 'error'">✕</template>
      <template v-else>ℹ</template>
    </span>
    <span class="notification-text">
      <slot />
    </span>
    <button
      v-if="closable"
      class="notification-close"
      @click="emit('close')"
      aria-label="Close"
    >
      ✕
    </button>
  </div>
</template>

<style scoped>
.notification {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-radius: var(--radius);
  font-size: 14px;
  line-height: 1.4;
}

.notification--info {
  background: color-mix(in srgb, var(--primary) 15%, transparent);
  color: var(--foreground);
  border: 1px solid color-mix(in srgb, var(--primary) 30%, transparent);
}

.notification--success {
  background: color-mix(in srgb, #22c55e 15%, transparent);
  color: var(--foreground);
  border: 1px solid color-mix(in srgb, #22c55e 30%, transparent);
}

.notification--warning {
  background: color-mix(in srgb, #f59e0b 15%, transparent);
  color: var(--foreground);
  border: 1px solid color-mix(in srgb, #f59e0b 30%, transparent);
}

.notification--error {
  background: color-mix(in srgb, #ef4444 15%, transparent);
  color: var(--foreground);
  border: 1px solid color-mix(in srgb, #ef4444 30%, transparent);
}

.notification-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 700;
}

.notification--info .notification-icon {
  background: var(--primary);
  color: var(--primary-foreground);
}

.notification--success .notification-icon {
  background: #22c55e;
  color: #fff;
}

.notification--warning .notification-icon {
  background: #f59e0b;
  color: #fff;
}

.notification--error .notification-icon {
  background: #ef4444;
  color: #fff;
}

.notification-text {
  flex: 1;
}

.notification-close {
  flex-shrink: 0;
  background: none;
  border: none;
  font-size: 14px;
  cursor: pointer;
  opacity: 0.5;
  color: inherit;
  padding: 2px;
  transition: opacity 0.15s;
}

.notification-close:hover {
  opacity: 1;
}
</style>
