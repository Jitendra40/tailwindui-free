<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="mx-auto max-w-3xl space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h3 class="text-sm font-semibold text-gray-900 dark:text-white">Select AI Model Profile</h3>
        <p class="text-xs text-gray-500 dark:text-zinc-400">Click any tier to preview active radio state styling.</p>
      </div>
      <span class="rounded-full bg-gray-200/80 dark:bg-zinc-800 px-2.5 py-1 text-[11px] font-mono text-gray-700 dark:text-zinc-300">Auto-Routing Ready</span>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
      <!-- Option 1 -->
      <label class="group relative flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:hover:border-indigo-500/40 has-[:checked]:border-indigo-600 dark:has-[:checked]:border-indigo-500 has-[:checked]:ring-2 has-[:checked]:ring-indigo-500/20 motion-reduce:transform-none">
        <input type="radio" name="ai-model-tier" value="flash" class="sr-only" />
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="rounded-lg bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">Fast</span>
            <span class="font-mono text-[11px] text-gray-400 dark:text-zinc-500">1M ctx</span>
          </div>
          <p class="text-sm font-semibold text-gray-900 dark:text-white">Flash 2.5</p>
          <p class="text-xs leading-relaxed text-gray-500 dark:text-zinc-400">Low-latency chat, autocomplete, and high-volume classification.</p>
        </div>
        <div class="mt-4 flex items-center justify-between border-t border-gray-100 dark:border-zinc-800 pt-3 text-[11px] font-medium text-gray-600 dark:text-zinc-400">
          <span>Speed</span>
          <span class="text-emerald-600 dark:text-emerald-400 font-semibold">320 tok/s</span>
        </div>
      </label>

      <!-- Option 2 (Default Checked) -->
      <label class="group relative flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:hover:border-indigo-500/40 has-[:checked]:border-indigo-600 dark:has-[:checked]:border-indigo-500 has-[:checked]:ring-2 has-[:checked]:ring-indigo-500/20 motion-reduce:transform-none">
        <input type="radio" name="ai-model-tier" value="balanced" checked class="sr-only" />
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="rounded-lg bg-indigo-50 dark:bg-indigo-500/15 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">Default</span>
            <span class="font-mono text-[11px] text-gray-400 dark:text-zinc-500">200K ctx</span>
          </div>
          <p class="text-sm font-semibold text-gray-900 dark:text-white">Sonnet Workspace</p>
          <p class="text-xs leading-relaxed text-gray-500 dark:text-zinc-400">Balanced coding, UI generation, and tool orchestration.</p>
        </div>
        <div class="mt-4 flex items-center justify-between border-t border-gray-100 dark:border-zinc-800 pt-3 text-[11px] font-medium text-gray-600 dark:text-zinc-400">
          <span>Quality</span>
          <span class="text-indigo-600 dark:text-indigo-400 font-semibold">Daily Driver</span>
        </div>
      </label>

      <!-- Option 3 -->
      <label class="group relative flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:hover:border-indigo-500/40 has-[:checked]:border-indigo-600 dark:has-[:checked]:border-indigo-500 has-[:checked]:ring-2 has-[:checked]:ring-indigo-500/20 motion-reduce:transform-none">
        <input type="radio" name="ai-model-tier" value="deep" class="sr-only" />
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="rounded-lg bg-violet-50 dark:bg-violet-500/15 px-2 py-0.5 text-[11px] font-semibold text-violet-700 dark:text-violet-300">Reasoning</span>
            <span class="font-mono text-[11px] text-gray-400 dark:text-zinc-500">1M ctx</span>
          </div>
          <p class="text-sm font-semibold text-gray-900 dark:text-white">Deep Think Pro</p>
          <p class="text-xs leading-relaxed text-gray-500 dark:text-zinc-400">Complex systems planning, audits, and multi-file architecture.</p>
        </div>
        <div class="mt-4 flex items-center justify-between border-t border-gray-100 dark:border-zinc-800 pt-3 text-[11px] font-medium text-gray-600 dark:text-zinc-400">
          <span>Thinking</span>
          <span class="text-violet-600 dark:text-violet-400 font-semibold">Deep Step</span>
        </div>
      </label>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="AI Model & Mode Switcher Bar"
    description="Interactive 3-column model selector cards using pure CSS radio peer states and balanced grid heights."
    :html-block="htmlBlock"
  />
</template>
