<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<div class="bg-gray-50 dark:bg-zinc-950 py-14 px-6">
  <div class="mx-auto max-w-5xl grid grid-cols-1 gap-8 md:grid-cols-3 items-stretch">
    <!-- 3D Tilt Card 1 -->
    <div class="group h-full [perspective:1200px]">
      <div class="relative flex h-full flex-col rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-6 shadow-sm transition-all duration-500 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateX(6deg)_rotateY(-8deg)_translateY(-6px)] group-hover:shadow-2xl group-hover:shadow-indigo-500/15 motion-reduce:transform-none">
        <div class="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-indigo-500/20 via-transparent to-purple-500/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
        <div class="relative flex h-full flex-col justify-between gap-6 [transform:translateZ(24px)] motion-reduce:transform-none">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500/20">
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
                </svg>
              </span>
              <span class="rounded-full bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">3D Depth</span>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Spatial UI Layer</h3>
              <p class="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">Pure CSS 3D perspective and elevated inner layers without heavy WebGL overhead.</p>
            </div>
          </div>
          <div class="mt-auto rounded-xl border border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-3 flex items-center justify-between text-xs">
            <span class="font-medium text-gray-700 dark:text-zinc-300">Render budget</span>
            <span class="font-mono font-semibold text-indigo-600 dark:text-indigo-400">0 KB JS</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 3D Tilt Card 2 -->
    <div class="group h-full [perspective:1200px]">
      <div class="relative flex h-full flex-col rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-6 shadow-sm transition-all duration-500 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateX(6deg)_rotateY(8deg)_translateY(-6px)] group-hover:shadow-2xl group-hover:shadow-indigo-500/15 motion-reduce:transform-none">
        <div class="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-indigo-500/20 via-transparent to-cyan-500/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
        <div class="relative flex h-full flex-col justify-between gap-6 [transform:translateZ(24px)] motion-reduce:transform-none">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500/20">
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              </span>
              <span class="rounded-full bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">60 FPS</span>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">GPU Accelerated</h3>
              <p class="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">Uses composited transform properties and respects reduced-motion preferences cleanly.</p>
            </div>
          </div>
          <div class="mt-auto rounded-xl border border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-3 flex items-center justify-between text-xs">
            <span class="font-medium text-gray-700 dark:text-zinc-300">Core Web Vitals</span>
            <span class="font-mono font-semibold text-emerald-600 dark:text-emerald-400">100 / 100</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 3D Tilt Card 3 -->
    <div class="group h-full [perspective:1200px]">
      <div class="relative flex h-full flex-col rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-6 shadow-sm transition-all duration-500 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateX(-6deg)_rotateY(-6deg)_translateY(-6px)] group-hover:shadow-2xl group-hover:shadow-indigo-500/15 motion-reduce:transform-none">
        <div class="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-indigo-500/20 via-transparent to-rose-500/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
        <div class="relative flex h-full flex-col justify-between gap-6 [transform:translateZ(24px)] motion-reduce:transform-none">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500/20">
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </span>
              <span class="rounded-full bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">CLI Ready</span>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">shadcn Compatible</h3>
              <p class="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">Drop into HTML, Vue 3, or React JSX, or install directly using Tailwind CSS variables.</p>
            </div>
          </div>
          <div class="mt-auto rounded-xl border border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-3 flex items-center justify-between text-xs">
            <span class="font-medium text-gray-700 dark:text-zinc-300">Dark Mode</span>
            <span class="font-mono font-semibold text-indigo-600 dark:text-indigo-400">Native</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
`
</script>

<template>
  <PreviewWrapper
    title="3D Perspective Tilt Cards"
    description="Hoverable CSS 3D depth cards with equal height alignment, elevated inner layers, and reduced-motion support."
    :html-block="htmlBlock"
  />
</template>
