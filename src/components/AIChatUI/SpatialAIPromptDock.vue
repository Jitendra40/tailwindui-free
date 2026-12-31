<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="relative overflow-hidden bg-gray-50 dark:bg-zinc-950 py-14 px-4 sm:px-6">
  <!-- Subtle Radial Glow -->
  <div class="pointer-events-none absolute left-1/2 top-8 h-56 w-[28rem] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl"></div>

  <div class="relative mx-auto max-w-3xl group [perspective:1200px]">
    <div class="rounded-3xl border border-gray-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 p-6 shadow-2xl shadow-indigo-500/10 backdrop-blur-md transition-all duration-500 ease-out [transform-style:preserve-3d] [transform:rotateX(4deg)_rotateY(-3deg)] group-hover:[transform:rotateX(0deg)_rotateY(0deg)_translateY(-4px)] motion-reduce:transform-none">
      <!-- Top Floating Assistant Bar -->
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 dark:border-zinc-800 pb-4 [transform:translateZ(18px)] motion-reduce:transform-none">
        <div class="flex items-center gap-2.5">
          <span class="relative flex h-2.5 w-2.5">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-indigo-600"></span>
          </span>
          <span class="text-xs font-semibold text-gray-900 dark:text-white">Spatial AI Copilot</span>
          <span class="rounded-md bg-gray-100 dark:bg-zinc-800 px-2 py-0.5 font-mono text-[10px] text-gray-600 dark:text-zinc-400">@tailui/llms.txt</span>
        </div>
        <span class="rounded-full border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700 dark:text-indigo-300">Live Context</span>
      </div>

      <!-- Pop-out Action Steps in 3D Z-layer -->
      <div class="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch [transform:translateZ(26px)] motion-reduce:transform-none">
        <div class="flex h-full flex-col justify-between rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-3.5 shadow-xs">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Step 1</span>
          <p class="mt-1.5 text-xs font-medium text-gray-800 dark:text-zinc-200">Scan Tailwind v4 design tokens &amp; dark palette</p>
        </div>
        <div class="flex h-full flex-col justify-between rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-3.5 shadow-xs">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Step 2</span>
          <p class="mt-1.5 text-xs font-medium text-gray-800 dark:text-zinc-200">Generate clean Vue 3 or React TSX markup</p>
        </div>
        <div class="flex h-full flex-col justify-between rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/70 dark:bg-indigo-500/10 p-3.5 shadow-xs">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Ready</span>
          <p class="mt-1.5 text-xs font-medium text-gray-800 dark:text-zinc-200">Copy AI Spec (~150 tokens) or run shadcn CLI</p>
        </div>
      </div>

      <!-- Bottom Quick Prompt Strip -->
      <div class="mt-5 flex items-center gap-3 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3.5 py-2.5 [transform:translateZ(14px)] motion-reduce:transform-none">
        <input
          type="text"
          aria-label="Follow up instruction"
          placeholder="Ask for a 3D bento hero or pricing table..."
          class="w-full bg-transparent text-xs sm:text-sm text-gray-900 dark:text-zinc-100 placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:outline-none"
        />
        <button type="button" class="shrink-0 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-indigo-500 cursor-pointer transition-colors">
          Run
        </button>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="3D Spatial AI Assistant Panel"
    description="Elevated 3D perspective AI workspace card combining Gemini/Claude copilot steps with depth hover motion."
    :html-block="htmlBlock"
  />
</template>
