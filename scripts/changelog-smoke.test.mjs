import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { test } from 'node:test'

const { releases } = JSON.parse(readFileSync(resolve('src/data/changelog.json'), 'utf8'))

test('la build pública incluye novedades y las mantiene fuera del índice', () => {
  const output = resolve('dist/changelog/index.html')
  assert.ok(existsSync(output), 'Falta /changelog/index.html')
  const html = readFileSync(output, 'utf8')
  assert.match(html, /<h1/)
  for (const release of releases) {
    assert.ok(html.includes(release.title))
    for (const section of release.sections) {
      for (const item of section.items) {
        assert.ok(html.includes(item))
      }
    }
  }
  assert.ok(html.includes('href="/changelog"'))
  assert.match(html.split('</head>')[0], /<meta name="robots" content="noindex, follow"/i)
  const sitemap = readFileSync(resolve('dist/sitemap.xml'), 'utf8')
  assert.ok(!sitemap.includes('/changelog</loc>'))
})
