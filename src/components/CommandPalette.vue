<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
} from 'reka-ui'
import { ArrowRight, Search, Sparkles } from 'lucide-vue-next'
import { navigationData, getComponentCount } from '@/lib/navigation'
import { componentMap } from '@/lib/componentMap'

interface PaletteItem {
  id: string
  title: string
  group: string
  href: string
  badge?: string
}

const open = ref(false)
const query = ref('')
const activeIndex = ref(0)
const inputEl = ref<HTMLInputElement | null>(null)
const router = useRouter()

const allItems = computed<PaletteItem[]>(() => {
  const navItems: PaletteItem[] = navigationData.flatMap(group =>
    group.items.map(item => ({
      id: `nav:${item.href}`,
      title: item.name,
      group: group.title,
      href: item.href,
      badge: `${getComponentCount(item.href)} variants`,
    })),
  )

  const pageItems: PaletteItem[] = Object.entries(componentMap).flatMap(([category, variants]) =>
    variants.map(variant => ({
      id: `view:${category}:${variant.id}`,
      title: variant.label,
      group: `${category.charAt(0).toUpperCase() + category.slice(1)} Template`,
      href: `/view/${category}/${variant.id}`,
      badge: 'Full Page',
    })),
  )

  return [...navItems, ...pageItems]
})

const filteredItems = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return allItems.value.slice(0, 12)
  return allItems.value
    .filter(
      item =>
        item.title.toLowerCase().includes(q) || item.group.toLowerCase().includes(q),
    )
    .slice(0, 16)
})

watch(filteredItems, () => {
  activeIndex.value = 0
})

watch(open, async isOpen => {
  if (isOpen) {
    query.value = ''
    activeIndex.value = 0
    await nextTick()
    inputEl.value?.focus()
  }
})

const selectItem = (item: PaletteItem) => {
  open.value = false
  router.push(item.href)
}

const onKeydown = (e: KeyboardEvent) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    open.value = !open.value
  }
}

const onListKeydown = (e: KeyboardEvent) => {
  const total = filteredItems.value.length
  if (!total) return

  if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % total
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + total) % total
  } else if (e.key === 'Enter') {
    e.preventDefault()
    const target = filteredItems.value[activeIndex.value]
    if (target) selectItem(target)
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <button
    type="button"
    @click="open = true"
    class="inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-2.5 text-xs text-muted-foreground shadow-xs transition-colors hover:bg-muted hover:text-foreground">
    <Search class="h-3.5 w-3.5" />
    <span class="hidden sm:inline">Search components...</span>
    <kbd class="hidden md:inline-flex items-center rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
      ⌘K
    </kbd>
  </button>

  <DialogRoot v-model:open="open">
    <DialogPortal>
      <DialogOverlay class="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs data-[state=open]:animate-in data-[state=closed]:animate-out" />
      <DialogContent
        @keydown="onListKeydown"
        class="fixed left-1/2 top-[16%] z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-2xl">
        <DialogTitle class="sr-only">Search UI components</DialogTitle>
        <DialogDescription class="sr-only">Jump directly to any component category or full-page template.</DialogDescription>

        <div class="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search class="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            ref="inputEl"
            v-model="query"
            type="text"
            placeholder="Search categories, templates, 3D blocks..."
            class="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            @click="open = false"
            class="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground hover:text-foreground cursor-pointer">
            ESC
          </button>
        </div>

        <div class="max-h-80 overflow-y-auto p-2">
          <div v-if="filteredItems.length === 0" class="py-10 text-center text-sm text-muted-foreground">
            No matching categories or templates found.
          </div>

          <button
            v-for="(item, idx) in filteredItems"
            :key="item.id"
            type="button"
            @click="selectItem(item)"
            @mouseenter="activeIndex = idx"
            class="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors"
            :class="idx === activeIndex ? 'bg-indigo-600 text-white' : 'text-foreground hover:bg-muted'">
            <div class="flex items-center gap-2.5 min-w-0">
              <Sparkles
                v-if="item.href === '/animated-3d' || item.href === '/ai-chat-ui'"
                class="h-4 w-4 shrink-0"
                :class="idx === activeIndex ? 'text-white' : 'text-violet-500'"
              />
              <div class="truncate">
                <span class="font-medium">{{ item.title }}</span>
                <span
                  class="ml-2 text-xs"
                  :class="idx === activeIndex ? 'text-indigo-100' : 'text-muted-foreground'">
                  {{ item.group }}
                </span>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span
                v-if="item.badge"
                class="rounded-full px-2 py-0.5 text-[10px] font-medium"
                :class="idx === activeIndex ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'">
                {{ item.badge }}
              </span>
              <ArrowRight class="h-3.5 w-3.5 opacity-70" />
            </div>
          </button>
        </div>

        <div class="flex items-center justify-between border-t border-border bg-muted/40 px-4 py-2 text-[11px] text-muted-foreground">
          <span>Use ↑↓ to navigate, Enter to open</span>
          <span>Ctrl/⌘ + K</span>
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
