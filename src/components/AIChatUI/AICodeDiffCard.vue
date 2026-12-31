<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="group/diff mx-auto max-w-3xl overflow-hidden rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
    <!-- Diff File Header -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 dark:border-zinc-800 bg-gray-50/80 dark:bg-zinc-950/80 px-4 py-3">
      <div class="flex items-center gap-2.5 min-w-0">
        <span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
          </svg>
        </span>
        <span class="truncate font-mono text-xs font-semibold text-gray-900 dark:text-zinc-100">src/lib/session.ts</span>
        <span class="rounded-md bg-emerald-50 dark:bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">+4</span>
        <span class="rounded-md bg-rose-50 dark:bg-rose-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-rose-700 dark:text-rose-400">-2</span>
      </div>

      <!-- Pure-CSS Accept / Reject Toggle -->
      <div class="flex items-center gap-1.5">
        <label class="cursor-pointer rounded-lg border border-gray-200 dark:border-zinc-700 px-2.5 py-1 text-xs font-medium text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 has-[:checked]:border-rose-500 has-[:checked]:bg-rose-50 dark:has-[:checked]:bg-rose-500/15 has-[:checked]:text-rose-700 dark:has-[:checked]:text-rose-300 transition-colors">
          <input type="radio" name="ai-diff-status" value="reject" class="sr-only" />
          Reject
        </label>
        <label class="cursor-pointer rounded-lg border border-gray-200 dark:border-zinc-700 px-2.5 py-1 text-xs font-medium text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 has-[:checked]:border-emerald-500 has-[:checked]:bg-emerald-50 dark:has-[:checked]:bg-emerald-500/15 has-[:checked]:text-emerald-700 dark:has-[:checked]:text-emerald-300 transition-colors">
          <input type="radio" name="ai-diff-status" value="accept" checked class="sr-only" />
          Accept Patch
        </label>
      </div>
    </div>

    <!-- Unified Code Diff Lines -->
    <div class="overflow-x-auto font-mono text-xs leading-6">
      <div class="flex px-4 text-gray-500 dark:text-zinc-500">
        <span class="w-8 shrink-0 select-none">41</span>
        <span class="w-4 shrink-0 select-none">&nbsp;</span>
        <span>export async function verifySession(token: string) {</span>
      </div>
      <div class="flex bg-rose-50/90 dark:bg-rose-500/10 px-4 text-rose-800 dark:text-rose-300">
        <span class="w-8 shrink-0 select-none text-rose-400">42</span>
        <span class="w-4 shrink-0 select-none">-</span>
        <span>  const payload = decodeJwt(token)</span>
      </div>
      <div class="flex bg-rose-50/90 dark:bg-rose-500/10 px-4 text-rose-800 dark:text-rose-300">
        <span class="w-8 shrink-0 select-none text-rose-400">43</span>
        <span class="w-4 shrink-0 select-none">-</span>
        <span>  return payload?.sub ?? null</span>
      </div>
      <div class="flex bg-emerald-50/90 dark:bg-emerald-500/10 px-4 text-emerald-800 dark:text-emerald-300">
        <span class="w-8 shrink-0 select-none text-emerald-500">42</span>
        <span class="w-4 shrink-0 select-none">+</span>
        <span>  const { payload } = await jwtVerify(token, getPublicKey(), {</span>
      </div>
      <div class="flex bg-emerald-50/90 dark:bg-emerald-500/10 px-4 text-emerald-800 dark:text-emerald-300">
        <span class="w-8 shrink-0 select-none text-emerald-500">43</span>
        <span class="w-4 shrink-0 select-none">+</span>
        <span>    issuer: process.env.AUTH_ISSUER,</span>
      </div>
      <div class="flex bg-emerald-50/90 dark:bg-emerald-500/10 px-4 text-emerald-800 dark:text-emerald-300">
        <span class="w-8 shrink-0 select-none text-emerald-500">44</span>
        <span class="w-4 shrink-0 select-none">+</span>
        <span>  })</span>
      </div>
      <div class="flex bg-emerald-50/90 dark:bg-emerald-500/10 px-4 text-emerald-800 dark:text-emerald-300">
        <span class="w-8 shrink-0 select-none text-emerald-500">45</span>
        <span class="w-4 shrink-0 select-none">+</span>
        <span>  return payload.sub ?? null</span>
      </div>
      <div class="flex px-4 text-gray-500 dark:text-zinc-500">
        <span class="w-8 shrink-0 select-none">46</span>
        <span class="w-4 shrink-0 select-none">&nbsp;</span>
        <span>}</span>
      </div>
    </div>

    <!-- Status Bar -->
    <div class="flex items-center justify-between border-t border-gray-100 dark:border-zinc-800 bg-gray-50/60 dark:bg-zinc-950/60 px-4 py-2 text-[11px] text-gray-500 dark:text-zinc-400">
      <span class="hidden group-has-[input[value=accept]:checked]/diff:inline text-emerald-600 dark:text-emerald-400 font-medium">Ready to apply verified signature check</span>
      <span class="hidden group-has-[input[value=reject]:checked]/diff:inline text-rose-600 dark:text-rose-400 font-medium">Patch discarded · keeping original code</span>
      <span>TypeScript · 1 hunk</span>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="AI Inline Code Diff & Patch"
    description="Unified AI code patch preview with +/- syntax highlights and pure-CSS Accept/Reject controls."
    :html-block="htmlBlock"
  />
</template>
