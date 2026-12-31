<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="group/tabs mx-auto max-w-2xl rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-5">
    <!-- Pure-CSS Segmented Pill Tab Bar -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div role="tablist" aria-label="Project sections" class="inline-flex rounded-xl bg-gray-100 dark:bg-zinc-800 p-1">
        <label class="cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold text-gray-600 dark:text-zinc-400 transition-all hover:text-gray-900 dark:hover:text-white has-[:checked]:bg-white dark:has-[:checked]:bg-zinc-900 has-[:checked]:text-gray-900 dark:has-[:checked]:text-white has-[:checked]:shadow-xs">
          <input type="radio" name="pill-tabs-demo" value="overview" checked class="sr-only" />
          Overview
        </label>
        <label class="cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold text-gray-600 dark:text-zinc-400 transition-all hover:text-gray-900 dark:hover:text-white has-[:checked]:bg-white dark:has-[:checked]:bg-zinc-900 has-[:checked]:text-gray-900 dark:has-[:checked]:text-white has-[:checked]:shadow-xs">
          <input type="radio" name="pill-tabs-demo" value="analytics" class="sr-only" />
          Analytics
        </label>
        <label class="cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold text-gray-600 dark:text-zinc-400 transition-all hover:text-gray-900 dark:hover:text-white has-[:checked]:bg-white dark:has-[:checked]:bg-zinc-900 has-[:checked]:text-gray-900 dark:has-[:checked]:text-white has-[:checked]:shadow-xs">
          <input type="radio" name="pill-tabs-demo" value="settings" class="sr-only" />
          Settings
        </label>
      </div>
      <span class="rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-2.5 py-1 text-[11px] font-medium text-indigo-700 dark:text-indigo-300">Zero-JS CSS Tabs</span>
    </div>

    <!-- Tab Panel 1: Overview -->
    <div class="hidden group-has-[input[value=overview]:checked]/tabs:block rounded-xl border border-gray-100 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-950/60 p-4 space-y-2">
      <h3 class="text-sm font-semibold text-gray-900 dark:text-white">Deployment Overview</h3>
      <p class="text-xs leading-relaxed text-gray-600 dark:text-zinc-400">Production edge nodes are healthy across 18 regions with a p95 latency of 24ms over the last 24 hours.</p>
    </div>

    <!-- Tab Panel 2: Analytics -->
    <div class="hidden group-has-[input[value=analytics]:checked]/tabs:block rounded-xl border border-gray-100 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-950/60 p-4">
      <div class="grid grid-cols-3 gap-3 text-center">
        <div class="rounded-lg bg-white dark:bg-zinc-900 p-3 border border-gray-200/70 dark:border-zinc-800">
          <p class="text-[11px] text-gray-500 dark:text-zinc-400">Requests</p>
          <p class="mt-1 text-base font-bold text-gray-900 dark:text-white">1.42M</p>
        </div>
        <div class="rounded-lg bg-white dark:bg-zinc-900 p-3 border border-gray-200/70 dark:border-zinc-800">
          <p class="text-[11px] text-gray-500 dark:text-zinc-400">Cache Hit</p>
          <p class="mt-1 text-base font-bold text-emerald-600 dark:text-emerald-400">98.4%</p>
        </div>
        <div class="rounded-lg bg-white dark:bg-zinc-900 p-3 border border-gray-200/70 dark:border-zinc-800">
          <p class="text-[11px] text-gray-500 dark:text-zinc-400">Error Rate</p>
          <p class="mt-1 text-base font-bold text-gray-900 dark:text-white">0.02%</p>
        </div>
      </div>
    </div>

    <!-- Tab Panel 3: Settings -->
    <div class="hidden group-has-[input[value=settings]:checked]/tabs:block rounded-xl border border-gray-100 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-950/60 p-4 space-y-2">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-xs font-semibold text-gray-900 dark:text-white">Auto-Scale Edge Workers</p>
          <p class="text-[11px] text-gray-500 dark:text-zinc-400">Automatically provision extra capacity on traffic spikes.</p>
        </div>
        <span class="rounded-full bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">Enabled</span>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Segmented Pill Tabs"
    description="Working pure-CSS tab switcher using radio inputs and Tailwind v4 :has() selectors with zero JavaScript."
    :html-block="htmlBlock"
  />
</template>
