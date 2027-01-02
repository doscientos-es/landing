export const languagePreferenceKey = 'doscientos:language'

export const pages = [
  'home',
  'diagnostic',
  'thanks',
  'projects',
  'automation',
  'about',
  'contact',
  'reviews',
  'customSoftware',
  'spreadsheetMigration',
  'ownedSoftware',
  'culture',
] as const
export type Page = (typeof pages)[number]
type Entry = { code: string; label: string; prefix: string } & (
  | { status: 'draft' }
  | { status: 'public'; lead: 'es' | 'ca' | 'en'; routes: Record<Page, string> }
)
export const registry = [
  {
    code: 'ca',
    label: 'Català',
    prefix: '/ca',
    status: 'public',
    lead: 'ca',
    routes: {
      home: '/ca/',
      diagnostic: '/ca/diagnosi',
      thanks: '/ca/contacte/gracies',
      projects: '/ca/projectes',
      automation: '/ca/automatitzacio-processos',
      about: '/ca/qui-som',
      contact: '/ca/contacte',
      reviews: '/ca/opinions',
      customSoftware: '/ca/programari-a-mida',
      spreadsheetMigration: '/ca/migracio-excel-access',
      ownedSoftware: '/ca/programari-propi',
      culture: '/ca/cultura',
    },
  },
  {
    code: 'es',
    label: 'Español',
    prefix: '',
    status: 'public',
    lead: 'es',
    routes: {
      home: '/',
      diagnostic: '/diagnostico',
      thanks: '/contact/gracias',
      projects: '/projects',
      automation: '/automatizacion-procesos',
      about: '/sobre-nosotros',
      contact: '/contact',
      reviews: '/opiniones',
      customSoftware: '/software-a-medida-para-empresas',
      spreadsheetMigration: '/migracion-excel-access',
      ownedSoftware: '/software-propio',
      culture: '/cultura',
    },
  },
  { code: 'en', label: 'English', prefix: '/en', status: 'draft' },
] as const satisfies readonly Entry[]

export function published<T extends Entry>(entries: readonly T[]) {
  const paths = new Set<string>()
  return entries.filter((item): item is Extract<T, { status: 'public' }> => {
    if (item.status === 'draft') return false
    if (
      !['ca', 'es', 'en'].includes(item.lead) ||
      item.code !== item.lead ||
      item.routes.home !== item.prefix + '/'
    )
      throw Error(item.code)
    for (const key of pages) {
      const path = item.routes[key]
      if (!path?.startsWith(item.prefix + '/') || paths.has(path))
        throw Error(item.code + ' ' + key)
      paths.add(path)
    }
    return true
  })
}
export const locales = published(registry)
export type Locale = (typeof locales)[number]
const spanishLocale = locales.find((l) => l.code === 'es')
if (!spanishLocale) throw new Error('Spanish must be a public locale')
export const spanish = spanishLocale
export function routePath(pathname: string) {
  const path = pathname.replace(/\/$/, '')
  for (const locale of locales) {
    const page = pages.find((key) => locale.routes[key].replace(/\/$/, '') === path)
    if (page) return { locale, page, path: locale.routes[page] }
    if (path.startsWith(locale.routes.projects + '/')) {
      const projectId = path.slice(locale.routes.projects.length + 1)
      if (/^[a-z0-9]+(?:[-/][a-z0-9]+)*$/.test(projectId))
        return { locale, page: undefined, path, projectId }
    }
  }
  return { locale: spanish, page: undefined, path: path || '/' }
}

export function route(url: URL) {
  return routePath(url.pathname)
}

export function contactPath(locale: Locale, ref?: string) {
  const query = ref ? '?' + new URLSearchParams({ ref }) : ''
  return locale.routes.contact + query
}

export function switchRoutes(url: URL, equivalents: ReadonlyMap<string, string> = new Map()) {
  const { locale, page } = route(url)
  return locales.map((target) => ({
    code: target.code,
    label: target.label,
    current: target.code === locale.code,
    equivalent: Boolean(page || equivalents.has(target.code)),
    href:
      equivalents.get(target.code) ??
      (page
        ? target.routes[page]
        : target.code === locale.code
          ? url.pathname
          : target.routes.home),
  }))
}

export function localizedPath(href: string, locale: Locale) {
  if (!href.startsWith('/') || href.startsWith('//')) return href
  const path = new URL(href, 'https://doscientos.es')
  const page = pages.find((key) => spanish.routes[key] === path.pathname)
  return page ? locale.routes[page] + path.search + path.hash : href
}
