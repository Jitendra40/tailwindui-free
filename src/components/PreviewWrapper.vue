<script setup lang="ts">
import {
    ACCENT_KEYS,
    CODE_FRAMEWORKS,
    VIEWPORT_SIZES,
    usePreviewControls,
} from "@/composables/usePreviewControls"
import {
    ACCENT_PRESETS,
    buildPreviewThemeStyle,
    buildRegistrySlug,
    extractBodyMarkup,
} from "@/lib/codeTransform.mjs"
import { siteConfig } from "@/lib/siteConfig"
import { Check, Code2, Copy, Moon, Sparkles, Sun, Terminal } from "lucide-vue-next"
import Prism from "prismjs"
import "prismjs/components/prism-markup"
import "prismjs/components/prism-javascript"
import "prismjs/components/prism-typescript"
import "prismjs/components/prism-jsx"
import "prismjs/components/prism-tsx"
import "prismjs/themes/prism-tomorrow.css"
import { computed, onMounted, ref, watch } from "vue"
import { useRoute } from "vue-router"

const props = defineProps<{
    title?: string
    description?: string
    htmlBlock: string
    defaultViewport?: "Mobile" | "small" | "medium" | "large" | "full"
    fullScreen?: boolean
    registryName?: string
}>()

const route = useRoute()

const {
    showPreview,
    showCode,
    copiedState,
    activeViewport,
    activeFramework,
    activeAccent,
    previewDark,
    displayedCode,
    previewWidthStyle,
    setPreview,
    setCode,
    togglePreviewDark,
    toggleAccent,
    copyText,
    copyMarkup,
    copyAiPrompt,
    copyCompactSpec,
} = usePreviewControls(props.htmlBlock, props.defaultViewport, props.title || "", props.description || "")

const highlightedCode = ref("")
const extractedStyles = ref("")
const isLoading = ref(true)

