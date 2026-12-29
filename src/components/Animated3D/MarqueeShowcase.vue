<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-white dark:bg-zinc-950 py-14 px-6 overflow-hidden">
  <div class="mx-auto max-w-5xl space-y-6">
    <div class="text-center">
      <p class="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">Developer Love</p>
      <h2 class="mt-2 text-2xl font-bold text-gray-900 dark:text-white">Smooth Infinite Marquee Strip</h2>
    </div>

    <div class="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div class="animate-tailui-marquee flex w-max gap-4 hover:[animation-play-state:paused]">
        <!-- Set 1 -->
        <div class="flex flex-col justify-between w-72 shrink-0 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 p-5">
          <p class="text-sm text-gray-700 dark:text-zinc-300 leading-relaxed">"Cleanest Tailwind v4 blocks without bloating our package.json."</p>
          <div class="mt-4 flex items-center gap-3">
            <div class="h-8 w-8 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">AK</div>
            <div>
              <p class="text-xs font-semibold text-gray-900 dark:text-white">Aarav Kapoor</p>
              <p class="text-[11px] text-gray-500 dark:text-zinc-400">Frontend Engineer</p>
            </div>
          </div>
        </div>

        <div class="flex flex-col justify-between w-72 shrink-0 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 p-5">
          <p class="text-sm text-gray-700 dark:text-zinc-300 leading-relaxed">"Switching between HTML, Vue, and React JSX saved hours on our MVP."</p>
          <div class="mt-4 flex items-center gap-3">
            <div class="h-8 w-8 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">SL</div>
            <div>
              <p class="text-xs font-semibold text-gray-900 dark:text-white">Sofia Lin</p>
              <p class="text-[11px] text-gray-500 dark:text-zinc-400">Product Designer</p>
            </div>
          </div>
        </div>

        <div class="flex flex-col justify-between w-72 shrink-0 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 p-5">
          <p class="text-sm text-gray-700 dark:text-zinc-300 leading-relaxed">"The shadcn CLI registry lets us pull only the exact sections we need."</p>
          <div class="mt-4 flex items-center gap-3">
            <div class="h-8 w-8 rounded-full bg-violet-600 text-white text-xs font-bold flex items-center justify-center">MR</div>
            <div>
              <p class="text-xs font-semibold text-gray-900 dark:text-white">Marcus Reed</p>
              <p class="text-[11px] text-gray-500 dark:text-zinc-400">Full-Stack Dev</p>
            </div>
          </div>
        </div>

        <!-- Set 2 (duplicate for seamless loop) -->
        <div class="flex flex-col justify-between w-72 shrink-0 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 p-5" aria-hidden="true">
          <p class="text-sm text-gray-700 dark:text-zinc-300 leading-relaxed">"Cleanest Tailwind v4 blocks without bloating our package.json."</p>
          <div class="mt-4 flex items-center gap-3">
            <div class="h-8 w-8 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">AK</div>
            <div>
              <p class="text-xs font-semibold text-gray-900 dark:text-white">Aarav Kapoor</p>
              <p class="text-[11px] text-gray-500 dark:text-zinc-400">Frontend Engineer</p>
            </div>
          </div>
        </div>

        <div class="flex flex-col justify-between w-72 shrink-0 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 p-5" aria-hidden="true">
          <p class="text-sm text-gray-700 dark:text-zinc-300 leading-relaxed">"Switching between HTML, Vue, and React JSX saved hours on our MVP."</p>
          <div class="mt-4 flex items-center gap-3">
            <div class="h-8 w-8 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">SL</div>
            <div>
              <p class="text-xs font-semibold text-gray-900 dark:text-white">Sofia Lin</p>
              <p class="text-[11px] text-gray-500 dark:text-zinc-400">Product Designer</p>
            </div>
          </div>
        </div>

        <div class="flex flex-col justify-between w-72 shrink-0 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 p-5" aria-hidden="true">
          <p class="text-sm text-gray-700 dark:text-zinc-300 leading-relaxed">"The shadcn CLI registry lets us pull only the exact sections we need."</p>
          <div class="mt-4 flex items-center gap-3">
            <div class="h-8 w-8 rounded-full bg-violet-600 text-white text-xs font-bold flex items-center justify-center">MR</div>
            <div>
              <p class="text-xs font-semibold text-gray-900 dark:text-white">Marcus Reed</p>
              <p class="text-[11px] text-gray-500 dark:text-zinc-400">Full-Stack Dev</p>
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
    title="Infinite Marquee Testimonials"
    description="Seamless dual-track marquee with gradient edge masks and pause-on-hover."
    :html-block="htmlBlock"
  />
</template>
