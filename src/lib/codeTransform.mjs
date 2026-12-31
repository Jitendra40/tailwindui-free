export const ACCENT_PRESETS = {
  indigo: {
    label: 'Indigo',
    swatch: '#4f46e5',
    scale: {
      50: '#eef2ff',
      100: '#e0e7ff',
      200: '#c7d2fe',
      300: '#a5b4fc',
      400: '#818cf8',
      500: '#6366f1',
      600: '#4f46e5',
      700: '#4338ca',
      800: '#3730a3',
      900: '#312e81',
      950: '#1e1b4b',
    },
  },
  violet: {
    label: 'Violet',
    swatch: '#7c3aed',
    scale: {
      50: '#f5f3ff',
      100: '#ede9fe',
      200: '#ddd6fe',
      300: '#c4b5fd',
      400: '#a78bfa',
      500: '#8b5cf6',
      600: '#7c3aed',
      700: '#6d28d9',
      800: '#5b21b6',
      900: '#4c1d95',
      950: '#2e1065',
    },
  },
  sky: {
    label: 'Sky',
    swatch: '#0284c7',
    scale: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0ea5e9',
      600: '#0284c7',
      700: '#0369a1',
      800: '#075985',
      900: '#0c4a6e',
      950: '#082f49',
    },
  },
  emerald: {
    label: 'Emerald',
    swatch: '#059669',
    scale: {
      50: '#ecfdf5',
      100: '#d1fae5',
      200: '#a7f3d0',
      300: '#6ee7b7',
      400: '#34d399',
      500: '#10b981',
      600: '#059669',
      700: '#047857',
      800: '#065f46',
      900: '#064e3b',
      950: '#022c22',
    },
  },
  rose: {
    label: 'Rose',
    swatch: '#e11d48',
    scale: {
      50: '#fff1f2',
      100: '#ffe4e6',
      200: '#fecdd3',
      300: '#fda4af',
      400: '#fb7185',
      500: '#f43f5e',
      600: '#e11d48',
      700: '#be123c',
      800: '#9f1239',
      900: '#881337',
      950: '#4c0519',
    },
  },
  amber: {
    label: 'Amber',
    swatch: '#d97706',
    scale: {
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#f59e0b',
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f',
      950: '#451a03',
    },
  },
}

const VOID_TAGS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
])

const ATTR_MAP = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  readonly: 'readOnly',
  maxlength: 'maxLength',
  minlength: 'minLength',
  autocomplete: 'autoComplete',
  autofocus: 'autoFocus',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
  novalidate: 'noValidate',
  enctype: 'encType',
  crossorigin: 'crossOrigin',
  datetime: 'dateTime',
  playsinline: 'playsInline',
  autoplay: 'autoPlay',
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'fill-rule': 'fillRule',
  'clip-rule': 'clipRule',
  'clip-path': 'clipPath',
  'fill-opacity': 'fillOpacity',
  'stroke-opacity': 'strokeOpacity',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  viewbox: 'viewBox',
  'dominant-baseline': 'dominantBaseline',
  'text-anchor': 'textAnchor',
  'font-family': 'fontFamily',
  'font-size': 'fontSize',
  'font-weight': 'fontWeight',
  'aria-hidden': 'aria-hidden',
}

