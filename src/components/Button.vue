<script setup lang="ts">
interface Props {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link' | 'active' | 'outlined' | 'success'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  active?: boolean
  glint?: boolean
  as?: string
}

withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'default',
  glint: false,
  as: 'button'
})
</script>

<template>
  <component
    :is="as"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`, { 'btn--active-state': active }]"
  >
    <slot />
  </component>
</template>

<style scoped>
.btn {
  --shimmer-color: #ffd700;
  --btn-radius: 6px;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  border: none;
  cursor: pointer;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  padding: 8px 12px;
  border-radius: var(--btn-radius);
  transition: all 0.2s ease;
  color: var(--foreground);
  overflow: hidden;
}

.btn::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(135deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 35%);
  pointer-events: none;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn:hover:not(:disabled) {
  animation: gold-flash 2.5s ease-in-out infinite;
  animation-delay: 0.2s;
}

@keyframes gold-flash {
  0% {
    box-shadow:
      0 0 0 2px var(--shimmer-color),
      0 0 24px color-mix(in srgb, var(--shimmer-color) 85%, transparent),
      0 0 48px color-mix(in srgb, var(--shimmer-color) 40%, transparent);
  }
  8% {
    box-shadow:
      0 0 0 2px var(--shimmer-color),
      0 0 8px color-mix(in srgb, var(--shimmer-color) 30%, transparent),
      0 0 16px color-mix(in srgb, var(--shimmer-color) 10%, transparent);
  }
  25% {
    box-shadow:
      0 0 0 2px var(--shimmer-color),
      0 0 16px color-mix(in srgb, var(--shimmer-color) 65%, transparent),
      0 0 32px color-mix(in srgb, var(--shimmer-color) 30%, transparent);
  }
  45% {
    box-shadow:
      0 0 0 2px var(--shimmer-color),
      0 0 8px color-mix(in srgb, var(--shimmer-color) 30%, transparent),
      0 0 16px color-mix(in srgb, var(--shimmer-color) 10%, transparent);
  }
  65% {
    box-shadow:
      0 0 0 2px var(--shimmer-color),
      0 0 16px color-mix(in srgb, var(--shimmer-color) 65%, transparent),
      0 0 32px color-mix(in srgb, var(--shimmer-color) 30%, transparent);
  }
  85% {
    box-shadow:
      0 0 0 2px var(--shimmer-color),
      0 0 8px color-mix(in srgb, var(--shimmer-color) 30%, transparent),
      0 0 16px color-mix(in srgb, var(--shimmer-color) 10%, transparent);
  }
  100% {
    box-shadow:
      0 0 0 2px var(--shimmer-color),
      0 0 16px color-mix(in srgb, var(--shimmer-color) 65%, transparent),
      0 0 32px color-mix(in srgb, var(--shimmer-color) 30%, transparent);
  }
}

.btn--default {
  background: #333;
  color: #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}
.btn--default:hover:not(:disabled) {
  background: #444;
}

.btn--secondary {
  background: #444;
  color: #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}
.btn--secondary:hover:not(:disabled) {
  background: #555;
}

.btn--destructive {
  background: #dc2626;
  color: #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}
.btn--destructive:hover:not(:disabled) {
  background: #ef4444;
}

.btn--success {
  --shimmer-color: #5eead4;
  background: oklch(45% 0.15 180);
  color: #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}
.btn--success:hover:not(:disabled) {
  background: color-mix(in srgb, oklch(45% 0.15 180) 85%, #fff);
}

.btn--outline {
  background: transparent;
  border: 1px solid #444;
  color: var(--foreground);
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
}
.btn--outline:hover:not(:disabled) {
  background: #333;
  color: #fff;
}

.btn--ghost {
  background: transparent;
  box-shadow: none;
}
.btn--ghost:hover:not(:disabled) {
  background: #333;
}

.btn--link {
  background: transparent;
  color: #666;
  text-decoration: underline;
  box-shadow: none;
}

.btn--active {
  --shimmer-color: #5eead4;
  background: var(--accent);
  color: var(--accent-foreground);
}
.btn--active:hover:not(:disabled) {
  background: #5eead4;
  color: #fff;
}

.btn--outlined {
  --shimmer-color: #5eead4;
  background: transparent;
  border: 2px solid var(--accent);
  color: var(--accent);
  box-shadow: none;
}
.btn--outlined:hover:not(:disabled) {
  background: var(--accent);
  color: var(--accent-foreground);
}

.btn--active-state {
  background: var(--accent) !important;
  color: var(--accent-foreground) !important;
}

.btn--sm {
  --btn-radius: 4px;
  padding: 6px 12px;
  font-size: 13px;
}

.btn--lg {
  --btn-radius: 8px;
  padding: 12px 24px;
  font-size: 15px;
}

.btn--icon {
  padding: 8px;
  width: 36px;
  height: 36px;
  border-radius: 6px;
}
</style>
