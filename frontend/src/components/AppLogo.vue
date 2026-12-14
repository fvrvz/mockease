<script setup lang="ts">
import { computed, useId } from 'vue'

withDefaults(
  defineProps<{
    size?: number
    rounded?: boolean
  }>(),
  {
    size: 28,
    rounded: true,
  },
)

const rawId = useId()
const safeId = computed(() => (rawId ? rawId.replace(/[^a-zA-Z0-9_-]/g, '') : 'default'))
const logoGradId = computed(() => `logoGrad-${safeId.value}`)
</script>

<template>
  <div
    class="brand-logo"
    :style="{
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: rounded ? `${Math.round(size * 0.28)}px` : '4px',
    }"
  >
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient :id="logoGradId" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="var(--primary, #7c3aed)" />
          <stop offset="100%" stop-color="var(--accent-indigo, #6366f1)" />
        </linearGradient>
      </defs>

      <!-- Background Plate -->
      <rect
        class="logo-plate"
        width="64"
        height="64"
        rx="14"
        fill="var(--bg-surface-elevated, #181820)"
      />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="12.5"
        :stroke="`url(#${logoGradId})`"
        stroke-width="2"
        stroke-opacity="0.85"
      />

      <!-- Curly-braces + Phone Emblem -->
      <path d="M8 16h10a7 7 0 0 1 7 7v4m0 10v4a7 7 0 0 1-7 7H8m0-32v32" stroke="var(--primary, #8b5cf6)" stroke-linecap="round" stroke-width="2.5"/>
      <path d="M25 27h13m-13 10h13m-6-10v10" stroke="var(--accent-indigo, #a78bfa)" stroke-linecap="round" stroke-width="2"/>
      <circle cx="25" cy="27" r="3" fill="#F97316"/>
      <circle cx="38" cy="37" r="3" fill="var(--primary, #8b5cf6)"/>
      <rect x="40" y="18" width="16" height="26" rx="3" fill="#F5F3FF" stroke="var(--primary, #8b5cf6)" stroke-width="2"/>
      <path d="m44 27 3-3 3 3m-6 8 3 3 3-3" stroke="#7C3AED" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/>
    </svg>
  </div>
</template>

<style scoped>
.brand-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px var(--primary-glow, rgba(99, 102, 241, 0.25));
  transition:
    transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.2s ease;
}

.brand-logo:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 18px var(--primary-glow, rgba(139, 92, 246, 0.4));
}

.brand-logo svg {
  display: block;
}

.logo-plate {
  transition: fill var(--transition-normal, 0.25s ease);
}
</style>
