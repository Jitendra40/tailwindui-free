<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<div class="bg-white py-12 sm:py-16">
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-2xl">
      <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">From the blog</h2>
      <p class="mt-2 text-lg leading-8 text-gray-600">Insights and practical guides for product engineering teams.</p>
      <div class="mt-10 space-y-16 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-16">
        <article class="flex max-w-xl flex-col items-start justify-between">
          <div class="flex items-center gap-x-4 text-xs">
            <time datetime="2026-04-16" class="text-gray-500">Apr 16, 2026</time>
            <a href="javascript:void(0)" class="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100">Growth</a>
          </div>
          <div class="group relative">
            <h3 class="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
              <a href="javascript:void(0)">
                <span class="absolute inset-0"></span>
                Boost your trial-to-paid conversion rate
              </a>
            </h3>
            <p class="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">Practical onboarding tweaks, clearer pricing tiers, and interactive product tours that help teams adopt faster.</p>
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
        </article>
        <article class="flex max-w-xl flex-col items-start justify-between">
          <div class="flex items-center gap-x-4 text-xs">
            <time datetime="2026-04-10" class="text-gray-500">Apr 10, 2026</time>
            <a href="javascript:void(0)" class="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100">Engineering</a>
          </div>
          <div class="group relative">
            <h3 class="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
              <a href="javascript:void(0)">
                <span class="absolute inset-0"></span>
                Shipping zero-downtime static frontends
              </a>
            </h3>
            <p class="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">Keep release cycles predictable with automated type checks, lightweight asset bundles, and atomic edge deployments.</p>
          </div>
          <div class="relative mt-8 flex items-center gap-x-4">
            <div class="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500">
                L
            </div>
            <div class="text-sm leading-6">
              <p class="font-semibold text-gray-900">
                <a href="javascript:void(0)">
                  <span class="absolute inset-0"></span>
                  Lindsay Walton
                </a>
              </p>
              <p class="text-gray-600">Front-end Developer</p>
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
  <PreviewWrapper title="Single Column" description="Centered stacked list." :html-block="htmlBlock" />
</template>
