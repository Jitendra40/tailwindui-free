<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="mx-auto max-w-2xl rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-6">
    <!-- Top Quota Summary -->
    <div class="flex flex-wrap items-start justify-between gap-4">
      <div>
        <div class="flex items-center gap-2">
          <h3 class="text-sm font-semibold text-gray-900 dark:text-white">AI Token &amp; Credit Quota</h3>
          <span class="rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:text-indigo-300">Pro Plan</span>
        </div>
        <p class="mt-1 text-xs text-gray-500 dark:text-zinc-400">Cycle resets in 9 days · Jan 8, 2027</p>
      </div>
      <div class="text-right">
        <p class="text-xl font-bold tracking-tight text-gray-900 dark:text-white">1.46M <span class="text-xs font-medium text-gray-400">/ 2.00M</span></p>
        <p class="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">73% used · healthy headroom</p>
      </div>
    </div>

    <!-- Segmented Usage Bar -->
    <div class="space-y-2.5">
      <div class="flex h-3 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-zinc-800 gap-0.5 p-0.5">
        <div class="h-full w-[42%] rounded-l-full bg-indigo-600" title="Input Tokens (840K)"></div>
        <div class="h-full w-[21%] bg-violet-500" title="Output Tokens (420K)"></div>
        <div class="h-full w-[10%] rounded-r-full bg-cyan-500" title="Cached Context (200K)"></div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 text-[11px] text-gray-600 dark:text-zinc-400">
        <div class="flex flex-wrap items-center gap-4">
          <span class="inline-flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-indigo-600"></span>
            Input · 840K
          </span>
          <span class="inline-flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-violet-500"></span>
            Output · 420K
          </span>
          <span class="inline-flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-cyan-500"></span>
            Cached · 200K
          </span>
        </div>
        <span class="font-mono text-gray-500 dark:text-zinc-400">$14.60 / $20.00</span>
      </div>
    </div>

    <!-- Auto-Top-Up Toggle & Action Footer -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 dark:border-zinc-800 pt-4">
      <label class="inline-flex cursor-pointer items-center gap-2.5">
        <span class="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-gray-200 dark:bg-zinc-700 transition-colors has-[:checked]:bg-indigo-600">
          <input type="checkbox" checked class="peer sr-only" />
          <span class="ml-0.5 h-4 w-4 rounded-full bg-white shadow-xs transition-transform peer-checked:translate-x-4"></span>
        </span>
        <span class="text-xs font-medium text-gray-700 dark:text-zinc-300">Auto-reload $10 credits when usage hits 95%</span>
      </label>

      <button type="button" class="cursor-pointer rounded-xl bg-gray-900 dark:bg-white px-3.5 py-2 text-xs font-semibold text-white dark:text-zinc-900 hover:opacity-90 transition-opacity">
        Upgrade Quota
      </button>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="AI Credits & Token Usage Meter"
    description="Segmented AI token quota tracker with input/output/cached breakdown and auto-reload toggle."
    :html-block="htmlBlock"
  />
</template>
