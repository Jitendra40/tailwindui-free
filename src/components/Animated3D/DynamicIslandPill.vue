<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-100 dark:bg-zinc-950 py-14 px-4 sm:px-6 flex flex-col items-center justify-center">
  <!-- Expandable Dynamic Island Pill -->
  <details class="group w-full max-w-xs open:max-w-md rounded-[28px] border border-white/10 bg-zinc-950 text-white shadow-2xl shadow-indigo-500/15 transition-all duration-300">
    <summary class="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 select-none">
      <div class="flex items-center gap-2.5 min-w-0">
        <span class="relative flex h-2.5 w-2.5 shrink-0">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
        </span>
        <span class="truncate text-xs font-semibold">Deploying v2.6.0</span>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <span class="font-mono text-[11px] text-emerald-400">84%</span>
        <svg class="h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
    </summary>

    <!-- Expanded Telemetry Controls -->
    <div class="border-t border-white/10 px-4 pb-4 pt-3 space-y-3">
      <div class="flex items-center justify-between text-[11px] text-zinc-400">
        <span>Region: <strong class="text-zinc-200">iad1 · US East</strong></span>
        <span>ETA: <strong class="text-zinc-200">12s</strong></span>
      </div>

      <div class="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
        <div class="h-full w-[84%] rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400"></div>
      </div>

      <div class="flex items-center justify-between gap-2 pt-1">
        <span class="font-mono text-[11px] text-zinc-400">303 assets verified</span>
        <div class="flex items-center gap-1.5">
          <button type="button" class="cursor-pointer rounded-full bg-zinc-800 px-3 py-1 text-[11px] font-medium text-zinc-200 hover:bg-zinc-700 transition-colors">
            Logs
          </button>
          <button type="button" class="cursor-pointer rounded-full bg-indigo-600 px-3 py-1 text-[11px] font-semibold text-white hover:bg-indigo-500 transition-colors">
            Inspect
          </button>
        </div>
      </div>
    </div>
  </details>
  <p class="mt-4 text-[11px] text-gray-500 dark:text-zinc-400">Click the pill to expand or collapse live controls</p>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Dynamic Island Morphing Pill"
    description="Interactive status pill using native <details> that expands from a compact indicator into telemetry and actions."
    :html-block="htmlBlock"
  />
</template>
