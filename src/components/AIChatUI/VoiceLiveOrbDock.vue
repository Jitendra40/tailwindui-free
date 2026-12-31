<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-14 px-4 sm:px-6">
  <div class="group/voice mx-auto max-w-md rounded-3xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 text-center shadow-lg shadow-indigo-500/5 space-y-6">
    <!-- Top Live Status -->
    <div class="flex items-center justify-between">
      <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
        <span class="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
        Live Voice · 01:24
      </span>
      <span class="rounded-full bg-gray-100 dark:bg-zinc-800 px-2.5 py-1 text-[11px] font-medium text-gray-600 dark:text-zinc-300">
        2.5 Live Audio
      </span>
    </div>

    <!-- Ambient Pulsing Orb -->
    <div class="relative mx-auto flex h-32 w-32 items-center justify-center">
      <span class="absolute inset-0 rounded-full bg-indigo-500/20 blur-xl animate-pulse"></span>
      <span class="absolute inset-2 rounded-full border border-indigo-400/30 animate-ping [animation-duration:2.6s]"></span>
      <div class="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 shadow-xl shadow-indigo-500/30">
        <!-- Audio Waveform Bars -->
        <div class="flex items-center gap-1">
          <span class="h-3 w-1 rounded-full bg-white/85 animate-pulse"></span>
          <span class="h-7 w-1 rounded-full bg-white animate-pulse [animation-delay:150ms]"></span>
          <span class="h-10 w-1 rounded-full bg-white animate-pulse [animation-delay:300ms]"></span>
          <span class="h-6 w-1 rounded-full bg-white animate-pulse [animation-delay:150ms]"></span>
          <span class="h-4 w-1 rounded-full bg-white/85 animate-pulse"></span>
        </div>
      </div>
    </div>

    <!-- Live Transcript Preview (toggled by Captions checkbox) -->
    <div class="rounded-2xl border border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950/70 px-4 py-3 text-xs leading-relaxed text-gray-700 dark:text-zinc-300 group-has-[input[name=voice-captions]:not(:checked)]/voice:hidden">
      "Sure — I can split your checkout layout into two steps and verify mobile contrast."
    </div>

    <!-- Interactive Voice Controls -->
    <div class="flex items-center justify-center gap-3">
      <label class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 px-3.5 py-2 text-xs font-medium text-gray-700 dark:text-zinc-200 transition-colors hover:bg-gray-100 dark:hover:bg-zinc-700 has-[:checked]:border-rose-400 has-[:checked]:bg-rose-50 dark:has-[:checked]:bg-rose-500/15 has-[:checked]:text-rose-700 dark:has-[:checked]:text-rose-300">
        <input type="checkbox" class="sr-only" />
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
        </svg>
        <span>Mute</span>
      </label>

      <label class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 px-3.5 py-2 text-xs font-medium text-gray-700 dark:text-zinc-200 transition-colors hover:bg-gray-100 dark:hover:bg-zinc-700 has-[:checked]:border-indigo-400 has-[:checked]:bg-indigo-50 dark:has-[:checked]:bg-indigo-500/15 has-[:checked]:text-indigo-700 dark:has-[:checked]:text-indigo-300">
        <input type="checkbox" name="voice-captions" checked class="sr-only" />
        <span>Captions</span>
      </label>

      <button type="button" class="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-rose-500 active:scale-95 transition-all">
        End
      </button>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Voice & Live Mode Orb Dock"
    description="Multimodal AI voice session card with pulsing ambient orb, waveform bars, mute toggle, and live captions."
    :html-block="htmlBlock"
  />
</template>
