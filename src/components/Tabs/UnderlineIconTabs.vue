<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="group/utabs mx-auto max-w-2xl rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-4">
    <!-- Underline Icon Tabs -->
    <div class="flex items-center gap-6 border-b border-gray-200 dark:border-zinc-800 overflow-x-auto">
      <label class="inline-flex shrink-0 cursor-pointer items-center gap-2 border-b-2 border-transparent pb-3 text-xs font-semibold text-gray-500 dark:text-zinc-400 transition-colors hover:text-gray-900 dark:hover:text-white has-[:checked]:border-indigo-600 dark:has-[:checked]:border-indigo-400 has-[:checked]:text-indigo-600 dark:has-[:checked]:text-indigo-400">
        <input type="radio" name="underline-tabs-demo" value="preview" checked class="sr-only" />
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span>Preview</span>
      </label>

      <label class="inline-flex shrink-0 cursor-pointer items-center gap-2 border-b-2 border-transparent pb-3 text-xs font-semibold text-gray-500 dark:text-zinc-400 transition-colors hover:text-gray-900 dark:hover:text-white has-[:checked]:border-indigo-600 dark:has-[:checked]:border-indigo-400 has-[:checked]:text-indigo-600 dark:has-[:checked]:text-indigo-400">
        <input type="radio" name="underline-tabs-demo" value="code" class="sr-only" />
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
        </svg>
        <span>Code</span>
      </label>

      <label class="inline-flex shrink-0 cursor-pointer items-center gap-2 border-b-2 border-transparent pb-3 text-xs font-semibold text-gray-500 dark:text-zinc-400 transition-colors hover:text-gray-900 dark:hover:text-white has-[:checked]:border-indigo-600 dark:has-[:checked]:border-indigo-400 has-[:checked]:text-indigo-600 dark:has-[:checked]:text-indigo-400">
        <input type="radio" name="underline-tabs-demo" value="logs" class="sr-only" />
        <span>Build Logs</span>
        <span class="rounded-full bg-gray-100 dark:bg-zinc-800 px-1.5 py-0.5 text-[10px] font-medium text-gray-600 dark:text-zinc-300">3</span>
      </label>
    </div>

    <!-- Panels -->
    <div class="hidden group-has-[input[value=preview]:checked]/utabs:block text-xs text-gray-600 dark:text-zinc-300 leading-relaxed">
      Interactive live UI preview rendered with Tailwind CSS v4 design tokens and dark mode overrides.
    </div>

    <div class="hidden group-has-[input[value=code]:checked]/utabs:block rounded-xl bg-gray-950 p-3.5 font-mono text-xs text-indigo-300 overflow-x-auto">
      npx shadcn@latest add https://tailui.in/r/react/tabs-underline-icon-tabs.json
    </div>

    <div class="hidden group-has-[input[value=logs]:checked]/utabs:block space-y-1.5 font-mono text-xs text-gray-600 dark:text-zinc-400">
      <p><span class="text-emerald-500">[ok]</span> Compiled 303 registry JSON schemas</p>
      <p><span class="text-emerald-500">[ok]</span> Typecheck passed with 0 errors</p>
      <p><span class="text-emerald-500">[ok]</span> Bundle gzip size 110.2 kB</p>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Underline Icon Tabs"
    description="Underline navigation tabs with icons, count badges, and zero-JS panel switching."
    :html-block="htmlBlock"
  />
</template>
