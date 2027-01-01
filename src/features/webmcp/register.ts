import { mountTools } from '@doscientos/webmcp/browser'
import { navigate } from 'astro:transitions/client'

import { getHome } from '~/shared/i18n/content'
import { routePath } from '~/shared/i18n/routes'

import { landingTools, publicPolicy } from './tools'

export async function registerLandingTools(signal: AbortSignal) {
  const { locale, page } = routePath(location.pathname)
  if (page === 'thanks' || document.body.dataset.webmcp !== 'true') return
  const copy = await getHome(locale.code)
  if (signal.aborted) return
  const mounted = mountTools({
    enabled: true,
    tools: landingTools(locale, copy, (href) => {
      // The URL is built exclusively from the known localised routes.
      void navigate(href)
    }),
    policy: publicPolicy,
  })
  // Abort immediately even if the native registration promise is still pending.
  const cleanup = () => {
    signal.removeEventListener('abort', cleanup)
    mounted.dispose()
  }
  signal.addEventListener('abort', cleanup, { once: true })
  try {
    if (!(await mounted.ready) || signal.aborted) {
      cleanup()
      return
    }
    return cleanup
  } catch {
    cleanup()
  }
}
