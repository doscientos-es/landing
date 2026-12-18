import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { expect, it } from 'vitest'

import { route, switchRoutes } from '~/shared/i18n/routes'

import {
  assertProjectSourceRevision,
  projectSourceRevision,
} from '../../../../scripts/project-source-revision.mjs'
import { projectAlternatives } from './project-paths'

const url = (href: string) => new URL(href, 'https://doscientos.es')

it('only exposes real translations for a project, without changing its original URL', () => {
  const absent = projectAlternatives('nuevo-caso', ['en'])
  expect(absent.map((alternate) => alternate.href)).toEqual(['/projects/nuevo-caso'])
  const links = projectAlternatives('nuevo-caso', ['ca'])
  const hrefs = new Map(links.map((alt) => [alt.locale.code, alt.href]))
  expect(hrefs.get('ca')).toBe('/ca/projectes/nuevo-caso')
  expect(route(url('/ca/projectes/nuevo-caso/'))).toMatchObject({
    projectId: 'nuevo-caso',
    locale: { code: 'ca' },
  })
  expect(switchRoutes(url('/projects/nuevo-caso'), hrefs)[0]).toMatchObject({
    href: '/ca/projectes/nuevo-caso',
    equivalent: true,
  })
  expect(switchRoutes(url('/projects/nuevo-caso'))[0]).toMatchObject({
    href: '/ca/',
    equivalent: false,
  })
})

it('rejects a stale published translation but ignores checkout line endings', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'case-copy-'))
  try {
    const file = join(dir, 'source.mdx')
    await writeFile(file, 'Título\nTexto\n')
    const original = await projectSourceRevision(file)
    await writeFile(file, 'Título\r\nTexto\r\n')
    expect(await projectSourceRevision(file)).toEqual(original)
    await writeFile(file, 'Título\nOtro texto\n')
    const updated = await projectSourceRevision(file)
    expect(() => assertProjectSourceRevision(original, updated, 'ca/caso')).toThrow('ca/caso')
    expect(() => assertProjectSourceRevision(undefined, updated, 'ca/caso')).toThrow('ca/caso')
    expect(() => assertProjectSourceRevision(updated, updated, 'ca/caso')).not.toThrow()
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})
