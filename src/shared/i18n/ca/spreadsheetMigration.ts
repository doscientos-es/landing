export default {
  title: 'Migra d’Excel o Access a una Eina Web | Doscientos',
  description:
    'Modernitzem els processos crítics que depenen d’Excel, Access o eines antigues. Fem la migració per fases perquè pugueu continuar treballant.',
  name: 'Migració d’Excel i Access',
  crumb: 'Migració d’Excel i Access',
  heading: 'Deixa enrere l’Excel crític sense aturar l’empresa',
  intro:
    'Identifiquem quines decisions depenen dels vostres fulls de càlcul, ordenem les dades i traslladem la feina per fases.',
  subject: 'Migració d’Excel o Access',
  cta: 'Revisa el meu sistema actual',
  exampleLabel: 'Exemple de flux de treball',
  exampleTitle: 'Migració de dades',
  exampleSteps: ['Columnes identificades', 'Duplicats agrupats', 'Valida els registres'],
  problem: 'El problema no és el fitxer',
  problemText:
    'El risc apareix quan només una persona entén les fórmules, quan circulen diverses versions o quan les vendes, les operacions o els cobraments depenen del document i no hi ha manera de seguir-ne els canvis.',
  scope: 'Què migrem',
  scopeItems: [
    'Dades i relacions repartides entre pestanyes o taules.',
    'Regles de negoci i estats que no estan documentats.',
    'Processos que necessiten responsables, permisos i un pas següent clar.',
  ],
  examples: 'Casos i recursos',
  links: [
    { label: 'IFCO Systems', text: 'Un exemple de modernització d’un sistema de gestió antic.' },
    {
      label: 'Quan un Excel deixa de ser un CRM',
      text: 'Identifica si el full de càlcul se us ha quedat curt.',
    },
    { label: 'Guia per passar d’Excel a un CRM', text: 'Planifica el canvi per fases.' },
    {
      label: 'Automatització de processos',
      text: 'Si el full encara és útil, automatitzar pot ser un primer pas abans de migrar.',
    },
  ],
  process: 'Com migrem sense aturar la feina',
  steps: [
    'Revisem les fórmules, les dades, les dependències i la feina que es fa fora del fitxer.',
    'Construïm una primera peça per al procés més crític.',
    'Fem proves amb dades reals, formem l’equip i ampliem per fases.',
  ],
  faq: 'Preguntes freqüents',
  faqs: [
    {
      question: 'S’ha de migrar tot?',
      answer: 'No. Fer-ho per fases sol ser més segur i permet validar cada pas.',
    },
    {
      question: 'Es conserven les dades històriques?',
      answer:
        'Depèn de la qualitat i de la utilitat que tinguin. Ho acordem abans d’importar-les i deixem clar què es transforma.',
    },
  ],
  otherLanguage: 'en castellà',
} satisfies typeof import('../es/spreadsheetMigration').default
