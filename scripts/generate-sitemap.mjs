/**
 * Generates public/sitemap.xml from the static routes and project slugs.
 * Runs automatically before `vite build` (see package.json "prebuild").
 *
 * Parses src/data/projects.ts for slugs without importing TS, so it stays
 * dependency-free and works in plain Node.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')

const BASE_URL = 'https://kaarkhanaa.com'

const staticRoutes = [
  { path: '/', changefreq: 'monthly', priority: '1.0' },
  { path: '/about', changefreq: 'yearly', priority: '0.8' },
  { path: '/projects', changefreq: 'monthly', priority: '0.9' },
  { path: '/services', changefreq: 'yearly', priority: '0.8' },
  { path: '/contact', changefreq: 'yearly', priority: '0.7' },
]

function readProjectSlugs() {
  const source = readFileSync(resolve(root, 'src/data/projects.ts'), 'utf8')
  const matches = [...source.matchAll(/slug:\s*'([^']+)'/g)]
  return matches.map((m) => m[1])
}

function url({ path, changefreq, priority, lastmod }) {
  return `  <url>
    <loc>${BASE_URL}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
}

function main() {
  const lastmod = new Date().toISOString().split('T')[0]
  const slugs = readProjectSlugs()

  const entries = [
    ...staticRoutes.map((r) => url({ ...r, lastmod })),
    ...slugs.map((slug) =>
      url({ path: `/projects/${slug}`, changefreq: 'yearly', priority: '0.6', lastmod }),
    ),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`

  writeFileSync(resolve(root, 'public/sitemap.xml'), xml)
  console.log(`✓ sitemap.xml generated with ${entries.length} URLs`)
}

main()
