<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<div class="bg-gray-50 dark:bg-zinc-950 py-14 px-6 flex flex-col items-center justify-center gap-10">
  <!-- Floating Glass Dock -->
  <nav aria-label="Quick dock" class="inline-flex items-end gap-2 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 px-3 py-2.5 shadow-xl shadow-black/5 dark:shadow-black/40 backdrop-blur-md">
    <a href="javascript:void(0)" title="Home" class="group relative flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-zinc-200 transition-all duration-200 hover:-translate-y-2 hover:scale-115 hover:bg-indigo-600 hover:text-white hover:shadow-lg hover:shadow-indigo-500/30 motion-reduce:transform-none">
      <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
        <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    </a>
    <a href="javascript:void(0)" title="Search" class="group relative flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-zinc-200 transition-all duration-200 hover:-translate-y-2 hover:scale-115 hover:bg-indigo-600 hover:text-white hover:shadow-lg hover:shadow-indigo-500/30 motion-reduce:transform-none">
      <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
      </svg>
    </a>
    <a href="javascript:void(0)" title="Components" class="group relative flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-zinc-200 transition-all duration-200 hover:-translate-y-2 hover:scale-115 hover:bg-indigo-600 hover:text-white hover:shadow-lg hover:shadow-indigo-500/30 motion-reduce:transform-none">
      <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
        <path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    </a>
    <div class="mx-1 h-7 w-px bg-gray-200 dark:bg-zinc-700 self-center"></div>
    <a href="javascript:void(0)" title="Settings" class="group relative flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-zinc-200 transition-all duration-200 hover:-translate-y-2 hover:scale-115 hover:bg-indigo-600 hover:text-white hover:shadow-lg hover:shadow-indigo-500/30 motion-reduce:transform-none">
      <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
        <path stroke-linecap="round" stroke-linejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 01-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.397.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.107-1.204l-.527-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894z" />
        <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    </a>
  </nav>

  <!-- Shimmer & Tactile 3D Press Buttons -->
  <div class="flex flex-wrap items-center justify-center gap-4">
    <button type="button" class="animate-tailui-shimmer cursor-pointer rounded-xl bg-[linear-gradient(110deg,var(--color-indigo-600),45%,var(--color-indigo-400),55%,var(--color-indigo-600))] bg-[length:200%_100%] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition-transform hover:scale-105 active:scale-95 motion-reduce:transform-none">
      Shimmer Action
    </button>

    <button type="button" class="cursor-pointer rounded-xl border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-gray-900 dark:text-white shadow-[0_4px_0_0_#d1d5db] dark:shadow-[0_4px_0_0_#27272a] transition-all hover:-translate-y-0.5 active:translate-y-1 active:shadow-none motion-reduce:transform-none">
      Tactile 3D Press
    </button>
  </div>
</div>
`
</script>

<template>
  <PreviewWrapper
    title="Glass Dock & Shimmer Buttons"
    description="Interactive floating glass dock navigation paired with shimmer and tactile 3D-press actions."
    :html-block="htmlBlock"
  />
</template>
