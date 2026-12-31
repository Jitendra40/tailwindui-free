<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="mx-auto max-w-4xl space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h3 class="text-base font-semibold text-gray-900 dark:text-white">Workflow Showcase Deck</h3>
        <p class="text-xs text-gray-500 dark:text-zinc-400">Scroll horizontally with trackpad or touch — pure CSS snap-x.</p>
      </div>
      <span class="rounded-full bg-gray-200/80 dark:bg-zinc-800 px-2.5 py-1 font-mono text-[11px] text-gray-600 dark:text-zinc-300">snap-x</span>
    </div>

    <!-- Horizontal Snap-X Track -->
    <div class="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth">
      <article class="snap-center shrink-0 w-72 sm:w-80 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs flex flex-col justify-between">
        <div class="space-y-2.5">
          <span class="inline-flex rounded-lg bg-indigo-50 dark:bg-indigo-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">01 · Prompt</span>
          <h4 class="text-sm font-semibold text-gray-900 dark:text-white">Zero-Setup Registry</h4>
          <p class="text-xs leading-relaxed text-gray-500 dark:text-zinc-400">Pull individual Tailwind v4 Vue or React components straight from shadcn CLI.</p>
        </div>
        <div class="mt-5 pt-3 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between text-[11px] text-gray-500 dark:text-zinc-400">
          <span>Zero dependencies</span>
          <span class="font-semibold text-indigo-600 dark:text-indigo-400">Explore →</span>
        </div>
      </article>

      <article class="snap-center shrink-0 w-72 sm:w-80 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs flex flex-col justify-between">
        <div class="space-y-2.5">
          <span class="inline-flex rounded-lg bg-emerald-50 dark:bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">02 · Tokens</span>
          <h4 class="text-sm font-semibold text-gray-900 dark:text-white">Token-Friendly AI Specs</h4>
          <p class="text-xs leading-relaxed text-gray-500 dark:text-zinc-400">Copy compact ~150-token summaries so coding agents recreate layouts accurately.</p>
        </div>
        <div class="mt-5 pt-3 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between text-[11px] text-gray-500 dark:text-zinc-400">
          <span>llms.txt ready</span>
          <span class="font-semibold text-emerald-600 dark:text-emerald-400">Explore →</span>
        </div>
      </article>

      <article class="snap-center shrink-0 w-72 sm:w-80 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs flex flex-col justify-between">
        <div class="space-y-2.5">
          <span class="inline-flex rounded-lg bg-violet-50 dark:bg-violet-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-violet-700 dark:text-violet-300">03 · Themes</span>
          <h4 class="text-sm font-semibold text-gray-900 dark:text-white">Adaptive Dark Mode</h4>
          <p class="text-xs leading-relaxed text-gray-500 dark:text-zinc-400">Switch accent presets and light/dark surfaces with clean semantic CSS variables.</p>
        </div>
        <div class="mt-5 pt-3 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between text-[11px] text-gray-500 dark:text-zinc-400">
          <span>6 color scales</span>
          <span class="font-semibold text-violet-600 dark:text-violet-400">Explore →</span>
        </div>
      </article>

      <article class="snap-center shrink-0 w-72 sm:w-80 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs flex flex-col justify-between">
        <div class="space-y-2.5">
          <span class="inline-flex rounded-lg bg-sky-50 dark:bg-sky-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300">04 · Motion</span>
          <h4 class="text-sm font-semibold text-gray-900 dark:text-white">Accessible Micro-Motion</h4>
          <p class="text-xs leading-relaxed text-gray-500 dark:text-zinc-400">Respects prefers-reduced-motion automatically on every 3D tilt and transform.</p>
        </div>
        <div class="mt-5 pt-3 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between text-[11px] text-gray-500 dark:text-zinc-400">
          <span>Pure CSS</span>
          <span class="font-semibold text-sky-600 dark:text-sky-400">Explore →</span>
        </div>
      </article>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Scroll-Snap Horizontal Card Deck"
    description="Zero-JS responsive horizontal carousel using CSS snap-x snap-mandatory alignment."
    :html-block="htmlBlock"
  />
</template>
