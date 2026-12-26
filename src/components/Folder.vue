<script setup lang="ts">
import {
  ChevronDown,
  ChevronRight,
  Folder as FolderIcon,
  FolderOpen
} from '@lucide/vue'
import { ref } from 'vue'

interface Props {
  title: string
  defaultOpen?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  defaultOpen: false
})

const isOpen = ref(props.defaultOpen)

function handleToggle(event: Event) {
  isOpen.value = (event.currentTarget as HTMLDetailsElement).open
}
</script>

<template>
  <details :open="isOpen" @toggle="handleToggle">
    <summary class="summary">
      <ChevronDown v-if="isOpen" class="icon" :size="20" aria-hidden="true" />
      <ChevronRight v-else class="icon" :size="20" aria-hidden="true" />

      <FolderOpen v-if="isOpen" class="icon" :size="20" aria-hidden="true" />
      <FolderIcon v-else class="icon" :size="20" aria-hidden="true" />

      {{ title }}
    </summary>

    <slot />
  </details>
</template>

<style scoped>
.summary {
  border: 0;
  background: transparent;
  list-style: none;

  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;

  padding: 0.25rem;
  color: var(--text-color);

  &::-webkit-details-marker {
    display: none;
  }

  &:hover {
    background-color: var(--item-hover-bg);
    border-radius: 0.375rem;
  }
}

.icon {
  flex-shrink: 0;
}
</style>
