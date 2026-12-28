export interface SpecificLanding {
  slug: string
  label: string
  title: string
  description: string
  eyebrow: string
  heroTitle: string
  heroHighlight: string
  heroDescription: string
  primaryCta: string
  secondaryCta: string
  subject: string
  stats: {
    value: string
    label: string
    description: string
  }[]
  pains: {
    title: string
    description: string
  }[]
  solution: {
    title: string
    description: string
  }[]
  process: {
    title: string
    description: string
  }[]
  fit: string[]
  faqs: {
    question: string
    answer: string
  }[]
  /** Bloque de precio orientativo visible en la página (rango verificado). */
  priceBlock?: {
    heading: string
    body: string
    note?: string
    offer?: {
      href: string
      label: string
    }
  }
  /** Caso real con números verificados en el repo. Sin caso, no se publica. */
  caseStudy?: {
    heading: string
    body: string
    stats?: {
      value: string
      label: string
    }[]
    link?: string
    linkLabel?: string
  } | null
  /** Sección de sector destacado (p. ej. energía en el CRM). Solo con contenido verificado. */
  sectorSpotlight?: {
    heading: string
    body: string
    items: {
      title: string
      description: string
    }[]
    link?: string
    linkLabel?: string
  }
  /** Distinción estándar vs. a medida (solo para la landing de servicios). */
  standardVsCustom?: {
    heading: string
    body: string
  }
}

