<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-14 px-4 sm:px-6">
  <div class="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
    <!-- Plan 1 -->
    <div class="group h-full [perspective:1200px]">
      <div class="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm transition-all duration-500 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateX(4deg)_rotateY(-5deg)_translateY(-6px)] group-hover:shadow-xl group-hover:shadow-indigo-500/10 motion-reduce:transform-none">
        <div class="pointer-events-none absolute -inset-12 bg-gradient-to-tr from-transparent via-indigo-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
        <div class="relative space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-semibold text-gray-900 dark:text-white">Starter</h3>
            <span class="rounded-full bg-gray-100 dark:bg-zinc-800 px-2.5 py-0.5 text-[11px] font-medium text-gray-600 dark:text-zinc-300">Open Source</span>
          </div>
          <p class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">$0 <span class="text-sm font-normal text-gray-500 dark:text-zinc-400">/ forever</span></p>
          <p class="text-sm text-gray-600 dark:text-zinc-400">Copy-paste HTML, Vue, and React components for side projects.</p>
          <ul class="space-y-2 pt-2 text-xs text-gray-600 dark:text-zinc-300">
            <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>All 290+ Tailwind v4 blocks</li>
            <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>Dark &amp; light mode presets</li>
            <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>MIT commercial license</li>
          </ul>
        </div>
        <button type="button" class="relative mt-6 w-full cursor-pointer rounded-xl border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 px-4 py-2.5 text-xs font-semibold text-gray-900 dark:text-white shadow-[0_3px_0_0_#d1d5db] dark:shadow-[0_3px_0_0_#27272a] transition-all active:translate-y-0.5 active:shadow-none">
          Copy Registry
        </button>
      </div>
    </div>

    <!-- Plan 2 (Highlighted 3D Gloss Tier) -->
    <div class="group h-full [perspective:1200px]">
      <div class="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border-2 border-indigo-600 dark:border-indigo-500 bg-white dark:bg-zinc-900 p-6 shadow-xl shadow-indigo-500/15 transition-all duration-500 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateX(5deg)_translateY(-8px)] group-hover:shadow-2xl group-hover:shadow-indigo-500/25 motion-reduce:transform-none">
        <div class="pointer-events-none absolute -inset-12 bg-gradient-to-tr from-transparent via-indigo-500/15 to-cyan-500/10 opacity-40 transition-opacity duration-500 group-hover:opacity-100"></div>
        <div class="relative space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-semibold text-gray-900 dark:text-white">Pro Team</h3>
            <span class="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">Popular</span>
          </div>
          <p class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">$29 <span class="text-sm font-normal text-gray-500 dark:text-zinc-400">/ seat</span></p>
          <p class="text-sm text-gray-600 dark:text-zinc-400">Private component registries, design tokens sync, and team review.</p>
          <ul class="space-y-2 pt-2 text-xs text-gray-600 dark:text-zinc-300">
            <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>Custom branded shadcn CLI</li>
            <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>Unlimited AI Spec presets</li>
            <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>Figma variables bridge</li>
          </ul>
        </div>
        <button type="button" class="relative mt-6 w-full cursor-pointer rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_4px_0_0_#3730a3] transition-all hover:bg-indigo-500 active:translate-y-1 active:shadow-none">
          Start Pro Trial
        </button>
      </div>
    </div>

    <!-- Plan 3 -->
    <div class="group h-full [perspective:1200px]">
      <div class="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm transition-all duration-500 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateX(4deg)_rotateY(5deg)_translateY(-6px)] group-hover:shadow-xl group-hover:shadow-indigo-500/10 motion-reduce:transform-none">
        <div class="pointer-events-none absolute -inset-12 bg-gradient-to-tr from-transparent via-indigo-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
        <div class="relative space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-semibold text-gray-900 dark:text-white">Enterprise</h3>
            <span class="rounded-full bg-gray-100 dark:bg-zinc-800 px-2.5 py-0.5 text-[11px] font-medium text-gray-600 dark:text-zinc-300">Custom</span>
          </div>
          <p class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Custom</p>
          <p class="text-sm text-gray-600 dark:text-zinc-400">Dedicated design system engineering and SSO private registry hosting.</p>
          <ul class="space-y-2 pt-2 text-xs text-gray-600 dark:text-zinc-300">
            <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>SOC2 audit &amp; SLA support</li>
            <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>Multi-brand token packages</li>
            <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>Dedicated UI architect</li>
          </ul>
        </div>
        <button type="button" class="relative mt-6 w-full cursor-pointer rounded-xl border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 px-4 py-2.5 text-xs font-semibold text-gray-900 dark:text-white shadow-[0_3px_0_0_#d1d5db] dark:shadow-[0_3px_0_0_#27272a] transition-all active:translate-y-0.5 active:shadow-none">
          Contact Sales
        </button>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="3D Gloss & Elevation Plan Cards"
    description="Equal-height 3D perspective pricing tiers with diagonal sheen overlay and tactile 3D CTA press buttons."
    :html-block="htmlBlock"
  />
</template>
