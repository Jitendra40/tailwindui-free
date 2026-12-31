<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<div class="bg-white py-12 sm:py-16">
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-2xl lg:max-w-4xl">
      <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Featured Stories</h2>
      <p class="mt-2 text-lg leading-8 text-gray-600">Engineering playbooks and product updates from our team.</p>
      <div class="mt-16 space-y-20 lg:mt-20 lg:space-y-20">
        <article class="relative isolate flex flex-col gap-8 lg:flex-row">
          <div class="relative aspect-[16/9] sm:aspect-[2/1] lg:aspect-square lg:w-64 lg:shrink-0 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-400">
             <svg class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
             <div class="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10"></div>
          </div>
          <div class="flex flex-col justify-between">
            <div class="flex items-center gap-x-4 text-xs">
              <time datetime="2026-04-16" class="text-gray-500">Apr 16, 2026</time>
              <a href="javascript:void(0)" class="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100">Growth</a>
            </div>
            <div class="group relative">
              <h3 class="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                <a href="javascript:void(0)">
                  <span class="absolute inset-0"></span>
                  Designing faster enterprise onboarding flows
                </a>
              </h3>
              <p class="mt-5 text-sm leading-6 text-gray-600">How we cut first-value activation time by 42% using progressive workspace setup, pre-filled templates, and inline team invites.</p>
            </div>
            <div class="relative mt-8 flex items-center gap-x-4">
              <div class="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500">
                  M
              </div>
              <div class="text-sm leading-6">
                <p class="font-semibold text-gray-900">
                  <a href="javascript:void(0)">
                    <span class="absolute inset-0"></span>
                    Michael Foster
                  </a>
                </p>
                <p class="text-gray-600">Co-Founder / CTO</p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </div>
</div>
`
</script>

<template>
  <PreviewWrapper title="Featured Post" description="Layout highlighting a single major post." :html-block="htmlBlock" />
</template>
