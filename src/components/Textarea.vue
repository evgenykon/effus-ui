<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  value?: string
  placeholder?: string
  disabled?: boolean
  rows?: number
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  rows: 4,
})

const emit = defineEmits<{
  (e: 'update:value', value: string): void
}>()

const modelValue = computed({
  get() {
    return props.value ?? ''
  },
  set(val: string) {
    emit('update:value', val)
  },
})
</script>

<template>
  <textarea
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :rows="rows"
    class="textarea"
    @input="modelValue = ($event.target as HTMLTextAreaElement).value"
  />
</template>

<style scoped>
.textarea {
  display: block;
  width: 100%;
  padding: 10px 12px;
  background: var(--background);
  border: 1px solid var(--input);
  border-radius: calc(var(--radius) - 2px);
  color: var(--foreground);
  font-size: 14px;
  line-height: 1.5;
  font-family: inherit;
  resize: vertical;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.textarea::placeholder {
  color: var(--muted-foreground);
}

.textarea:focus {
  outline: 2px solid transparent;
  outline-offset: 2px;
  box-shadow: 0 0 0 2px var(--background), 0 0 0 4px var(--ring);
}

.textarea:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
</style>
