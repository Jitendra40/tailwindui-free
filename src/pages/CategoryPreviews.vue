<script setup lang="ts">
import ThreeColumnCategory from "@/components/CategoryPreviews/ThreeColumnCategory.vue"

import { useTOC } from '@/composables/useTOC'
import { onMounted } from 'vue'

const { setItems } = useTOC()

onMounted(() => {
  setItems([
    { id: 'three-column', label: 'Three Column Category' },
  ])
})
</script>

<template>
  <div class="space-y-12">
    <div class="space-y-1">
      <h1 class="text-2xl font-semibold text-foreground">Category Previews</h1>
      <p class="text-muted-foreground">Collections grid.</p>
    </div>

    <div class="grid gap-10">
      <div id="three-column" class="scroll-mt-24">
        <ThreeColumnCategory />
      </div>
    </div>
  </div>
</template>
