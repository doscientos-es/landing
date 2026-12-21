import type { Locale } from './routes'
type Code = Locale['code']
type Sections = {
  contact: typeof import('./es/contact').default
  reviews: typeof import('./es/reviews').default
  customSoftware: typeof import('./es/customSoftware').default
  spreadsheetMigration: typeof import('./es/spreadsheetMigration').default
  automation: typeof import('./es/automation').default
  about: typeof import('./es/about').default
  projects: typeof import('./es/projects').default
  home: typeof import('./es/home').default
  ownedSoftware: typeof import('./es/ownedSoftware').default
  diagnostic: typeof import('./es/diagnostic').default
  shell: typeof import('./es/shell').default
  form: typeof import('./es/form').default
  thanks: typeof import('./es/thanks').default
  calculator: typeof import('./es/calculator').default
}
const modules = import.meta.glob('./*/*.ts', { import: 'default' })
async function load<K extends keyof Sections>(code: Code, key: K): Promise<Sections[K]> {
  const path = './' + code + '/' + key + '.ts'
  const loader = modules[path]
  if (!loader) throw Error('Missing copy: ' + path)
  return (await loader()) as Sections[K]
}
export const getContact = (code: Code) => load(code, 'contact')
export const getReviews = (code: Code) => load(code, 'reviews')
export const getCustomSoftware = (code: Code) => load(code, 'customSoftware')
export const getSpreadsheetMigration = (code: Code) => load(code, 'spreadsheetMigration')

export const getHome = (code: Code) => load(code, 'home')
export const getOwnedSoftware = (code: Code) => load(code, 'ownedSoftware')
export const getDiagnostic = (code: Code) => load(code, 'diagnostic')
export const getShell = (code: Code) => load(code, 'shell')
export const getForm = (code: Code) => load(code, 'form')
export const getThanks = (code: Code) => load(code, 'thanks')
export const getCalculator = (code: Code) => load(code, 'calculator')

export const getAutomation = (code: Code) => load(code, 'automation')
export const getAbout = (code: Code) => load(code, 'about')
export const getProjectsCopy = (code: Code) => load(code, 'projects')
