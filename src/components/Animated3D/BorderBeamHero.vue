<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="relative overflow-hidden bg-slate-950 py-20 px-6 text-white">
  <!-- Background Grid & Glow -->
  <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_20%,#000_65%,transparent_100%)]"></div>
  <div class="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-500/25 blur-[110px]"></div>

  <div class="relative mx-auto max-w-4xl text-center">
    <!-- Animated Conic Border Pill -->
    <div class="inline-flex rounded-full p-[1px] relative overflow-hidden mb-6">
      <span class="animate-tailui-border-spin pointer-events-none absolute inset-[-100%] bg-[conic-gradient(from_90deg_at_50%_50%,#4f46e5_0%,#06b6d4_50%,#4f46e5_100%)]"></span>
      <span class="relative inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-1.5 text-xs font-medium text-indigo-200">
        <span class="h-1.5 w-1.5 rounded-full bg-indigo-400"></span>
        Introducing Border Beam &amp; Shimmer Actions
      </span>
    </div>

    <h1 class="text-3xl font-extrabold tracking-tight sm:text-5xl leading-tight">
      Ship polished interfaces with
      <span class="bg-gradient-to-r from-indigo-300 via-white to-cyan-300 bg-clip-text text-transparent">
        zero design guesswork
      </span>
    </h1>

    <p class="mx-auto mt-5 max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
      High-craft hero headers, glowing borders, and responsive UI sections ready to drop into Tailwind CSS v4 apps.
    </p>

    <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
      <!-- Shimmer Primary CTA -->
      <a
        href="javascript:void(0)"
        class="animate-tailui-shimmer inline-flex items-center gap-2 rounded-xl border border-indigo-400/40 bg-[linear-gradient(110deg,#4f46e5,45%,#818cf8,55%,#4f46e5)] bg-[length:200%_100%] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-transform hover:scale-[1.02] active:scale-[0.98] motion-reduce:transform-none">
        <span>Get Started Free</span>
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </a>

      <a
        href="javascript:void(0)"
        class="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10">
        Live Demo
      </a>
    </div>

    <!-- Elevated App Preview Frame with Rotating Border Beam -->
    <div class="relative mt-14 rounded-2xl p-[1px] overflow-hidden shadow-2xl shadow-indigo-500/10">
      <div class="animate-tailui-border-spin pointer-events-none absolute inset-[-120%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_280deg,#6366f1_330deg,#22d3ee_360deg)] opacity-75"></div>
      <div class="relative rounded-2xl bg-slate-900/95 p-6 text-left border border-white/5">
        <div class="flex items-center gap-2 pb-4 border-b border-white/10">
          <span class="h-2.5 w-2.5 rounded-full bg-rose-500/80"></span>
          <span class="h-2.5 w-2.5 rounded-full bg-amber-400/80"></span>
          <span class="h-2.5 w-2.5 rounded-full bg-emerald-400/80"></span>
          <span class="ml-3 text-xs font-mono text-slate-400">tailui-registry.json</span>
        </div>
        <div class="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="rounded-xl bg-slate-950/80 p-4 border border-white/5">
            <p class="text-xs text-slate-400">Components</p>
            <p class="mt-1 text-2xl font-bold text-white">290+</p>
          </div>
          <div class="rounded-xl bg-slate-950/80 p-4 border border-white/5">
            <p class="text-xs text-slate-400">Frameworks</p>
            <p class="mt-1 text-2xl font-bold text-indigo-300">HTML · Vue · React</p>
          </div>
          <div class="rounded-xl bg-slate-950/80 p-4 border border-white/5">
            <p class="text-xs text-slate-400">License</p>
            <p class="mt-1 text-2xl font-bold text-emerald-400">MIT Free</p>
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
    title="Border Beam Spotlight Hero"
    description="Cinematic SaaS hero with animated conic border beam, grid mask, and shimmer CTA."
    :html-block="htmlBlock"
  />
</template>
