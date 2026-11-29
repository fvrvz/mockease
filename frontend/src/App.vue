<script setup lang="ts">
import { onMounted } from 'vue'
import { isNavigating } from '@/router'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

onMounted(() => {
  themeStore.initSystemListener()
  themeStore.applyThemeToDom()
})
</script>

<template>
  <div v-if="isNavigating" class="nav-progress-bar" role="progressbar" aria-label="Loading page" />
  <RouterView />
</template>

<style scoped>
.nav-progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 9999;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    var(--primary, #7c3aed) 0%,
    var(--accent-indigo, #6366f1) 50%,
    var(--primary, #7c3aed) 100%
  );
  background-size: 200% 100%;
  box-shadow: 0 0 8px var(--primary-glow, rgba(124, 58, 237, 0.25));
  animation: nav-progress-indeterminate 1.2s ease-in-out infinite;
}

@keyframes nav-progress-indeterminate {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
