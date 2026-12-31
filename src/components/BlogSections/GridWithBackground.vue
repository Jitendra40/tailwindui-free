<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<div class="bg-gray-900 py-12 sm:py-16">
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">From the blog</h2>
      <p class="mt-2 text-lg leading-8 text-gray-300">Engineering notes and growth playbooks from our product team.</p>
    </div>
    <div class="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-500/10 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
       <article class="flex max-w-xl flex-col items-start justify-between">
        <div class="flex items-center gap-x-4 text-xs">
          <time datetime="2026-04-16" class="text-gray-400">Apr 16, 2026</time>
          <a href="javascript:void(0)" class="relative z-10 rounded-full bg-gray-800 px-3 py-1.5 font-medium text-gray-300 hover:bg-gray-700">Growth</a>
        </div>
        <div class="group relative">
          <h3 class="mt-3 text-lg font-semibold leading-6 text-white group-hover:text-gray-300">
            <a href="javascript:void(0)">
              <span class="absolute inset-0"></span>
              Boost checkout conversion with faster UI
            </a>
          </h3>
          <p class="mt-5 line-clamp-3 text-sm leading-6 text-gray-300">Reducing layout shifts and simplifying form validation helped B2B teams turn more free trials into annual seats.</p>
        </div>
      </article>
      <article class="flex max-w-xl flex-col items-start justify-between">
        <div class="flex items-center gap-x-4 text-xs">
          <time datetime="2026-04-10" class="text-gray-400">Apr 10, 2026</time>
          <a href="javascript:void(0)" class="relative z-10 rounded-full bg-gray-800 px-3 py-1.5 font-medium text-gray-300 hover:bg-gray-700">Engineering</a>
        </div>
        <div class="group relative">
          <h3 class="mt-3 text-lg font-semibold leading-6 text-white group-hover:text-gray-300">
            <a href="javascript:void(0)">
              <span class="absolute inset-0"></span>
              Technical SEO checklist for modern SPAs
            </a>
          </h3>
          <p class="mt-5 line-clamp-3 text-sm leading-6 text-gray-300">How structured sitemaps, canonical tags, and fast edge caching keep client-rendered documentation discoverable.</p>
        </div>
      </article>
      <article class="flex max-w-xl flex-col items-start justify-between">
        <div class="flex items-center gap-x-4 text-xs">
          <time datetime="2026-03-28" class="text-gray-400">Mar 28, 2026</time>
          <a href="javascript:void(0)" class="relative z-10 rounded-full bg-gray-800 px-3 py-1.5 font-medium text-gray-300 hover:bg-gray-700">Product</a>
        </div>
        <div class="group relative">
          <h3 class="mt-3 text-lg font-semibold leading-6 text-white group-hover:text-gray-300">
            <a href="javascript:void(0)">
              <span class="absolute inset-0"></span>
              Building accessible dark mode themes
            </a>
          </h3>
          <p class="mt-5 line-clamp-3 text-sm leading-6 text-gray-300">Pair semantic CSS variables with contrast-checked surface tokens so your dashboard adapts cleanly everywhere.</p>
        </div>
      </article>
    </div>
  </div>
</div>
`
</script>

<template>
  <PreviewWrapper title="Dark Background" description="Blog section on dark background." :html-block="htmlBlock" />
</template>
