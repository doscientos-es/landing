import type about from './es/about'
import type automation from './es/automation'
import type calculator from './es/calculator'
import type contact from './es/contact'
import type culture from './es/culture'
import type customSoftware from './es/customSoftware'
import type diagnostic from './es/diagnostic'
import type form from './es/form'
import type home from './es/home'
import type ownedSoftware from './es/ownedSoftware'
import type projects from './es/projects'
import type reviews from './es/reviews'
import type shell from './es/shell'
import type spreadsheetMigration from './es/spreadsheetMigration'
import type thanks from './es/thanks'
import type { Locale } from './routes'

type Code = Locale['code']
type Sections = {
  contact: typeof contact
  reviews: typeof reviews
  customSoftware: typeof customSoftware
  spreadsheetMigration: typeof spreadsheetMigration
  automation: typeof automation
  about: typeof about
  projects: typeof projects
  home: typeof home
  ownedSoftware: typeof ownedSoftware
  culture: typeof culture
  diagnostic: typeof diagnostic
  shell: typeof shell
  form: typeof form
  thanks: typeof thanks
  calculator: typeof calculator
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
export const getCulture = (code: Code) => load(code, 'culture')
export const getDiagnostic = (code: Code) => load(code, 'diagnostic')
export const getShell = (code: Code) => load(code, 'shell')
export const getForm = (code: Code) => load(code, 'form')
export const getThanks = (code: Code) => load(code, 'thanks')
export const getCalculator = (code: Code) => load(code, 'calculator')

export const getAutomation = (code: Code) => load(code, 'automation')
export const getAbout = (code: Code) => load(code, 'about')
export const getProjectsCopy = (code: Code) => load(code, 'projects')
