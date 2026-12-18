import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

const DIST = join(process.cwd(), 'dist')
const hasBuild = existsSync(DIST)

describe.skipIf(!hasBuild)('Precio Luz project', () => {
  const projectPath = join(DIST, 'projects', 'precio-luz', 'index.html')

  it('builds the public project page', () => {
    expect(existsSync(projectPath), `Missing: ${projectPath}`).toBe(true)
  })

  it('links to the live utility from its project page', () => {
    const html = readFileSync(projectPath, 'utf-8')

    expect(html).toContain('https://precioluz.polgubau.com/')
    expect(html).toContain('Precio Luz')
  })

  it('links to project pages from the home project section', () => {
    const home = readFileSync(join(DIST, 'index.html'), 'utf-8')

    expect(home).toMatch(/href="\/projects\/[a-z0-9-]+/)
  })
})

describe.skipIf(!hasBuild)('Energy CRM content paths', () => {
  it('connects the Optinergia case, service page, and guide', () => {
    const project = readFileSync(join(DIST, 'projects', 'optinergia', 'index.html'), 'utf-8')
    const service = readFileSync(join(DIST, 'crm-asesoria-energetica', 'index.html'), 'utf-8')
    const guide = readFileSync(
      join(DIST, 'recursos', 'software-gestion-asesoria-energetica', 'index.html'),
      'utf-8',
    )

    expect(project).toContain('/crm-asesoria-energetica')
    expect(service).toContain('/projects/optinergia')
    expect(guide).toContain('/crm-asesoria-energetica')
  })

  it('uses Bitácora as an integrated billing module case, not a full ERP build', () => {
    const guide = readFileSync(
      join(DIST, 'recursos', 'cuanto-cuesta-erp-a-medida', 'index.html'),
      'utf-8',
    )

    expect(guide).toContain('/projects/bitacora')
    expect(guide).not.toContain('/projects/bitacora-erp')
    expect(guide).toContain('No hay un precio universal')
  })
})

describe.skipIf(!hasBuild)('Menos Líos project', () => {
  it('appears on home and portfolio with a detail page and product link', () => {
    const home = readFileSync(join(DIST, 'index.html'), 'utf-8')
    const portfolio = readFileSync(join(DIST, 'projects', 'index.html'), 'utf-8')
    const project = readFileSync(join(DIST, 'projects', 'menos-lios', 'index.html'), 'utf-8')

    for (const html of [home, portfolio]) expect(html).toContain('href="/projects/menos-lios"')
    expect(project).toContain('Menos Líos: del presupuesto al cobro')
    expect(project).toContain('Producto propio')
    expect(project).toContain('https://www.menoslios.com/#demo-producto')
    expect(project.replace(/\s+/g, ' ')).toMatch(/capturas?[^<.]*datos de ejemplo/i)
  })
})

describe.skipIf(!hasBuild)('Project hero metadata', () => {
  const readHeroMetadata = (slug: string) => {
    const html = readFileSync(join(DIST, 'projects', slug, 'index.html'), 'utf-8')
    const metadata = html.match(
      /<ul\b[^>]*aria-label="Datos del proyecto"[^>]*>[\s\S]*?<\/ul>/,
    )?.[0]
    expect(metadata, slug).toBeDefined()
    return metadata ?? ''
  }

  it('only shows the client for a project without a numeric duration', () => {
    const metadata = readHeroMetadata('menos-lios')
    expect(metadata).toContain('Producto propio')
    expect(metadata).not.toMatch(/Estado|En producción|Duración|sm:grid-cols-2/)
    expect(metadata.match(/<li\b/g)).toHaveLength(1)
  })

  it('does not advertise a duration when Optinergia’s previous sources conflict', () => {
    const metadata = readHeroMetadata('optinergia')
    expect(metadata).toContain('Optinergia')
    expect(metadata).not.toContain('Duración')
  })

  it('keeps the documented duration for Palumba', () => {
    const metadata = readHeroMetadata('palumba')
    expect(metadata).toContain('Duración')
    expect(metadata).toContain('1 semana')
    expect(metadata.match(/<li\b/g)).toHaveLength(2)
  })
})

it.skipIf(!hasBuild)('project websites have a directly tappable link in the detail hero', () => {
  const html = readFileSync(join(DIST, 'projects', 'menos-lios', 'index.html'), 'utf-8')
  const link = html.match(
    /<a\b[^>]*href="https:\/\/www\.menoslios\.com\/"[^>]*>\s*Visitar sitio web/,
  )?.[0]
  expect(link).toBeDefined()
  expect(link).toMatch(/inline-flex.*min-h-11/)
  expect(link).not.toMatch(/\bhidden\b/)
})
