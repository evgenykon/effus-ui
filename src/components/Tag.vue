<script setup lang="ts">
interface Props {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error'
  size?: 'sm' | 'default'
  closable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'default',
  closable: false,
})

const emit = defineEmits<{
  (e: 'close'): void
}>()
</script>

<template>
  <span class="tag" :class="[`tag--${variant}`, `tag--${size}`]">
    <slot />
    <button
      v-if="closable"
      class="tag-close"
      @click="emit('close')"
      aria-label="Remove"
    >
      ✕
    </button>
  </span>
</template>

<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border-radius: 4px;
  font-weight: 500;
  white-space: nowrap;
}

.tag--sm {
  padding: 2px 6px;
  font-size: 11px;
}

.tag--default {
  padding: 4px 10px;
  font-size: 12px;
}

.tag--default {
  background: var(--muted);
  color: var(--foreground);
  border: 1px solid var(--border);
}

.tag--primary {
  background: var(--primary);
  color: var(--primary-foreground);
}

.tag--success {
  background: #22c55e;
  color: #fff;
}

.tag--warning {
  background: #f59e0b;
  color: #fff;
}

.tag--error {
  background: #ef4444;
  color: #fff;
}

.tag-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  font-size: 10px;
  cursor: pointer;
  opacity: 0.7;
  color: inherit;
  padding: 0;
  line-height: 1;
  transition: opacity 0.15s;
}

.tag-close:hover {
  opacity: 1;
}
</style>
