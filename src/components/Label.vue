<script setup lang="ts">
defineProps<{
  htmlFor?: string
}>()
</script>

<template>
  <label
    :for="htmlFor"
    class="label text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-foreground"
  >
    <slot />
  </label>
</template>

<style scoped>
.label {
  display: block;
  margin-bottom: 4px;
  transition: color 0.15s;
}
</style>

<style>
.label:has(+ :focus-within) {
  color: #ffd700;
}
</style>
