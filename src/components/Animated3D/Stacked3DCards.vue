<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-14 px-4 sm:px-6 overflow-hidden">
  <div class="mx-auto max-w-5xl space-y-8">
    <div class="text-center max-w-2xl mx-auto">
      <span class="inline-flex items-center rounded-full bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
        3D Depth Stack
      </span>
      <h2 class="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
        Three-layer modular architecture
      </h2>
    </div>

    <div class="group grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch [perspective:1400px]">
      <!-- Layer 1 -->
      <div class="flex h-full flex-col justify-between rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-lg shadow-black/5 dark:shadow-black/30 transition-all duration-500 ease-out md:[transform:rotateY(10deg)_translateZ(-10px)] group-hover:[transform:rotateY(0deg)_translateZ(0px)_translateY(-6px)] group-hover:border-indigo-300 dark:group-hover:border-indigo-500/40 motion-reduce:transform-none">
        <div class="space-y-3">
          <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-mono text-sm font-bold">01</span>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">CSS Design Tokens</h3>
          <p class="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">Semantic light and dark theme variables driven directly by CSS custom properties.</p>
        </div>
        <div class="mt-6 flex items-center justify-between border-t border-gray-100 dark:border-zinc-800 pt-4 text-xs">
          <span class="text-gray-500 dark:text-zinc-400">Layer depth</span>
          <span class="font-mono font-semibold text-indigo-600 dark:text-indigo-400">Base Z-0</span>
        </div>
      </div>

      <!-- Layer 2 (Elevated Center Card) -->
      <div class="flex h-full flex-col justify-between rounded-2xl border border-indigo-200 dark:border-indigo-500/40 bg-white dark:bg-zinc-900 p-6 shadow-2xl shadow-indigo-500/15 transition-all duration-500 ease-out md:[transform:translateZ(26px)] group-hover:[transform:translateZ(36px)_translateY(-10px)] motion-reduce:transform-none">
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white font-mono text-sm font-bold shadow-md shadow-indigo-500/30">02</span>
            <span class="rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">Core Layer</span>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Accessible Primitives</h3>
          <p class="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">Composable blocks with keyboard focus rings, reduced motion support, and clean semantics.</p>
        </div>
        <div class="mt-6 flex items-center justify-between border-t border-gray-100 dark:border-zinc-800 pt-4 text-xs">
          <span class="text-gray-500 dark:text-zinc-400">Layer depth</span>
          <span class="font-mono font-semibold text-indigo-600 dark:text-indigo-400">Elevated Z+26</span>
        </div>
      </div>

      <!-- Layer 3 -->
      <div class="flex h-full flex-col justify-between rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-lg shadow-black/5 dark:shadow-black/30 transition-all duration-500 ease-out md:[transform:rotateY(-10deg)_translateZ(-10px)] group-hover:[transform:rotateY(0deg)_translateZ(0px)_translateY(-6px)] group-hover:border-indigo-300 dark:group-hover:border-indigo-500/40 motion-reduce:transform-none">
        <div class="space-y-3">
          <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-mono text-sm font-bold">03</span>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">AI &amp; CLI Sync</h3>
          <p class="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">Pull straight into Vue or React via shadcn CLI or paste compact AI specs in one click.</p>
        </div>
        <div class="mt-6 flex items-center justify-between border-t border-gray-100 dark:border-zinc-800 pt-4 text-xs">
          <span class="text-gray-500 dark:text-zinc-400">Layer depth</span>
          <span class="font-mono font-semibold text-indigo-600 dark:text-indigo-400">Base Z-0</span>
        </div>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="3D Stacked Layer Cards"
    description="Angled 3D perspective card deck with equal heights that fans flat and elevates smoothly on hover."
    :html-block="htmlBlock"
  />
</template>
