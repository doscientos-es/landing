import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

const dist = join(process.cwd(), 'dist')
const hasBuild = existsSync(dist)

function projectPage(path: string) {
  return readFileSync(join(dist, path, 'index.html'), 'utf-8')
}

function pageStyles(html: string) {
  const stylesheets = Array.from(html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g))
  return [
    html,
    ...stylesheets
      .filter(([, path]) => path.startsWith('/_astro/'))
      .map(([, path]) => readFileSync(join(dist, path), 'utf-8')),
  ].join('\n')
}

describe.skipIf(!hasBuild)('Native project view transitions', () => {
  it('only enables native transitions for project pages with reduced motion off', () => {
    for (const path of ['projects', 'projects/menos-lios']) {
      const page = projectPage(path)
      expect(page).not.toContain('name="astro-view-transitions-enabled"')
      expect(pageStyles(page)).toMatch(
        /@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{\s*@view-transition\s*\{\s*navigation:\s*auto/,
      )
    }

    for (const path of ['', 'contact']) {
      const page = projectPage(path)
      expect(page).toContain('name="astro-view-transitions-enabled"')
      expect(pageStyles(page)).not.toContain('@view-transition')
    }
  })
})
