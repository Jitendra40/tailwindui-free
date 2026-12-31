<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="mx-auto max-w-3xl space-y-8">
    <!-- Minimal Gemini-style Greeting -->
    <div class="space-y-2 text-center">
      <div class="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/25">
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13.085 17.205L12 21l-1.085-3.795a6 6 0 00-4.12-4.12L3 12l3.795-1.085a6 6 0 004.12-4.12L12 3l1.085 3.795a6 6 0 004.12 4.12L21 12l-3.795 1.085a6 6 0 00-4.12 4.12z" />
        </svg>
      </div>
      <h2 class="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">
        Hello, Alex
      </h2>
      <p class="text-base sm:text-lg font-medium bg-gradient-to-r from-indigo-600 via-violet-500 to-sky-500 dark:from-indigo-300 dark:via-violet-300 dark:to-sky-300 bg-clip-text text-transparent">
        What would you like to build or explore today?
      </p>
    </div>

    <!-- 4-Card Starter Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
      <button type="button" class="group flex h-full flex-col justify-between rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 p-4 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:hover:border-indigo-500/40 hover:shadow-md cursor-pointer motion-reduce:transform-none">
        <div class="flex items-start justify-between gap-3">
          <span class="text-sm font-semibold text-gray-900 dark:text-zinc-100">Summarize product specs</span>
          <span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          </span>
        </div>
        <p class="mt-2 text-xs text-gray-500 dark:text-zinc-400">Extract crisp milestones and blockers from a 12-page RFC.</p>
      </button>

      <button type="button" class="group flex h-full flex-col justify-between rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 p-4 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:hover:border-indigo-500/40 hover:shadow-md cursor-pointer motion-reduce:transform-none">
        <div class="flex items-start justify-between gap-3">
          <span class="text-sm font-semibold text-gray-900 dark:text-zinc-100">Debug TypeScript race condition</span>
          <span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
            </svg>
          </span>
        </div>
        <p class="mt-2 text-xs text-gray-500 dark:text-zinc-400">Inspect async state updates and suggest deterministic locks.</p>
      </button>

      <button type="button" class="group flex h-full flex-col justify-between rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 p-4 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:hover:border-indigo-500/40 hover:shadow-md cursor-pointer motion-reduce:transform-none">
        <div class="flex items-start justify-between gap-3">
          <span class="text-sm font-semibold text-gray-900 dark:text-zinc-100">Design SQL schema migration</span>
          <span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375" />
            </svg>
          </span>
        </div>
        <p class="mt-2 text-xs text-gray-500 dark:text-zinc-400">Zero-downtime Postgres index and backfill migration plan.</p>
      </button>

      <button type="button" class="group flex h-full flex-col justify-between rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 p-4 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:hover:border-indigo-500/40 hover:shadow-md cursor-pointer motion-reduce:transform-none">
        <div class="flex items-start justify-between gap-3">
          <span class="text-sm font-semibold text-gray-900 dark:text-zinc-100">Draft release changelog</span>
          <span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          </span>
        </div>
        <p class="mt-2 text-xs text-gray-500 dark:text-zinc-400">Turn merged PR titles into clear customer release notes.</p>
      </button>
    </div>

    <!-- Clean Pill Prompt Input -->
    <div class="rounded-full border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
      <div class="flex items-center gap-2">
        <button type="button" title="Add file" aria-label="Add file" class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-500 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>

        <input
          type="text"
          placeholder="Ask Gemini anything..."
          aria-label="Prompt input"
          class="min-w-0 flex-1 bg-transparent text-sm text-gray-900 dark:text-zinc-100 placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:outline-none"
        />

        <div class="relative inline-flex shrink-0 items-center">
          <select
            aria-label="Select AI model"
            class="field-sizing-content appearance-none cursor-pointer rounded-full bg-gray-100 dark:bg-zinc-800 py-1 pl-2.5 pr-6 text-[11px] font-medium leading-4 text-gray-700 dark:text-zinc-300 hover:bg-gray-200/80 dark:hover:bg-zinc-700/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 transition-colors"
          >
            <option value="2.5-pro" class="bg-white text-gray-900 dark:bg-zinc-900 dark:text-zinc-100">2.5 Pro</option>
            <option value="2.5-flash" class="bg-white text-gray-900 dark:bg-zinc-900 dark:text-zinc-100">2.5 Flash</option>
            <option value="2.5-flash-lite" class="bg-white text-gray-900 dark:bg-zinc-900 dark:text-zinc-100">2.5 Flash-Lite</option>
            <option value="deep-research" class="bg-white text-gray-900 dark:bg-zinc-900 dark:text-zinc-100">Deep Research</option>
          </select>
          <svg class="pointer-events-none absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 text-gray-500 dark:text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>

        <button type="button" title="Send prompt" aria-label="Send prompt" class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white shadow-sm hover:bg-indigo-500 active:scale-95 transition-all cursor-pointer">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Gemini Welcome & Starter Grid"
    description="Minimalist Gemini-inspired welcome greeting with prompt starter cards and rounded pill composer."
    :html-block="htmlBlock"
  />
</template>
