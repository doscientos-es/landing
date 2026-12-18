import type { Locale } from './routes'
type Code = Locale['code']
type Sections = {
  home: typeof import('./es/home').default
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
export const getHome = (code: Code) => load(code, 'home')
export const getDiagnostic = (code: Code) => load(code, 'diagnostic')
export const getShell = (code: Code) => load(code, 'shell')
export const getForm = (code: Code) => load(code, 'form')
export const getThanks = (code: Code) => load(code, 'thanks')
export const getCalculator = (code: Code) => load(code, 'calculator')