/** Converts a display title or identifier into a URL-safe kebab-case slug. */
export function slugifyTitle(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Converts a title into a valid PascalCase React/Vue component name. */
export function toPascalCase(text) {
  const cleaned = String(text || 'Component')
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('')

  if (!cleaned) return 'TailUIComponent'
  return /^[0-9]/.test(cleaned) ? `Component${cleaned}` : cleaned
}

/** Builds the deterministic registry slug from a category directory and component title. */
export function buildRegistrySlug(categoryFolder, title) {
  const normalizedCategory = String(categoryFolder || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
  const titleSlug = slugifyTitle(title)
  return normalizedCategory ? `${normalizedCategory}-${titleSlug}` : titleSlug
}

/** Extracts inner body markup if a snippet wraps a full HTML document. */
export function extractBodyMarkup(rawHtml) {
  const trimmed = String(rawHtml || '').trim()
  const bodyMatch = trimmed.match(/<body[^>]*>([\s\S]*?)<\/body>/i)
  const content = bodyMatch ? bodyMatch[1].trim() : trimmed
  return content
    .replace(/<script[^>]*src=["']https:\/\/cdn\.tailwindcss\.com["'][^>]*><\/script>/gi, '')
    .trim()
}

/** Converts CSS inline style string into a React JSX style object expression. */
function convertInlineStyleToJsx(styleText) {
  const entries = styleText
    .split(';')
    .map(part => part.trim())
    .filter(Boolean)
    .map(decl => {
      const colonIdx = decl.indexOf(':')
      if (colonIdx === -1) return null
      const prop = decl.slice(0, colonIdx).trim()
      const val = decl.slice(colonIdx + 1).trim().replace(/'/g, "\\'")
      if (!prop || !val) return null
      if (prop.startsWith('--')) {
        return `'${prop}': '${val}'`
      }
      const camel = prop.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase())
      return `${camel}: '${val}'`
    })
    .filter(Boolean)

  return entries.length ? `{{ ${entries.join(', ')} }}` : '{{}}'
}

/** Indents every non-empty line in a block by a fixed number of spaces. */
function indentLines(text, spaces) {
  const pad = ' '.repeat(spaces)
  return text
    .split('\n')
    .map(line => (line.trim() ? `${pad}${line}` : ''))
    .join('\n')
}

/** Converts raw HTML snippet into a Vue 3 Composition API SFC string. */
export function toVueSfc(rawHtml) {
  const markup = extractBodyMarkup(rawHtml)
  return `<script setup lang="ts">\n// Paste Tailwind CSS v4 markup directly into your Vue template\n</script>\n\n<template>\n${indentLines(markup, 2)}\n</template>\n`
}

/** Converts raw HTML snippet into an idiomatic React TSX component string. */
export function toReactJsx(rawHtml, componentTitle = 'TailUIComponent') {
  const componentName = toPascalCase(componentTitle)
  let jsx = extractBodyMarkup(rawHtml)

  jsx = jsx.replace(/<!--([\s\S]*?)-->/g, (_, comment) => `{/*${comment}*/}`)
  jsx = jsx.replace(/<script\b[^>]*>([\s\S]*?)<\/script>/gi, (_, code) => {
    const clean = code.trim()
    return clean ? `{/* Optional interactive script:\n${clean}\n*/}` : ''
  })

  jsx = jsx.replace(/<([a-zA-Z][\w:-]*)(\s+[^<>]*?)?>/g, (full, tagName, attrs = '') => {
    if (!attrs) {
      return VOID_TAGS.has(tagName.toLowerCase()) ? `<${tagName} />` : full
    }

    const isSelfClosing = attrs.trimEnd().endsWith('/')
    let attrPart = isSelfClosing ? attrs.replace(/\/\s*$/, '') : attrs

    attrPart = attrPart.replace(/\sstyle=(["'])([\s\S]*?)\1/gi, (_, _q, styleVal) => {
      return ` style=${convertInlineStyleToJsx(styleVal)}`
    })

    attrPart = attrPart.replace(
      /\s([a-zA-Z_:][\w:.-]*)(?==|\s|$)/g,
      (match, attrName) => {
        const lower = attrName.toLowerCase()
        if (lower in ATTR_MAP) {
          return ` ${ATTR_MAP[lower]}`
        }
        return match
      },
    )

    const shouldClose = isSelfClosing || VOID_TAGS.has(tagName.toLowerCase())
    return shouldClose ? `<${tagName}${attrPart.trimEnd()} />` : `<${tagName}${attrPart}>`
  })

  return `export function ${componentName}() {\n  return (\n    <>\n${indentLines(jsx, 6)}\n    </>\n  )\n}\n`
}

/** Formats snippet code for the selected framework tab. */
export function formatCodeForFramework(rawHtml, framework, componentTitle = 'TailUIComponent') {
  if (framework === 'vue') return toVueSfc(rawHtml)
  if (framework === 'react') return toReactJsx(rawHtml, componentTitle)
  return String(rawHtml || '').trim()
}

/** Builds a compact, token-friendly (~150 tokens) AI specification prompt from markup. */
export function buildCompactAiSpec(title, description, rawHtml, cliCommand = '') {
  const markup = extractBodyMarkup(rawHtml)
  const tagCounts = {
    sections: (markup.match(/<(section|header|footer|nav|aside|form|table)\b/gi) || []).length,
    buttons: (markup.match(/<(button|a)\b/gi) || []).length,
    inputs: (markup.match(/<(input|textarea|select)\b/gi) || []).length,
    svgs: (markup.match(/<svg\b/gi) || []).length,
  }

  const layoutHints = []
  if (/\bgrid\b/.test(markup)) layoutHints.push('CSS Grid')
  if (/\bflex\b/.test(markup)) layoutHints.push('Flexbox')
  if (/\bdark:/.test(markup)) layoutHints.push('Light & Dark mode')
  if (/\bperspective|\brotate[XY]|animate-tailui-|transition-/.test(markup)) layoutHints.push('motion/hover transitions')
  if (/\bbackdrop-blur/.test(markup)) layoutHints.push('glassmorphism')

  const textMatches = [...markup.matchAll(/<(h1|h2|h3|dt|button)\b[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map(m =>
      m[2]
        .replace(/<span[^>]*class=["'][^"']*sr-only[^"']*["'][^>]*>[\s\S]*?<\/span>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter(t => t.length > 1 && t.length <= 48)
  const sampleHeadings = Array.from(new Set(textMatches)).slice(0, 4)

  const lines = [
    `Build a responsive Tailwind CSS v4 "${title || 'UI Component'}" component.`,
    description ? `Purpose: ${description}` : null,
    layoutHints.length ? `Patterns: ${layoutHints.join(', ')}.` : null,
    `Elements: ${tagCounts.sections || 1} container(s), ${tagCounts.buttons} action(s), ${tagCounts.inputs} input(s), ${tagCounts.svgs} icon(s).`,
    sampleHeadings.length ? `Key labels: ${sampleHeadings.map(s => `"${s}"`).join(', ')}.` : null,
    cliCommand ? `Or install directly: ${cliCommand}` : null,
    'Use semantic dark-mode support, accessible focus rings, and responsive breakpoints.',
  ]

  return lines.filter(Boolean).join('\n')
}

/** Builds a copyable AI prompt containing the Tailwind v4 component markup. */
export function buildAiPrompt(title, description, rawHtml) {
  const cleanMarkup = extractBodyMarkup(rawHtml)
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  return [
    `Adapt this Tailwind CSS v4 "${title || 'UI Component'}" for my app:`,
    description ? `Context: ${description}` : null,
    'Keep Tailwind v4 classes, responsiveness, and dark mode; wire props/state cleanly.',
    '',
    '```html',
    cleanMarkup,
    '```',
  ]
    .filter(line => line !== null)
    .join('\n')
}

const COOL_BRAND_FAMILIES = [
  'indigo',
  'blue',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'cyan',
  'teal',
  'sky',
]
const WARM_ACCENT_FAMILIES = ['emerald', 'green', 'amber', 'orange', 'lime']
const STATUS_ONLY_FAMILIES = ['red', 'rose', 'yellow']
const ALL_COLOR_FAMILIES = [
  ...COOL_BRAND_FAMILIES,
  ...WARM_ACCENT_FAMILIES,
  ...STATUS_ONLY_FAMILIES,
]

const COLOR_UTILITY_RE = new RegExp(
  `\\b(${ALL_COLOR_FAMILIES.join('|')})-(?:50|100|200|300|400|500|600|700|800|900|950)\\b`,
  'g',
)
const PRIMARY_TOKEN_RE =
  /\b(?:bg|text|border|ring|accent|outline|fill|stroke)-primary(?:\/[0-9]+)?\b/
const ACCENT_HEX_RE =
  /#(?:ff80b5|9089fc|7775d6|e935c1|ff4694|776fff|4f46e5|3730a3|06b6d4)(?![0-9a-f])|rgba\((?:79,\s*70,\s*229|59,\s*130,\s*246),/i

const DARK_SHIFT_SHADE_MAP = {
  50: '100',
  100: '200',
  200: '300',
  300: '400',
  400: '500',
  500: '600',
  600: '700',
  700: '800',
  800: '900',
  900: '950',
  950: '950',
}

const LIGHT_SHIFT_SHADE_MAP = {
  50: '50',
  100: '100',
  200: '200',
  300: '200',
  400: '300',
  500: '400',
  600: '500',
  700: '600',
  800: '800',
  900: '900',
  950: '950',
}

/** Analyzes which Tailwind color families and accent tokens appear in a component snippet. */
export function analyzePreviewColors(rawHtml) {
  const markup = extractBodyMarkup(rawHtml)
  const counts = {}
  for (const match of markup.matchAll(COLOR_UTILITY_RE)) {
    const family = match[1]
    counts[family] = (counts[family] || 0) + 1
  }

  const totalChromatic = Object.values(counts).reduce((sum, n) => sum + n, 0)
  const coolCount = COOL_BRAND_FAMILIES.reduce((sum, fam) => sum + (counts[fam] || 0), 0)
  const indigoCount = counts.indigo || 0
  const nonIndigoCoolCount = coolCount - indigoCount
  const usesPrimaryToken = PRIMARY_TOKEN_RE.test(markup)
  const hasAccentHex = ACCENT_HEX_RE.test(markup)

  // Start on "indigo" only when indigo (or --primary) is already the clear primary accent,
  // preserving original blue/multi-color/monochrome palettes on initial load.
  const isIndigoDefault =
    (indigoCount > 0 && indigoCount >= nonIndigoCoolCount) ||
    (totalChromatic === 0 && usesPrimaryToken)

  return {
    counts,
    defaultAccent: isIndigoDefault ? 'indigo' : null,
    usesPrimaryToken,
    hasAccentHex,
  }
}

function buildFamilyScaleVars(family, scale, shadeShift = 0) {
  const map =
    shadeShift > 0 ? DARK_SHIFT_SHADE_MAP : shadeShift < 0 ? LIGHT_SHIFT_SHADE_MAP : null
  return Object.entries(scale)
    .map(([shade, hex]) => {
      const targetShade = map ? map[shade] || shade : shade
      return `  --color-${family}-${shade}: ${scale[targetShade] || hex};`
    })
    .join('\n')
}

function resolveTargetFamilies(analysis, accentKey) {
  const { counts, defaultAccent } = analysis
  const present = Object.keys(counts)

  if (present.length === 0) {
    return []
  }

  // Keep initial load of indigo-primary components identical to original styling
  if (defaultAccent === 'indigo' && accentKey === 'indigo') {
    return [{ family: 'indigo', shift: 0 }]
  }

  const presentCool = COOL_BRAND_FAMILIES.filter(f => counts[f] > 0)
  const presentWarm = WARM_ACCENT_FAMILIES.filter(f => counts[f] > 0)
  const presentStatus = STATUS_ONLY_FAMILIES.filter(f => counts[f] > 0)

  if (presentCool.length > 0) {
    // Primary cool family keeps exact scale; companion families shift subtly so gradients retain depth
    const primaryCool = counts.indigo
      ? 'indigo'
      : counts.blue
        ? 'blue'
        : [...presentCool].sort((a, b) => counts[b] - counts[a])[0]

    const targets = []
    let companionIdx = 0
    const indigoDominatesSky =
      (counts.indigo || 0) >= (counts.sky || 0) * 2 &&
      (counts.emerald > 0 || counts.amber > 0)

    for (const fam of presentCool) {
      if (fam === primaryCool) {
        targets.push({ family: fam, shift: 0 })
        continue
      }
      if (fam === 'sky' && indigoDominatesSky) {
        continue
      }
      targets.push({ family: fam, shift: companionIdx % 2 === 0 ? 1 : -1 })
      companionIdx += 1
    }

    // Multi-color UI showcases without indigo (e.g. ToggleSwitch, FilledHighlightAccordion,
    // AnimatedButtons, Badges/Base, EngagementActions) also theme their peer warm/rose showcase pills
    if (!counts.indigo && (presentCool.length >= 2 || counts.orange > 0)) {
      for (const fam of presentWarm) {
        // Keep semantic "green" status pills intact next to blue links (e.g. TwoColumnList, SectionedList)
        if (fam === 'green' && presentCool.length === 1 && !counts.orange) continue
        targets.push({ family: fam, shift: companionIdx % 2 === 0 ? 1 : -1 })
        companionIdx += 1
      }
      if (counts.rose > 0 && presentCool.length >= 2) {
        targets.push({ family: 'rose', shift: companionIdx % 2 === 0 ? 1 : -1 })
      }
    } else if (presentCool.length >= 4 && (counts.indigo || 0) <= 2) {
      // Multi-gradient showcases that include one indigo stop (e.g. GradientButtons)
      for (const fam of presentWarm) {
        targets.push({ family: fam, shift: companionIdx % 2 === 0 ? 1 : -1 })
        companionIdx += 1
      }
    }

    return targets
  }

  if (presentWarm.length > 0) {
    // Warm-only components (e.g. EcommerceHeader emerald, Sales/HR green, ProductCards amber/emerald)
    const sortedWarm = [...presentWarm].sort((a, b) => counts[b] - counts[a])
    return sortedWarm.map((fam, idx) => ({
      family: fam,
      shift: idx === 0 ? 0 : idx % 2 === 1 ? 1 : -1,
    }))
  }

  // Single status-color components (e.g. DestructiveModal red, GridReviews yellow)
  const dominantStatus = [...presentStatus].sort((a, b) => counts[b] - counts[a])[0]
  return dominantStatus ? [{ family: dominantStatus, shift: 0 }] : []
}

function buildAccentHexOverrides(scale) {
  return `
#app-content [class*="from-[#ff80b5]"],
#app-content [class*="from-[#ff4694]"] {
  --tw-gradient-from: ${scale[300]};
}
#app-content [class*="to-[#9089fc]"],
#app-content [class*="to-[#776fff]"] {
  --tw-gradient-to: ${scale[500]};
}
#app-content stop[stop-color="#7775D6" i] {
  stop-color: ${scale[400]};
}
#app-content stop[stop-color="#E935C1" i] {
  stop-color: ${scale[600]};
}
#app-content text[fill="#4F46E5" i] {
  fill: ${scale[600]};
}
#app-content [class*="shadow-[0_4px_0_0_#3730a3]"] {
  --tw-shadow-color: ${scale[800]};
}
#app-content [class*="shadow-[0_28px_60px_-15px_rgba(79,70,229,0.22)]"] {
  --tw-shadow-color: color-mix(in oklab, ${scale[600]} 22%, transparent);
}
#app-content [class*="shadow-[0_0_10px_rgba(79,70,229,0.3)]"] {
  --tw-shadow-color: color-mix(in oklab, ${scale[600]} 30%, transparent);
}
#app-content [class*="shadow-[0_0_0_4px_rgba(59,130,246,0.3)]"] {
  --tw-shadow-color: color-mix(in oklab, ${scale[500]} 30%, transparent);
}
#app-content [class*="bg-[conic-gradient(from_90deg_at_50%_50%,var(--color-indigo-600)_0%,#06b6d4_50%,var(--color-indigo-600)_100%)]"] {
  background-image: conic-gradient(from 90deg at 50% 50%, ${scale[600]} 0%, ${scale[300]} 50%, ${scale[600]} 100%);
}
#app-content [class*="bg-[conic-gradient(from_0deg,transparent_0deg,transparent_270deg,var(--color-indigo-500)_325deg,#06b6d4_360deg)]"] {
  background-image: conic-gradient(from 0deg, transparent 0deg, transparent 270deg, ${scale[500]} 325deg, ${scale[300]} 360deg);
}`
}

function buildNeutralComponentOverrides(scale, isDark) {
  return `
html #app-content a[class*="bg-gray-900"][class*="text-white"],
html #app-content button[class*="bg-gray-900"][class*="text-white"],
html #app-content a[class*="bg-slate-900"][class*="text-white"],
html #app-content button[class*="bg-slate-900"][class*="text-white"],
html #app-content a[class*="bg-black"][class*="text-white"],
html #app-content button[class*="bg-black"][class*="text-white"] {
  background-color: ${scale[600]} !important;
  border-color: ${scale[600]} !important;
  color: #ffffff !important;
}
html #app-content a[class*="bg-gray-900"][class*="text-white"]:hover,
html #app-content button[class*="bg-gray-900"][class*="text-white"]:hover,
html #app-content a[class*="bg-slate-900"][class*="text-white"]:hover,
html #app-content button[class*="bg-slate-900"][class*="text-white"]:hover,
html #app-content a[class*="bg-black"][class*="text-white"]:hover,
html #app-content button[class*="bg-black"][class*="text-white"]:hover {
  background-color: ${scale[500]} !important;
}
html #app-content > div[class*="bg-gray-900"][class*="justify-between"] {
  background-color: ${scale[700]} !important;
}
html #app-content a[class*="rounded-full"][class*="bg-gray-50"],
html #app-content [aria-current="page"] {
  background-color: ${isDark ? `color-mix(in oklab, ${scale[500]} 18%, transparent)` : scale[50]} !important;
  color: ${isDark ? scale[300] : scale[700]} !important;
  border-color: ${isDark ? `color-mix(in oklab, ${scale[400]} 35%, transparent)` : scale[200]} !important;
}
html #app-content article div[class*="rounded-full"][class*="bg-gray-200"] {
  background-color: ${isDark ? `color-mix(in oklab, ${scale[500]} 22%, transparent)` : scale[100]} !important;
  color: ${isDark ? scale[300] : scale[700]} !important;
}
html #app-content ul[role="list"] li p:first-of-type {
  color: ${isDark ? scale[400] : scale[600]} !important;
}
html #app-content dl dt,
html #app-content details[open] > summary,
html #app-content details[open] > summary svg,
html #app-content button[class*="ring-gray-300"] svg,
html #app-content nav[aria-label="Breadcrumb"] a:hover,
html #app-content footer a:hover {
  color: ${isDark ? scale[400] : scale[600]} !important;
}
html #app-content a[class*="ring-gray-300"],
html #app-content button[class*="ring-gray-300"] {
  --tw-ring-color: color-mix(in oklab, ${scale[500]} 45%, transparent) !important;
  color: ${isDark ? scale[300] : scale[700]} !important;
}
html #app-content a[class*="ring-gray-300"]:hover,
html #app-content button[class*="ring-gray-300"]:hover,
html #app-content details[open] {
  border-color: ${isDark ? scale[500] : scale[400]} !important;
}
html #app-content .border-t[class*="border-gray-300"] {
  border-color: color-mix(in oklab, ${scale[500]} 40%, transparent) !important;
}`
}

/** Builds CSS variable overrides and optional dark fallback styles for the preview iframe. */
export function buildPreviewThemeStyle(isDark, accentKey, rawHtml = '') {
  const blocks = []

  if (accentKey && ACCENT_PRESETS[accentKey]) {
    const preset = ACCENT_PRESETS[accentKey]
    const analysis = rawHtml
      ? analyzePreviewColors(rawHtml)
      : { counts: { indigo: 1 }, defaultAccent: 'indigo', usesPrimaryToken: false, hasAccentHex: false }

    const targets = rawHtml
      ? resolveTargetFamilies(analysis, accentKey)
      : [{ family: 'indigo', shift: 0 }]

    const colorVars = targets
      .map(({ family, shift }) => buildFamilyScaleVars(family, preset.scale, shift))
      .join('\n')

    blocks.push(`
:root, :host, html.dark {
${colorVars ? `${colorVars}\n` : ''}  --primary: ${preset.scale[600]};
  --primary-foreground: #ffffff;
  --ring: ${preset.scale[500]};
}`)

    const isInitialIndigo = analysis.defaultAccent === 'indigo' && accentKey === 'indigo'
    if (!isInitialIndigo) {
      if (analysis.hasAccentHex) {
        blocks.push(buildAccentHexOverrides(preset.scale))
      }
      const hasChromatic = Object.keys(analysis.counts).length > 0
      if (!hasChromatic && !analysis.usesPrimaryToken) {
        blocks.push(buildNeutralComponentOverrides(preset.scale, isDark))
      }
    }
  }

  if (isDark) {
    blocks.push(`
html.dark {
  color-scheme: dark;
}
html.dark body[data-tailui-fallback="true"] {
  background-color: #09090b !important;
  color: #f4f4f5 !important;
}
html.dark [data-tailui-fallback="true"] .bg-white {
  background-color: #18181b !important;
}
html.dark [data-tailui-fallback="true"] .bg-gray-50,
html.dark [data-tailui-fallback="true"] .bg-gray-50\\/50,
html.dark [data-tailui-fallback="true"] .bg-gray-100,
html.dark [data-tailui-fallback="true"] .bg-slate-50 {
  background-color: #27272a !important;
}
html.dark [data-tailui-fallback="true"] .text-gray-900,
html.dark [data-tailui-fallback="true"] .text-slate-900,
html.dark [data-tailui-fallback="true"] .text-zinc-900 {
  color: #fafafa !important;
}
html.dark [data-tailui-fallback="true"] .text-gray-800,
html.dark [data-tailui-fallback="true"] .text-gray-700,
html.dark [data-tailui-fallback="true"] .text-slate-700 {
  color: #e4e4e7 !important;
}
html.dark [data-tailui-fallback="true"] .text-gray-600,
html.dark [data-tailui-fallback="true"] .text-gray-500,
html.dark [data-tailui-fallback="true"] .text-slate-500 {
  color: #a1a1aa !important;
}
html.dark [data-tailui-fallback="true"] .border-gray-100,
html.dark [data-tailui-fallback="true"] .border-gray-200,
html.dark [data-tailui-fallback="true"] .border-gray-300,
html.dark [data-tailui-fallback="true"] .border-slate-200 {
  border-color: #3f3f46 !important;
}`)
  }

  return blocks.join('\n')
}
