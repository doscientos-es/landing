import { branding } from '~/config/branding'
export default {
  call: 'Vull que em truqueu',
  mail: 'Escriviu-me per correu',
  received: 'Sol·licitud rebuda.',
  confirm: 'Veure la confirmació',
  channel: 'Com vols que et responguem?',
  phone: 'Trucada',
  name: 'El teu nom',
  person: 'P. ex. Anna Garcia…',
  emailExample: 'nom@empresa.cat…',
  telephone: 'Telèfon',
  company: 'Empresa o sector',
  sector: 'P. ex. Logística…',
  details: 'Afegeix detalls',
  message: 'Què necessites resoldre?',
  example: 'P. ex. Coordinar les rutes de repartiment…',
  privacy: 'Només per a aquesta consulta.',
  policy: 'Privacitat (en castellà)',
  email: 'Correu electrònic',
  missingName: 'Escriu el teu nom',
  short: 'Escriu almenys 2 caràcters',
  missingEmail: 'Escriu el correu electrònic',
  invalid: 'El correu electrònic no és vàlid',
  missingPhone: 'Escriu el telèfon',
  digits: 'Escriu entre 9 i 15 dígits, amb el prefix si és internacional.',
  network:
    'No s’ha pogut enviar. Les dades encara són aquí. Comprova la connexió i torna-ho a provar.',
  errors: {
    '400': 'Revisa les dades del formulari i torna-ho a provar.',
    '403': 'No podem tramitar la sol·licitud des d’aquest origen.',
    '429': 'Has fet massa intents. Espera un minut i torna-ho a provar.',
    '502': 'Hi ha hagut un problema amb l’enviament. Torna-ho a provar d’aquí a uns segons.',
  },
  fallback:
    'No s’ha pogut enviar. Escriu-nos a {email} o truca al {phone} i et respondrem de seguida.'
      .replace('{email}', branding.contact.email)
      .replace('{phone}', branding.contact.whatsapp.displayNumber),
} satisfies typeof import('../es/form').default
