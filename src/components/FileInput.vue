<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  modelValue?: FileList | null
  accept?: string
  multiple?: boolean
  disabled?: boolean
  label?: string
}

const props = withDefaults(defineProps<Props>(), {
  accept: '',
  multiple: false,
  disabled: false,
  label: 'Choose file or drop here',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: FileList | null): void
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const isDragOver = ref(false)

function handleChange(e: Event) {
  const target = e.target as HTMLInputElement
  emit('update:modelValue', target.files)
}

function handleDrop(e: DragEvent) {
  isDragOver.value = false
  if (props.disabled) return
  const files = e.dataTransfer?.files
  if (files && files.length > 0) {
    emit('update:modelValue', files)
    if (inputRef.value) {
      const dt = new DataTransfer()
      for (const f of files) dt.items.add(f)
      inputRef.value.files = dt.files
    }
  }
}

const selectedName = ref('')

function openFilePicker() {
  if (!props.disabled && inputRef.value) {
    inputRef.value.click()
  }
}
</script>

<template>
  <div
    class="file-input"
    :class="{ 'file-input--dragover': isDragOver, 'file-input--disabled': disabled }"
    @dragover.prevent="!disabled && (isDragOver = true)"
    @dragleave.prevent="isDragOver = false"
    @drop.prevent="handleDrop"
    @click="openFilePicker"
  >
    <input
      ref="inputRef"
      type="file"
      :accept="accept"
      :multiple="multiple"
      :disabled="disabled"
      class="file-input-native"
      @change="handleChange"
    />
    <div class="file-input-content">
      <slot name="icon">
        <svg class="file-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      </slot>
      <span class="file-input-label">{{ label }}</span>
    </div>
  </div>
</template>

<style scoped>
.file-input {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  border: 2px dashed var(--border);
  border-radius: var(--radius);
  background: var(--background);
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}

.file-input:hover {
  border-color: #ffd700;
}

.file-input--dragover {
  border-color: var(--primary);
  background: color-mix(in srgb, var(--primary) 8%, transparent);
}

.file-input--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.file-input-native {
  display: none;
}

.file-input-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: none;
}

.file-input-icon {
  width: 28px;
  height: 28px;
  color: var(--muted-foreground);
}

.file-input-label {
  font-size: 13px;
  color: var(--muted-foreground);
  text-align: center;
}
</style>
