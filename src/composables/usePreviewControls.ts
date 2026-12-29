import { computed, ref, watch } from "vue"
import {
	ACCENT_PRESETS,
	buildAiPrompt,
	formatCodeForFramework,
	type AccentColorKey,
	type CodeFramework,
} from "@/lib/codeTransform.mjs"
import { useAppTheme } from "@/composables/useTheme"

export const VIEWPORT_SIZES = ["Mobile", "small", "medium", "large", "full"] as const
export type ViewportSize = typeof VIEWPORT_SIZES[number]

export const CODE_FRAMEWORKS: { id: CodeFramework; label: string }[] = [
	{ id: "html", label: "HTML" },
	{ id: "vue", label: "Vue" },
	{ id: "react", label: "React" },
]

export const ACCENT_KEYS = Object.keys(ACCENT_PRESETS) as AccentColorKey[]

const viewportStyles: Record<ViewportSize, string> = {
	Mobile: "width: 375px;",
	small: "width: 640px;",
	medium: "width: 768px;",
	large: "width: 1024px;",
	full: "width: 100%;",
}

export function usePreviewControls(
	htmlBlock: string,
	defaultViewport: ViewportSize = "full",
	title = "",
	description = "",
) {
	const { isDark: appDark } = useAppTheme()

	const showPreview = ref(true)
	const showCode = ref(false)
	const copiedState = ref<"code" | "cli" | "ai" | null>(null)
	const activeViewport = ref<ViewportSize>(defaultViewport)
	const activeFramework = ref<CodeFramework>("html")
	const activeAccent = ref<AccentColorKey>("indigo")
	const previewDark = ref(appDark.value)

	watch(appDark, (next) => {
		previewDark.value = next
	})

	const previewWidthStyle = computed(() => viewportStyles[activeViewport.value] ?? viewportStyles.full)

	const displayedCode = computed(() =>
		formatCodeForFramework(htmlBlock, activeFramework.value, title || "TailUIComponent"),
	)

	const setPreview = () => {
		showPreview.value = true
		showCode.value = false
	}

	const setCode = (framework?: CodeFramework) => {
		if (framework) activeFramework.value = framework
		showPreview.value = false
		showCode.value = true
	}

	const togglePreviewDark = () => {
		previewDark.value = !previewDark.value
	}

	const copyText = async (text: string, kind: "code" | "cli" | "ai") => {
		try {
			await navigator.clipboard.writeText(text)
			copiedState.value = kind
			setTimeout(() => {
				if (copiedState.value === kind) copiedState.value = null
			}, 1400)
		} catch (error) {
			console.error("Copy failed", error)
		}
	}

	const copyMarkup = () => copyText(displayedCode.value, "code")
	const copyAiPrompt = () => copyText(buildAiPrompt(title, description, htmlBlock), "ai")

	return {
		showPreview,
		showCode,
		copied: computed(() => copiedState.value === "code"),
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
		copyText,
		copyMarkup,
		copyAiPrompt,
		htmlBlock,
	}
}
