// @vitest-environment jsdom
import { beforeEach, afterEach, expect, it, vi } from 'vitest'

import { buildAttributionPayload, trackEvent } from './attribution'

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
  Object.assign(window, { __DOS_CONSENT: { analytics: true, marketing: false } })
})
afterEach(() => {
  vi.unstubAllGlobals()
})

it('preserves campaign terms across navigation without storing arbitrary query strings', () => {
  history.replaceState(
    null,
    '',
    '/projects?utm_source=ads&utm_term=gestion&q=privado&gclid=secreto',
  )
  const first = buildAttributionPayload()
  history.replaceState(null, '', '/contact?ref=menu')
  const contact = buildAttributionPayload()
  expect(contact.event_id).toEqual(first.event_id)
  expect(contact.first_landing_path).toEqual('/projects')
  expect(contact.last_landing_path).toEqual('/contact')
  expect(contact.last_utm_term).toEqual('gestion')
  expect(JSON.stringify(contact)).not.toMatch(/privado|secreto/)
})
it('keeps distinct fields and suppresses duplicate events and opt-out traffic', () => {
  const sendBeacon = vi.fn(() => true)
  vi.stubGlobal('navigator', { sendBeacon })
  for (const field of ['name', 'email', 'email'])
    trackEvent('form_field_focus', { payload: { field } })
  Object.assign(window, { __DOS_CONSENT: null })
  trackEvent('form_exit')
  expect(sendBeacon).toHaveBeenCalledTimes(2)
})
