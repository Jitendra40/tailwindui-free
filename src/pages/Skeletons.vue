<script setup lang="ts">
import ShimmerSkeletons from "@/components/Skeletons/ShimmerSkeletons.vue"

import { useTOC } from '@/composables/useTOC'
import { onMounted } from 'vue'

const { setItems } = useTOC()

onMounted(() => {
  setItems([
    { id: 'shimmer-skeletons', label: 'AI & Dashboard Skeleton Loaders' },
  ])
})
</script>

<template>
  <div class="space-y-12">
    <div class="space-y-1">
      <div class="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
        NEW • Streaming &amp; SaaS Loaders
      </div>
      <h1 class="text-2xl font-semibold text-foreground">Skeletons &amp; Loaders</h1>
      <p class="text-muted-foreground">Lightweight loading placeholders for AI streaming output, analytics cards, and data tables.</p>
    </div>

    <div class="space-y-10">
      <div id="shimmer-skeletons" class="scroll-mt-24">
        <ShimmerSkeletons />
      </div>
    </div>
  </div>
</template>
