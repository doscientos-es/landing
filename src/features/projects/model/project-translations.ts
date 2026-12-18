import { getCollection, type CollectionEntry } from 'astro:content'

import { localizedPath, locales, registry, route, spanish, type Locale } from '~/shared/i18n/routes'

import {
  assertProjectSourceRevision,
  projectSourceRevision,
} from '../../../../scripts/project-source-revision.mjs'
import { projectAlternatives, projectPath } from './project-paths'

type Translation = CollectionEntry<'projectTranslations'>
type Project = CollectionEntry<'projects'>
type PublishedProject = { locale: Locale; translation: Translation; project: Project }

async function loadPublished(): Promise<PublishedProject[]> {
  const [originals, entries] = await Promise.all([
    getCollection('projects'),
    getCollection('projectTranslations'),
  ])
  const projects = new Map(originals.map((project) => [project.id, project]))
  const result: PublishedProject[] = []
  for (const translation of entries) {
    if (translation.data.status !== 'published') continue
    const separator = translation.id.indexOf('/')
    const code = translation.id.slice(0, separator)
    const project = projects.get(translation.id.slice(separator + 1))
    if (
      separator <= 0 ||
      !registry.some((item) => item.code === code && item.code !== spanish.code) ||
      !project
    )
      throw new Error(`Traducción sin idioma u original válido: ${translation.id}`)
    const locale = locales.find((l) => l.code === code)
    if (!locale || !project.data.available) continue
    if (!translation.body?.trim() || !project.filePath)
      throw new Error(`Traducción sin cuerpo u original sin fichero: ${translation.id}`)
    const revision = await projectSourceRevision(project.filePath)
    assertProjectSourceRevision(translation.data.sourceRevision, revision, translation.id)
    result.push({ locale, translation, project })
  }
  return result
}

let built: Promise<PublishedProject[]> | undefined
export function publishedProjectTranslations() {
  return import.meta.env.DEV ? loadPublished() : (built ??= loadPublished())
}

export async function projectLanguageLinks(url: URL) {
  const { projectId } = route(url)
  if (!projectId) return new Map<string, string>()
  const published = await publishedProjectTranslations()
  return new Map(
    projectAlternatives(
      projectId,
      published.filter((item) => item.project.id === projectId).map((item) => item.locale.code),
    ).map(({ locale, href }) => [locale.code, href]),
  )
}

export async function projectTranslationsFor(locale: Locale) {
  if (locale === spanish) return new Map<string, PublishedProject>()
  return new Map(
    (await publishedProjectTranslations())
      .filter((item) => item.locale === locale)
      .map((item) => [item.project.id, item]),
  )
}

export function localizeProjectLink(
  href: string,
  locale: Locale,
  translations: ReadonlyMap<string, PublishedProject>,
) {
  if (!href.startsWith('/') || href.startsWith('//')) return href
  const url = new URL(href, 'https://doscientos.es')
  const { projectId } = route(url)
  return projectId && translations.has(projectId)
    ? projectPath(locale, projectId) + url.search + url.hash
    : localizedPath(href, locale)
}
