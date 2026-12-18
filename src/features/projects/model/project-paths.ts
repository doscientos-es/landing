import { locales, spanish, type Locale } from '~/shared/i18n/routes'

export type ProjectAlternative = { locale: Locale; href: string }

export function projectPath(locale: Locale, id: string) {
  return `${locale.routes.projects}/${id}`
}

export function projectAlternatives(
  id: string,
  translations: Iterable<string>,
): ProjectAlternative[] {
  const available = new Set(translations)
  return locales
    .filter((l) => l === spanish || available.has(l.code))
    .map((locale) => ({
      locale,
      href: projectPath(locale, id),
    }))
}
