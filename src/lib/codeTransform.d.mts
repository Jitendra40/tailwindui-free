export type CodeFramework = 'html' | 'vue' | 'react'
export type AccentColorKey = 'indigo' | 'violet' | 'sky' | 'emerald' | 'rose' | 'amber'

export interface AccentPreset {
  label: string
  swatch: string
  scale: Record<string, string>
}

export interface PreviewColorAnalysis {
  counts: Record<string, number>
  defaultAccent: AccentColorKey | null
  usesPrimaryToken: boolean
  hasAccentHex: boolean
}

export const ACCENT_PRESETS: Record<AccentColorKey, AccentPreset>

export function slugifyTitle(text: string): string
export function toPascalCase(text: string): string
export function buildRegistrySlug(categoryFolder: string, title: string): string
export function extractBodyMarkup(rawHtml: string): string
export function toVueSfc(rawHtml: string): string
export function toReactJsx(rawHtml: string, componentTitle?: string): string
export function formatCodeForFramework(rawHtml: string, framework: CodeFramework, componentTitle?: string): string
export function buildCompactAiSpec(title: string, description: string, rawHtml: string, cliCommand?: string): string
export function buildAiPrompt(title: string, description: string, rawHtml: string): string
export function analyzePreviewColors(rawHtml: string): PreviewColorAnalysis
export function buildPreviewThemeStyle(isDark: boolean, accentKey: AccentColorKey | null, rawHtml?: string): string
