// Run after astro build. Check the actual HTML, including generated collection pages.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const origin = 'https://doscientos.es'
const files = readdirSync('dist', { recursive: true })
const indexable = new Map()
const titles = new Set()
const descriptions = new Set()

for (const file of files) {
  if (!file.endsWith('index.html')) continue
  const html = readFileSync('dist/' + file, 'utf8')
  const head = html.split('</head>')[0]
  if (/noindex|http-equiv="refresh"/i.test(head)) continue
  const route = '/' + file.replaceAll('\\', '/').replace(/\/?index.html$/, '')
  const title = head.match(/<title>(.*?)<\/title>/)?.[1]
  const description = head.match(/<meta name="description" content="([^"]*)/)?.[1]
  assert.ok(title && !titles.has(title), 'Missing or repeated title on ' + route)
  assert.ok(
    description && !descriptions.has(description),
    'Missing or repeated description on ' + route,
  )
  titles.add(title)
  descriptions.add(description)
  assert.equal(head.match(/<link rel="canonical" href="([^"]*)/)?.[1], origin + route, route)
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, 'Expected one h1 on ' + route)
  assert.equal(html.match(/<main[ >]/g)?.length, 1, 'Expected one main on ' + route)
  const links = [...html.matchAll(/<a [^>]*href="([^"]+)"/g)]
    .map(([, href]) => new URL(href, origin + route))
    .filter((url) => url.origin === origin)
    .map((url) => decodeURI(url.pathname).replace(/\/$/, '') || '/')
  indexable.set(route, links)
}

const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url)
assert.ok(indexable.size)
assert.deepEqual(urls.sort(), [...indexable.keys()].map((route) => origin + route).sort())
const reached = new Set(['/'])
for (const route of reached) {
  for (const link of indexable.get(route) || []) {
    if (indexable.has(link)) reached.add(link)
  }
}
assert.deepEqual(
  [...indexable.keys()].filter((route) => !reached.has(route)),
  [],
  'Unreachable pages',
)
console.log('Verified metadata, sitemap and internal navigation for', indexable.size, 'pages')
