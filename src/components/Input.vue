<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  type?: string
  value?: string | number
  placeholder?: string
  disabled?: boolean
  id?: string
  name?: string
  required?: boolean
  error?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  disabled: false,
  required: false
})

const emit = defineEmits<{
  (e: 'update:value', value: string): void
  (e: 'input', event: Event): void
  (e: 'change', event: Event): void
}>()

const modelValue = computed({
  get() {
    return props.value
  },
  set(value: string) {
    emit('update:value', value)
  }
})

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  modelValue.value = target.value
  emit('input', event)
}

function handleChange(event: Event) {
  emit('change', event)
}
</script>

<template>
  <div class="input-wrap" :class="{ 'input-wrap--error': error }">
    <div class="input-border">
      <input
        :id="id"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :name="name"
        :required="required"
        :class="[
          'flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          error
            ? 'border-transparent focus-visible:ring-2 focus-visible:ring-red-500'
            : 'border border-input focus-visible:ring-2 focus-visible:ring-ring'
        ]"
        @input="handleInput"
        @change="handleChange"
      >
    </div>
    <p v-if="error" class="input-error">{{ error }}</p>
  </div>
</template>

<style scoped>
.input-wrap {
  position: relative;
}

.input-border {
  position: relative;
  border-radius: calc(var(--radius) - 2px);
  transition: box-shadow 0.2s ease;
}

.input-border:hover {
  box-shadow: 0 0 6px rgba(255, 215, 0, 0.12);
}

.input-wrap:focus-within .input-border {
  box-shadow: 0 0 10px rgba(255, 215, 0, 0.2), 0 0 20px rgba(255, 215, 0, 0.1);
}

.input-wrap--error:focus-within .input-border {
  box-shadow: none;
}

.input-wrap--error .input-border {
  position: relative;
  border-radius: calc(var(--radius) - 2px);
  box-shadow: none;
}

.input-wrap--error .input-border input {
  position: relative;
  z-index: 1;
  border: 1px solid transparent;
}

.input-wrap--error .input-border::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  background: linear-gradient(-45deg, #ffd700 0%, #ef4444 15%, #ef4444 100%);
  pointer-events: none;
  z-index: 0;
}

.focus-visible\:ring-red-500:focus-visible {
  box-shadow: 0 0 0 2px var(--background), 0 0 0 4px #ef4444;
}

.input-error {
  margin: 4px 0 0;
  font-size: 12px;
  color: #ef4444;
  line-height: 1.4;
}
</style>
