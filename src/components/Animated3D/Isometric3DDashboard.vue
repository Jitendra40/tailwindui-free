<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="relative overflow-hidden bg-white dark:bg-zinc-950 py-16 px-4 sm:px-6">
  <div class="pointer-events-none absolute inset-x-0 top-12 mx-auto h-64 max-w-2xl rounded-full bg-indigo-500/15 blur-3xl"></div>

  <div class="relative mx-auto max-w-4xl space-y-8">
    <div class="text-center space-y-2">
      <p class="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">Isometric Showcase</p>
      <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
        Tactile 3D Product Preview Slab
      </h2>
      <p class="text-sm text-gray-600 dark:text-zinc-400">Hover to smoothly level the isometric dashboard surface.</p>
    </div>

    <!-- Isometric 3D Container -->
    <div class="group mx-auto max-w-3xl [perspective:1400px]">
      <div class="relative rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900/95 p-5 shadow-[0_28px_60px_-15px_rgba(79,70,229,0.22)] transition-all duration-500 ease-out [transform-style:preserve-3d] [transform:rotateX(12deg)_rotateY(-10deg)_rotateZ(1.5deg)] group-hover:[transform:rotateX(0deg)_rotateY(0deg)_rotateZ(0deg)_translateY(-6px)] motion-reduce:transform-none">
        <!-- Window Top Chrome -->
        <div class="flex items-center justify-between border-b border-gray-200 dark:border-zinc-800 pb-3.5">
          <div class="flex items-center gap-2">
            <span class="h-2.5 w-2.5 rounded-full bg-rose-400"></span>
            <span class="h-2.5 w-2.5 rounded-full bg-amber-400"></span>
            <span class="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
            <span class="ml-2 text-xs font-mono text-gray-500 dark:text-zinc-400">analytics.tailui.in</span>
          </div>
          <span class="rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">Live Sync</span>
        </div>

        <!-- Dashboard Content Grid -->
        <div class="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch [transform:translateZ(18px)] motion-reduce:transform-none">
          <div class="flex h-full flex-col justify-between rounded-xl border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
            <span class="text-xs text-gray-500 dark:text-zinc-400">Monthly Active Builders</span>
            <div class="mt-2 flex items-baseline justify-between">
              <span class="text-2xl font-bold text-gray-900 dark:text-white">24.8k</span>
              <span class="text-xs font-semibold text-emerald-600 dark:text-emerald-400">+18%</span>
            </div>
          </div>
          <div class="flex h-full flex-col justify-between rounded-xl border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
            <span class="text-xs text-gray-500 dark:text-zinc-400">Registry Installs</span>
            <div class="mt-2 flex items-baseline justify-between">
              <span class="text-2xl font-bold text-gray-900 dark:text-white">91.2k</span>
              <span class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">shadcn</span>
            </div>
          </div>
          <div class="flex h-full flex-col justify-between rounded-xl border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
            <span class="text-xs text-gray-500 dark:text-zinc-400">Lighthouse Speed</span>
            <div class="mt-2 flex items-baseline justify-between">
              <span class="text-2xl font-bold text-gray-900 dark:text-white">100</span>
              <span class="text-xs font-semibold text-emerald-600 dark:text-emerald-400">0 KB CSS JS</span>
            </div>
          </div>
        </div>

        <!-- Floating Pop-Out Badge in Deeper Z Plane -->
        <div class="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/80 dark:bg-indigo-500/10 px-4 py-3 shadow-lg [transform:translateZ(34px)] motion-reduce:transform-none">
          <div class="flex items-center gap-2.5">
            <span class="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
            <span class="text-xs font-semibold text-gray-900 dark:text-white">Pure CSS perspective with elevated Z-plane callout</span>
          </div>
          <span class="rounded-lg bg-indigo-600 px-3 py-1 text-[11px] font-semibold text-white">Inspect UI</span>
        </div>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Isometric 3D Dashboard Slab"
    description="Tilted isometric 3D preview container with elevated Z-depth metrics that levels cleanly on hover."
    :html-block="htmlBlock"
  />
</template>
