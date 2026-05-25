<script setup lang="ts">
interface Props {
  title?: string
  variant?: 'default' | 'primary' | 'muted'
}

withDefaults(defineProps<Props>(), {
  variant: 'default',
})
</script>

<template>
  <div class="block" :class="`block--${variant}`">
    <div v-if="title" class="block-header">
      <span class="block-title">{{ title }}</span>
    </div>
    <div class="block-body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.block {
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
}

.block--default {
  background: var(--card);
}

.block--primary {
  background: var(--card);
  border-color: #ffd700;
}

.block--muted {
  background: var(--muted);
}

.block-header {
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
}

.block-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--foreground);
}

.block-body {
  padding: 16px;
}
</style>
