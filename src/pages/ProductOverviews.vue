<script setup lang="ts">
import WithImageGallery from "@/components/ProductOverviews/WithImageGallery.vue"

import { useTOC } from '@/composables/useTOC'
import { onMounted } from 'vue'

const { setItems } = useTOC()

onMounted(() => {
  setItems([
    { id: 'with-image-gallery', label: 'With Image Gallery' },
  ])
})
</script>

<template>
  <div class="space-y-12">
    <div class="space-y-1">
      <h1 class="text-2xl font-semibold text-foreground">Product Overviews</h1>
      <p class="text-muted-foreground">Detailed product pages.</p>
    </div>

    <div class="grid gap-10">
      <div id="with-image-gallery" class="scroll-mt-24">
        <WithImageGallery />
      </div>
    </div>
  </div>
</template>
