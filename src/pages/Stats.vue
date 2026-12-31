<script setup lang="ts">
import SimpleStats from "@/components/Stats/SimpleStats.vue"
import DarkGridStats from "@/components/Stats/DarkGridStats.vue"
import SplitImageStats from "@/components/Stats/SplitImageStats.vue"
import IconStat from "@/components/Stats/IconStat.vue"
import AICreditsUsageMeter from "@/components/Stats/AICreditsUsageMeter.vue"

import { useTOC } from '@/composables/useTOC'
import { onMounted } from 'vue'

const { setItems } = useTOC()

onMounted(() => {
  setItems([
    { id: 'ai-credits', label: 'AI Credits & Token Meter' },
    { id: 'simple', label: 'Simple Stats' },
    { id: 'icon', label: 'Stats with Action' },
    { id: 'dark-grid', label: 'Dark Grid' },
    { id: 'split-image', label: 'Mixed Media' },
  ])
})
</script>

<template>
  <div class="space-y-12">
    <div class="space-y-1">
      <h1 class="text-2xl font-semibold text-foreground">Stats</h1>
      <p class="text-muted-foreground">Display statistics and metrics.</p>
    </div>

    <div class="space-y-8">
      <div id="ai-credits" class="scroll-mt-24">
        <AICreditsUsageMeter />
      </div>
      <div id="simple" class="scroll-mt-24">
        <SimpleStats />
      </div>
      <div id="icon" class="scroll-mt-24">
        <IconStat />
      </div>
      <div id="dark-grid" class="scroll-mt-24">
        <DarkGridStats />
      </div>
      <div id="split-image" class="scroll-mt-24">
        <SplitImageStats />
      </div>
    </div>
  </div>
</template>
