<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<div class="bg-white py-12 sm:py-16">
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Latest Updates</h2>
      <p class="mt-2 text-lg leading-8 text-gray-600">Everything you need to know about our latest platform releases.</p>
    </div>
    <div class="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
      <article class="flex flex-col items-start justify-between">
        <div class="relative w-full">
          <div class="aspect-[16/9] w-full rounded-2xl bg-gray-100 object-cover sm:aspect-[2/1] lg:aspect-[3/2] flex items-center justify-center text-gray-400 bg-gray-200">
              <svg class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
          </div>
          <div class="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10"></div>
        </div>
        <div class="max-w-xl">
          <div class="mt-8 flex items-center gap-x-4 text-xs">
            <time datetime="2026-04-16" class="text-gray-500">Apr 16, 2026</time>
            <a href="javascript:void(0)" class="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100">Design</a>
          </div>
          <div class="group relative">
            <h3 class="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
              <a href="javascript:void(0)">
                <span class="absolute inset-0"></span>
                Modern design systems with Tailwind v4
              </a>
            </h3>
            <p class="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">How CSS-first theme variables simplify multi-brand tokens, responsive grids, and accessible dark mode.</p>
          </div>
          <div class="relative mt-8 flex items-center gap-x-4">
            <div class="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500">
                A
            </div>
            <div class="text-sm leading-6">
              <p class="font-semibold text-gray-900">
                <a href="javascript:void(0)">
                  <span class="absolute inset-0"></span>
                  Andrea Smith
                </a>
              </p>
              <p class="text-gray-600">Lead Designer</p>
            </div>
          </div>
        </div>
      </article>
      <article class="flex flex-col items-start justify-between">
        <div class="relative w-full">
          <div class="aspect-[16/9] w-full rounded-2xl bg-gray-100 object-cover sm:aspect-[2/1] lg:aspect-[3/2] flex items-center justify-center text-gray-400 bg-gray-200">
              <svg class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
          </div>
          <div class="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10"></div>
        </div>
        <div class="max-w-xl">
          <div class="mt-8 flex items-center gap-x-4 text-xs">
            <time datetime="2026-04-10" class="text-gray-500">Apr 10, 2026</time>
            <a href="javascript:void(0)" class="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100">Product</a>
          </div>
          <div class="group relative">
            <h3 class="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
              <a href="javascript:void(0)">
                <span class="absolute inset-0"></span>
                AI-ready component registries
              </a>
            </h3>
            <p class="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">Distribute clean UI blocks through static JSON schemas so teams and coding agents install components in seconds.</p>
          </div>
          <div class="relative mt-8 flex items-center gap-x-4">
             <div class="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500">
                J
            </div>
            <div class="text-sm leading-6">
              <p class="font-semibold text-gray-900">
                <a href="javascript:void(0)">
                  <span class="absolute inset-0"></span>
                  Jordan Lee
                </a>
              </p>
              <p class="text-gray-600">Product Manager</p>
            </div>
          </div>
        </div>
      </article>
      <article class="flex flex-col items-start justify-between">
        <div class="relative w-full">
           <div class="aspect-[16/9] w-full rounded-2xl bg-gray-100 object-cover sm:aspect-[2/1] lg:aspect-[3/2] flex items-center justify-center text-gray-400 bg-gray-200">
              <svg class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
          </div>
          <div class="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10"></div>
        </div>
        <div class="max-w-xl">
          <div class="mt-8 flex items-center gap-x-4 text-xs">
            <time datetime="2026-03-28" class="text-gray-500">Mar 28, 2026</time>
            <a href="javascript:void(0)" class="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100">Engineering</a>
          </div>
          <div class="group relative">
            <h3 class="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
              <a href="javascript:void(0)">
                <span class="absolute inset-0"></span>
                Scaling our global edge network
              </a>
            </h3>
            <p class="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">Sub-20ms cache hits across 40+ regions with zero-config TLS and automated preview builds.</p>
          </div>
          <div class="relative mt-8 flex items-center gap-x-4">
             <div class="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500">
                D
            </div>
            <div class="text-sm leading-6">
              <p class="font-semibold text-gray-900">
                <a href="javascript:void(0)">
                  <span class="absolute inset-0"></span>
                  David Wilson
                </a>
              </p>
              <p class="text-gray-600">VP of Engineering</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  </div>
</div>
`
</script>

<template>
  <PreviewWrapper title="Three Column with Images" description="Boxed layout with feature images." :html-block="htmlBlock" />
</template>
