export const copy = {
  hero: {
    title: 'Software a medida para tu forma de trabajar',
    subtitle:
      'Diseñamos herramientas que conectan pedidos, facturas y clientes para que tu equipo deje de copiar datos de un sitio a otro.',
    brand: 'doscientos.',
    cta: 'Pedir diagnóstico gratis',
    ctaNote: 'En 30 min identificamos qué proceso merece la pena automatizar primero.',
    highlights: [
      'Precio fijo y alcance cerrado',
      'MVPs acotados en 6 semanas',
      'El código es 100 % tuyo',
    ],
    stage: {
      chaos: [
        { icon: 'file-spreadsheet', label: 'Pedidos.xlsx', color: '#30815b' },
        { icon: 'mail', label: 'Gmail', color: '#5175bc' },
        { icon: 'receipt', label: 'Factura.pdf', color: '#cc6046' },
        { icon: 'calendar', label: 'Google Calendar', color: '#ad7633' },
        { icon: 'message-circle', label: 'WhatsApp', color: '#258565' },
      ],
      window: {
        label: 'Tu software · doscientos',
        rows: [
          'Pedido confirmado sin copiar datos',
          'Factura enviada automáticamente',
          'Cliente notificado al instante',
        ],
        metricValue: 3,
        metricSuffix: '',
        metricLabel: 'tareas completadas con un clic',
      },
    },
  },

  method: {
    steps: [
      {
        title: 'Semana 1 - Descubrimiento',
        description:
          'Una llamada de 60 minutos para entender tu negocio, tus usuarios y lo que el producto tiene que conseguir. Salimos con un alcance cerrado, no con una lista de dudas.',
      },
      {
        title: 'Semana 2 - Propuesta y arquitectura',
        description:
          'Recibes una propuesta con entregables, plazos y precio fijo. Definimos las tecnologías y la arquitectura antes de escribir una sola línea de código. Sin sorpresas.',
      },
      {
        title: 'Semanas 3-4 - Diseño y desarrollo',
        description:
          'Cada viernes recibes una demo funcional para recoger tus comentarios. Iteramos rápido y sin burocracia: tus decisiones moldean el producto en tiempo real.',
      },
      {
        title: 'Semana 5 - Pruebas y ajustes',
        description:
          'Pruebas con usuarios reales, corrección de errores y ajustes de experiencia de usuario. Tus comentarios se incorporan en 24-48 h. El producto se afina hasta que está listo.',
      },
      {
        title: 'Semana 6 - Lanzamiento',
        description:
          'Ponemos el producto en producción, configuramos la analítica y activamos la monitorización. Te entregamos el código completo, la documentación técnica y 30 días de soporte incluidos.',
      },
    ],
  },

  finalCta: {
    // Pregunta retórica: el lector se visualiza como cliente potencial.
    question: '¿Tu equipo sigue haciendo en 3 horas lo que un sistema haría en 5 minutos?',
    // Elimina la fricción del primer paso: no prometemos vender, prometemos ayudar.
    description:
      'Cuéntanos qué quieres mejorar. En un día laborable te responderemos con una primera orientación y próximos pasos.',
    cta: 'Cuéntanos tu proyecto',
  },

  nav: {
    home: 'Inicio',
    projects: 'Proyectos',
    blog: 'Recursos',
    contact: 'Contacto',
  },

  footer: {
    tagline: 'Software de negocio que funciona en producción.',
    copyright: '© 2026 Doscientos',
  },
} as const

export type Copy = typeof copy
