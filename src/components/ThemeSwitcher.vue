<script setup lang="ts">
import { onMounted, ref } from 'vue'
import {
  applyTheme,
  getStoredThemePreference,
  setStoredThemePreference,
  themeOptions,
  type ThemePreference
} from '../utils/theme'

const selectedTheme = ref<ThemePreference>('system')
const popoverRef = ref<HTMLDivElement | null>(null)

function selectTheme(value: ThemePreference) {
  selectedTheme.value = value
  setStoredThemePreference(value)
  applyTheme(value)
  popoverRef.value?.hidePopover()
}

onMounted(() => {
  selectedTheme.value = getStoredThemePreference()
})
</script>

<template>
  <button
    aria-label="Alternar tema"
    title="Troque o tema do site"
    type="button"
    class="theme-trigger"
    popovertarget="theme-popover"
    aria-haspopup="menu"
    aria-controls="theme-popover"
  >
    <svg
      role="img"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
      <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
      <path d="M12 3l0 18"></path>
      <path d="M12 9l4.65 -4.65"></path>
      <path d="M12 14.3l7.37 -7.37"></path>
      <path d="M12 19.6l8.85 -8.85"></path>
    </svg>
    <span class="theme-trigger-label">Tema</span>
  </button>

  <div
    id="theme-popover"
    ref="popoverRef"
    class="theme-popover"
    popover="auto"
    role="menu"
    aria-label="Selecionar tema"
  >
    <button
      v-for="option in themeOptions"
      :key="option.value"
      type="button"
      class="theme-option"
      role="menuitemradio"
      :aria-checked="selectedTheme === option.value ? 'true' : 'false'"
      :data-theme-option="option.value"
      @click="selectTheme(option.value)"
    >
      <svg
        role="img"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="theme-option-check"
      >
        <path d="M20 6 9 17l-5-5"></path>
      </svg>
      <span>{{ option.label }}</span>
    </button>
  </div>
</template>

<style scoped>
.theme-trigger {
  appearance: none;
  border: 0;

  height: 100%;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0 1rem;

  background-color: transparent;
  color: var(--text-color);
  font-size: 0.875rem;
  text-decoration: none;

  &:hover {
    background-color: var(--item-hover-bg);
  }

  @media (width < 800px) {
    min-height: 2.75rem;
    flex: 1;
    justify-content: center;
    padding: 0 0.75rem;
  }
}

.theme-popover {
  position: fixed;
  inset: auto;
  bottom: calc(2rem + 0.5rem);
  right: 0.5rem;
  margin: 0;
  border: 0;

  width: 13.75rem;
  padding: 0.5rem;
  border-radius: 0.375rem;

  background-color: var(--color-popover);
  color: var(--text-color);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.31);

  &:popover-open {
    display: flex;
    flex-direction: column;
  }

  @media (width < 800px) {
    bottom: calc(var(--mobile-status-bar-height) + 0.5rem);
    left: 50%;
    right: auto;
    transform: translateX(-50%);
  }
}

.theme-option {
  appearance: none;
  border: 0;

  width: 100%;
  height: 2rem;
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0 0.5rem;
  border-radius: 0.1875rem;

  background-color: transparent;
  color: var(--text-color);
  font-size: 0.875rem;
  line-height: 1;
  text-align: left;

  &:hover,
  &:focus-visible {
    background-color: var(--item-hover-bg);
  }

  &[aria-checked='true'] .theme-option-check {
    visibility: visible;
  }
}

.theme-option-check {
  width: 0.875rem;
  height: 0.875rem;
  flex-shrink: 0;
  color: var(--primary);
  visibility: hidden;
}
</style>
