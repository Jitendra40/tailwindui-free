import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  buildRegistrySlug,
  toPascalCase,
  toReactJsx,
  toVueSfc,
} from '../src/lib/codeTransform.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const componentsDir = path.join(rootDir, 'src', 'components')
const outputDir = path.join(rootDir, 'public', 'r')
const reactOutputDir = path.join(outputDir, 'react')
const routerPath = path.join(rootDir, 'src', 'router', 'index.ts')
const sitemapPath = path.join(rootDir, 'public', 'sitemap.xml')
const llmsPath = path.join(rootDir, 'public', 'llms.txt')
const siteBaseUrl = 'https://tailui.in'

const IGNORED_FILES = new Set([
  'CommandPalette.vue',
  'PreviewWrapper.vue',
  'RightSidebar.vue',
  'SearchForm.vue',
  'Sidebar.vue',
])

/** Recursively collects showcase Vue component files under src/components. */
function collectComponentFiles(dir) {
  const files = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'ui') continue
      files.push(...collectComponentFiles(fullPath))
    } else if (entry.isFile() && entry.name.endsWith('.vue') && !IGNORED_FILES.has(entry.name)) {
      files.push(fullPath)
    }
  }
  return files.sort()
}

/** Extracts the template-literal htmlBlock string from a Vue SFC safely. */
function extractHtmlBlock(source, filePath) {
  const declMatch = source.match(/const\s+htmlBlock\s*=\s*`/)
  if (!declMatch || declMatch.index === undefined) {
    throw new Error(`Missing htmlBlock in ${filePath}`)
  }

  let idx = declMatch.index + declMatch[0].length
  let result = ''
  while (idx < source.length) {
    const ch = source[idx]
    if (ch === '\\' && idx + 1 < source.length) {
      const next = source[idx + 1]
      if (next === '`' || next === '\\' || next === '$') {
        result += next
        idx += 2
        continue
      }
      if (next === '/') {
        // Handle escaped closing tag `<\/script>` inside template literal
        result += '/'
        idx += 2
        continue
      }
      result += ch
      idx += 1
      continue
    }
    if (ch === '`') {
      return result
    }
    result += ch
    idx += 1
  }

  throw new Error(`Unterminated htmlBlock in ${filePath}`)
}

/** Extracts PreviewWrapper title and description props from a Vue SFC. */
function extractPreviewMeta(source, filePath) {
  const wrapperMatch = source.match(/<PreviewWrapper[\s\S]*?(?:\/>|>)/)
  const block = wrapperMatch ? wrapperMatch[0] : source
  const titleMatch = block.match(/\btitle="([^"]+)"/)
  const descMatch = block.match(/\bdescription="([^"]+)"/)
  return {
    title: titleMatch?.[1] || path.basename(filePath, '.vue'),
    description: descMatch?.[1] || 'Tailwind CSS v4 UI component from tailui.in',
  }
}

