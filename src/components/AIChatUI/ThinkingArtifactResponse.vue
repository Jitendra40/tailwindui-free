<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="mx-auto max-w-3xl rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-5">
    <!-- Assistant Header -->
    <div class="flex items-center justify-between gap-3">
      <div class="flex items-center gap-2.5">
        <span class="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.085 17.205L12 21l-1.085-3.795a6 6 0 00-4.12-4.12L3 12l3.795-1.085a6 6 0 004.12-4.12L12 3l1.085 3.795a6 6 0 004.12 4.12L21 12l-3.795 1.085a6 6 0 00-4.12 4.12z" />
          </svg>
        </span>
        <div>
          <p class="text-sm font-semibold text-gray-900 dark:text-white">Assistant Response</p>
          <p class="text-[11px] text-gray-500 dark:text-zinc-400">Reasoning enabled · 1.2s</p>
        </div>
      </div>
      <span class="rounded-full bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">Verified sources</span>
    </div>

    <!-- Collapsible Reasoning Step (Claude / Gemini Show Thinking) -->
    <details class="group rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50/80 dark:bg-zinc-950/60" open>
      <summary class="flex cursor-pointer list-none items-center justify-between px-4 py-2.5 text-xs font-medium text-gray-700 dark:text-zinc-300">
        <span class="flex items-center gap-2">
          <span class="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
          Thought for 4 seconds · 3 steps
        </span>
        <svg class="h-4 w-4 text-gray-400 transition-transform duration-200 group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </summary>
      <div class="border-t border-gray-200/80 dark:border-zinc-800 px-4 py-3 text-xs leading-relaxed text-gray-600 dark:text-zinc-400 space-y-1">
        <p>1. Checked Tailwind v4 CSS variables so light, dark, and accent overrides stay synchronized.</p>
        <p>2. Removed runtime client hydration dependencies so the card drops cleanly into Vue or React.</p>
      </div>
    </details>

    <!-- Answer Copy with Inline Citation Pills -->
    <div class="text-sm leading-relaxed text-gray-700 dark:text-zinc-300 space-y-3">
      <p>
        Using CSS variables alongside pure CSS 3D perspective keeps interaction latency under 1ms and works reliably across SSR frameworks
        <span class="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-[10px] font-bold text-indigo-700 dark:text-indigo-300">1</span>.
        I generated an isolated component artifact below with adaptive light and dark styles
        <span class="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-[10px] font-bold text-indigo-700 dark:text-indigo-300">2</span>.
      </p>
    </div>

    <!-- Clickable Artifact Attachment Card -->
    <div class="group [perspective:900px]">
      <div class="flex items-center justify-between gap-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-3.5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-indigo-300 dark:group-hover:border-indigo-500/50 group-hover:shadow-md motion-reduce:transform-none">
        <div class="flex items-center gap-3 min-w-0">
          <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-600 dark:text-indigo-400">
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
            </svg>
          </span>
          <div class="min-w-0">
            <p class="truncate text-sm font-semibold text-gray-900 dark:text-white">PricingComparisonGrid.tsx</p>
            <p class="text-xs text-gray-500 dark:text-zinc-400">Artifact · React + Tailwind v4 · 142 lines</p>
          </div>
        </div>
        <button type="button" class="shrink-0 rounded-lg bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 px-3 py-1.5 text-xs font-semibold text-gray-800 dark:text-zinc-200 shadow-2xs hover:bg-gray-100 dark:hover:bg-zinc-800 cursor-pointer transition-colors">
          Open Artifact
        </button>
      </div>
    </div>

    <!-- Response Actions -->
    <div class="flex items-center justify-between pt-1 border-t border-gray-100 dark:border-zinc-800 text-xs text-gray-500 dark:text-zinc-400">
      <div class="flex items-center gap-1">
        <button type="button" class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer">
          <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
          </svg>
          Copy
        </button>
        <button type="button" class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer">
          <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
          </svg>
          Retry
        </button>
      </div>
      <span class="font-mono text-[11px]">~142 tokens</span>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Extended Thinking & Artifact Response"
    description="AI assistant message card with collapsible reasoning trace, source badges, and code artifact card."
    :html-block="htmlBlock"
  />
</template>
