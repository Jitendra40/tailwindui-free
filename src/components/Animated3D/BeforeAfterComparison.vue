<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-12 px-4 sm:px-6">
  <div class="mx-auto max-w-2xl space-y-3">
    <div class="flex items-center justify-between text-xs text-gray-500 dark:text-zinc-400">
      <span class="font-semibold text-gray-900 dark:text-white">Interactive Split Comparison</span>
      <span>Drag the bottom-right handle to compare</span>
    </div>

    <!-- Split Frame -->
    <div class="relative h-64 w-full overflow-hidden rounded-2xl border border-gray-200 dark:border-zinc-800 shadow-lg select-none">
      <!-- Bottom Layer: After (2027 Dark AI UI) -->
      <div class="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-slate-950 via-indigo-950 to-zinc-950 p-6 text-white">
        <div class="flex items-center justify-between">
          <span class="rounded-full border border-indigo-400/30 bg-indigo-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-200">After · 2027 Glass UI</span>
          <span class="font-mono text-[11px] text-emerald-400">99.98% uptime</span>
        </div>
        <div class="space-y-2">
          <p class="text-2xl font-bold tracking-tight">14,820 <span class="text-xs font-medium text-emerald-400">+38.4%</span></p>
          <p class="text-xs text-indigo-200/80">Adaptive gradients, crisp typography, and ambient contrast.</p>
        </div>
        <div class="grid grid-cols-3 gap-2">
          <div class="rounded-xl bg-white/10 p-2.5 backdrop-blur-xs">
            <p class="text-[10px] text-indigo-200">Latency</p>
            <p class="text-xs font-bold">18ms</p>
          </div>
          <div class="rounded-xl bg-white/10 p-2.5 backdrop-blur-xs">
            <p class="text-[10px] text-indigo-200">Cache</p>
            <p class="text-xs font-bold">98.4%</p>
          </div>
          <div class="rounded-xl bg-white/10 p-2.5 backdrop-blur-xs">
            <p class="text-[10px] text-indigo-200">Tokens</p>
            <p class="text-xs font-bold">1.4M</p>
          </div>
        </div>
      </div>

      <!-- Top Resizable Layer: Before (Legacy Light UI) -->
      <div class="relative h-full w-1/2 min-w-[16%] max-w-full resize-x overflow-hidden border-r-2 border-indigo-500 bg-white shadow-2xl">
        <div class="flex h-full w-[42rem] flex-col justify-between bg-gray-100 p-6 text-gray-800">
          <div class="flex items-center justify-between">
            <span class="rounded-md border border-gray-300 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-gray-700">Before · Legacy Card</span>
            <span class="font-mono text-[11px] text-gray-500">v1.0 static</span>
          </div>
          <div class="space-y-2">
            <p class="text-2xl font-bold tracking-tight text-gray-900">10,710 <span class="text-xs font-medium text-gray-500">baseline</span></p>
            <p class="text-xs text-gray-600">Flat borders, uniform gray tiles, and static metrics.</p>
          </div>
          <div class="grid grid-cols-3 gap-2">
            <div class="rounded-md border border-gray-300 bg-white p-2.5">
              <p class="text-[10px] text-gray-500">Latency</p>
              <p class="text-xs font-bold">44ms</p>
            </div>
            <div class="rounded-md border border-gray-300 bg-white p-2.5">
              <p class="text-[10px] text-gray-500">Cache</p>
              <p class="text-xs font-bold">81.0%</p>
            </div>
            <div class="rounded-md border border-gray-300 bg-white p-2.5">
              <p class="text-[10px] text-gray-500">Tokens</p>
              <p class="text-xs font-bold">620K</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Before & After Split Comparison"
    description="Zero-JS CSS resize-x split comparison slider to contrast legacy vs modern UI states."
    :html-block="htmlBlock"
  />
</template>
