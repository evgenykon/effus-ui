<script setup lang="ts">
import { ref } from 'vue'

const preRef = ref<HTMLElement | null>(null)
const copied = ref(false)

function handleCopy() {
  if (preRef.value) {
    const text = preRef.value.textContent || ''
    navigator.clipboard.writeText(text)
    copied.value = true
    setTimeout(() => { copied.value = false }, 1500)
  }
}
</script>

<template>
  <div class="pre-wrap">
    <button
      class="pre-copy-btn"
      :class="{ 'pre-copy-btn--copied': copied }"
      @click="handleCopy"
    >
      {{ copied ? 'Copied' : 'Copy' }}
    </button>
    <pre ref="preRef" class="pre">
      <slot />
    </pre>
  </div>
</template>

<style scoped>
.pre-wrap {
  position: relative;
}

.pre {
  padding: 14px 16px;
  margin: 0;
  background: #000;
  border: 1px solid #222;
  border-radius: 6px;
  color: #e0e0e0;
  font-size: 13px;
  line-height: 1.6;
  font-family: 'SF Mono', 'Fira Code', 'Consolas', monospace;
  white-space: pre-wrap;
  overflow-x: auto;
}

.pre-copy-btn {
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

.pre-copy-btn:hover {
  background: #333;
  color: #fff;
}

.pre-copy-btn--copied {
  background: #1a5a1a;
  color: #4ade80;
  border-color: #22c55e;
}
</style>
