import { readFileSync } from 'node:fs'

const checks = []

function read(path) {
  return readFileSync(path, 'utf8')
}

function assert(condition, message) {
  checks.push({ ok: Boolean(condition), message })
}

const schemaOrg = read('src/components/seo/SchemaOrg.astro')
assert(
  schemaOrg.includes('name: pageTitle') && schemaOrg.includes('description: pageDescription'),
  'WebPage JSON-LD must use the current page title and description.',
)
assert(
  !schemaOrg.includes('aggregateRating'),
  'SchemaOrg must not emit aggregateRating without eligible review data.',
)
assert(
  !schemaOrg.includes('reviewRating'),
  'SchemaOrg must not emit reviewRating without eligible review data.',
)
assert(
  !schemaOrg.includes('"@type": "Review"'),
  'SchemaOrg must not emit Review snippets for generic testimonials.',
)

const baseHead = read('src/components/BaseHead.astro')
assert(
  !baseHead.includes('property="og:image"') && !baseHead.includes('name="twitter:card"'),
  'Open Graph and Twitter metadata must be emitted only once by OpenGraph.astro.',
)

const homePage = read('src/components/pages/Home.astro')
const spanishHomeCopy = read('src/shared/i18n/es/home.ts')
assert(
  spanishHomeCopy.includes('Software a Medida y Automatización para Pymes | Doscientos'),
  'Homepage title must describe the primary services and audience.',
)
assert(
  spanishHomeCopy.includes('pymes de Barcelona y el Maresme') &&
    spanishHomeCopy.includes('precio cerrado'),
  'Homepage description must include the verified audience, service area, and offer.',
)
assert(
  !homePage.includes('faqs={faqs}'),
  'Homepage must not emit stale FAQ structured data separate from visible FAQ content.',
)

const barcelonaPage = read('src/pages/desarrollo-web-barcelona.astro')
assert(
  barcelonaPage.includes('Agencia de Desarrollo Web en Barcelona | Doscientos') &&
    barcelonaPage.includes('Agencia de Desarrollo Web en Barcelona para empresas'),
  'Barcelona landing metadata must target agency and web development searches with a clear offer.',
)
assert(
  barcelonaPage.includes('Desarrollo web para empresas de Barcelona') &&
    barcelonaPage.includes('href="/crm-a-medida"') &&
    barcelonaPage.includes('href="/automatizacion-procesos"'),
  'Barcelona landing must explain its services and link to relevant commercial pages.',
)

const specificLandingTemplate = read('src/pages/[specificLanding].astro')
assert(
  specificLandingTemplate.includes("slug: 'crm-a-medida'") ||
    read('src/data/specificLandings.ts').includes("slug: 'crm-a-medida'"),
  'CRM landing must exist as a specific landing (data template, not a thin MDX file).',
)
const crmResources = read('src/pages/[specificLanding].astro')
assert(
  crmResources.includes('"crm-a-medida"') && crmResources.includes('href: "/projects/optinergia"'),
  'Generic CRM landing must link to, not compete with, the energy-advisor CRM landing.',
)

const specificLandings = read('src/data/specificLandings.ts')
assert(
  specificLandings.includes("slug: 'crm-asesoria-energetica'") &&
    specificLandings.includes('En Optinergia entregamos seis módulos en dos semanas.') &&
    specificLandings.includes("title: 'Automatización de Excel para Pymes | Doscientos'") &&
    specificLandings.includes("title: 'Software a Medida y ERP para Empresas | Doscientos'"),
  'Existing service landings must target CRM energy, Excel automation, and ERP queries.',
)

// Protect the high-intent service paths and links, without pinning the exact marketing copy.
for (const path of ['/crm-a-medida', '/crm-asesoria-energetica', '/automatizar-excel']) {
  assert(read('src/data/commercialRoutes.ts').includes(`href: '${path}'`), `Footer must link to ${path}.`)
}
assert(
  read('src/content/blog/crm-para-empresas-de-energia.mdx').includes('](/crm-asesoria-energetica)') &&
    read('src/content/blog/crm-a-medida-barcelona.mdx').includes('](/crm-a-medida)'),
  'Relevant CRM guides must link to their corresponding service landing.',
)

