<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  total: number
  modelValue: number
  siblingCount?: number
}

const props = withDefaults(defineProps<Props>(), {
  siblingCount: 1,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void
}>()

const pages = computed(() => {
  const total = props.total
  const current = props.modelValue
  const siblings = props.siblingCount
  const result: (number | string)[] = []

  result.push(1)

  if (current - siblings > 2) {
    result.push('...')
  }

  for (let i = Math.max(2, current - siblings); i <= Math.min(total - 1, current + siblings); i++) {
    result.push(i)
  }

  if (current + siblings < total - 1) {
    result.push('...')
  }

  if (total > 1) {
    result.push(total)
  }

  return result
})

function go(page: number) {
  if (page >= 1 && page <= props.total && page !== props.modelValue) {
    emit('update:modelValue', page)
  }
}
</script>

<template>
  <nav class="pagination" aria-label="Pagination">
    <button
      class="pagination-btn"
      :disabled="modelValue <= 1"
      @click="go(modelValue - 1)"
      aria-label="Previous"
    >
      ◀
    </button>
    <template v-for="(page, i) in pages" :key="i">
      <span v-if="page === '...'" class="pagination-ellipsis">…</span>
      <button
        v-else
        class="pagination-btn"
        :class="{ 'pagination-btn--active': page === modelValue }"
        @click="go(page as number)"
      >
        {{ page }}
      </button>
    </template>
    <button
      class="pagination-btn"
      :disabled="modelValue >= total"
      @click="go(modelValue + 1)"
      aria-label="Next"
    >
      ▶
    </button>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  gap: 4px;
}

.pagination-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 32px;
  height: 32px;
  padding: 0 8px;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: var(--background);
  color: var(--foreground);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s;
  font-family: inherit;
}

.pagination-btn:hover:not(:disabled):not(.pagination-btn--active) {
  background: var(--muted);
  animation: pagination-gold-flash 2.5s ease-in-out infinite;
  animation-delay: 0.2s;
}

@keyframes pagination-gold-flash {
  0% {
    box-shadow:
      0 0 0 2px #ffd700,
      0 0 12px color-mix(in srgb, #ffd700 85%, transparent),
      0 0 24px color-mix(in srgb, #ffd700 40%, transparent);
  }
  8% {
    box-shadow:
      0 0 0 2px #ffd700,
      0 0 4px color-mix(in srgb, #ffd700 30%, transparent),
      0 0 8px color-mix(in srgb, #ffd700 10%, transparent);
  }
  25% {
    box-shadow:
      0 0 0 2px #ffd700,
      0 0 10px color-mix(in srgb, #ffd700 65%, transparent),
      0 0 20px color-mix(in srgb, #ffd700 30%, transparent);
  }
  50% {
    box-shadow:
      0 0 0 2px #ffd700,
      0 0 4px color-mix(in srgb, #ffd700 30%, transparent),
      0 0 8px color-mix(in srgb, #ffd700 10%, transparent);
  }
  75% {
    box-shadow:
      0 0 0 2px #ffd700,
      0 0 10px color-mix(in srgb, #ffd700 65%, transparent),
      0 0 20px color-mix(in srgb, #ffd700 30%, transparent);
  }
  100% {
    box-shadow:
      0 0 0 2px #ffd700,
      0 0 4px color-mix(in srgb, #ffd700 30%, transparent),
      0 0 8px color-mix(in srgb, #ffd700 10%, transparent);
  }
}

.pagination-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.pagination-btn--active {
  background: var(--accent);
  color: var(--accent-foreground);
  border-color: var(--accent);
}

.pagination-ellipsis {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 32px;
  height: 32px;
  font-size: 13px;
  color: var(--muted-foreground);
}
</style>
