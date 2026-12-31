<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="mx-auto max-w-3xl">
    <div class="rounded-3xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-sm transition-all focus-within:border-indigo-400 dark:focus-within:border-indigo-500/60 focus-within:shadow-lg focus-within:shadow-indigo-500/5">
      <!-- Attached Context Chips -->
      <div class="mb-3 flex flex-wrap items-center gap-2">
        <span class="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 dark:border-zinc-700/80 bg-gray-50 dark:bg-zinc-800/80 px-2.5 py-1 text-xs font-medium text-gray-700 dark:text-zinc-200">
          <svg class="h-3.5 w-3.5 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
          </svg>
          api-architecture.pdf
          <span class="text-[10px] text-gray-400 dark:text-zinc-500">42 KB</span>
        </span>
        <span class="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300">
          @src/router/index.ts
        </span>
      </div>

      <!-- Prompt Textarea -->
      <textarea
        rows="3"
        aria-label="Message Claude"
        placeholder="How can Claude help you today? Paste code, ask for a refactor, or type / for commands..."
        class="w-full resize-none bg-transparent text-sm leading-relaxed text-gray-900 dark:text-zinc-100 placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:outline-none"
      ></textarea>

      <!-- Bottom Action Toolbar -->
      <div class="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 dark:border-zinc-800 pt-3">
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" title="Attach files" aria-label="Attach files" class="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-gray-200 dark:border-zinc-700/80 text-gray-500 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.112 2.13" />
            </svg>
          </button>

          <!-- Interactive Extended Thinking Toggle Chip -->
          <label class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-gray-200 dark:border-zinc-700/80 px-2.5 py-1.5 text-xs font-medium text-gray-600 dark:text-zinc-300 transition-colors hover:bg-gray-100 dark:hover:bg-zinc-800 has-[:checked]:border-indigo-400 dark:has-[:checked]:border-indigo-500/50 has-[:checked]:bg-indigo-50 dark:has-[:checked]:bg-indigo-500/15 has-[:checked]:text-indigo-700 dark:has-[:checked]:text-indigo-300">
            <input type="checkbox" checked class="sr-only" />
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
            </svg>
            <span>Extended thinking</span>
          </label>

          <!-- Interactive Search Toggle Chip -->
          <label class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-gray-200 dark:border-zinc-700/80 px-2.5 py-1.5 text-xs font-medium text-gray-600 dark:text-zinc-300 transition-colors hover:bg-gray-100 dark:hover:bg-zinc-800 has-[:checked]:border-indigo-400 dark:has-[:checked]:border-indigo-500/50 has-[:checked]:bg-indigo-50 dark:has-[:checked]:bg-indigo-500/15 has-[:checked]:text-indigo-700 dark:has-[:checked]:text-indigo-300">
            <input type="checkbox" class="sr-only" />
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" />
            </svg>
            <span>Web search</span>
          </label>
        </div>

        <div class="flex items-center gap-2 ml-auto">
          <span class="rounded-xl px-2.5 py-1 text-xs font-medium text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800">
            Claude Sonnet
          </span>
          <button type="button" title="Send message" aria-label="Send message" class="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm hover:bg-indigo-500 active:scale-95 transition-all cursor-pointer">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Claude Multimodal Prompt Composer"
    description="Clean rounded Claude-style chat box with context pills and interactive thinking/search mode toggles."
    :html-block="htmlBlock"
  />
</template>
