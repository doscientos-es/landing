export type ProjectCardCopy = {
  title: string
  summary: string
  services: string[]
}

const cards: Record<string, ProjectCardCopy> = {
  arenas: {
    title: 'Un explorador web per descobrir patrimoni universitari',
    summary:
      'Visualització interactiva de 564 fotografies del teatre barceloní, fetes entre 1909 i 1935, per a un TFM de la UAB.',
    services: ['Visualització de dades', 'Desenvolupament web'],
  },
  bitacora: {
    title: 'Facturació integrada en un ERP de logística',
    summary:
      'Un mòdul que calcula els impostos, genera els PDF i comptabilitza les factures sense haver d’entrar les dades a mà.',
    services: ['Facturació', 'Automatització', 'Integració ERP'],
  },
  'cash-movil-canarias': {
    title: 'Botiga en línia connectada al tauler de gestió',
    summary:
      'Una botiga i un tauler de gestió a mida que substitueixen PrestaShop i posen ordre al dia a dia de CashMóvil Canarias.',
    services: ['Comerç electrònic', 'Programari a mida'],
  },
  cyberimpulsa: {
    title: 'Una pàgina B2B per convertir interès en reunions',
    summary:
      'Una pàgina comercial pensada perquè les empreses tecnològiques interessades puguin reservar una reunió.',
    services: ['Disseny i desenvolupament web'],
  },
  flatmatch: {
    title: 'Plataforma per trobar pis compartit',
    summary:
      'Una experiència visual per simplificar la cerca d’allotjament temporal a estudiants i joves professionals.',
    services: ['Disseny de producte', 'Desenvolupament web'],
  },
  'golf-natural-guidance': {
    title: 'Plataforma de reserves per a experiències de golf',
    summary:
      'Una demo funcional que connecta les reserves dels alumnes amb l’agenda i la gestió diària de l’equip.',
    services: ['Reserves', 'Agenda', 'Demo funcional'],
  },
  'gruas-del-valles': {
    title: 'Una web i una presentació per explicar la capacitat industrial',
    summary:
      'Una web clara i una presentació comercial que mostren la flota i les maniobres reals de Grúas del Vallès.',
    services: ['Estratègia web', 'Disseny i desenvolupament', 'Presentació comercial', 'Vídeo'],
  },
  ifco: {
    title: 'Modernitzar la gestió sense aturar l’operativa',
    summary:
      'Migració del sistema de gestió de palets d’IFCO a una arquitectura moderna, sense interrupcions durant la transició.',
    services: ['Migració', 'Programari de gestió'],
  },
  'kache-envios': {
    title: 'Una plataforma per coordinar el transport d’animals de companyia',
    summary:
      'Sol·licituds, clients, rutes, pagaments, documents i seguiment del transport en un sol lloc.',
    services: ['Logística', 'Pagaments', 'Programari a mida'],
  },
  'les-santes': {
    title: 'Una aplicació per seguir Les Santes de Mataró',
    summary:
      'Aplicació mòbil, web i panell d’administració amb agenda, mapa dels actes i accés al programa sense connexió.',
    services: ['Aplicació mòbil', 'Web', 'Panell de gestió'],
  },
  'lex-crm': {
    title: 'Un CRM per organitzar la feina d’un despatx patrimonial',
    summary:
      'Contactes, expedients, oportunitats, tasques, comunicacions i documents en un únic espai de treball.',
    services: ['CRM', 'Gestió d’expedients', 'Documents'],
  },
  'menos-lios': {
    title: 'Menos Líos: del pressupost al cobrament',
    summary:
      'Connectem pressupostos, visites, parts de feina i cobraments perquè l’oficina i l’equip al carrer comparteixin la mateixa informació.',
    services: ['Pressupostos', 'Planificació', 'Facturació'],
  },
  optinergia: {
    title: 'Un CRM per a una assessoria energètica',
    summary:
      'Un CRM que reuneix clients, contractes, renovacions i incidències d’una assessoria energètica.',
    services: ['CRM', 'Contractes', 'Automatització'],
  },
  palumba: {
    title: 'Estratègia per a una aplicació cívica europea',
    summary:
      'Vam definir una nova experiència mòbil per ajudar la gent a entendre les opcions polítiques i participar en democràcia.',
    services: ['Recerca', 'Estratègia de producte'],
  },
  'precio-luz': {
    title: 'Una eina per consultar el preu de la llum',
    summary:
      'Consulta el preu per hores, troba les franges més econòmiques i estima el cost dels usos domèstics.',
    services: ['Desenvolupament web', 'Dades obertes'],
  },
  salvadis: {
    title: 'Una web que evoluciona amb manteniment continu',
    summary:
      'Auditoria i millora de la navegació, l’experiència mòbil, el SEO tècnic i la seguretat d’una web corporativa.',
    services: ['Auditoria', 'Manteniment web'],
  },
  sobretaula: {
    title: 'Sobretaula: gestió de restaurants en un sol sistema',
    summary:
      'Un producte en desenvolupament per unificar TPV, reserves, sala, equip, inventari i costos, també sense connexió.',
    services: ['Producte propi', 'Gestió de restaurants'],
  },
  'testiu-molt': {
    title: 'Suport digital per a una campanya municipal',
    summary:
      'Càrrega massiva de dades, regles noves i monitoratge per a les inscripcions de la campanya d’estiu de l’Ajuntament de Barcelona.',
    services: ['Suport tècnic', 'Processament de dades'],
  },
}

export default cards
