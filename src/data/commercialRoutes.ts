import { specificLandings } from './specificLandings'

export type BlogCtaVariant =
  | 'contact'
  | 'diagnostic'
  | 'ai-quality'
  | 'automation'
  | 'legacy'
  | 'mvp'
  | 'app'
  | 'packs'
  | 'projects'
  | 'barcelona'
  | 'maresme'

export interface CommercialRoute {
  href: string
  label: string
  description: string
  priority: 'primary' | 'secondary'
}

export const diagnosticRoute = {
  href: '/diagnostico',
  label: 'Diagnóstico de procesos',
  description: 'Te decimos qué automatizar primero, qué evitar y si merece la pena construir.',
} satisfies Omit<CommercialRoute, 'priority'>

export const pillarRoute = {
  href: '/automatizacion-procesos',
  label: 'Automatización de procesos',
  description: 'Guía para priorizar automatizaciones rentables en pymes antes de construir.',
} satisfies Omit<CommercialRoute, 'priority'>

export const aiAppReviewRoute = {
  href: '/revision-app-ia',
  label: 'Revisión de apps de IA',
  description:
    'Revisión técnica de aplicaciones de IA ya construidas para detectar riesgos de calidad, seguridad, privacidad y operación.',
} satisfies Omit<CommercialRoute, 'priority'>

export const commercialRoutes: CommercialRoute[] = [
  { ...diagnosticRoute, priority: 'primary' },
  { ...pillarRoute, priority: 'primary' },
  { ...aiAppReviewRoute, priority: 'secondary' },
  ...specificLandings.map((landing) => ({
    href: `/${landing.slug}`,
    label: landing.label,
    description: landing.description,
    priority: 'secondary' as const,
  })),
]

export const headerNavItems = [
  { href: pillarRoute.href, label: 'Automatizar' },
  { href: '/projects', label: 'Proyectos' },
  { href: '/sobre-nosotros', label: 'Nosotros' },
  // Producto propio en otro dominio: enlace externo dofollow, fuera de
  // commercialRoutes para no contaminar el sitemap con una URL externa.
  { href: 'https://www.menoslios.com/', label: 'Menos Líos' },
]

export const footerLinkColumns = [
  {
    title: 'Servicios',
    links: [
      { label: 'Automatización', href: pillarRoute.href },
      { label: 'Software a medida', href: '/software-a-medida-para-empresas' },
      { label: 'CRM a medida', href: '/crm-a-medida' },
      { label: 'CRM energético', href: '/crm-asesoria-energetica' },
      { label: 'Automatización de Excel', href: '/automatizar-excel' },
      { label: 'Packs de webs', href: '/packs' },
      { label: 'Mantenimiento', href: '/precios-mantenimiento' },
      { label: 'Diagnóstico gratis', href: '/diagnostico' },
      { label: 'Equipo técnico', href: '/349' },
    ],
  },
  {
    title: 'Estudio',
    links: [
      { label: 'Proyectos', href: '/projects' },
      { label: 'Nosotros', href: '/sobre-nosotros' },
      { label: 'Opiniones', href: '/opiniones' },
      { label: 'Trabaja con nosotros', href: '/jobs' },
      { label: 'Contacto', href: '/contact' },
      { label: 'Doscientos Cultura', href: '/cultura' },
    ],
  },
  {
    title: 'Explora',
    links: [
      { label: 'Recursos', href: '/recursos' },
      { label: 'Código abierto', href: '/open-source' },
      { label: 'Menos Líos', href: 'https://www.menoslios.com/' },
      { label: 'Menos Líos en ChatGPT', href: '/menos-lios-mcp' },
      { label: 'Novedades', href: '/changelog' },
      { label: 'Guía de marca', href: '/marca' },
    ],
  },
]

export const locations = {
  title: 'Zonas',
  links: [
    { label: 'Barcelona', href: '/desarrollo-web-barcelona' },
    { label: 'Mataró', href: '/desarrollo-web-mataro' },
    { label: 'Premià de Mar', href: '/desarrollo-web-premia-de-mar' },
    { label: 'Castellón', href: '/desarrollo-web-castellon' },
    { label: 'Maresme', href: '/agencia-digital-maresme' },
    { label: 'Vallès', href: '/desarrollo-web-valles' },
  ],
}

export const commercialBlogCtaBySlug: Record<string, BlogCtaVariant> = {
  'validar-app-ia': 'ai-quality',
  'automatizacion-procesos-empresariales': 'automation',
  'automatizacion-empresas-maresme': 'automation',
  'automatizar-partes-trabajo-empresas-servicios': 'automation',
  'crm-renovaciones-contratos-pymes': 'automation',
  'excel-como-crm-cuando-cambiar': 'automation',
  'software-administradores-fincas-incidencias': 'automation',
  'software-gestion-asesoria-energetica': 'automation',
  'software-gestion-empresas-pymes': 'automation',
  'software-a-medida-vs-saas': 'automation',
  'transformacion-digital-pymes-castellon': 'automation',
  'modernizacion-sistemas-legacy': 'legacy',
  'migrar-access-a-web-2026': 'legacy',
  'validar-mvp-6-semanas': 'mvp',
  'mvp-vs-producto-completo': 'mvp',
  'desarrollar-app-movil-2026': 'app',
  'cuanto-cuesta-desarrollar-app-2026': 'app',
}

export const commercialBlogLinks = commercialRoutes
  .filter((route) =>
    [
      '/diagnostico',
      '/automatizacion-procesos',
      '/automatizar-excel',
      '/crm-renovaciones',
    ].includes(route.href),
  )
  .map(({ href, label, description }) => ({ href, label, description }))
