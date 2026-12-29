<script lang="ts">
export const iframeHeight = "800px"
export const description = "A sidebar with collapsible sections."
</script>

<script setup lang="ts">
import AppSidebar from "@/components/Sidebar.vue"
import RightSidebar from "@/components/RightSidebar.vue"
import { computed, watch } from "vue"
import { Briefcase, Heart, Moon, Sparkles, Star, Sun } from "lucide-vue-next"
import { useTOC } from '@/composables/useTOC'
import { useAppTheme } from '@/composables/useTheme'
import { findNavigationItem } from '@/lib/navigation'
import { siteConfig } from '@/lib/siteConfig'
import { useRoute } from "vue-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"

const route = useRoute()
const { isDark, toggleDark } = useAppTheme()

const pageTitle = computed(() => {
  if (route.path === '/') return 'Home'
  if (typeof route.meta?.title === 'string' && route.meta.title) return route.meta.title
  const navMatch = findNavigationItem(route.path)
  if (navMatch) return navMatch.name
  const slug = route.path.split('/').pop() || 'Page'
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
})

const { setItems } = useTOC()

watch(() => route.path, () => {
  setItems([])
})
</script>

<template>
  <SidebarProvider>
    <AppSidebar />
    <SidebarInset class="bg-background text-foreground">
      <header class="bg-background/95 backdrop-blur sticky top-0 z-50 flex h-16 shrink-0 items-center gap-2 border-b border-border px-4">
        <SidebarTrigger class="-ml-1" />
        <Separator orientation="vertical" class="mr-2 h-4" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem class="hidden md:block">
              <BreadcrumbLink href="/">
                Home
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator class="hidden md:block" v-if="route.path !== '/'" />
            <BreadcrumbItem v-if="route.path !== '/'">
              <BreadcrumbPage>{{ pageTitle }}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div class="ml-auto flex items-center gap-2">
          <RouterLink to="/animated-3d" class="hidden lg:flex">
            <span class="inline-flex items-center gap-1.5 rounded-lg bg-card px-3 py-1.5 text-xs font-semibold text-foreground ring-1 ring-border shadow-xs hover:bg-muted transition-colors">
              <Sparkles class="h-3.5 w-3.5 text-violet-500" />
              <span>Animated &amp; 3D</span>
              <span class="inline-flex items-center justify-center rounded-full bg-emerald-500 px-1.5 py-0.5 text-[9px] font-bold text-white leading-none">NEW</span>
            </span>
          </RouterLink>

          <a
            :href="siteConfig.hireMeUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-xs hover:bg-muted transition-colors">
            <Briefcase class="h-3.5 w-3.5 text-indigo-500" />
            <span>Hire Me</span>
          </a>

          <a
            :href="siteConfig.sponsorsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-xs hover:bg-muted transition-colors">
            <Heart class="h-3.5 w-3.5 text-rose-500" />
            <span>Sponsor</span>
          </a>

          <button
            type="button"
            @click="toggleDark()"
            :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
            :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
            class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
            <Sun v-if="isDark" class="h-4 w-4 text-amber-400" />
            <Moon v-else class="h-4 w-4" />
          </button>

          <Button as="a" :href="siteConfig.repoUrl" target="_blank" rel="noopener noreferrer" size="sm" class="gap-2 group">
            <Star class="size-3.5 fill-yellow-400 text-yellow-500 animate-star" />
            <span class="font-medium">GitHub</span>
          </Button>
        </div>
      </header>

      <div class="flex flex-1 flex-col gap-4 p-4">
        <main class="flex w-full max-w-[1600px] mx-auto items-start gap-4 flex-1">
          <section class="w-full min-w-0 md:p-6">
            <article class="bg-background text-foreground">
              <slot />
            </article>
          </section>
          <RightSidebar />
        </main>

        <footer class="mt-8 border-t border-border pt-6 pb-4 text-xs text-muted-foreground max-w-[1600px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 px-2 md:px-6">
          <p>
            Open-source MIT UI components built by
            <a :href="siteConfig.hireMeUrl" target="_blank" rel="noopener noreferrer" class="font-medium text-foreground hover:underline">{{ siteConfig.authorName }}</a>.
            Free for personal &amp; commercial projects.
          </p>
          <div class="flex flex-wrap items-center gap-4">
            <a :href="siteConfig.hireMeUrl" target="_blank" rel="noopener noreferrer" class="hover:text-foreground transition-colors">Available for Vue / Tailwind Work</a>
            <a :href="siteConfig.sponsorsUrl" target="_blank" rel="noopener noreferrer" class="hover:text-foreground transition-colors">GitHub Sponsors</a>
            <a :href="siteConfig.repoUrl" target="_blank" rel="noopener noreferrer" class="hover:text-foreground transition-colors">GitHub Repo</a>
          </div>
        </footer>
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>

<style scoped>
@keyframes star-pulse {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 0 rgba(234, 179, 8, 0)); }
  50% { transform: scale(1.2); filter: drop-shadow(0 0 3px rgba(234, 179, 8, 0.5)); }
}
.animate-star {
  animation: star-pulse 2s ease-in-out infinite;
}
</style>
