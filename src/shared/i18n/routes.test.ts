import { describe, expect, it } from 'vitest'

import * as copy from './content'
import {
  locales,
  published,
  registry,
  route,
  pages,
  contactPath,
  switchRoutes,
  localizedPath,
} from './routes'

it('resolves equivalent pages by key and excludes drafts', () => {
  expect(locales.map((l) => l.code)).toEqual(['ca', 'es'])
  for (const locale of locales)
    for (const page of pages) {
      expect(route(new URL(locale.routes[page], 'https://example.test')).page).toBe(page)
    }
  expect(route(new URL('https://example.test/recursos')).page).toBeUndefined()
  const en = {
    ...registry[2],
    status: 'public',
    lead: 'en',
    routes: {
      home: '/en/',
      diagnostic: '/en/assessment',
      thanks: '/en/thanks',
      projects: '/en/projects',
      automation: '/en/automation',
      about: '/en/about',
      contact: '/en/contact',
      reviews: '/en/opiniones',
      customSoftware: '/en/software-a-medida-para-empresas',
      spreadsheetMigration: '/en/migracion-excel-access',
      ownedSoftware: '/en/our-software',
      culture: '/en/culture',
    },
  } as const
  expect(published([...locales, en])).toHaveLength(3)
  expect(() => published([en, { ...en, code: 'es', lead: 'es' }])).toThrow()
  expect(() => published([{ ...en, routes: { ...en.routes, thanks: '' } }])).toThrow()
  expect(() => published([{ ...en, code: 'fr' }])).toThrow()
})

function check(actual: unknown, expected: unknown, path: string) {
  if (typeof expected === 'string') {
    expect(actual, path).toBeTypeOf('string')
    expect((actual as string).trim(), path).not.toBe('')
    return
  }
  const keys = Object.keys(expected as object)
  expect(Object.keys(actual as object).sort(), path).toEqual(keys.sort())
  for (const key of keys)
    check(
      Reflect.get(actual as object, key),
      Reflect.get(expected as object, key),
      path + '.' + key,
    )
}
it('has complete copy for every public page, including all list entries', async () => {
  for (const [name, get] of Object.entries(copy)) {
    const reference = await get('es')
    for (const l of locales) check(await get(l.code), reference, l.code + '.' + name)
  }
})

const site = (path: string) => new URL(path, 'https://doscientos.es')

describe('localized landing paths', () => {
  it('only exposes public locales and keeps the existing Spanish routes', () => {
    expect(registry.find((entry) => entry.code === 'en')?.status).toBe('draft')
    expect(locales.map((entry) => entry.code)).toEqual(['ca', 'es'])
    expect(route(site('/diagnostico?utm_source=prueba'))).toMatchObject({
      locale: { code: 'es', lead: 'es' },
      page: 'diagnostic',
      path: '/diagnostico',
    })
    expect(route(site('/ca/diagnosi/'))).toMatchObject({
      locale: { code: 'ca', lead: 'ca' },
      page: 'diagnostic',
      path: '/ca/diagnosi',
    })
  })

  it('switches equivalent pages and falls back to the home only when necessary', () => {
    expect(switchRoutes(site('/ca/diagnosi')).map(({ href, current }) => [href, current])).toEqual([
      ['/ca/diagnosi', true],
      ['/diagnostico', false],
    ])
    expect(switchRoutes(site('/ca/contacte/gracies'))[1]?.href).toBe('/contact/gracias')
    expect(switchRoutes(site('/recursos'))).toEqual([
      { code: 'ca', label: 'Català', current: false, equivalent: false, href: '/ca/' },
      { code: 'es', label: 'Español', current: true, equivalent: false, href: '/recursos' },
    ])
    expect(contactPath(route(site('/ca/')).locale, 'hero')).toBe('/ca/contacte?ref=hero')
  })
})

it('maps commercial links and the translated case without inventing unpublished equivalents', () => {
  const { locale } = route(site('/ca/'))
  expect(localizedPath('/projects?ref=home#showcase', locale)).toBe(
    '/ca/projectes?ref=home#showcase',
  )
  expect(route(site('/ca/projectes/gruas-del-valles'))).toMatchObject({
    locale: { code: 'ca' },
    projectId: 'gruas-del-valles',
  })
  expect(
    switchRoutes(
      site('/projects/gruas-del-valles'),
      new Map([
        ['ca', '/ca/projectes/gruas-del-valles'],
        ['es', '/projects/gruas-del-valles'],
      ]),
    )[0],
  ).toMatchObject({ href: '/ca/projectes/gruas-del-valles', equivalent: true })
  expect(localizedPath('/contact?ref=menu', locale)).toBe('/ca/contacte?ref=menu')
  expect(contactPath(locale, 'opinions & contact')).toBe('/ca/contacte?ref=opinions+%26+contact')
  expect(localizedPath('/projects/bitacora', locale)).toBe('/projects/bitacora')
  expect(localizedPath('//another.test/projects', locale)).toBe('//another.test/projects')
})