const registrySlug = computed(() => {
    if (props.registryName) return props.registryName
    const categoryKey =
        typeof route.params.category === "string"
            ? route.params.category
            : route.path.replace(/^\//, "")
    return buildRegistrySlug(categoryKey, props.title || "component")
})

const cliCommand = computed(() => {
    if (activeFramework.value === "react") {
        return `npx shadcn@latest add ${siteConfig.registryBaseUrl}/react/${registrySlug.value}.json`
    }
    return `npx shadcn-vue@latest add ${siteConfig.registryBaseUrl}/${registrySlug.value}.json`
})

const copyCli = () => copyText(cliCommand.value, "cli")

const updateHighlight = () => {
    const code = displayedCode.value
    if (activeFramework.value === "react") {
        const grammar = Prism.languages.tsx || Prism.languages.jsx || Prism.languages.markup || {}
        highlightedCode.value = Prism.highlight(code, grammar, "tsx")
    } else {
        const grammar = Prism.languages.markup || Prism.languages.html || {}
        highlightedCode.value = Prism.highlight(code, grammar, "markup")
    }
}

watch([displayedCode, activeFramework], updateHighlight, { immediate: true })

watch([() => props.htmlBlock, previewDark, activeAccent], () => {
    isLoading.value = true
})

onMounted(() => {
    const styleElements = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
    extractedStyles.value = styleElements.map((el) => el.outerHTML).join("\n")
})

const usesFallbackDark = computed(() => {
    if (!previewDark.value) return false
    const hasExplicitDark = /\bdark:/.test(props.htmlBlock)
    const isInherentlyDark = /\bbg-(?:slate|gray|zinc|neutral)-9(?:00|50)\b|\bbg-black\b/.test(
        props.htmlBlock,
    )
    return !hasExplicitDark && !isInherentlyDark
})

const iframeSrcDoc = computed(() => {
    const bodyMarkup = extractBodyMarkup(props.htmlBlock)
    const themeCss = buildPreviewThemeStyle(previewDark.value, activeAccent.value, props.htmlBlock)
    const script = !props.fullScreen
        ? `
            <script>
                function updateHeight() {
                    const app = document.getElementById('app-content');
                    if (app && window.frameElement) {
                        const height = Math.max(app.scrollHeight + 48, 220);
                        window.frameElement.style.height = height + 'px';
                    }
                }
                setTimeout(updateHeight, 80);
                window.addEventListener('load', updateHeight);
                window.addEventListener('resize', updateHeight);
                new ResizeObserver(updateHeight).observe(document.body);
            <\/script>
        `
        : ""

    return `
        <!DOCTYPE html>
        <html class="antialiased${previewDark.value ? " dark" : ""}${props.fullScreen ? " h-full" : ""}">
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            ${extractedStyles.value}
            <style>
                ${themeCss}
                body {
                    background-color: ${previewDark.value ? "#09090b" : "transparent"};
                    ${props.fullScreen ? "padding: 0; margin: 0; height: 100%; overflow: auto;" : "padding: 1.5rem;"}
                }
                ::-webkit-scrollbar { width: 0; background: transparent; }
            </style>
        </head>
        <body
            ${usesFallbackDark.value ? 'data-tailui-fallback="true"' : ""}
            class="${previewDark.value ? "bg-zinc-950 text-zinc-100" : "bg-gray-50/50 text-gray-900"} min-h-screen${props.fullScreen ? " h-full" : ""}">
            <div id="app-content" class="${props.fullScreen ? "h-full" : ""}">
                ${bodyMarkup}
            </div>
            ${script}
        </body>
        </html>
    `
})
</script>

<template>
    <section
        :class="[
            'w-full bg-card text-card-foreground transition-all',
            fullScreen ? 'h-screen border-none flex flex-col' : 'space-y-4 rounded-xl border border-border shadow-sm p-5'
        ]">
        <div
            class="flex flex-wrap items-start justify-between gap-3 flex-none"
            v-if="title || description"
            :class="{ 'mb-2 px-5 pt-5': fullScreen }">
            <div class="space-y-1">
                <h3 v-if="title" class="text-base font-semibold text-foreground">{{ title }}</h3>
                <p v-if="description" class="text-sm text-muted-foreground">{{ description }}</p>
            </div>
            <button
                type="button"
                @click="copyCli"
                :title="cliCommand"
                class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-muted/60 px-2.5 py-1 text-[11px] font-mono text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                <Check v-if="copiedState === 'cli'" class="h-3.5 w-3.5 text-emerald-500" />
                <Terminal v-else class="h-3.5 w-3.5" />
                <span>{{ copiedState === 'cli' ? 'Copied CLI' : 'shadcn CLI' }}</span>
            </button>
        </div>

        <div
            class="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-2 p-1.5 bg-muted/60 rounded-lg border border-border backdrop-blur-sm flex-none"
            :class="{ 'mx-5 mb-2 top-0': fullScreen }">
            <div class="hidden lg:flex items-center gap-1 text-xs font-medium">
                <button
                    v-for="size in VIEWPORT_SIZES"
                    :key="size"
                    type="button"
                    class="cursor-pointer rounded-md px-2.5 py-1.5 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    :class="activeViewport === size ? 'bg-background text-foreground shadow-sm ring-1 ring-border' : 'text-muted-foreground hover:text-foreground hover:bg-background/60'"
                    @click="activeViewport = size">
                    {{ size === 'full' ? 'Full Width' : size.charAt(0).toUpperCase() + size.slice(1) }}
                </button>
            </div>

            <div class="flex flex-wrap items-center gap-1.5 text-xs font-medium ml-auto">
                <slot name="extra-nav" />

                <!-- Accent color presets -->
                <div
                    class="hidden sm:flex items-center gap-1 rounded-md border border-border bg-background/80 px-2 py-1"
                    title="Preview accent color (CSS variables)">
                    <button
                        v-for="key in ACCENT_KEYS"
                        :key="key"
                        type="button"
                        :aria-label="`Use ${ACCENT_PRESETS[key].label} accent`"
                        :aria-pressed="activeAccent === key"
                        :title="ACCENT_PRESETS[key].label"
                        @click="toggleAccent(key)"
                        class="h-3.5 w-3.5 cursor-pointer rounded-full transition-transform hover:scale-110 focus:outline-none"
                        :class="activeAccent === key ? 'ring-2 ring-foreground ring-offset-1 ring-offset-background scale-110' : 'opacity-75 hover:opacity-100'"
                        :style="{ backgroundColor: ACCENT_PRESETS[key].swatch }" />
                </div>

                <!-- Preview Dark/Light toggle -->
                <button
                    type="button"
                    @click="togglePreviewDark"
                    :title="previewDark ? 'Switch preview to light' : 'Switch preview to dark'"
                    :aria-label="previewDark ? 'Switch preview to light' : 'Switch preview to dark'"
                    class="cursor-pointer rounded-md border border-border bg-background/80 p-1.5 text-muted-foreground transition-colors hover:text-foreground">
                    <Sun v-if="previewDark" class="h-3.5 w-3.5 text-amber-400" />
                    <Moon v-else class="h-3.5 w-3.5" />
                </button>

                <button
                    type="button"
                    class="cursor-pointer rounded-md px-2.5 py-1.5 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    :class="showPreview ? 'bg-indigo-600 text-white shadow-sm' : 'text-muted-foreground hover:text-foreground hover:bg-background/60'"
                    @click="setPreview">
                    Preview
                </button>

                <div class="flex items-center rounded-md border border-border bg-background/80 p-0.5">
                    <button
                        v-for="fw in CODE_FRAMEWORKS"
                        :key="fw.id"
                        type="button"
                        class="cursor-pointer rounded px-2 py-1 transition-all outline-none"
                        :class="showCode && activeFramework === fw.id ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs' : 'text-muted-foreground hover:text-foreground'"
                        @click="setCode(fw.id)">
                        {{ fw.label }}
                    </button>
                </div>

                <button
                    type="button"
                    class="cursor-pointer rounded-md px-2.5 py-1.5 transition-all border border-border bg-background/80 text-foreground hover:bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    @click="copyMarkup">
                    <span v-if="copiedState === 'code'" class="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <Check class="w-3.5 h-3.5" />
                        Copied
                    </span>
                    <span v-else class="flex items-center gap-1">
                        <Copy class="w-3.5 h-3.5" />
                        Copy
                    </span>
                </button>

                <button
                    type="button"
                    title="Copy compact ~150-token AI spec prompt (token-friendly)"
                    class="cursor-pointer rounded-md px-2.5 py-1.5 transition-all border border-border bg-background/80 text-muted-foreground hover:text-foreground hover:bg-muted outline-none"
                    @click="copyCompactSpec(cliCommand)">
                    <span v-if="copiedState === 'spec'" class="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <Check class="w-3.5 h-3.5" />
                        Spec Copied
                    </span>
                    <span v-else class="flex items-center gap-1">
                        <Sparkles class="w-3.5 h-3.5 text-violet-500" />
                        <span class="hidden md:inline">AI Spec</span>
                    </span>
                </button>

                <button
                    type="button"
                    title="Copy full code + AI adaptation prompt"
                    class="cursor-pointer rounded-md px-2.5 py-1.5 transition-all border border-border bg-background/80 text-muted-foreground hover:text-foreground hover:bg-muted outline-none"
                    @click="copyAiPrompt">
                    <span v-if="copiedState === 'ai'" class="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <Check class="w-3.5 h-3.5" />
                        AI+Code Copied
                    </span>
                    <span v-else class="flex items-center gap-1">
                        <Code2 class="w-3.5 h-3.5 text-indigo-500" />
                        <span class="hidden xl:inline">AI + Code</span>
                    </span>
                </button>
            </div>
        </div>

        <div
            v-if="showPreview"
            class="relative group/preview border-border"
            :class="[
                previewDark ? 'bg-zinc-950' : 'bg-muted/30',
                fullScreen ? 'flex-1 border-t border-b' : 'rounded-xl border overflow-hidden'
            ]">
            <div
                class="w-full flex justify-center overflow-x-auto relative"
                :class="[fullScreen ? 'h-full p-0' : activeViewport === 'full' ? 'p-0 min-h-[300px]' : 'py-8 min-h-[300px]']">
                <div v-if="isLoading" class="absolute inset-0 z-10 flex items-center justify-center bg-background/50">
                    <div class="w-full max-w-lg p-4 space-y-4">
                        <div class="h-8 bg-muted rounded w-1/4 animate-pulse"></div>
                        <div class="space-y-2">
                            <div class="h-4 bg-muted rounded animate-pulse"></div>
                            <div class="h-4 bg-muted rounded w-5/6 animate-pulse"></div>
                            <div class="h-4 bg-muted rounded w-4/6 animate-pulse"></div>
                        </div>
                    </div>
                </div>
                <iframe
                    :srcdoc="iframeSrcDoc"
                    class="transition-all duration-300 ease-in-out border-border"
                    :class="[
                        previewDark ? 'bg-zinc-950' : 'bg-white',
                        { 'opacity-0': isLoading },
                        fullScreen ? 'h-full rounded-none border-0' : activeViewport === 'full' ? 'rounded-none border-0' : 'rounded-lg border shadow-sm'
                    ]"
                    :style="[previewWidthStyle, !fullScreen && { minHeight: '300px' }]"
                    @load="isLoading = false"
                ></iframe>
            </div>
        </div>

        <div v-else-if="showCode" class="space-y-2" :class="[fullScreen ? 'flex-1 flex flex-col px-5 pb-5' : '']">
            <div class="flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-300 font-mono">
                <span class="truncate">{{ cliCommand }}</span>
                <button
                    type="button"
                    @click="copyCli"
                    class="shrink-0 cursor-pointer rounded bg-zinc-800 px-2 py-1 text-[11px] text-zinc-200 hover:bg-zinc-700">
                    {{ copiedState === 'cli' ? 'Copied' : 'Copy CLI' }}
                </button>
            </div>
            <div
                class="rounded-xl border border-zinc-800 bg-[#1e1e1e] p-4 overflow-y-auto overflow-x-hidden shadow-inner"
                :class="[fullScreen ? 'flex-1' : 'max-h-[500px]']">
                <pre class="whitespace-pre-wrap wrap-break-word break-all text-xs leading-relaxed font-mono w-full text-gray-300"><code v-html="highlightedCode" class="whitespace-pre-wrap wrap-break-word break-all text-xs leading-relaxed font-mono w-full"></code></pre>
            </div>
        </div>
    </section>
</template>

<style>
pre::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
pre::-webkit-scrollbar-track {
  background: #1e1e1e;
}
pre::-webkit-scrollbar-thumb {
  background: #3f3f46;
  border-radius: 4px;
}
pre::-webkit-scrollbar-thumb:hover {
  background: #52525b;
}
</style>
