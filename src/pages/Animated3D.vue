<script setup lang="ts">
import PerspectiveTiltCards from "@/components/Animated3D/PerspectiveTiltCards.vue"
import SpotlightBentoGrid from "@/components/Animated3D/SpotlightBentoGrid.vue"
import BorderBeamHero from "@/components/Animated3D/BorderBeamHero.vue"
import MarqueeShowcase from "@/components/Animated3D/MarqueeShowcase.vue"
import InteractiveDockActions from "@/components/Animated3D/InteractiveDockActions.vue"

import { useTOC } from '@/composables/useTOC'
import { onMounted } from 'vue'

const { setItems } = useTOC()

onMounted(() => {
  setItems([
    { id: 'perspective-tilt', label: '3D Perspective Tilt Cards' },
    { id: 'spotlight-bento', label: 'Spotlight Bento Grid' },
    { id: 'border-beam-hero', label: 'Border Beam Spotlight Hero' },
    { id: 'marquee-showcase', label: 'Infinite Marquee Testimonials' },
    { id: 'glass-dock', label: 'Glass Dock & Shimmer Buttons' },
  ])
})
</script>

<template>
  <div class="space-y-12">
    <div class="space-y-1">
      <div class="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
        NEW • Tailwind v4 + Dark Mode
      </div>
      <h1 class="text-2xl font-semibold text-foreground">Animated &amp; 3D UI Blocks</h1>
      <p class="text-muted-foreground">Lightweight CSS 3D depth, bento grids, border beams, marquees, and micro-interactions built for modern SaaS and AI apps.</p>
    </div>

    <div class="space-y-10">
      <div id="perspective-tilt" class="scroll-mt-24">
        <PerspectiveTiltCards />
      </div>
      <div id="spotlight-bento" class="scroll-mt-24">
        <SpotlightBentoGrid />
      </div>
      <div id="border-beam-hero" class="scroll-mt-24">
        <BorderBeamHero />
      </div>
      <div id="marquee-showcase" class="scroll-mt-24">
        <MarqueeShowcase />
      </div>
      <div id="glass-dock" class="scroll-mt-24">
        <InteractiveDockActions />
      </div>
    </div>
  </div>
</template>
