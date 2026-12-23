import { branding } from '~/config/branding'

export default {
  title: 'Sobre nosotros | Doscientos, agencia de desarrollo web en Barcelona',
  description:
    'doscientos es una agencia de desarrollo web y automatización en Barcelona formada por ingenieros con más de 5 años de experiencia en producto. Precio cerrado y entrega en 6 semanas.',
  heading: 'Somos Pol y Gerard',
  intro:
    'Desde nuestro estudio en Premià de Mar, Barcelona, diseñamos y desarrollamos software a medida. Trabajas directamente con los dos, desde la primera conversación hasta el lanzamiento.',
  polAlt: 'Pol Gubau, co-fundador de doscientos',
  gerardAlt: 'Gerard, co-fundador de doscientos',
  mission: 'Hacer que la tecnología trabaje para ti, no al revés',
  missionText:
    'Muchas agencias alargan los proyectos porque su modelo de negocio depende de las horas facturadas. El nuestro no: precio fijo, equipo experimentado y un plazo que cumplimos.',
  quote:
    '"Fundamos doscientos porque vimos que las PYMEs merecen el mismo nivel de software que las grandes empresas, sin los plazos ni los precios desorbitados."',
  authors: '- Pol & Gerard, cofundadores',
  delivery: 'proyectos entregados',
  duration: 'plazo medio de entrega',
  fixed: 'precio cerrado',
  people: 'Las personas detrás de cada proyecto',
  direct:
    'No somos una gran agencia. Somos dos ingenieros que se implican personalmente en cada proyecto que aceptamos.',
  profile: 'Ver perfil',
  newTab: 'se abre en una pestaña nueva',
  cta: '¿Quieres trabajar con nosotros?',
  ctaText:
    'Cuéntanos tu proyecto. En 24 horas te respondemos con un enfoque y una estimación de coste.',
  talk: 'Hablemos',
  values: [
    {
      title: 'Experiencia desde el primer día',
      description:
        'Cada proyecto lo lideran ingenieros con más de 5 años de experiencia en producto. Tu proyecto merece esa atención.',
    },
    {
      title: 'Precio cerrado desde el día 1',
      description:
        'Presupuesto fijo antes de empezar. Sin sorpresas, sin horas extra, sin facturas inesperadas al final del mes.',
    },
    {
      title: 'Entrega en 6 semanas',
      description:
        'Metodología probada que nos permite lanzar productos digitales funcionales en seis semanas o menos.',
    },
    {
      title: 'Código que escala',
      description:
        'Construimos sobre tecnologías modernas y arquitecturas limpias. Tu producto crece contigo, no te frena.',
    },
  ],
  members: branding.team.map<{ role: string; bio: string }>(({ role, bio }) => ({ role, bio })),
}
