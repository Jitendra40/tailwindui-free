<script setup lang="ts">
import StackedToastFeed from "@/components/Toasts/StackedToastFeed.vue"

import { useTOC } from '@/composables/useTOC'
import { onMounted } from 'vue'

const { setItems } = useTOC()

onMounted(() => {
  setItems([
    { id: 'stacked-toasts', label: 'Stacked Notification Toasts' },
  ])
})
</script>

<template>
  <div class="space-y-12">
    <div class="space-y-1">
      <div class="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
        NEW • Dismissable Pure CSS Toasts
      </div>
      <h1 class="text-2xl font-semibold text-foreground">Toasts &amp; Notifications</h1>
      <p class="text-muted-foreground">Stacked status notifications, background task progress bars, and action toasts for modern web apps.</p>
    </div>

    <div class="space-y-10">
      <div id="stacked-toasts" class="scroll-mt-24">
        <StackedToastFeed />
      </div>
    </div>
  </div>
</template>
