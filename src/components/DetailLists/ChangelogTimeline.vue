<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="mx-auto max-w-2xl rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs">
    <div class="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800 pb-4">
      <div>
        <h3 class="text-sm font-semibold text-gray-900 dark:text-white">Release Changelog</h3>
        <p class="text-xs text-gray-500 dark:text-zinc-400">Latest product updates and registry improvements.</p>
      </div>
      <span class="rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">RSS Feed</span>
    </div>

    <!-- Vertical Rail Timeline -->
    <ol class="relative mt-6 space-y-6 border-l border-gray-200 dark:border-zinc-800 pl-6">
      <li class="relative">
        <span class="absolute -left-[29px] top-1 flex h-2.5 w-2.5 rounded-full bg-indigo-600 ring-4 ring-white dark:ring-zinc-900"></span>
        <div class="flex flex-wrap items-center gap-2">
          <span class="font-mono text-xs font-bold text-gray-900 dark:text-white">v2.6.0</span>
          <span class="rounded-full bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">New</span>
          <time class="ml-auto text-[11px] text-gray-400 dark:text-zinc-500">Dec 29, 2026</time>
        </div>
        <p class="mt-1.5 text-xs leading-relaxed text-gray-600 dark:text-zinc-300">Added Agentic AI approval cards, pure-CSS tabs, and working model switcher pills across Vue and React exports.</p>
        <details class="mt-2 group">
          <summary class="cursor-pointer list-none text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
            View 3 release notes
          </summary>
          <ul class="mt-2 list-disc pl-4 space-y-1 text-[11px] text-gray-500 dark:text-zinc-400">
            <li>Zero-JS segmented pill and underline tabs via :has()</li>
            <li>Sonner-style dismissable notification toast stack</li>
            <li>Passkey and 6-digit OTP verification cards</li>
          </ul>
        </details>
      </li>

      <li class="relative">
        <span class="absolute -left-[29px] top-1 flex h-2.5 w-2.5 rounded-full bg-violet-500 ring-4 ring-white dark:ring-zinc-900"></span>
        <div class="flex flex-wrap items-center gap-2">
          <span class="font-mono text-xs font-bold text-gray-900 dark:text-white">v2.5.2</span>
          <span class="rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:text-indigo-300">Improved</span>
          <time class="ml-auto text-[11px] text-gray-400 dark:text-zinc-500">Dec 20, 2026</time>
        </div>
        <p class="mt-1.5 text-xs leading-relaxed text-gray-600 dark:text-zinc-300">Reduced AI Spec clipboard output to ~150 tokens and added accent color CSS variables.</p>
      </li>

      <li class="relative">
        <span class="absolute -left-[29px] top-1 flex h-2.5 w-2.5 rounded-full bg-gray-400 dark:bg-zinc-600 ring-4 ring-white dark:ring-zinc-900"></span>
        <div class="flex flex-wrap items-center gap-2">
          <span class="font-mono text-xs font-bold text-gray-900 dark:text-white">v2.5.0</span>
          <span class="rounded-full bg-amber-50 dark:bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-400">Fixed</span>
          <time class="ml-auto text-[11px] text-gray-400 dark:text-zinc-500">Dec 12, 2026</time>
        </div>
        <p class="mt-1.5 text-xs leading-relaxed text-gray-600 dark:text-zinc-300">Normalized SVG viewBox alignment and mobile iframe resize observer.</p>
      </li>
    </ol>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Product Changelog Timeline"
    description="Vertical rail release timeline with version badges, status pills, and collapsible notes."
    :html-block="htmlBlock"
  />
</template>
