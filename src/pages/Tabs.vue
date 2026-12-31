<script setup lang="ts">
import WorkingCSSTabs from "@/components/Tabs/WorkingCSSTabs.vue"
import UnderlineIconTabs from "@/components/Tabs/UnderlineIconTabs.vue"

import { useTOC } from '@/composables/useTOC'
import { onMounted } from 'vue'

const { setItems } = useTOC()

onMounted(() => {
  setItems([
    { id: 'pill-tabs', label: 'Segmented Pill Tabs' },
    { id: 'underline-tabs', label: 'Underline Icon Tabs' },
  ])
})
</script>

<template>
  <div class="space-y-12">
    <div class="space-y-1">
      <div class="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
        NEW • Pure CSS Working Tabs
      </div>
      <h1 class="text-2xl font-semibold text-foreground">Tabs &amp; Segmented Controls</h1>
      <p class="text-muted-foreground">Interactive pure-CSS tab bars and segmented switchers using Tailwind v4 :has() selectors—zero JavaScript required.</p>
    </div>

    <div class="space-y-10">
      <div id="pill-tabs" class="scroll-mt-24">
        <WorkingCSSTabs />
      </div>
      <div id="underline-tabs" class="scroll-mt-24">
        <UnderlineIconTabs />
      </div>
    </div>
  </div>
</template>
