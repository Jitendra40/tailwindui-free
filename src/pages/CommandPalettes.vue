<script setup lang="ts">
import SpotlightCommandPalette from "@/components/CommandPalettes/SpotlightCommandPalette.vue"

import { useTOC } from '@/composables/useTOC'
import { onMounted } from 'vue'

const { setItems } = useTOC()

onMounted(() => {
  setItems([
    { id: 'spotlight-command', label: 'Spotlight ⌘K Command Palette' },
  ])
})
</script>

<template>
  <div class="space-y-12">
    <div class="space-y-1">
      <div class="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
        NEW • Raycast &amp; Linear Style
      </div>
      <h1 class="text-2xl font-semibold text-foreground">Command Palettes</h1>
      <p class="text-muted-foreground">Keyboard-first ⌘K spotlight launchers and quick action menus for SaaS and AI dashboards.</p>
    </div>

    <div class="space-y-10">
      <div id="spotlight-command" class="scroll-mt-24">
        <SpotlightCommandPalette />
      </div>
    </div>
  </div>
</template>
