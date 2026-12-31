<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="group/approval mx-auto max-w-2xl rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm space-y-4">
    <!-- Tool Request Header -->
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div class="flex items-center gap-3">
        <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-1 ring-amber-200 dark:ring-amber-500/25">
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
        </span>
        <div>
          <div class="flex items-center gap-2">
            <h3 class="text-sm font-semibold text-gray-900 dark:text-white">Approval Required</h3>
            <span class="rounded-full bg-amber-50 dark:bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">Elevated · Write</span>
          </div>
          <p class="text-xs text-gray-500 dark:text-zinc-400">Coding Agent wants to execute a database migration tool</p>
        </div>
      </div>

      <span class="hidden group-has-[input[value=once]:checked]/approval:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
        <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
        Approved once
      </span>
      <span class="hidden group-has-[input[value=always]:checked]/approval:inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-2.5 py-1 text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
        <span class="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
        Trusted for session
      </span>
      <span class="hidden group-has-[input[value=deny]:checked]/approval:inline-flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-500/10 px-2.5 py-1 text-[11px] font-medium text-rose-700 dark:text-rose-300">
        <span class="h-1.5 w-1.5 rounded-full bg-rose-500"></span>
        Blocked
      </span>
    </div>

    <!-- Command Preview -->
    <div class="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-950 p-3.5 font-mono text-xs text-zinc-200 overflow-x-auto">
      <div class="flex items-center justify-between text-[11px] text-zinc-400 pb-2 mb-2 border-b border-zinc-800">
        <span>tool: run_shell_command</span>
        <span>cwd: /srv/api</span>
      </div>
      <p class="text-emerald-400">$ npx prisma migrate deploy --schema=./prisma/prod.schema</p>
    </div>

    <!-- Collapsible Arguments -->
    <details class="group rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-950/60">
      <summary class="flex cursor-pointer list-none items-center justify-between px-3.5 py-2 text-xs font-medium text-gray-600 dark:text-zinc-300">
        <span>Inspect target tables &amp; dry-run diff</span>
        <svg class="h-4 w-4 text-gray-400 transition-transform duration-200 group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </summary>
      <div class="border-t border-gray-200/80 dark:border-zinc-800 px-3.5 py-2.5 text-xs font-mono text-gray-600 dark:text-zinc-400 space-y-1">
        <p>+ CREATE INDEX CONCURRENTLY idx_sessions_user_id ON sessions(user_id);</p>
        <p>+ ALTER TABLE sessions ADD COLUMN last_active_at TIMESTAMPTZ;</p>
      </div>
    </details>

    <!-- Pure-CSS Decision Radio Bar -->
    <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-gray-100 dark:border-zinc-800">
      <span class="text-[11px] text-gray-500 dark:text-zinc-400">Select an action to respond</span>
      <div class="flex flex-wrap items-center gap-2">
        <label class="cursor-pointer rounded-xl border border-gray-200 dark:border-zinc-700 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 has-[:checked]:border-rose-500 has-[:checked]:bg-rose-50 dark:has-[:checked]:bg-rose-500/15 has-[:checked]:text-rose-700 dark:has-[:checked]:text-rose-300 transition-colors">
          <input type="radio" name="tool-approval-decision" value="deny" class="sr-only" />
          Deny
        </label>
        <label class="cursor-pointer rounded-xl border border-gray-200 dark:border-zinc-700 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50 dark:has-[:checked]:bg-indigo-500/15 has-[:checked]:text-indigo-700 dark:has-[:checked]:text-indigo-300 transition-colors">
          <input type="radio" name="tool-approval-decision" value="always" class="sr-only" />
          Always Allow
        </label>
        <label class="cursor-pointer rounded-xl border border-emerald-600 bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-emerald-500 has-[:checked]:ring-2 has-[:checked]:ring-emerald-500/40 transition-all">
          <input type="radio" name="tool-approval-decision" value="once" checked class="sr-only" />
          Allow Once
        </label>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Tool Approval & Permission Card"
    description="Human-in-the-loop agent confirmation card with command preview, expandable diff, and decision toggles."
    :html-block="htmlBlock"
  />
</template>