/** Builds sitemap.xml from static routes in src/router/index.ts and componentMap entries. */
function generateSitemap() {
  const routerSource = fs.readFileSync(routerPath, 'utf8')
  const categoryPaths = [...routerSource.matchAll(/path:\s*'(\/[a-z0-9-]*)'/g)]
    .map(m => m[1])
    .filter(p => !p.includes(':'))

  const componentMapSource = fs.readFileSync(
    path.join(rootDir, 'src', 'lib', 'componentMap.ts'),
    'utf8',
  )
  const singleViewPaths = []
  let currentCat = null
  for (const line of componentMapSource.split('\n')) {
    const catMatch = line.match(/^\s*'([a-z0-9-]+)':\s*\[/)
    if (catMatch) currentCat = catMatch[1]
    const idMatch = line.match(/id:\s*'([a-z0-9-]+)'/)
    if (currentCat && idMatch) {
      singleViewPaths.push(`/view/${currentCat}/${idMatch[1]}`)
    }
  }

  const allPaths = Array.from(new Set([...categoryPaths, ...singleViewPaths])).sort((a, b) => {
    if (a === '/') return -1
    if (b === '/') return 1
    return a.localeCompare(b)
  })

  const urlsXml = allPaths
    .map(routePath => {
      const priority = routePath === '/' ? '1.0' : routePath.startsWith('/view/') ? '0.6' : '0.8'
      return `  <url>\n    <loc>${siteBaseUrl}${routePath}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`
  fs.writeFileSync(sitemapPath, xml)
  return allPaths.length
}

/** Builds public/llms.txt index for AI coding assistants (Cursor, ChatGPT, Claude). */
function generateLlmsTxt(registryItems) {
  const grouped = new Map()
  for (const item of registryItems) {
    if (!grouped.has(item.category)) grouped.set(item.category, [])
    grouped.get(item.category).push(item)
  }

  const lines = [
    '# Tailwind UI Components (tailui.in)',
    '',
    '> Free open-source Tailwind CSS v4 component library for HTML, Vue 3, and React JSX.',
    '> Copy code, copy compact AI specs, or install directly via shadcn CLI.',
    '',
    '## Quick Links for AI Assistants',
    `- Registry Index (JSON): ${siteBaseUrl}/r/registry.json`,
    `- Vue Component Schema: npx shadcn-vue@latest add ${siteBaseUrl}/r/<slug>.json`,
    `- React Component Schema: npx shadcn@latest add ${siteBaseUrl}/r/react/<slug>.json`,
    `- Sitemap: ${siteBaseUrl}/sitemap.xml`,
    `- Repository: https://github.com/Jitendra40/tailwindui-free`,
    '',
    '## Component Catalog',
    '',
  ]

  for (const [category, items] of [...grouped.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    lines.push(`### ${category} (${items.length})`)
    for (const item of items) {
      lines.push(
        `- ${item.title} (\`${item.name}\`): ${item.description} | Vue: ${item.vueUrl} | React: ${item.reactUrl}`,
      )
    }
    lines.push('')
  }

  fs.writeFileSync(llmsPath, lines.join('\n'))
}

function main() {
  fs.rmSync(outputDir, { recursive: true, force: true })
  fs.mkdirSync(reactOutputDir, { recursive: true })

  const files = collectComponentFiles(componentsDir)
  const seenSlugs = new Set()
  const registryItems = []

  for (const filePath of files) {
    const source = fs.readFileSync(filePath, 'utf8')
    const categoryFolder = path.basename(path.dirname(filePath))
    const { title, description } = extractPreviewMeta(source, filePath)
    const htmlBlock = extractHtmlBlock(source, filePath)
    const slug = buildRegistrySlug(categoryFolder, title)

    if (seenSlugs.has(slug)) {
      throw new Error(`Duplicate registry slug "${slug}" from ${filePath}`)
    }
    seenSlugs.add(slug)

    const pascalName = toPascalCase(title)
    const vueCode = toVueSfc(htmlBlock)
    const reactCode = toReactJsx(htmlBlock, title)

    const vueItem = {
      $schema: 'https://shadcn-vue.com/schema/registry-item.json',
      name: slug,
      type: 'registry:component',
      title,
      description,
      files: [
        {
          path: `components/tailui/${pascalName}.vue`,
          content: vueCode,
          type: 'registry:component',
        },
      ],
    }

    const reactItem = {
      $schema: 'https://ui.shadcn.com/schema/registry-item.json',
      name: slug,
      type: 'registry:component',
      title,
      description,
      files: [
        {
          path: `components/tailui/${pascalName}.tsx`,
          content: reactCode,
          type: 'registry:component',
        },
      ],
    }

    fs.writeFileSync(path.join(outputDir, `${slug}.json`), JSON.stringify(vueItem, null, 2))
    fs.writeFileSync(path.join(reactOutputDir, `${slug}.json`), JSON.stringify(reactItem, null, 2))

    registryItems.push({
      name: slug,
      type: 'registry:component',
      title,
      description,
      category: categoryFolder,
      vueUrl: `${siteBaseUrl}/r/${slug}.json`,
      reactUrl: `${siteBaseUrl}/r/react/${slug}.json`,
    })
  }

  const registryCatalog = {
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: 'tailui',
    homepage: siteBaseUrl,
    items: registryItems,
  }
  fs.writeFileSync(path.join(outputDir, 'registry.json'), JSON.stringify(registryCatalog, null, 2))

  const sitemapCount = generateSitemap()
  generateLlmsTxt(registryItems)
  console.log(`Generated ${registryItems.length} registry items (Vue + React), llms.txt, and ${sitemapCount} sitemap URLs.`)
}

main()
