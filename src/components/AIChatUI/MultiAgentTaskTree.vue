<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="mx-auto max-w-3xl rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-5">
    <!-- Orchestrator Header -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 dark:border-zinc-800 pb-4">
      <div class="flex items-center gap-3">
        <span class="relative flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
          <svg class="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
          </svg>
        </span>
        <div>
          <h3 class="text-sm font-semibold text-gray-900 dark:text-white">Multi-Agent Run · Refactor Auth Middleware</h3>
          <p class="text-xs text-gray-500 dark:text-zinc-400">3 subagents coordinated · 1.8s elapsed</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <span class="rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-2.5 py-1 text-[11px] font-medium text-indigo-700 dark:text-indigo-300">2/3 Complete</span>
        <span class="rounded-full bg-gray-100 dark:bg-zinc-800 px-2.5 py-1 font-mono text-[11px] text-gray-600 dark:text-zinc-300">4.2k tok</span>
      </div>
    </div>

    <!-- Subagent Lanes -->
    <div class="space-y-3">
      <!-- Agent 1: Completed -->
      <details class="group rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-950/60" open>
        <summary class="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3">
          <div class="flex items-center gap-3 min-w-0">
            <span class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </span>
            <div class="min-w-0">
              <p class="truncate text-xs font-semibold text-gray-900 dark:text-white">Codebase Researcher</p>
              <p class="truncate text-[11px] text-gray-500 dark:text-zinc-400">Mapped 14 route guards and JWT verification helpers</p>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span class="font-mono text-[11px] text-gray-500 dark:text-zinc-400">0.6s</span>
            <svg class="h-4 w-4 text-gray-400 transition-transform duration-200 group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
        </summary>
        <div class="border-t border-gray-200/80 dark:border-zinc-800 px-4 py-2.5 font-mono text-[11px] text-gray-600 dark:text-zinc-400 space-y-1">
          <p>grep: "verifyAccessToken" → 6 call sites found</p>
          <p>read: src/middleware/session.ts (L18-L64)</p>
        </div>
      </details>

      <!-- Agent 2: Running -->
      <details class="group rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/40 dark:bg-indigo-500/5">
        <summary class="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3">
          <div class="flex items-center gap-3 min-w-0">
            <span class="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600/15">
              <span class="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-indigo-400 opacity-75"></span>
              <span class="relative inline-flex h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400"></span>
            </span>
            <div class="min-w-0">
              <p class="truncate text-xs font-semibold text-gray-900 dark:text-white">Patch Author</p>
              <p class="truncate text-[11px] text-indigo-700 dark:text-indigo-300">Writing refresh-token rotation &amp; unit tests...</p>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span class="rounded-full bg-indigo-100 dark:bg-indigo-500/20 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:text-indigo-300">Running</span>
            <svg class="h-4 w-4 text-gray-400 transition-transform duration-200 group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
        </summary>
        <div class="border-t border-indigo-200/60 dark:border-indigo-500/20 px-4 py-2.5 font-mono text-[11px] text-gray-600 dark:text-zinc-400 space-y-1">
          <p>edit: src/middleware/session.ts (+24/-9)</p>
          <p>write: tests/session.spec.ts</p>
        </div>
      </details>

      <!-- Agent 3: Queued -->
      <div class="flex items-center justify-between gap-3 rounded-xl border border-dashed border-gray-200 dark:border-zinc-800 px-4 py-3 opacity-80">
        <div class="flex items-center gap-3 min-w-0">
          <span class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-zinc-800 text-gray-400">
            <span class="h-1.5 w-1.5 rounded-full bg-gray-400"></span>
          </span>
          <div class="min-w-0">
            <p class="truncate text-xs font-semibold text-gray-700 dark:text-zinc-300">Build &amp; Security Verifier</p>
            <p class="truncate text-[11px] text-gray-500 dark:text-zinc-400">Waiting for Patch Author before running test suite</p>
          </div>
        </div>
        <span class="rounded-full bg-gray-100 dark:bg-zinc-800 px-2 py-0.5 text-[10px] font-medium text-gray-500 dark:text-zinc-400">Queued</span>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Multi-Agent Execution Tree"
    description="Orchestrator status card showing parallel subagents, live execution indicators, and collapsible tool call logs."
    :html-block="htmlBlock"
  />
</template>
