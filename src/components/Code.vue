<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  inline?: boolean
  copy?: boolean
}

withDefaults(defineProps<Props>(), {
  inline: false,
  copy: false,
})

const codeRef = ref<HTMLElement | null>(null)
const copied = ref(false)

function handleCopy() {
  if (codeRef.value) {
    const text = codeRef.value.textContent || ''
    navigator.clipboard.writeText(text)
    copied.value = true
    setTimeout(() => { copied.value = false }, 1500)
  }
}
</script>

<template>
  <div v-if="!inline" class="code-wrap">
    <button
      v-if="copy"
      class="code-copy-btn"
      :class="{ 'code-copy-btn--copied': copied }"
      @click="handleCopy"
    >
      {{ copied ? 'Copied' : 'Copy' }}
    </button>
    <code ref="codeRef" class="code">
      <slot />
    </code>
  </div>
  <code v-else class="code code--inline">
    <slot />
  </code>
</template>

<style scoped>
.code-wrap {
  position: relative;
}

.code {
  display: block;
  padding: 14px 16px;
  background: #0d0d0d;
  border: 1px solid #222;
  border-radius: 6px;
  color: #e0e0e0;
  font-size: 13px;
  line-height: 1.6;
  font-family: 'SF Mono', 'Fira Code', 'Consolas', monospace;
  white-space: pre-wrap;
  overflow-x: auto;
}

.code--inline {
  display: inline;
  padding: 2px 6px;
  background: var(--muted);
  border: 1px solid var(--border);
  border-radius: 4px;
  color: var(--foreground);
  font-size: 0.875em;
  white-space: normal;
}

.code-copy-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 4px 10px;
  font-size: 11px;
  font-family: inherit;
  background: #2a2a2a;
  color: #aaa;
  border: 1px solid #333;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.15s;
  z-index: 1;
}

.code-copy-btn:hover {
  background: #333;
  color: #fff;
}

.code-copy-btn--copied {
  background: #1a5a1a;
  color: #4ade80;
  border-color: #22c55e;
}
</style>
