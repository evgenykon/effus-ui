<script setup lang="ts">
interface Props {
  cols?: number
  gap?: 'sm' | 'default' | 'lg'
  align?: 'start' | 'center' | 'end' | 'stretch'
  justify?: 'start' | 'center' | 'end' | 'between'
}

withDefaults(defineProps<Props>(), {
  cols: 2,
  gap: 'default',
  align: 'stretch',
  justify: 'start',
})
</script>

<template>
  <div
    class="columns"
    :style="{
      gridTemplateColumns: `repeat(${cols}, 1fr)`,
      gap: gap === 'sm' ? '8px' : gap === 'lg' ? '24px' : '16px',
      alignItems: align,
      justifyItems: justify === 'between' ? 'stretch' : justify,
    }"
  >
    <slot />
  </div>
</template>

<style scoped>
.columns {
  display: grid;
}
</style>
