// Run after astro build. Check the actual HTML, including generated collection pages.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const origin = 'https://doscientos.es'
const files = readdirSync('dist', { recursive: true })
const indexable = new Map()
const titles = new Set()
const descriptions = new Set()
const canonicalByRoute = new Map()
const alternatesByRoute = new Map()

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
  assert.ok(title.length <= 60, `Title over 60 characters (${title.length}) on ${route}: ${title}`)
  assert.ok(
    title.endsWith(' | Doscientos'),
    `Title must end with " | Doscientos" on ${route}: ${title}`,
  )
  assert.ok(
    description.length >= 110 && description.length <= 155,
    `Description must be 110-155 characters (${description.length}) on ${route}`,
  )
  titles.add(title)
  descriptions.add(description)
  const lang = head.match(/<html lang="([^"]+)"/)?.[1]
  assert.ok(lang, 'Missing document language on ' + route)
  const canonical = route === '/' + lang && lang !== 'es' ? origin + route + '/' : origin + route
  assert.equal(head.match(/<link rel="canonical" href="([^"]*)/)?.[1], canonical, route)
  canonicalByRoute.set(route, canonical)
  alternatesByRoute.set(
    route,
    new Map(
      [...head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(
        ([, language, url]) => [language, url],
      ),
    ),
  )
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
const offerHead = readFileSync('dist/349/index.html', 'utf8').split('</head>')[0]
assert.match(offerHead, /<meta name="robots" content="index, follow"/i)
assert.ok(urls.includes(origin + '/349'), 'The public offer must be included in the sitemap')
assert.ok(indexable.size)
assert.deepEqual(urls.sort((a, b) => a.localeCompare(b)), [...canonicalByRoute.values()].sort((a, b) => a.localeCompare(b)))
for (const [es, ca] of [
  ['/', '/ca'],
  ['/diagnostico', '/ca/diagnosi'],
  ['/projects', '/ca/projectes'],
  ['/contact', '/ca/contacte'],
  ['/opiniones', '/ca/opinions'],
  ['/software-a-medida-para-empresas', '/ca/programari-a-mida'],
  ['/migracion-excel-access', '/ca/migracio-excel-access'],
  ['/automatizacion-procesos', '/ca/automatitzacio-processos'],
  ['/sobre-nosotros', '/ca/qui-som'],
  ['/cultura', '/ca/cultura'],
]) {
  for (const route of [es, ca]) {
    const alternates = alternatesByRoute.get(route)
    assert.equal(
      alternates?.get('es'),
      canonicalByRoute.get(es),
      'Missing ES alternate on ' + route,
    )
    assert.equal(
      alternates?.get('ca'),
      canonicalByRoute.get(ca),
      'Missing CA alternate on ' + route,
    )
  }
}
for (const [route, canonical] of canonicalByRoute) {
  if (!route.startsWith('/ca/projectes/')) continue
  const es = route.replace('/ca/projectes/', '/projects/')
  assert.equal(alternatesByRoute.get(route)?.get('ca'), canonical, route)
  assert.equal(alternatesByRoute.get(route)?.get('es'), canonicalByRoute.get(es), route)
  assert.equal(alternatesByRoute.get(es)?.get('ca'), canonical, es)
}
assert.ok(
  canonicalByRoute.has('/ca/projectes/gruas-del-valles'),
  'Existing CA case must remain published',
)
assert.ok(
  !sitemap.includes('/ca/contacte/gracies'),
  'The thank-you page must stay out of the sitemap',
)
for (const path of ['/crm-a-medida', '/crm-asesoria-energetica', '/automatizar-excel']) {
  assert.ok(indexable.get('/')?.includes(path), 'Homepage must link to ' + path)
  assert.ok(indexable.get('/ca')?.includes(path), 'Catalan homepage must link to ' + path)
  assert.ok(indexable.get(path)?.includes('/349'), path + ' must link to the monthly offer')
}
const jobsHtml = readFileSync('dist/jobs/index.html', 'utf8')
const jobsMain = jobsHtml.match(/<main[ >][\s\S]*?<\/main>/)?.[0]
assert.ok(jobsMain, 'Recruitment page must remain accessible')
assert.match(jobsMain, /no tenemos procesos de selección abiertos/i)
assert.doesNotMatch(
  jobsMain,
  /mailto:|Enviar candidatura|Perfiles que buscamos|Cómo es el proceso/i,
)
assert.ok(indexable.get('/')?.includes('/jobs'), 'Spanish footer must keep the jobs link')
assert.ok(indexable.get('/ca')?.includes('/jobs'), 'Catalan footer must keep the jobs link')
assert.ok(indexable.get('/jobs')?.includes('/contact'), 'Commercial contact must remain accessible')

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
process.stdout.write(`Verified metadata, sitemap and internal navigation for ${indexable.size} pages\n`)
