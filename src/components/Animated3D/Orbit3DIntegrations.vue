<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="relative overflow-hidden bg-gray-50 dark:bg-zinc-950 py-14 px-4 sm:px-6">
  <div class="mx-auto max-w-4xl">
    <div class="rounded-3xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-10 shadow-sm [perspective:1200px]">
      <div class="text-center max-w-xl mx-auto space-y-2 mb-8">
        <span class="inline-flex items-center rounded-full bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          Spatial Stack
        </span>
        <h2 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Drop into your AI &amp; frontend workflow</h2>
      </div>

      <!-- Layered 3D Hub Grid -->
      <div class="relative grid grid-cols-2 sm:grid-cols-3 gap-4 items-stretch">
        <div class="group flex h-full flex-col justify-between rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4 transition-all duration-300 hover:-translate-y-1.5 hover:[transform:rotateX(6deg)_rotateY(-6deg)] hover:border-indigo-400/60 hover:shadow-lg hover:shadow-indigo-500/10 motion-reduce:transform-none">
          <div class="flex items-center justify-between">
            <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">G</span>
            <span class="text-[11px] font-mono text-gray-400 dark:text-zinc-500">AI</span>
          </div>
          <div class="mt-4">
            <p class="text-sm font-semibold text-gray-900 dark:text-white">Gemini Ready</p>
            <p class="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">llms.txt indexable</p>
          </div>
        </div>

        <div class="group flex h-full flex-col justify-between rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4 transition-all duration-300 hover:-translate-y-1.5 hover:[transform:rotateX(6deg)] hover:border-indigo-400/60 hover:shadow-lg hover:shadow-indigo-500/10 motion-reduce:transform-none">
          <div class="flex items-center justify-between">
            <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-xs font-bold text-white">C</span>
            <span class="text-[11px] font-mono text-gray-400 dark:text-zinc-500">Spec</span>
          </div>
          <div class="mt-4">
            <p class="text-sm font-semibold text-gray-900 dark:text-white">Claude Artifacts</p>
            <p class="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">~150 token specs</p>
          </div>
        </div>

        <div class="group flex h-full flex-col justify-between rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4 transition-all duration-300 hover:-translate-y-1.5 hover:[transform:rotateX(6deg)_rotateY(6deg)] hover:border-indigo-400/60 hover:shadow-lg hover:shadow-indigo-500/10 motion-reduce:transform-none">
          <div class="flex items-center justify-between">
            <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold text-white">V</span>
            <span class="text-[11px] font-mono text-gray-400 dark:text-zinc-500">SFC</span>
          </div>
          <div class="mt-4">
            <p class="text-sm font-semibold text-gray-900 dark:text-white">Vue 3</p>
            <p class="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">Composition templates</p>
          </div>
        </div>

        <div class="group flex h-full flex-col justify-between rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4 transition-all duration-300 hover:-translate-y-1.5 hover:[transform:rotateX(-6deg)_rotateY(-6deg)] hover:border-indigo-400/60 hover:shadow-lg hover:shadow-indigo-500/10 motion-reduce:transform-none">
          <div class="flex items-center justify-between">
            <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-xs font-bold text-white">R</span>
            <span class="text-[11px] font-mono text-gray-400 dark:text-zinc-500">TSX</span>
          </div>
          <div class="mt-4">
            <p class="text-sm font-semibold text-gray-900 dark:text-white">React JSX</p>
            <p class="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">Typed export blocks</p>
          </div>
        </div>

        <div class="group flex h-full flex-col justify-between rounded-2xl border border-indigo-300 dark:border-indigo-500/40 bg-indigo-50/70 dark:bg-indigo-500/10 p-4 transition-all duration-300 hover:-translate-y-1.5 hover:[transform:translateZ(16px)] hover:shadow-lg hover:shadow-indigo-500/15 motion-reduce:transform-none">
          <div class="flex items-center justify-between">
            <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">T4</span>
            <span class="text-[11px] font-mono text-indigo-600 dark:text-indigo-300">Core</span>
          </div>
          <div class="mt-4">
            <p class="text-sm font-semibold text-gray-900 dark:text-white">Tailwind v4</p>
            <p class="text-xs text-gray-600 dark:text-zinc-300 mt-0.5">Zero config CSS vars</p>
          </div>
        </div>

        <div class="group flex h-full flex-col justify-between rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4 transition-all duration-300 hover:-translate-y-1.5 hover:[transform:rotateX(-6deg)_rotateY(6deg)] hover:border-indigo-400/60 hover:shadow-lg hover:shadow-indigo-500/10 motion-reduce:transform-none">
          <div class="flex items-center justify-between">
            <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 dark:bg-zinc-800 text-xs font-bold text-white">CLI</span>
            <span class="text-[11px] font-mono text-gray-400 dark:text-zinc-500">JSON</span>
          </div>
          <div class="mt-4">
            <p class="text-sm font-semibold text-gray-900 dark:text-white">shadcn CLI</p>
            <p class="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">One-line registry add</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="3D Spatial Integration Hub"
    description="Symmetric 3D hover-tilt integration matrix linking AI coding workflows and frameworks."
    :html-block="htmlBlock"
  />
</template>
