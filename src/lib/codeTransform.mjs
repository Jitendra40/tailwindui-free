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

/** Builds a copyable AI prompt containing the Tailwind v4 component markup. */
export function buildAiPrompt(title, description, rawHtml) {
  const cleanMarkup = extractBodyMarkup(rawHtml)
  return [
    `Adapt this Tailwind CSS v4 component ("${title || 'UI Component'}") for my project:`,
    description ? `Context: ${description}` : null,
    'Requirements:',
    '- Keep Tailwind CSS v4 classes, responsive breakpoints, and dark mode support',
    '- Wire interactive state and props cleanly for my app',
    '',
    '```html',
    cleanMarkup,
    '```',
  ]
    .filter(line => line !== null)
    .join('\n')
}

/** Builds CSS variable overrides and optional dark fallback styles for the preview iframe. */
export function buildPreviewThemeStyle(isDark, accentKey) {
  const preset = ACCENT_PRESETS[accentKey] || ACCENT_PRESETS.indigo
  const colorVars = Object.entries(preset.scale)
    .map(([shade, hex]) => `  --color-indigo-${shade}: ${hex};`)
    .join('\n')

  const rootVars = `
:root, :host {
${colorVars}
  --primary: ${preset.scale[600]};
  --ring: ${preset.scale[500]};
}`

  if (!isDark) {
    return rootVars
  }

  return `${rootVars}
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
}`
}
