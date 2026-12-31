<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="mx-auto max-w-md space-y-3">
    <!-- Dismissable Success Toast (Pure CSS Checkbox) -->
    <div class="has-[input[name=toast-dismiss-1]:checked]:hidden flex items-start justify-between gap-3 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-lg shadow-black/5 dark:shadow-black/40">
      <div class="flex items-start gap-3 min-w-0">
        <span class="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </span>
        <div class="min-w-0">
          <p class="text-xs font-semibold text-gray-900 dark:text-white">Production deploy complete</p>
          <p class="mt-0.5 text-[11px] text-gray-500 dark:text-zinc-400">v2.6.0 is now live across 18 edge regions.</p>
        </div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" class="cursor-pointer rounded-lg bg-gray-100 dark:bg-zinc-800 px-2.5 py-1 text-[11px] font-semibold text-gray-700 dark:text-zinc-200 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors">
          Undo
        </button>
        <label title="Dismiss toast" class="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-gray-700 dark:hover:text-zinc-200 transition-colors">
          <input type="checkbox" name="toast-dismiss-1" class="sr-only" />
          <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </label>
      </div>
    </div>

    <!-- Background Progress Toast -->
    <div class="has-[input[name=toast-dismiss-2]:checked]:hidden rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-md shadow-black/5 dark:shadow-black/30 space-y-2.5">
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5">
          <span class="h-4 w-4 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin"></span>
          <p class="text-xs font-semibold text-gray-900 dark:text-white">Exporting 1,240 records...</p>
        </div>
        <div class="flex items-center gap-2">
          <span class="font-mono text-[11px] text-indigo-600 dark:text-indigo-400">68%</span>
          <label title="Dismiss toast" class="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-gray-700 dark:hover:text-zinc-200 transition-colors">
            <input type="checkbox" name="toast-dismiss-2" class="sr-only" />
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </label>
        </div>
      </div>
      <div class="h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-zinc-800">
        <div class="h-full w-[68%] rounded-full bg-indigo-600"></div>
      </div>
    </div>

    <!-- Error / Retry Toast -->
    <div class="has-[input[name=toast-dismiss-3]:checked]:hidden flex items-center justify-between gap-3 rounded-2xl border border-rose-200 dark:border-rose-500/30 bg-rose-50/90 dark:bg-rose-950/40 p-4 shadow-sm">
      <div class="flex items-center gap-3 min-w-0">
        <span class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400">
          <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
        </span>
        <div class="min-w-0">
          <p class="truncate text-xs font-semibold text-rose-900 dark:text-rose-200">Webhook delivery failed</p>
          <p class="truncate text-[11px] text-rose-700 dark:text-rose-300/80">Endpoint returned HTTP 503</p>
        </div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" class="cursor-pointer rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-500 transition-colors">
          Retry
        </button>
        <label title="Dismiss toast" class="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-colors">
          <input type="checkbox" name="toast-dismiss-3" class="sr-only" />
          <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </label>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Stacked Notification Toasts"
    description="Sonner-style toast feed with Undo/Retry actions, progress state, and working pure-CSS dismiss toggles."
    :html-block="htmlBlock"
  />
</template>
