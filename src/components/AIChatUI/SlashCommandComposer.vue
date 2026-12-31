<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="mx-auto max-w-2xl space-y-3">
    <!-- Floating Slash Command & Context Popover -->
    <div class="overflow-hidden rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xl shadow-black/5 dark:shadow-black/40">
      <div class="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800 px-4 py-2 text-[11px] font-medium text-gray-500 dark:text-zinc-400">
        <span>Slash Commands &amp; Context</span>
        <span class="font-mono">↑↓ to choose · Tab to insert</span>
      </div>

      <div class="p-1.5 space-y-0.5">
        <button type="button" class="flex w-full cursor-pointer items-center justify-between rounded-xl bg-indigo-50 dark:bg-indigo-500/15 px-3 py-2 text-left transition-colors">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="rounded-lg bg-indigo-600 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">/fix</span>
            <span class="truncate text-xs font-medium text-gray-900 dark:text-white">Diagnose error and propose minimal patch</span>
          </div>
          <kbd class="shrink-0 rounded border border-indigo-200 dark:border-indigo-500/30 bg-white dark:bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-indigo-700 dark:text-indigo-300">↵</kbd>
        </button>

        <button type="button" class="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-gray-50 dark:hover:bg-zinc-800/70 transition-colors">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="rounded-lg bg-gray-100 dark:bg-zinc-800 px-2 py-0.5 font-mono text-[11px] font-semibold text-gray-700 dark:text-zinc-200">/test</span>
            <span class="truncate text-xs text-gray-600 dark:text-zinc-300">Generate Vitest or Playwright specs for current diff</span>
          </div>
          <kbd class="shrink-0 rounded border border-gray-200 dark:border-zinc-700 px-1.5 py-0.5 font-mono text-[10px] text-gray-400">Tab</kbd>
        </button>

        <button type="button" class="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-gray-50 dark:hover:bg-zinc-800/70 transition-colors">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="rounded-lg bg-gray-100 dark:bg-zinc-800 px-2 py-0.5 font-mono text-[11px] font-semibold text-gray-700 dark:text-zinc-200">@file</span>
            <span class="truncate text-xs text-gray-600 dark:text-zinc-300">Attach workspace file or git commit context</span>
          </div>
          <kbd class="shrink-0 rounded border border-gray-200 dark:border-zinc-700 px-1.5 py-0.5 font-mono text-[10px] text-gray-400">@</kbd>
        </button>
      </div>
    </div>

    <!-- Connected Prompt Input -->
    <div class="flex items-center gap-2.5 rounded-2xl border border-indigo-400 dark:border-indigo-500/60 bg-white dark:bg-zinc-900 px-3.5 py-2.5 shadow-sm ring-2 ring-indigo-500/15">
      <span class="rounded-md bg-indigo-100 dark:bg-indigo-500/20 px-2 py-0.5 font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">/fix</span>
      <input
        type="text"
        placeholder="auth token refresh loop on 401..."
        aria-label="Slash command prompt"
        class="min-w-0 flex-1 bg-transparent text-sm text-gray-900 dark:text-zinc-100 placeholder:text-gray-500 dark:placeholder:text-zinc-400 focus:outline-none"
      />
      <button type="button" class="shrink-0 cursor-pointer rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors">
        Send
      </button>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Slash Command & Context Composer"
    description="Cursor/Copilot-inspired floating /command and @file autocomplete popover anchored to a prompt input."
    :html-block="htmlBlock"
  />
</template>
