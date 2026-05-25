<script setup lang="ts">
interface Props {
  title: string
  subtitle?: string
  size?: 'default' | 'lg'
}

withDefaults(defineProps<Props>(), {
  size: 'default',
})
</script>

<template>
  <div class="title" :class="`title--${size}`">
    <h1 class="title-text">{{ title }}</h1>
    <p v-if="subtitle" class="title-subtitle">{{ subtitle }}</p>
  </div>
</template>

<style scoped>
.title {
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
}

.title--default .title-text {
  font-size: 24px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--foreground);
  margin: 0;
}

.title--lg .title-text {
  font-size: 32px;
  font-weight: 800;
  line-height: 1.2;
  color: var(--foreground);
  margin: 0;
}

.title-subtitle {
  margin: 6px 0 0;
  font-size: 14px;
  color: var(--muted-foreground);
  line-height: 1.5;
}
</style>