const energyProject = read('src/content/projects/optinergia.mdx')
assert(
  /^seoTitle:.*(?:Caso Optinergia|Optinergia.*caso)/im.test(energyProject) &&
    energyProject.includes('/crm-asesoria-energetica'),
  'Optinergia project page must be framed as case-study proof and link to the service landing.',
)

const energyArticle = read('src/content/blog/software-gestion-asesoria-energetica.mdx')
assert(
  energyArticle.includes("updatedDate: '2026-10-07'") &&
    energyArticle.includes('/crm-asesoria-energetica') &&
    !energyArticle.includes('60%'),
  'Energy CRM guide must link to the commercial landing and avoid unsupported savings claims.',
)

const erpArticle = read('src/content/blog/cuanto-cuesta-erp-a-medida.mdx')
assert(
  erpArticle.includes('/projects/bitacora') &&
    !erpArticle.includes('/projects/bitacora-erp') &&
    erpArticle.includes("from '../../assets/media/projects/bitacora/crm.webp'") &&
    !erpArticle.includes('250.000-400.000€') &&
    erpArticle.includes('No hay un precio universal'),
  'ERP guide must link to the real Bitácora project and use its relevant imagery.',
)

const commercialRoutes = read('src/data/commercialRoutes.ts')
for (const href of [
  '/diagnostico',
  '/automatizacion-procesos',
  '/automatizar-excel',
  '/crm-renovaciones',
  '/revision-app-ia',
]) {
  assert(commercialRoutes.includes(href), `commercialRoutes.ts must include ${href}.`)
}

const aiReviewPage = read('src/pages/revision-app-ia.astro')
assert(
  aiReviewPage.includes('Auditoría de Aplicaciones de IA') &&
    aiReviewPage.includes('permisos') &&
    aiReviewPage.includes('privacidad') &&
    aiReviewPage.includes('/contact?subject=') &&
    aiReviewPage.includes('faqs={faqs}'),
  'AI app review landing must describe its technical scope and offer a qualified contact path.',
)

const sitemap = read('src/pages/sitemap.xml.ts')
assert(
  sitemap.includes('commercialRoutes'),
  'sitemap.xml.ts must use the shared commercial route registry.',
)
assert(
  sitemap.includes("route.href !== '/diagnostico'"),
  'sitemap.xml.ts must avoid duplicating the diagnostic route.',
)

const breadcrumbs = read('src/components/seo/Breadcrumbs.astro')
assert(
  breadcrumbs.includes('new URL(item.url, baseUrl).toString()'),
  'Breadcrumb JSON-LD must resolve absolute URLs without duplicate slashes.',
)

const notFound = read('src/pages/404.astro')
assert(
  notFound.includes('robots="noindex, nofollow"'),
  'The 404 page must be excluded from search results.',
)

const vercelConfig = read('vercel.json')
assert(
  vercelConfig.includes('"source": "/blog/:path*"') &&
    vercelConfig.includes('"destination": "/recursos/:path*"'),
  'Legacy blog articles must permanently redirect to their canonical resource URLs.',
)

const blogTemplate = read('src/pages/recursos/[...slug].astro')
assert(!blogTemplate.includes('as any'), 'Blog template must not cast CTA variants with as any.')
assert(
  blogTemplate.includes('commercialBlogLinks'),
  'Blog template must use shared commercial internal links.',
)

const failed = checks.filter((check) => !check.ok)

if (failed.length > 0) {
  process.stderr.write('SEO check failed:\n')
  for (const check of failed) {
    process.stderr.write(`- ${check.message}\n`)
  }
  process.exit(1)
}

process.stdout.write(`SEO check passed (${checks.length} checks).\n`)