export const specificLandings: SpecificLanding[] = [
  {
    slug: 'crm-renovaciones',
    label: 'CRM de renovaciones',
    title: 'CRM de Renovaciones para Pymes | Doscientos',
    description:
      'CRM a medida para controlar contratos, vencimientos, incidencias y seguimiento comercial. Evita renovaciones perdidas con una cola de trabajo clara.',
    eyebrow: 'Contratos, vencimientos y seguimiento',
    heroTitle: 'Deja de perder renovaciones',
    heroHighlight: 'por depender de Excel y memoria',
    heroDescription:
      'Construimos un CRM a medida para que cada comercial vea qué contrato vence, qué cliente requiere acción y cuál es el siguiente paso. Sin ruido, sin funcionalidades que nadie usa.',
    primaryCta: 'Diagnosticar mis renovaciones',
    secondaryCta: 'Ver cómo funcionaría',
    subject: 'CRM de renovaciones',
    stats: [
      {
        value: '60 días',
        label: 'de visibilidad previa',
        description: 'Una cola automática ordena vencimientos por urgencia y responsable.',
      },
      {
        value: '1 semana',
        label: 'para migrar el flujo crítico',
        description: 'Empezamos por clientes, contratos, estados y responsables.',
      },
      {
        value: '0 dudas',
        label: 'sobre quién actúa',
        description: 'Cada renovación tiene responsable, fecha, último contacto y próxima acción.',
      },
    ],
    pains: [
      {
        title: 'Los contratos vencen sin avisar',
        description:
          'El equipo detecta oportunidades tarde porque las fechas viven repartidas entre hojas, emails y recordatorios sueltos.',
      },
      {
        title: 'No hay una fuente de verdad',
        description:
          'Cada comercial tiene su versión del estado del cliente y cuesta saber qué pasó en el último contacto.',
      },
      {
        title: 'El seguimiento comercial depende de insistir',
        description:
          'Las acciones importantes aparecen solo si alguien revisa manualmente el Excel correcto.',
      },
    ],
    solution: [
      {
        title: 'Dashboard diario de renovaciones',
        description:
          'Una vista priorizada con contratos que vencen, días restantes, responsable, estado y siguiente acción.',
      },
      {
        title: 'Ficha de cliente operativa',
        description:
          'Contratos, incidencias, documentos, histórico de contactos y notas en una misma pantalla.',
      },
      {
        title: 'Automatizaciones de aviso',
        description:
          'Recordatorios internos, tareas y alertas cuando un contrato entra en ventana crítica.',
      },
    ],
    process: [
      {
        title: 'Mapeamos el flujo real',
        description:
          'Revisamos cómo gestionáis renovaciones hoy: datos, responsables, herramientas y puntos donde se escapan oportunidades.',
      },
      {
        title: 'Construimos el módulo mínimo',
        description:
          'Primera versión enfocada solo en contratos, clientes, estados y cola de acción.',
      },
      {
        title: 'Migramos y ajustamos con el equipo',
        description:
          'Importamos datos, probamos con usuarios reales y afinamos la vista diaria hasta que sea útil.',
      },
    ],
    fit: [
      'Asesorías energéticas con contratos recurrentes',
      'Empresas B2B con renovaciones anuales',
      'Equipos comerciales que trabajan con Excel y WhatsApp',
      'Pymes que necesitan controlar vencimientos sin implantar un ERP enorme',
    ],
    faqs: [
      {
        question: '¿Se puede conectar con nuestro Excel actual?',
        answer:
          'Sí. Normalmente empezamos importando el Excel actual y definiendo qué columnas pasan a ser datos estructurados dentro del CRM.',
      },
      {
        question: '¿Hace falta cambiar todo el proceso comercial?',
        answer:
          'No. La primera versión debe resolver el cuello de botella principal: saber qué renovaciones requieren acción y quién las lleva.',
      },
      {
        question: '¿Cuánto tarda una primera versión?',
        answer:
          'Si el alcance está claro, solemos plantear un primer módulo funcional en 4-6 semanas, con demos semanales.',
      },
    ],
  },
  {
    slug: 'automatizar-excel',
    label: 'Automatizar Excel',
    title: 'Automatización de Excel para Pymes | Doscientos',
    description:
      'Automatiza Excel en tu empresa: elimina copias manuales, conecta datos y genera informes. Revisamos tus hojas y proponemos un plan de automatización.',
    eyebrow: 'Excel infinito, menos trabajo manual',
    heroTitle: 'Automatización de Excel para empresas:',
    heroHighlight: 'menos tareas manuales y errores',
    heroDescription:
      'Automatizamos los Excels que gestionan ventas, presupuestos, cobros o informes. Revisamos tus archivos y fórmulas para decidir si basta con conectar herramientas o necesitas un sistema con permisos, avisos y datos centralizados.',
    primaryCta: 'Pedir diagnóstico de mi Excel',
    secondaryCta: 'Calcular coste manual',
    subject: 'Automatizar Excel',
    stats: [
      {
        value: '5 min',
        label: 'para una tarea repetida',
        description:
          'Cuando ocurre muchas veces por semana, deja de ser pequeña y empieza a costar dinero.',
      },
      {
        value: '1 fuente',
        label: 'de verdad',
        description: 'Datos centralizados para que nadie pregunte cuál era el archivo actualizado.',
      },
      {
        value: '24/7',
        label: 'procesos activos',
        description: 'Avisos, informes y controles funcionando aunque nadie abra la hoja.',
      },
    ],
    pains: [
      {
        title: 'Solo una persona entiende la hoja',
        description:
          'El negocio depende de fórmulas, pestañas y reglas que no están documentadas en ningún sitio.',
      },
      {
        title: 'Copiáis datos entre herramientas',
        description:
          'Email, Excel, facturación, CRM y WhatsApp se conectan a mano, con errores y retrasos.',
      },
      {
        title: 'Los informes siempre se rehacen',
        description: 'Cada semana alguien repite el mismo informe copiando datos y capturas.',
      },
    ],
    solution: [
      {
        title: 'Sistema interno a partir de tu hoja',
        description:
          'Respetamos la lógica que ya funciona y la convertimos en pantallas, permisos y flujos claros.',
      },
      {
        title: 'Automatizaciones donde hay reglas',
        description:
          'Emails, avisos, cambios de estado, documentos e informes se ejecutan sin perseguir a nadie.',
      },
      {
        title: 'Paneles para decidir rápido',
        description:
          'Indicadores, vencimientos, tareas pendientes y excepciones visibles desde el primer minuto.',
      },
    ],
    process: [
      {
        title: 'Auditamos la hoja',
        description:
          'Detectamos qué datos son críticos, qué fórmulas importan y qué pasos se repiten.',
      },
      {
        title: 'Priorizamos por ROI',
        description:
          'No automatizamos todo. Elegimos el flujo que más horas, errores u oportunidades está costando.',
      },
      {
        title: 'Lanzamos una versión usable',
        description:
          'El equipo prueba una primera versión con datos reales y ajustamos antes de ampliar alcance.',
      },
    ],
    fit: [
      'Empresas con hojas maestras que nadie se atreve a tocar',
      'Equipos que copian datos de email a Excel cada semana',
      'Negocios que generan informes manuales recurrentes',
      'Pymes que ya pagan SaaS pero siguen operando fuera',
    ],
    caseStudy: {
      heading: 'Caso real: del Excel a una cola de trabajo en Optinergia',
      body: 'Los contratos y fechas de renovación estaban repartidos entre hojas y correos. El equipo pasó a trabajar con un CRM que conecta clientes, contratos, responsables y tareas. Es un ejemplo de cuándo automatizar una hoja ya no es suficiente y conviene convertir su lógica en un sistema.',
      link: '/projects/optinergia',
      linkLabel: 'Ver el caso real del CRM de Optinergia',
    },
    faqs: [
      {
        question: '¿Qué tareas de Excel se pueden automatizar?',
        answer:
          'Por ejemplo, importar y validar datos, preparar informes periódicos, generar documentos, avisar de vencimientos y sincronizar registros con el CRM o la facturación. Revisamos primero las reglas y excepciones para decidir qué automatizar.',
      },
      {
        question: '¿Siempre hay que reemplazar Excel?',
        answer:
          'No. A veces Excel sigue siendo útil como entrada o exportación. Lo importante es sacar de ahí los procesos que ya son críticos.',
      },
      {
        question: '¿Podéis trabajar con nuestra hoja actual?',
        answer:
          'Sí. Revisamos la hoja actual, preservamos la lógica que funciona y limpiamos lo que genera errores o dependencia.',
      },
      {
        question: '¿Cómo se calcula si compensa?',
        answer:
          'Medimos frecuencia, personas implicadas, tiempo por repetición, coste de error y valor de las oportunidades que se escapan.',
      },
    ],
  },
  {
    slug: 'software-administradores-fincas',
    label: 'Administradores de fincas',
    title: 'Software para Administradores de Fincas | Doscientos',
    description:
      'Software para Administradores de Fincas: incidencias, propietarios, proveedores, documentos, avisos y seguimiento en una fuente de verdad.',
    eyebrow: 'Fincas, incidencias y documentación',
    heroTitle: 'Software para administradores de fincas:',
    heroHighlight: 'menos WhatsApp perdido y más control',
    heroDescription:
      'Creamos software interno para que el equipo vea incidencias, documentos, proveedores, propietarios y tareas pendientes sin depender de hilos infinitos.',
    primaryCta: 'Diagnosticar mi operativa',
    secondaryCta: 'Ver flujo recomendado',
    subject: 'Software administradores de fincas',
    stats: [
      {
        value: '1 panel',
        label: 'por finca',
        description: 'Incidencias, documentos, proveedores y tareas en una misma vista.',
      },
      {
        value: 'menos',
        label: 'persecución interna',
        description: 'Cada incidencia tiene estado, responsable y próxima acción clara.',
      },
      {
        value: 'rápido',
        label: 'para responder',
        description: 'El equipo encuentra contexto sin revisar correos, carpetas y chats.',
      },
    ],
    pains: [
      {
        title: 'Las incidencias se dispersan',
        description:
          'Una avería empieza en WhatsApp, sigue por email y acaba en una nota que nadie ve.',
      },
      {
        title: 'Los documentos cuestan de encontrar',
        description:
          'Actas, presupuestos, contratos, fotos y facturas viven en carpetas sin contexto operativo.',
      },
      {
        title: 'El propietario pregunta antes de que haya respuesta',
        description: 'Sin trazabilidad clara, el equipo pierde tiempo reconstruyendo qué pasó.',
      },
    ],
    solution: [
      {
        title: 'Gestión de incidencias por finca',
        description:
          'Alta, estado, proveedor, fotos, presupuesto, seguimiento y cierre desde una vista simple.',
      },
      {
        title: 'Archivo operativo de documentos',
        description:
          'Documentos vinculados a finca, proveedor, incidencia o propietario para encontrarlos cuando importan.',
      },
      {
        title: 'Avisos y tareas internas',
        description:
          'Recordatorios para presupuestos pendientes, proveedores sin respuesta y acciones bloqueadas.',
      },
    ],
    process: [
      {
        title: 'Elegimos una finca piloto',
        description: 'Probamos el flujo con un caso real para no diseñar desde teoría.',
      },
      {
        title: 'Definimos estados y responsables',
        description:
          'Cada incidencia debe tener un siguiente paso visible, no solo una descripción.',
      },
      {
        title: 'Extendemos al resto de fincas',
        description: 'Cuando el flujo funciona, importamos datos y lo abrimos al equipo completo.',
      },
    ],
    fit: [
      'Administradores con muchas incidencias abiertas',
      'Equipos que gestionan proveedores y propietarios por WhatsApp',
      'Despachos con documentación repartida en carpetas',
      'Administraciones que quieren trazabilidad sin un ERP pesado',
    ],
    faqs: [
      {
        question: '¿Incluye portal para propietarios?',
        answer:
          'Puede incluirlo, pero normalmente empezamos por el panel interno. Primero hay que ordenar la operativa antes de exponerla fuera.',
      },
      {
        question: '¿Se puede conectar con email o formularios?',
        answer:
          'Sí. Podemos crear entradas desde formularios, emails o cargas manuales según cómo trabaje vuestro equipo.',
      },
      {
        question: '¿Sirve si ya tenemos otro programa?',
        answer:
          'Si el programa actual no cubre incidencias o seguimiento como necesitáis, podemos construir una capa operativa conectada o independiente.',
      },
      {
        question: '¿Cuánto cuesta un software para administradores de fincas?',
        answer:
          'Nuestros proyectos de precio fijo van desde 5.000 € para un MVP simple hasta 40.000 € o más para plataformas complejas. El precio es fijo y se acuerda antes de empezar, con pagos por hitos: 30 % al inicio, 40 % a mitad del proyecto y 30 % al entregar. Un primer módulo útil —por ejemplo, el panel de incidencias— suele estar listo en unas 6 semanas. La cifra exacta sale del diagnóstico, con el alcance cerrado por escrito.',
      },
      {
        question: '¿Cuánto tarda en estar funcionando?',
        answer:
          'Un MVP suele estar listo en unas 6 semanas. Los proyectos complejos, con varias integraciones o mucha migración de datos, entre 10 y 12 semanas. Trabajamos por etapas con demos semanales, así que el equipo valida el sistema en uso real desde la primera entrega, no al final.',
      },
    ],
    priceBlock: {
      heading: 'Cuánto cuesta el software para administradores de fincas',
      body: 'Nuestros proyectos de precio fijo van desde 5.000 € para un MVP simple hasta 40.000 € o más para plataformas complejas. El precio es fijo y se cierra antes de empezar; no facturamos por horas abiertas. Se paga por hitos: 30 % al inicio, 40 % a mitad del proyecto y 30 % al entregar. Incluye el diagnóstico y el alcance cerrado, la construcción por etapas con demos semanales, la migración de los datos acordados, la formación del equipo y 30 días de soporte tras la puesta en marcha. El código es tuyo al 100 %.',
      note: 'La cifra exacta sale del diagnóstico: sin ver cómo gestionáis hoy las incidencias y las comunidades no hay presupuesto serio que dar.',
    },
    caseStudy: null,
  },
  {
    slug: 'crm-asesoria-energetica',
    label: 'CRM asesoría energética',
    title: 'CRM para Asesorías y Empresas de Energía | Doscientos',
    description:
      'CRM a medida para asesorías y empresas energéticas: controla clientes, CUPS, contratos, renovaciones e incidencias. Revisa el caso Optinergia.',
    eyebrow: 'Energía, contratos y renovaciones',
    heroTitle: 'CRM para asesorías energéticas y empresas de energía:',
    heroHighlight: 'controla contratos y renovaciones',
    heroDescription:
      'Diseñamos un CRM energético a medida para gestionar la cartera de clientes, CUPS, tarifas, vencimientos y documentos desde un solo lugar. En Optinergia entregamos seis módulos en dos semanas.',
    primaryCta: 'Pedir diagnóstico de mi CRM energético',
    secondaryCta: 'Diagnosticar renovaciones',
    subject: 'CRM asesoría energética',
    stats: [
      {
        value: '2 semanas',
        label: 'para entregar el caso Optinergia',
        description: 'Primera versión con seis módulos y el flujo real de trabajo del equipo.',
      },
      {
        value: '6 módulos',
        label: 'en producción',
        description: 'Dashboard, clientes, contratos, renovaciones, incidencias y documentos.',
      },
      {
        value: '60 días',
        label: 'de visibilidad de renovaciones',
        description: 'La cola prioriza contratos próximos según vencimiento y urgencia.',
      },
    ],
    pains: [
      {
        title: 'Clientes y contratos no están conectados',
        description:
          'El equipo consulta varias hojas para saber qué CUPS, contrato o comercial corresponde.',
      },
      {
        title: 'Las renovaciones se revisan tarde',
        description: 'Sin cola automática, las oportunidades aparecen cuando ya hay poco margen.',
      },
      {
        title: 'Las incidencias bloquean ventas',
        description: 'Documentación, cambios y reclamaciones se mezclan con tareas comerciales.',
      },
    ],
    solution: [
      {
        title: 'CRM con modelo energético',
        description:
          'Clientes, CUPS, contratos, comercial responsable, fechas, documentos e incidencias conectadas.',
      },
      {
        title: 'Cola de renovaciones',
        description:
          'Vista diaria para priorizar contratos por urgencia, valor, responsable y último contacto.',
      },
      {
        title: 'Documentación controlada',
        description:
          'Contratos, facturas, autorizaciones y anexos vinculados al cliente y al contrato correcto.',
      },
    ],
    process: [
      {
        title: 'Revisamos el Excel o CRM actual',
        description:
          'Identificamos cómo registras clientes, contratos, CUPS, incidencias y estados.',
      },
      {
        title: 'Construimos el flujo comercial crítico',
        description:
          'Priorizamos renovaciones y seguimiento antes de ampliar a módulos secundarios.',
      },
      {
        title: 'Migramos con control',
        description:
          'Importamos datos, validamos campos y dejamos al equipo trabajando sobre una fuente única.',
      },
    ],
    fit: [
      'Asesorías energéticas que han crecido con Excel',
      'Equipos comerciales con cartera recurrente',
      'Empresas que gestionan incidencias y renovaciones',
      'Negocios que necesitan conectar contratos, CUPS y documentos',
    ],
    caseStudy: {
      heading: 'Así gestiona Optinergia sus renovaciones energéticas',
      body: 'Antes, los contratos y conversaciones estaban repartidos entre hojas de cálculo y correos. El CRM reúne la cartera, los vencimientos y el último contacto en una cola de trabajo para cada comercial. Puedes ver las pantallas reales del proyecto y cómo se organizan los contratos, documentos e incidencias.',
      link: '/projects/optinergia',
      linkLabel: 'Ver las pantallas del CRM de Optinergia',
    },
    faqs: [
      {
        question: '¿Qué debe incluir un CRM para empresas energéticas?',
        answer:
          'Una ficha por cliente con sus contratos y CUPS, comercial responsable, tarifas y documentación; una cola de renovaciones por fecha y urgencia; un historial de contactos e incidencias. Definimos las integraciones y reglas comerciales según tu operativa.',
      },
      {
        question: '¿Podéis adaptar campos específicos del sector energético?',
        answer:
          'Sí. Ese es el motivo de hacerlo a medida: CUPS, potencia, comercializadora, vencimiento, estado documental y reglas propias.',
      },
      {
        question: '¿Se puede empezar solo con renovaciones?',
        answer:
          'Sí. Es lo recomendable cuando el dolor principal es no saber qué contratos requieren acción.',
      },
      {
        question: '¿Incluye roles comerciales?',
        answer:
          'Sí. Podemos separar permisos, carteras y vistas por comercial, responsable o dirección.',
      },
    ],
  },
  {
    slug: 'automatizacion-empresas-servicios',
    label: 'Empresas de servicios',
    title: 'Automatización para Empresas de Servicios | Doscientos',
    description:
      'Automatizamos presupuestos, partes de trabajo, avisos, documentos, seguimiento y reporting para empresas de servicios que operan a mano.',
    eyebrow: 'Servicios, operaciones y seguimiento',
    heroTitle: 'Automatiza el trabajo repetido',
    heroHighlight: 'sin cambiar cómo vendes',
    heroDescription:
      'Construimos sistemas internos y automatizaciones para empresas de servicios que gestionan clientes, presupuestos, partes, documentos y seguimiento entre varias herramientas.',
    primaryCta: 'Detectar automatizaciones',
    secondaryCta: 'Calcular ahorro',
    subject: 'Automatización empresas de servicios',
    stats: [
      {
        value: '3 pasos',
        label: 'menos por operación',
        description: 'Reducimos tareas repetidas en presupuestos, avisos, documentos y reporting.',
      },
      {
        value: '1 vista',
        label: 'para saber qué toca',
        description: 'Clientes, tareas, estados y bloqueos visibles para el equipo.',
      },
      {
        value: '24-48h',
        label: 'para recoger comentarios',
        description: 'Trabajamos con demos frecuentes para ajustar con operativa real.',
      },
    ],
    pains: [
      {
        title: 'Cada servicio genera trabajo administrativo',
        description:
          'Presupuestos, partes, fotos, facturas y avisos se gestionan a mano después del trabajo real.',
      },
      {
        title: 'El estado del cliente no está claro',
        description:
          'Ventas, operaciones y administración usan fuentes distintas para saber qué pasa.',
      },
      {
        title: 'Los informes llegan tarde',
        description:
          'La dirección no ve márgenes, carga de trabajo o tareas bloqueadas hasta que alguien prepara el informe.',
      },
    ],
    solution: [
      {
        title: 'Flujos de trabajo por estado',
        description:
          'Cada servicio avanza por etapas claras: solicitud, presupuesto, ejecución, documentación, facturación y seguimiento.',
      },
      {
        title: 'Automatización de documentos y avisos',
        description:
          'Generamos tareas, emails, recordatorios y documentos cuando se cumple una condición.',
      },
      {
        title: 'Panel operativo',
        description:
          'Vista para controlar servicios activos, bloqueos, responsables, fechas y prioridades.',
      },
    ],
    process: [
      {
        title: 'Seguimos un servicio de punta a punta',
        description:
          'Mapeamos qué pasa desde que entra una solicitud hasta que se cobra o se cierra.',
      },
      {
        title: 'Elegimos el cuello de botella',
        description:
          'Priorizamos la automatización que elimina más trabajo repetido o reduce más errores.',
      },
      {
        title: 'Construimos por módulos',
        description:
          'Primero el flujo crítico; después, documentos, integraciones, informes o un portal de cliente.',
      },
    ],
    fit: [
      'Empresas de mantenimiento, instalación o servicios técnicos',
      'Equipos que gestionan presupuestos y partes de trabajo',
      'Negocios con mucha documentación repetida',
      'Pymes que necesitan visibilidad operativa sin cambiar todas sus herramientas',
    ],
    faqs: [
      {
        question: '¿Qué automatización se debería hacer primero?',
        answer:
          'La que tenga frecuencia alta, pasos claros, coste de error y responsables definidos. Lo detectamos en el diagnóstico inicial.',
      },
      {
        question: '¿Se puede conectar con herramientas existentes?',
        answer:
          'Sí. Podemos conectar formularios, email, CRM, facturación o herramientas internas cuando tenga sentido técnico y económico.',
      },
      {
        question: '¿Y si no merece la pena automatizar?',
        answer:
          'Lo decimos. A veces basta con ordenar el proceso o usar mejor una herramienta existente antes de construir software.',
      },
    ],
  },
  {
    slug: 'crm-a-medida',
    label: 'CRM a medida',
    title: 'Desarrollo de CRM a Medida para Empresas | Doscientos',
    description:
      'Desarrollamos CRM a medida para empresas: clientes, oportunidades, tareas, documentos e integraciones. Revisa casos reales y solicita un diagnóstico.',
    eyebrow: 'Clientes, operaciones y siguiente acción',
    heroTitle: 'Desarrollo de CRM a medida',
    heroHighlight: 'adaptado a tu proceso comercial',
    heroDescription:
      'Diseñamos un CRM personalizado para centralizar clientes, oportunidades, renovaciones, tareas y documentos. Migramos los datos acordados e integramos las herramientas que ya utiliza tu equipo.',
    primaryCta: 'Pedir diagnóstico de mi CRM',
    secondaryCta: 'Ver casos reales',
    subject: 'CRM a medida',
    stats: [
      {
        value: '1',
        label: 'fuente de verdad',
        description:
          'Clientes, oportunidades, tareas y documentos conectados en el mismo contexto.',
      },
      {
        value: '0',
        label: 'cambios de herramienta',
        description:
          'Diseñamos alrededor del proceso real antes de decidir qué merece automatizarse.',
      },
      {
        value: '6 sem.',
        label: 'para una primera versión',
        description:
          'Planteamos un módulo útil y lo probamos con el equipo desde las primeras demos.',
      },
    ],
    pains: [
      {
        title: 'El estado del cliente está repartido',
        description:
          'La información vive entre CRM, hojas, emails y conversaciones, y cada persona reconstruye la historia por su cuenta.',
      },
      {
        title: 'Nadie sabe cuál es el siguiente paso',
        description:
          'Hay contactos y oportunidades, pero no siempre queda claro quién actúa, cuándo ni con qué información.',
      },
      {
        title: 'El CRM estándar obliga a trabajar distinto',
        description:
          'Si para encajar el proceso hay que duplicar datos o crear excepciones continuamente, el coste aparece cada semana.',
      },
    ],
    solution: [
      {
        title: 'Vista diaria de trabajo',
        description:
          'Cada persona ve qué requiere atención, qué está bloqueado y cuál es la siguiente acción.',
      },
      {
        title: 'Fichas con contexto',
        description:
          'Clientes, oportunidades, expedientes, comunicaciones y documentos quedan relacionados sin navegar por varias herramientas.',
      },
      {
        title: 'Automatizaciones pequeñas y útiles',
        description:
          'Avisos, tareas, documentos y cambios de estado se disparan cuando aportan valor, no por llenar el sistema de reglas.',
      },
    ],
    process: [
      {
        title: 'Entendemos el proceso',
        description:
          'Hablamos con las personas que venden y operan para ver qué información necesitan de verdad.',
      },
      {
        title: 'Construimos el núcleo',
        description:
          'Empezamos por clientes, oportunidades y tareas; no por una lista infinita de funcionalidades.',
      },
      {
        title: 'Probamos con trabajo real',
        description:
          'El equipo usa la primera versión, detectamos fricciones y ajustamos antes de ampliar el alcance.',
      },
    ],
    fit: [
      'Equipos B2B con procesos comerciales propios',
      'Despachos y empresas de servicios profesionales',
      'Empresas que han superado Excel o un CRM genérico',
      'Equipos que necesitan conectar ventas y operación',
    ],
    faqs: [
      {
        question: '¿Cuándo compensa un CRM a medida?',
        answer:
          'Cuando el proceso diferencial es importante para el negocio y las herramientas estándar obligan a duplicar información, renunciar a contexto o trabajar con demasiadas excepciones.',
      },
      {
        question: '¿Es mejor que HubSpot o Salesforce?',
        answer:
          'No siempre. Si el proceso encaja en un CRM estándar, normalmente conviene configurarlo. El desarrollo a medida tiene sentido cuando el flujo propio pesa más que la amplitud del producto.',
      },
      {
        question: '¿Podemos empezar solo por una parte?',
        answer:
          'Sí. Lo más sensato suele ser empezar por el cuello de botella que más trabajo o pérdida de contexto genera y dejar el resto para después.',
      },
      {
        question: '¿Cuánto cuesta un CRM a medida?',
        answer:
          'Nuestros proyectos van desde 5.000 € para un MVP simple hasta 40.000 € o más para plataformas complejas. El precio es fijo y se acuerda antes de empezar, con pagos por hitos: 30 % al inicio, 40 % a mitad del proyecto y 30 % al entregar. Un primer módulo útil suele estar listo en unas 6 semanas. También ofrecemos planes mensuales con alcance acordado y compromiso inicial de 12 meses. En el diagnóstico cerramos el alcance y te damos una cifra concreta, no una horquilla abierta.',
      },
      {
        question: '¿Qué pasa con los datos que ya tenemos en Excel o en otro CRM?',
        answer:
          'Se revisan antes de migrar nada: qué está completo, qué está duplicado y qué merece conservarse. Después se importan al nuevo CRM con validación, para que el equipo empiece a trabajar sobre datos reales y no sobre una hoja copiada tal cual. En Optinergia, por ejemplo, el equipo completo pasó de Excel al CRM en menos de una semana.',
      },
      {
        question: '¿Un CRM a medida sirve para una empresa del sector energético?',
        answer:
          'Sí. Es uno de los casos en los que más compensa: contratos con vencimientos, renovaciones, comisiones y documentación por cliente. En Optinergia, una asesoría energética, el CRM reúne clientes, contratos, renovaciones, incidencias y documentos, y la cola de renovaciones muestra qué vence en los próximos 60 días.',
      },
    ],
    priceBlock: {
      heading: 'Cuánto cuesta un CRM a medida por proyecto',
      body: 'Nuestros proyectos van desde 5.000 € para un MVP simple hasta 40.000 € o más para plataformas complejas. El precio es fijo y se cierra antes de empezar; no facturamos por horas abiertas. Se paga por hitos: 30 % al inicio, 40 % a mitad del proyecto y 30 % al entregar. Incluye el diagnóstico y el alcance cerrado, las demos semanales con el equipo, la migración de los datos acordados y 30 días de soporte tras la puesta en marcha. El código es tuyo al 100 %.',
      note: 'La cifra exacta sale del diagnóstico. Si prefieres una cuota mensual, también tenemos planes de software a medida con alcance acordado y compromiso inicial de 12 meses.',
      offer: { href: '/349', label: 'Ver planes desde 349 €/mes (IVA aparte)' },
    },
    caseStudy: {
      heading: 'Caso real: Optinergia, de Excel a CRM en dos semanas',
      body: 'Optinergia es una asesoría energética con centenares de clientes activos y contratos con vencimientos distintos. Todo vivía en hojas de cálculo, correos y la memoria de cada comercial, y las renovaciones se perdían por falta de visibilidad. Construimos un CRM con seis módulos —dashboard, clientes, contratos, renovaciones, incidencias y documentos— entregado en dos semanas. La cola de renovaciones muestra automáticamente los contratos que vencen en los próximos 60 días, ordenados por urgencia. Desde que usan el sistema, no se ha perdido ninguna renovación, y el equipo completo migró desde Excel en menos de una semana.',
      stats: [
        { value: '2 semanas', label: 'para entregar los 6 módulos' },
        { value: '0', label: 'renovaciones perdidas desde la adopción' },
        { value: '60 días', label: 'de visibilidad en la cola de renovaciones' },
      ],
      link: '/projects/optinergia',
      linkLabel: 'Ver el caso Optinergia',
    },
    sectorSpotlight: {
      heading: 'CRM a medida para el sector energético',
      body: 'El modelo de datos es el mismo cuando el negocio es una asesoría energética, una comercializadora o una instaladora: clientes con contratos, tarifas y vencimientos que hay que seguir sin depender de la memoria de cada comercial.',
      items: [
        {
          title: 'Cartera, contratos y tarifas',
          description:
            'Clientes, contratos, tarifas, CUPS y comercializadora relacionados en la misma ficha, sin buscar en tres hojas distintas.',
        },
        {
          title: 'Comisiones y renovaciones',
          description:
            'Cola de vencimientos ordenada por urgencia y responsable, con comisiones y última actividad visibles antes de llamar.',
        },
        {
          title: 'Técnicos en calle',
          description:
            'Trabajos, visitas e incidencias con responsable y estado, para que la oficina y la calle vean lo mismo.',
        },
        {
          title: 'Facturación y cobros',
          description:
            'Contratos y servicios cerrados que alimentan la facturación sin reescribir datos a mano.',
        },
      ],
      link: '/crm-asesoria-energetica',
      linkLabel: 'Ver el CRM para asesorías energéticas',
    },
  },
  {
    slug: 'software-a-medida-para-empresas',
    label: 'Software a medida para empresas',
    title: 'Software a Medida y ERP para Empresas | Doscientos',
    description:
      'Desarrollamos software a medida y módulos ERP para empresas que necesitan conectar su operación sin imponer herramientas genéricas.',
    eyebrow: 'Producto digital y operación interna',
    heroTitle: 'Software a medida y ERP',
    heroHighlight: 'para una operación que encaja',
    heroDescription:
      'Desde un backoffice hasta un módulo ERP integrado: convertimos procesos complejos en herramientas claras, con una primera versión útil y margen para crecer.',
    primaryCta: 'Revisar mi proceso',
    secondaryCta: 'Conocer nuestro enfoque',
    subject: 'Software a medida para empresas',
    stats: [
      {
        value: '30+',
        label: 'proyectos entregados',
        description:
          'Productos, herramientas internas y experiencias digitales para equipos distintos.',
      },
      {
        value: '6 sem.',
        label: 'plazo habitual de MVP',
        description: 'Una primera versión acotada para validar el flujo con usuarios reales.',
      },
      {
        value: '1',
        label: 'equipo responsable',
        description:
          'Diseño, desarrollo y puesta en marcha sin pasar el proyecto entre proveedores.',
      },
    ],
    pains: [
      {
        title: 'El software no refleja la operación',
        description:
          'El equipo acaba manteniendo hojas paralelas, notas y procesos manuales para cubrir lo que la herramienta no contempla.',
      },
      {
        title: 'La información no sigue el trabajo',
        description:
          'Clientes, rutas, documentos, pagos o tareas se actualizan en lugares distintos y pierden continuidad.',
      },
      {
        title: 'Construir parece demasiado arriesgado',
        description:
          'Sin una primera versión acotada, es difícil saber qué merece la pena hacer y cuánto tardará.',
      },
    ],
    solution: [
      {
        title: 'Herramientas alrededor del proceso',
        description:
          'Diseñamos la interfaz y los estados según las decisiones que el equipo toma cada día.',
      },
      {
        title: 'Primero lo que desbloquea',
        description:
          'Priorizamos el flujo crítico antes de añadir paneles, permisos o funciones secundarias.',
      },
      {
        title: 'Base para seguir mejorando',
        description:
          'El sistema queda preparado para añadir integraciones, automatizaciones y nuevas áreas cuando exista una necesidad real.',
      },
    ],
    process: [
      {
        title: 'Aterrizamos el problema',
        description:
          'Definimos qué ocurre hoy, quién interviene, qué datos se necesitan y dónde se atasca el trabajo.',
      },
      {
        title: 'Diseñamos antes de programar',
        description:
          'Probamos el recorrido y las pantallas principales para reducir decisiones caras durante el desarrollo.',
      },
      {
        title: 'Entregamos por etapas',
        description:
          'Cada etapa tiene una utilidad concreta y se revisa con el equipo antes de seguir construyendo.',
      },
    ],
    fit: [
      'Empresas con una operación difícil de encajar en SaaS genérico',
      'Equipos que necesitan un backoffice propio',
      'Negocios que quieren lanzar un producto B2B',
      'Empresas que necesitan un portal conectado a su operación',
    ],
    faqs: [
      {
        question: '¿Qué diferencia hay entre un MVP y un proyecto incompleto?',
        answer:
          'Un MVP tiene un alcance deliberadamente pequeño, pero resuelve un flujo completo y se puede usar. No es dejar funciones a medias: es decidir qué problema merece resolverse primero.',
      },
      {
        question: '¿Podemos mantener nuestras herramientas actuales?',
        answer:
          'Sí. Antes de sustituir nada revisamos qué merece mantenerse y qué conviene conectar o migrar progresivamente.',
      },
      {
        question: '¿Qué ejemplos tenéis?',
        answer:
          'Hemos trabajado en plataformas operativas como Kache Envíos, CRMs como LEX y un módulo de facturación integrado en el ERP logístico de Bitácora.',
      },
      {
        question: '¿Cuánto cuesta un software a medida?',
        answer:
          'Nuestros proyectos van desde 5.000 € para un MVP simple hasta 40.000 € o más para plataformas complejas. El precio es fijo y se acuerda antes de empezar, con pagos por hitos: 30 % al inicio, 40 % a mitad del proyecto y 30 % al entregar. El MVP suele estar listo en unas 6 semanas y los proyectos complejos entre 10 y 12 semanas, con soporte 30 días después de la puesta en marcha. El código es tuyo al 100 %. La cifra exacta sale del diagnóstico, con el alcance cerrado por escrito.',
      },
      {
        question: '¿Cuánto tarda un software a medida?',
        answer:
          'Un MVP —una primera pieza usable que resuelve un flujo completo— suele estar listo en unas 6 semanas. Los proyectos complejos, con varias integraciones o mucha migración de datos, entre 10 y 12 semanas. Trabajamos por etapas con demos semanales, así que el equipo valida el sistema en uso real desde la primera entrega, no al final.',
      },
    ],
    priceBlock: {
      heading: 'Cuánto cuesta un software a medida',
      body: 'Nuestros proyectos van desde 5.000 € para un MVP simple hasta 40.000 € o más para plataformas complejas. El precio es fijo y se cierra antes de empezar; no facturamos por horas abiertas. Se paga por hitos: 30 % al inicio, 40 % a mitad del proyecto y 30 % al entregar. Incluye el diagnóstico y el alcance cerrado, la construcción por etapas con demos semanales, la migración de los datos acordados, la formación del equipo y 30 días de soporte tras la puesta en marcha. El código es tuyo al 100 %.',
      note: 'La cifra exacta sale del diagnóstico: sin conocer tu operación no hay presupuesto serio que dar.',
      offer: {
        href: '/349',
        label: 'Ver planes desde 349 €/mes',
      },
    },
    caseStudy: {
      heading: 'Caso real: Bitácora, facturación sin errores ni cierres de tarde',
      body: 'Bitácora gestiona la logística de más de 200 empresas de transporte, con unas 10.000 rutas al mes entre España y Portugal. Su módulo de facturación se integra con el ERP existente para recoger los albaranes y generar las facturas sin reescribir nada. Desde su puesta en marcha no ha habido errores fiscales, el 100 % de las facturas se contabiliza automáticamente y el cierre de mes pasó de una tarde entera a unos minutos. Lo que antes tardaba tres horas de trabajo manual ahora tarda quince minutos.',
      stats: [
        { value: '0', label: 'errores fiscales desde la puesta en marcha' },
        { value: '100 %', label: 'de facturas contabilizadas automáticamente' },
        { value: '−90 %', label: 'de tiempo en procesos manuales' },
      ],
      link: '/projects/bitacora',
      linkLabel: 'Ver el caso Bitácora',
    },
  },
  {
    slug: 'migracion-excel-access',
    label: 'Migración de Excel y Access',
    title: 'De Excel y Access a un Software a Medida, sin Parar tu Empresa | Doscientos',
    description:
      'Modernizamos procesos críticos que dependen de Excel, Access o herramientas antiguas con una migración progresiva y orientada a la continuidad operativa.',
    eyebrow: 'Modernización sin apagar la operación',
    heroTitle: 'Deja atrás el Excel crítico',
    heroHighlight: 'sin detener tu empresa',
    heroDescription:
      'No se trata de copiar una hoja en una aplicación. Se trata de entender qué decisiones dependen de ella, ordenar los datos y pasar el trabajo a una herramienta que el equipo pueda mantener.',
    primaryCta: 'Revisar mi sistema actual',
    secondaryCta: 'Ver cómo lo abordamos',
    subject: 'Migración de Excel o Access',
    stats: [
      {
        value: '1',
        label: 'proceso a la vez',
        description: 'Empezamos por la hoja o base de datos que más riesgo y trabajo concentra.',
      },
      {
        value: '0',
        label: 'paradas innecesarias',
        description:
          'Planteamos la transición para que el equipo pueda seguir trabajando mientras se construye.',
      },
      {
        value: '100%',
        label: 'de contexto documentado',
        description:
          'Convertimos reglas informales, columnas y excepciones en un flujo entendible.',
      },
    ],
    pains: [
      {
        title: 'Solo una persona entiende el archivo',
        description:
          'Cuando falta esa persona, el equipo pierde tiempo intentando interpretar columnas, fórmulas y excepciones.',
      },
      {
        title: 'El archivo se rompe al crecer',
        description:
          'Más usuarios, más versiones y más datos convierten una solución útil en un punto de fallo.',
      },
      {
        title: 'Migrar da miedo',
        description:
          'El sistema antiguo sigue sosteniendo la operación y no se puede apagar de un día para otro.',
      },
    ],
    solution: [
      {
        title: 'Mapa del proceso actual',
        description:
          'Identificamos datos, reglas, responsables, entradas y salidas antes de decidir la tecnología.',
      },
      {
        title: 'Nueva herramienta por fases',
        description:
          'Pasamos primero el flujo crítico y mantenemos una transición controlada para el resto.',
      },
      {
        title: 'Datos limpios y trazables',
        description:
          'Definimos qué se conserva, qué se transforma y cómo se valida antes de usarlo en producción.',
      },
    ],
    process: [
      {
        title: 'Auditamos el archivo',
        description:
          'Revisamos fórmulas, pestañas, permisos, dependencias y el trabajo que ocurre fuera del documento.',
      },
      {
        title: 'Construimos una primera pieza',
        description:
          'Convertimos el proceso más importante en una herramienta usable y comprobable.',
      },
      {
        title: 'Migramos con control',
        description:
          'Probamos con datos reales, formamos al equipo y ampliamos cuando la primera fase está estable.',
      },
    ],
    fit: [
      'Empresas que dependen de un Excel crítico',
      'Equipos con bases de datos Access antiguas',
      'Procesos donde varias personas editan versiones distintas',
      'Organizaciones que no pueden permitirse una migración a ciegas',
    ],
    faqs: [
      {
        question: '¿Hay que migrarlo todo de golpe?',
        answer:
          'No. Una migración progresiva suele ser más segura: se empieza por el proceso que más valor aporta y se mantiene el sistema antiguo mientras se valida la nueva pieza.',
      },
      {
        question: '¿Se conservan los datos históricos?',
        answer:
          'Depende de su calidad y utilidad. Los revisamos, definimos qué debe migrarse y dejamos claro qué queda fuera antes de ejecutar la importación.',
      },
      {
        question: '¿Qué pasa si el proceso está lleno de excepciones?',
        answer:
          'Las hacemos visibles durante el diagnóstico. Algunas deben convertirse en reglas; otras pueden requerir que el equipo simplifique primero el proceso.',
      },
      {
        question: '¿Cuánto cuesta migrar de Excel o Access a un software a medida?',
        answer:
          'Nuestros proyectos van desde 5.000 € para un MVP simple hasta 40.000 € o más para plataformas complejas. El precio es fijo y se acuerda antes de empezar, con pagos por hitos: 30 % al inicio, 40 % a mitad del proyecto y 30 % al entregar. Lo que más mueve la cifra es el volumen y el estado de los datos y la cantidad de reglas no documentadas que haya que convertir en lógica del sistema. Eso se ve en la auditoría inicial, antes de presupuestar.',
      },
      {
        question: '¿Cuánto tarda una migración?',
        answer:
          'Una primera pieza usable —el proceso crítico migrado y validado con datos reales— suele estar lista en unas 6 semanas. Las migraciones grandes llevan meses: en IFCO Systems, por ejemplo, la migración completa duró 8 meses, con el sistema antiguo y el nuevo funcionando en paralelo y sin ninguna interrupción. El plazo se acuerda al cerrar el alcance, con demos semanales.',
      },
    ],
    priceBlock: {
      heading: 'Cuánto cuesta migrar de Excel o Access',
      body: 'Nuestros proyectos van desde 5.000 € para un MVP simple hasta 40.000 € o más para plataformas complejas. El precio es fijo y se cierra antes de empezar; no facturamos por horas abiertas. Se paga por hitos: 30 % al inicio, 40 % a mitad del proyecto y 30 % al entregar. Incluye la auditoría del archivo o la base de datos, el alcance cerrado, la construcción por fases con demos semanales, la migración validada de los datos acordados, la formación del equipo y 30 días de soporte tras la puesta en marcha. El código es tuyo al 100 %.',
      note: 'Sin auditar el archivo no hay presupuesto serio: dos Excel con el mismo número de filas pueden costar muy distinto de migrar según las reglas que escondan.',
    },
    caseStudy: {
      heading: 'Caso real: IFCO Systems, migración sin parar la operación',
      body: 'IFCO Systems gestiona más de 300 millones de palés reutilizables en todo el mundo, y su sistema de trazabilidad corría sobre una plataforma legacy que ya no escalaba. Ningún cliente podía notar el cambio, ningún dato histórico podía perderse y no había ninguna ventana de mantenimiento aceptable. Diseñamos una migración en fases con los dos sistemas en paralelo, con reconciliación continua de datos entre ambos: más de un millón de registros migrados y el negocio activo durante todo el proceso. Durante los 8 meses que duró la migración no hubo ninguna interrupción, se migró el 100 % de los datos históricos sin pérdida y el tiempo de respuesta se redujo un 60 % respecto al sistema legacy.',
      stats: [
        { value: '0 min', label: 'de interrupción durante la migración' },
        { value: '100 %', label: 'de datos históricos migrados sin pérdida' },
        { value: '−60 %', label: 'en tiempo de respuesta respecto al sistema legacy' },
      ],
      link: '/projects/ifco',
      linkLabel: 'Ver el caso IFCO Systems',
    },
  },
  {
    slug: 'software-empresas-de-servicios',
    label: 'Software para empresas de servicios',
    title: 'Software para Empresas de Servicios y Técnicos | Doscientos',
    description:
      'Software para Empresas de Servicios con técnicos en calle: presupuestos, partes, facturación y cobros en un solo sistema. Menos Líos o a medida.',
    eyebrow: 'Software para empresas de servicios',
    heroTitle: 'Tu empresa de servicios',
    heroHighlight: 'sin papeles ni WhatsApp suelto',
    heroDescription:
      'Presupuestos, trabajos, partes, facturación y cobros en un solo sistema. El técnico cierra el parte en el móvil, la oficina lo ve al momento y la factura sale sin reconstruir la semana.',
    primaryCta: 'Pedir diagnóstico gratuito',
    secondaryCta: 'Ver cómo trabajamos',
    subject: 'empresas de servicios',
    stats: [
      {
        value: '1',
        label: 'sistema, no cinco',
        description: 'Presupuestos, trabajos, partes, facturación y cobros en el mismo sitio, con los mismos datos.',
      },
      {
        value: '6 sem.',
        label: 'hasta el primer módulo',
        description: 'Un MVP con el flujo principal funcionando, validado por tu equipo con trabajos reales.',
      },
      {
        value: '5.000–40.000 €',
        label: 'rango de proyecto',
        description: 'Precio fijo, cerrado antes de empezar. La cifra exacta sale del diagnóstico.',
      },
    ],
    pains: [
      {
        title: 'El parte se reconstruye al final del día',
        description:
          'El técnico hace bien su trabajo y luego la empresa trabaja dos veces: primero el trabajo real y después reconstruir la información para cobrar, informar o cerrar.',
      },
      {
        title: 'Las fotos viven en WhatsApp',
        description:
          'El técnico envía las fotos por el chat, alguien las descarga y alguien las asocia al trabajo. Si el chat se pierde o la foto no se descarga, no hay prueba del trabajo hecho.',
      },
      {
        title: 'La factura espera al papel',
        description:
          'Si el parte no está cerrado y validado, la factura no sale. Y si la factura no sale, el cobro se retrasa. No es un problema administrativo: es tesorería.',
      },
      {
        title: 'Nadie sabe qué está pendiente',
        description:
          'Servicios activos, bloqueos, responsables y fechas repartidos entre papeles, chats y la memoria de la oficina.',
      },
    ],
    solution: [
      {
        title: 'Presupuestos que se convierten en trabajo',
        description:
          'El presupuesto aceptado se convierte en trabajo sin volver a escribir nada: cliente, servicios, precios y condiciones ya están en el sistema.',
      },
      {
        title: 'Partes digitales desde el móvil',
        description:
          'Cliente y servicio precargados, horas y material, fotos en el momento, firma del cliente y estado claro. El técnico lo cierra al terminar y la oficina lo ve al momento.',
      },
      {
        title: 'Facturación que sale sola',
        description:
          'El parte cerrado con horas, material y firma es ya la base de la factura. Administración valida y emite, en lugar de perseguir papeles y fotos.',
      },
      {
        title: 'Cobros y agenda a la vista',
        description:
          'Qué está pendiente de cobrar, qué citas hay mañana y qué servicios están bloqueados, en un solo panel. Sin llamar al técnico para preguntar.',
      },
    ],
    process: [
      {
        title: 'Diagnóstico del flujo real',
        description:
          'Revisamos cómo trabaja hoy tu empresa: presupuestos, partes, facturación y cobros. Salimos con el flujo dibujado y el primer módulo definido.',
      },
      {
        title: 'Primer módulo en 6 semanas',
        description:
          'Construimos la pieza que más duele —normalmente el parte digital o el circuito presupuesto-trabajo-factura— y la validamos con trabajos reales.',
      },
      {
        title: 'Equipo piloto en la calle',
        description:
          'Dos o tres técnicos la usan una semana con trabajos reales. Sus quejas de la primera semana son el mejor diseño: corregimos ahí, no después del despliegue general.',
      },
      {
        title: 'Despliegue y soporte',
        description:
          'Cuando el flujo nuevo está cerrado —parte digital, factura, cobro— se extiende al resto del equipo. Incluye formación y 30 días de soporte tras la puesta en marcha.',
      },
    ],
    fit: [
      'Empresas de mantenimiento, instalación o servicios técnicos',
      'Equipos con técnicos en calle y oficina que reescribe datos',
      'Empresas que facturan tarde porque el parte llega tarde',
      'Negocios que ya usan una herramienta estándar y se les queda corta',
    ],
    faqs: [
      {
        question: '¿Qué es mejor: un software estándar o uno a medida?',
        answer:
          'Depende de tu flujo. Si haces presupuestos, trabajos, partes, facturas y cobros como la mayoría de las empresas de servicios, una herramienta estándar como Menos Líos puede cubrirlo. Si tu proceso tiene reglas propias —aprobaciones por cliente, integraciones con tu sistema actual, informes específicos por contrato—, forzar un estándar a hacer lo que no hace es peor que construir.',
      },
      {
        question: '¿Cuánto cuesta un software para empresas de servicios?',
        answer:
          'Si tu flujo es estándar, Menos Líos es un producto con su propio precio y se implanta en días. Si necesitas desarrollo a medida, nuestros proyectos van desde 5.000 € para un MVP simple hasta 40.000 € o más para plataformas complejas, con precio fijo y pagos por hitos: 30 % al inicio, 40 % a mitad del proyecto y 30 % al entregar. La cifra exacta sale del diagnóstico.',
      },
      {
        question: '¿Cuánto tarda en estar funcionando?',
        answer:
          'Un MVP suele estar listo en unas 6 semanas. Los proyectos complejos, con varias integraciones o mucha migración de datos, entre 10 y 12 semanas. Trabajamos por etapas con demos semanales, así que el equipo valida el sistema en uso real desde la primera entrega.',
      },
      {
        question: '¿Los técnicos tienen que dejar el papel de un día para otro?',
        answer:
          'No. Se empieza con un equipo piloto de dos o tres técnicos y trabajos reales. Durante la implantación, el parte digital sustituye al papel, no se suma a él: si el técnico tiene que rellenar las dos cosas, dejará de rellenar una, y será la digital.',
      },
      {
        question: '¿Qué pasa con los partes antiguos en papel?',
        answer:
          'No hace falta digitalizar años de archivo para empezar. Se arranca con los partes nuevos en digital y el archivo antiguo queda consultable. Lo importante es que el flujo nuevo no dependa del papel.',
      },
      {
        question: '¿Se puede conectar con nuestro sistema actual?',
        answer:
          'Sí, si tiene APIs, exportaciones o permisos disponibles. Antes de comprometer una integración, revisamos la documentación técnica y probamos el acceso a los datos.',
      },
    ],
    priceBlock: {
      heading: 'Cuánto cuesta el software para empresas de servicios',
      body: 'Si tu flujo es estándar, Menos Líos es un producto con su propio precio y se implanta en días. Si necesitas desarrollo a medida, nuestros proyectos van desde 5.000 € para un MVP simple hasta 40.000 € o más para plataformas complejas. El precio es fijo y se cierra antes de empezar; no facturamos por horas abiertas. Se paga por hitos: 30 % al inicio, 40 % a mitad del proyecto y 30 % al entregar. Incluye el diagnóstico y el alcance cerrado, la construcción por etapas con demos semanales, la migración de los datos acordados, la formación del equipo y 30 días de soporte tras la puesta en marcha. El código es tuyo al 100 %.',
      note: 'La cifra exacta sale del diagnóstico: ver tu flujo real y decirte qué camino encaja es justo lo que resuelve.',
    },
    caseStudy: null,
    standardVsCustom: {
      heading: 'Estándar o a medida: cómo decidir',
      body: 'La regla práctica: si el estándar cubre el 90 % de tu flujo y el 10 % restante es soportable, estándar. Si el 10 % que falta es justo lo que te hace perder dinero —una aprobación, una integración, un informe—, a medida. Menos Líos, nuestro producto estándar, cubre presupuestos, trabajos, partes, facturas y cobros para empresas de servicios, y se implanta en días. El desarrollo a medida compensa cuando tu proceso tiene reglas propias que el estándar no contempla: entonces construimos un sistema alrededor de tu operación, con tus campos, tus estados y tus documentos.',
    },
  },
]

export function getSpecificLanding(slug: string) {
  return specificLandings.find((landing) => landing.slug === slug)
}
