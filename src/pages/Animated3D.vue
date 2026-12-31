<script setup lang="ts">
import PerspectiveTiltCards from "@/components/Animated3D/PerspectiveTiltCards.vue"
import Stacked3DCards from "@/components/Animated3D/Stacked3DCards.vue"
import Isometric3DDashboard from "@/components/Animated3D/Isometric3DDashboard.vue"
import Orbit3DIntegrations from "@/components/Animated3D/Orbit3DIntegrations.vue"
import Flip3DPricingCards from "@/components/Animated3D/Flip3DPricingCards.vue"
import SpotlightBentoGrid from "@/components/Animated3D/SpotlightBentoGrid.vue"
import BorderBeamHero from "@/components/Animated3D/BorderBeamHero.vue"
import MarqueeShowcase from "@/components/Animated3D/MarqueeShowcase.vue"
import InteractiveDockActions from "@/components/Animated3D/InteractiveDockActions.vue"
import BeforeAfterComparison from "@/components/Animated3D/BeforeAfterComparison.vue"
import DynamicIslandPill from "@/components/Animated3D/DynamicIslandPill.vue"
import ScrollSnapCarousel from "@/components/Animated3D/ScrollSnapCarousel.vue"

import { useTOC } from '@/composables/useTOC'
import { onMounted } from 'vue'

const { setItems } = useTOC()

onMounted(() => {
  setItems([
    { id: 'perspective-tilt', label: '3D Perspective Tilt Cards' },
    { id: 'stacked-3d', label: '3D Stacked Layer Cards' },
    { id: 'isometric-dashboard', label: 'Isometric 3D Dashboard Slab' },
    { id: 'spatial-hub', label: '3D Spatial Integration Hub' },
    { id: 'gloss-pricing', label: '3D Gloss & Elevation Plan Cards' },
    { id: 'spotlight-bento', label: 'Spotlight Bento Grid' },
    { id: 'border-beam-hero', label: 'Border Beam Spotlight Hero' },
    { id: 'marquee-showcase', label: 'Infinite Marquee Testimonials' },
    { id: 'glass-dock', label: 'Glass Dock & Shimmer Buttons' },
    { id: 'before-after', label: 'Before & After Comparison' },
    { id: 'dynamic-island', label: 'Dynamic Island Morphing Pill' },
    { id: 'scroll-snap-deck', label: 'Scroll-Snap Horizontal Deck' },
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
      <p class="text-muted-foreground">Lightweight CSS 3D depth, stacked cards, isometric slabs, bento grids, border beams, and micro-interactions built for modern SaaS and AI apps.</p>
    </div>

    <div class="space-y-10">
      <div id="perspective-tilt" class="scroll-mt-24">
        <PerspectiveTiltCards />
      </div>
      <div id="stacked-3d" class="scroll-mt-24">
        <Stacked3DCards />
      </div>
      <div id="isometric-dashboard" class="scroll-mt-24">
        <Isometric3DDashboard />
      </div>
      <div id="spatial-hub" class="scroll-mt-24">
        <Orbit3DIntegrations />
      </div>
      <div id="gloss-pricing" class="scroll-mt-24">
        <Flip3DPricingCards />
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
      <div id="before-after" class="scroll-mt-24">
        <BeforeAfterComparison />
      </div>
      <div id="dynamic-island" class="scroll-mt-24">
        <DynamicIslandPill />
      </div>
      <div id="scroll-snap-deck" class="scroll-mt-24">
        <ScrollSnapCarousel />
      </div>
    </div>
  </div>
</template>
