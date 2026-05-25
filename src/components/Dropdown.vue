<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface Item {
  value: string
  label: string
}

interface Props {
  modelValue?: string
  items: Item[]
  label?: string
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'sm' | 'default' | 'lg'
  disabled?: boolean
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'default',
  disabled: false,
  placeholder: 'Select...',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const isOpen = ref(false)
const menuRef = ref<HTMLElement | null>(null)

const selectedLabel = computed(() => {
  const item = props.items.find(i => i.value === props.modelValue)
  return item?.label || props.placeholder
})

function select(value: string) {
  emit('update:modelValue', value)
  isOpen.value = false
}

function onDocumentClick(e: MouseEvent) {
  if (menuRef.value && !menuRef.value.contains(e.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => document.addEventListener('click', onDocumentClick))
onUnmounted(() => document.removeEventListener('click', onDocumentClick))
</script>

<template>
  <div ref="menuRef" class="dropdown" :class="{ 'dropdown--open': isOpen, 'dropdown--disabled': disabled }">
    <button
      type="button"
      class="dropdown-trigger"
      :class="[`dropdown-trigger--${variant}`, `dropdown-trigger--${size}`]"
      :disabled="disabled"
      @click="isOpen = !isOpen"
    >
      <span class="dropdown-label">{{ label }}{{ label ? ': ' : '' }}{{ selectedLabel }}</span>
      <span class="dropdown-arrow">▼</span>
    </button>
    <Transition name="dropdown-fade">
      <div v-if="isOpen" class="dropdown-menu">
        <button
          v-for="item in items"
          :key="item.value"
          type="button"
          class="dropdown-item"
          :class="{ 'dropdown-item--selected': item.value === modelValue }"
          @click="select(item.value)"
        >
          {{ item.label }}
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.dropdown {
  position: relative;
  display: inline-block;
  width: 100%;
}

.dropdown-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.15s;
}

.dropdown-trigger--default {
  background: var(--background);
  border: 1px solid var(--border);
  color: var(--foreground);
}

.dropdown-trigger--outline {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--foreground);
}

.dropdown-trigger--ghost {
  background: transparent;
  border: none;
  color: var(--foreground);
}

.dropdown-trigger--sm {
  padding: 6px 10px;
  font-size: 12px;
  border-radius: 4px;
}

.dropdown-trigger--default {
  padding: 8px 12px;
  font-size: 14px;
  border-radius: 6px;
}

.dropdown-trigger--lg {
  padding: 12px 16px;
  font-size: 16px;
  border-radius: 8px;
}

.dropdown-trigger:hover:not(:disabled) {
  border-color: var(--muted-foreground);
}

.dropdown-trigger:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.dropdown-label {
  flex: 1;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dropdown-arrow {
  font-size: 10px;
  color: var(--muted-foreground);
  margin-left: 8px;
  transition: transform 0.2s;
}

.dropdown--open .dropdown-arrow {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  margin-top: 4px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  z-index: 100;
  overflow: hidden;
}

.dropdown-item {
  display: block;
  width: 100%;
  padding: 10px 12px;
  background: transparent;
  border: none;
  font-size: 14px;
  color: var(--foreground);
  text-align: left;
  cursor: pointer;
  font-family: inherit;
}

.dropdown-item:hover {
  background: var(--muted);
}

.dropdown-item--selected {
  background: var(--accent);
  color: var(--accent-foreground);
}

.dropdown-fade-enter-active,
.dropdown-fade-leave-active {
  transition: opacity 0.15s, transform 0.15s;
}

.dropdown-fade-enter-from,
.dropdown-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
