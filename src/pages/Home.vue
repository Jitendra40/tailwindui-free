<script setup lang="ts">
import { computed, ref } from 'vue'
import { navigationData, getComponentCount } from '@/lib/navigation'
import { siteConfig } from '@/lib/siteConfig'
import { Bot, Briefcase, Check, ChevronRight, Heart, Sparkles, Terminal } from 'lucide-vue-next'

const copiedLlms = ref(false)
const copyLlmsUrl = async () => {
  try {
    await navigator.clipboard.writeText(`${siteConfig.url}/llms.txt`)
    copiedLlms.value = true
    setTimeout(() => {
      copiedLlms.value = false
    }, 1400)
  } catch (error) {
    console.error('Copy failed', error)
  }
}

const categories = computed(() => {
  return navigationData
    .flatMap(group => group.items)
    .sort((a, b) => {
      if (a.isNew && !b.isNew) return -1
      if (!a.isNew && b.isNew) return 1
      return a.name.localeCompare(b.name)
    })
})

const totalVariants = computed(() =>
  categories.value.reduce((sum, category) => sum + getComponentCount(category.href), 0),
)
</script>

<template>
  <div class="max-w-[1400px] mx-auto">
    <div class="relative overflow-hidden rounded-2xl bg-slate-950 py-10 text-center lg:py-12 shadow-2xl isolate ring-1 ring-white/10 mb-8">
      <!-- Techy Grid Background -->
      <div class="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      <!-- Gradient Glows -->
      <div class="absolute top-0 left-0 -z-10 h-64 w-64 bg-indigo-500/20 blur-[100px]"></div>
      <div class="absolute bottom-0 right-0 -z-10 h-64 w-64 bg-fuchsia-500/20 blur-[100px]"></div>

      <div class="mx-auto max-w-4xl px-6 relative z-10 space-y-5">
        <div class="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300 backdrop-blur-sm">
          <span class="flex h-2 w-2 rounded-full bg-indigo-400 mr-2 animate-pulse"></span>
          Tailwind CSS v4.3 • {{ totalVariants }}+ Free Components • Dark Mode &amp; shadcn CLI
        </div>

        <h1 class="text-2xl font-extrabold tracking-tight text-white sm:text-4xl leading-tight">
          Open Source &amp; AI-Friendly <br>
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300">Tailwind CSS v4 HTML Components</span>
        </h1>

        <p class="mx-auto max-w-3xl text-sm text-gray-400 leading-relaxed">
          Copy-paste HTML, Vue 3, and React JSX UI blocks—or install directly via the shadcn CLI without cloning the repository. Built for AI workflows with compact <strong class="text-white">AI Spec (~150 tokens)</strong> prompts, <code class="text-indigo-300">llms.txt</code> discovery, live Dark Mode, and lightweight 3D blocks.
        </p>

        <div class="flex flex-wrap justify-center gap-x-8 gap-y-3 pt-1">
          <div class="flex items-center gap-2 text-sm font-semibold text-white">
            <div class="flex h-6 w-6 items-center justify-center rounded-full bg-green-500/20 ring-1 ring-green-500/50 text-green-400">
              <Check class="h-3.5 w-3.5" />
            </div>
            HTML / Vue / React
          </div>
          <div class="flex items-center gap-2 text-sm font-semibold text-white">
            <div class="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/20 ring-1 ring-blue-500/50 text-blue-400">
              <Check class="h-3.5 w-3.5" />
            </div>
            shadcn CLI Registry
          </div>
          <div class="flex items-center gap-2 text-sm font-semibold text-white">
            <div class="flex h-6 w-6 items-center justify-center rounded-full bg-purple-500/20 ring-1 ring-purple-500/50 text-purple-400">
              <Check class="h-3.5 w-3.5" />
            </div>
            Dark Mode &amp; 3D UI
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3 pt-3">
          <RouterLink
            to="/animated-3d"
            class="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-500 transition-colors">
            <Sparkles class="h-3.5 w-3.5" />
            Explore Animated &amp; 3D Blocks
          </RouterLink>
          <RouterLink
            to="/ai-chat-ui"
            class="inline-flex items-center gap-2 rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-4 py-2 text-xs font-semibold text-indigo-200 hover:bg-indigo-500/25 transition-colors">
            <Bot class="h-3.5 w-3.5 text-indigo-300" />
            Explore AI Chat UI
          </RouterLink>
          <button
            type="button"
            @click="copyLlmsUrl"
            class="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors">
            <Terminal class="h-3.5 w-3.5 text-emerald-400" />
            {{ copiedLlms ? 'Copied llms.txt URL' : 'Copy llms.txt for AI' }}
          </button>
          <a
            :href="siteConfig.hireMeUrl"
            class="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors">
            <Briefcase class="h-3.5 w-3.5 text-indigo-300" />
            Hire Me
          </a>
          <a
            :href="siteConfig.sponsorsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors">
            <Heart class="h-3.5 w-3.5 text-rose-400" />
            Sponsor on GitHub
          </a>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <RouterLink
        v-for="category in categories"
        :key="category.name"
        :to="category.href"
        class="group relative flex flex-col justify-between rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:border-indigo-500/40 hover:shadow-md hover:-translate-y-1"
      >
        <div class="flex items-start justify-between">
          <div class="flex flex-col">
            <span class="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg transition-transform group-hover:scale-110 dark:bg-white/10" :class="category.bg">
              <component :is="category.icon" class="h-6 w-6" :class="category.color" />
            </span>
            <h3 class="font-semibold text-foreground text-lg flex items-center gap-2">
              {{ category.name }}
              <span v-if="category.isNew" class="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">NEW</span>
            </h3>
          </div>
        </div>

        <div class="mt-2 flex items-center justify-between">
          <p class="text-sm text-muted-foreground font-medium">{{ getComponentCount(category.href) }} variants</p>
          <ChevronRight class="h-5 w-5 text-muted-foreground/50 transition-colors group-hover:text-foreground" />
        </div>
      </RouterLink>
    </div>
  </div>
</template>
