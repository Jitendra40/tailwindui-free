<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-white dark:bg-zinc-950 py-14 px-6">
  <div class="mx-auto max-w-5xl space-y-8">
    <div class="max-w-2xl">
      <span class="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
        Bento Architecture
      </span>
      <h2 class="mt-3 text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
        Built for high-craft SaaS &amp; AI interfaces
      </h2>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-6">
      <!-- Wide Spotlight Tile -->
      <div class="group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/70 p-6 md:col-span-4 transition-all hover:border-indigo-400/60 dark:hover:border-indigo-500/50">
        <div class="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-indigo-500/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-60"></div>
        <div class="relative flex flex-col justify-between h-full gap-6">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Live Theme Tokens</p>
            <h3 class="mt-1 text-lg font-semibold text-gray-900 dark:text-white">Adaptive CSS Variable System</h3>
            <p class="mt-1 text-sm text-gray-600 dark:text-zinc-400">Switch primary accents and dark surfaces globally across every component without touching markup.</p>
          </div>
          <div class="grid grid-cols-3 gap-3">
            <div class="rounded-xl border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 shadow-xs transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none">
              <div class="h-2 w-10 rounded-full bg-indigo-600"></div>
              <div class="mt-3 h-2 w-full rounded bg-gray-200 dark:bg-zinc-800"></div>
              <div class="mt-1.5 h-2 w-2/3 rounded bg-gray-100 dark:bg-zinc-900"></div>
            </div>
            <div class="rounded-xl border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 shadow-xs transition-transform duration-300 delay-75 group-hover:-translate-y-1 motion-reduce:transform-none">
              <div class="h-2 w-10 rounded-full bg-emerald-500"></div>
              <div class="mt-3 h-2 w-full rounded bg-gray-200 dark:bg-zinc-800"></div>
              <div class="mt-1.5 h-2 w-3/4 rounded bg-gray-100 dark:bg-zinc-900"></div>
            </div>
            <div class="rounded-xl border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 shadow-xs transition-transform duration-300 delay-150 group-hover:-translate-y-1 motion-reduce:transform-none">
              <div class="h-2 w-10 rounded-full bg-amber-500"></div>
              <div class="mt-3 h-2 w-full rounded bg-gray-200 dark:bg-zinc-800"></div>
              <div class="mt-1.5 h-2 w-1/2 rounded bg-gray-100 dark:bg-zinc-900"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Status Tile -->
      <div class="group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/70 p-6 md:col-span-2 transition-all hover:border-indigo-400/60 dark:hover:border-indigo-500/50">
        <div class="flex flex-col justify-between h-full gap-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-zinc-400">Latency</span>
            <span class="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span class="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Online
            </span>
          </div>
          <div>
            <div class="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">12ms</div>
            <p class="mt-1 text-xs text-gray-600 dark:text-zinc-400">Edge-cached static assets and zero runtime styling overhead.</p>
          </div>
        </div>
      </div>

      <!-- Code Registry Tile -->
      <div class="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/70 p-6 md:col-span-3 transition-all hover:border-indigo-400/60 dark:hover:border-indigo-500/50">
        <div>
          <h3 class="text-base font-semibold text-gray-900 dark:text-white">One-Command CLI Install</h3>
          <p class="mt-1 text-sm text-gray-600 dark:text-zinc-400">Install Vue or React blocks directly into your repository.</p>
        </div>
        <div class="mt-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-zinc-950 px-4 py-3 font-mono text-xs text-zinc-200">
          <span class="text-indigo-400">$</span> npx shadcn-vue add tailui/bento
        </div>
      </div>

      <!-- Multi-framework Tile -->
      <div class="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/70 p-6 md:col-span-3 transition-all hover:border-indigo-400/60 dark:hover:border-indigo-500/50">
        <div>
          <h3 class="text-base font-semibold text-gray-900 dark:text-white">Cross-Framework Output</h3>
          <p class="mt-1 text-sm text-gray-600 dark:text-zinc-400">Switch seamlessly between clean HTML, Vue 3 SFC, and React TSX.</p>
        </div>
        <div class="mt-4 flex flex-wrap gap-2">
          <span class="rounded-lg border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-gray-800 dark:text-zinc-200">HTML5</span>
          <span class="rounded-lg border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">Vue 3</span>
          <span class="rounded-lg border border-sky-200 dark:border-sky-500/30 bg-sky-50 dark:bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300">React TSX</span>
        </div>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Spotlight Bento Grid"
    description="Modern asymmetric SaaS bento layout with subtle hover elevation and spotlight glows."
    :html-block="htmlBlock"
  />
</template>
