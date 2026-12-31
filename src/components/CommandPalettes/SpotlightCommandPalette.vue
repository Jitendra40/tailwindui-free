<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-100/80 dark:bg-zinc-950 py-14 px-4 sm:px-6">
  <div class="mx-auto max-w-xl overflow-hidden rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl shadow-black/10 dark:shadow-black/50">
    <!-- Search Input Header -->
    <div class="flex items-center gap-3 border-b border-gray-100 dark:border-zinc-800 px-4 py-3.5">
      <svg class="h-4 w-4 shrink-0 text-gray-400 dark:text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
      </svg>
      <input
        type="text"
        placeholder="Type a command or search workspace..."
        aria-label="Command search"
        class="min-w-0 flex-1 bg-transparent text-sm text-gray-900 dark:text-zinc-100 placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:outline-none"
      />
      <kbd class="rounded-md border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] font-medium text-gray-500 dark:text-zinc-400">ESC</kbd>
    </div>

    <!-- Command Groups -->
    <div class="p-2 space-y-3">
      <div>
        <p class="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500">AI Workflows</p>
        <div class="mt-1 space-y-0.5">
          <button type="button" class="flex w-full cursor-pointer items-center justify-between rounded-xl bg-indigo-600 px-3 py-2.5 text-left text-white shadow-xs">
            <span class="flex items-center gap-2.5 text-xs font-medium">
              <svg class="h-4 w-4 text-indigo-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.085 17.205L12 21l-1.085-3.795a6 6 0 00-4.12-4.12L3 12l3.795-1.085a6 6 0 004.12-4.12L12 3l1.085 3.795a6 6 0 004.12 4.12L21 12l-3.795 1.085a6 6 0 00-4.12 4.12z" />
              </svg>
              Generate component with AI Spec
            </span>
            <kbd class="rounded bg-white/20 px-1.5 py-0.5 font-mono text-[10px] text-white">⌘G</kbd>
          </button>

          <button type="button" class="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-gray-700 dark:text-zinc-200 hover:bg-gray-100 dark:hover:bg-zinc-800/80 transition-colors">
            <span class="flex items-center gap-2.5 text-xs font-medium">
              <svg class="h-4 w-4 text-gray-400 dark:text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
              </svg>
              Copy React TSX Registry Command
            </span>
            <kbd class="rounded border border-gray-200 dark:border-zinc-700 px-1.5 py-0.5 font-mono text-[10px] text-gray-400">⌘C</kbd>
          </button>
        </div>
      </div>

      <div>
        <p class="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500">Navigation</p>
        <div class="mt-1 space-y-0.5">
          <button type="button" class="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-gray-700 dark:text-zinc-200 hover:bg-gray-100 dark:hover:bg-zinc-800/80 transition-colors">
            <span class="text-xs font-medium">Switch Theme (Light / Dark)</span>
            <kbd class="rounded border border-gray-200 dark:border-zinc-700 px-1.5 py-0.5 font-mono text-[10px] text-gray-400">⌘D</kbd>
          </button>
          <button type="button" class="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-gray-700 dark:text-zinc-200 hover:bg-gray-100 dark:hover:bg-zinc-800/80 transition-colors">
            <span class="text-xs font-medium">Open Workspace Settings</span>
            <kbd class="rounded border border-gray-200 dark:border-zinc-700 px-1.5 py-0.5 font-mono text-[10px] text-gray-400">⌘,</kbd>
          </button>
        </div>
      </div>
    </div>

    <!-- Footer Hints -->
    <div class="flex items-center justify-between border-t border-gray-100 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-950/60 px-4 py-2 text-[11px] text-gray-500 dark:text-zinc-400">
      <span>↑↓ Navigate · ↵ Select</span>
      <span>⌘K to toggle</span>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Spotlight ⌘K Command Palette"
    description="Raycast/Linear-style command launcher with grouped actions, active selection state, and keyboard shortcut badges."
    :html-block="htmlBlock"
  />
</template>
