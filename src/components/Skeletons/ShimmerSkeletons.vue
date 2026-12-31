<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="mx-auto max-w-3xl space-y-6" aria-busy="true" aria-label="Loading content">
    <!-- AI Streaming Response Skeleton -->
    <div class="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs space-y-4">
      <div class="flex items-center gap-3">
        <div class="h-8 w-8 rounded-xl bg-indigo-500/20 animate-pulse"></div>
        <div class="space-y-1.5 flex-1">
          <div class="h-3 w-32 rounded-full bg-gray-200 dark:bg-zinc-800 animate-pulse"></div>
          <div class="h-2.5 w-24 rounded-full bg-gray-100 dark:bg-zinc-800/70 animate-pulse"></div>
        </div>
        <div class="h-5 w-20 rounded-full bg-gray-100 dark:bg-zinc-800 animate-pulse"></div>
      </div>
      <div class="space-y-2.5 pt-1">
        <div class="h-3 w-full rounded-full bg-gray-200/80 dark:bg-zinc-800 animate-pulse"></div>
        <div class="h-3 w-11/12 rounded-full bg-gray-200/80 dark:bg-zinc-800 animate-pulse [animation-delay:150ms]"></div>
        <div class="h-3 w-3/4 rounded-full bg-indigo-200/70 dark:bg-indigo-500/20 animate-pulse [animation-delay:300ms]"></div>
      </div>
    </div>

    <!-- Dashboard Metric & Feed Skeleton Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
        <div class="h-3 w-20 rounded-full bg-gray-200 dark:bg-zinc-800 animate-pulse"></div>
        <div class="h-7 w-24 rounded-lg bg-gray-200 dark:bg-zinc-800 animate-pulse"></div>
        <div class="h-2.5 w-28 rounded-full bg-gray-100 dark:bg-zinc-800/70 animate-pulse"></div>
      </div>
      <div class="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
        <div class="h-3 w-24 rounded-full bg-gray-200 dark:bg-zinc-800 animate-pulse"></div>
        <div class="h-7 w-20 rounded-lg bg-gray-200 dark:bg-zinc-800 animate-pulse"></div>
        <div class="h-2.5 w-24 rounded-full bg-gray-100 dark:bg-zinc-800/70 animate-pulse"></div>
      </div>
      <div class="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
        <div class="h-3 w-16 rounded-full bg-gray-200 dark:bg-zinc-800 animate-pulse"></div>
        <div class="h-7 w-28 rounded-lg bg-gray-200 dark:bg-zinc-800 animate-pulse"></div>
        <div class="h-2.5 w-20 rounded-full bg-gray-100 dark:bg-zinc-800/70 animate-pulse"></div>
      </div>
    </div>

    <!-- Table Rows Skeleton -->
    <div class="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 divide-y divide-gray-100 dark:divide-zinc-800">
      <div class="flex items-center justify-between gap-4 p-4">
        <div class="flex items-center gap-3">
          <div class="h-9 w-9 rounded-full bg-gray-200 dark:bg-zinc-800 animate-pulse"></div>
          <div class="space-y-1.5">
            <div class="h-3 w-32 rounded-full bg-gray-200 dark:bg-zinc-800 animate-pulse"></div>
            <div class="h-2.5 w-44 rounded-full bg-gray-100 dark:bg-zinc-800/70 animate-pulse"></div>
          </div>
        </div>
        <div class="h-6 w-16 rounded-full bg-gray-100 dark:bg-zinc-800 animate-pulse"></div>
      </div>
      <div class="flex items-center justify-between gap-4 p-4">
        <div class="flex items-center gap-3">
          <div class="h-9 w-9 rounded-full bg-gray-200 dark:bg-zinc-800 animate-pulse"></div>
          <div class="space-y-1.5">
            <div class="h-3 w-28 rounded-full bg-gray-200 dark:bg-zinc-800 animate-pulse"></div>
            <div class="h-2.5 w-36 rounded-full bg-gray-100 dark:bg-zinc-800/70 animate-pulse"></div>
          </div>
        </div>
        <div class="h-6 w-16 rounded-full bg-gray-100 dark:bg-zinc-800 animate-pulse"></div>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="AI & Dashboard Skeleton Loaders"
    description="Pulse-animated loading placeholders for AI streaming answers, KPI cards, and table rows."
    :html-block="htmlBlock"
  />
</template>
