// @vitest-environment jsdom
import { beforeEach, afterEach, expect, it, vi } from 'vitest'

import { buildAttributionPayload, initAttribution, trackEvent } from './attribution'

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
it('attributes both contact routes to the direct-contact form', () => {
  for (const path of ['/contact', '/ca/contacte', '/ca/contacte/']) {
    history.replaceState(null, '', path + '?ref=menu')
    expect(buildAttributionPayload().conversion_step).toBe('contact_form')
  }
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

it('tracks Catalan and Spanish diagnostic CTAs, not language selectors or external links', async () => {
  const sendBeacon = vi.fn((_url: string, _body: Blob) => true)
  vi.stubGlobal('navigator', { sendBeacon })
  history.replaceState(null, '', '/ca/')
  initAttribution()

  function click(path: string, languageSwitch = false) {
    const link = document.createElement('a')
    link.href = path
    if (languageSwitch) link.dataset.languageOption = 'es'
    link.addEventListener('click', (event) => event.preventDefault())
    document.body.append(link)
    link.click()
    link.remove()
  }

  click('/diagnostico', true)
  click('https://example.test/ca/diagnosi')
  click('/ca/diagnosi?ref=hero#formulario')
  click('/diagnostico?ref=hero')
  click('/ca/contacte?ref=menu')
  click('/ca/projectes/gruas-del-valles')
  Object.assign(window, { __DOS_CONSENT: null })
  click('/ca/diagnosi/')

  const events = await Promise.all(
    sendBeacon.mock.calls.map(
      ([, body]) =>
        new Promise<{ event_name: string; payload: { target?: string } }>((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = () => resolve(JSON.parse(String(reader.result)))
          reader.onerror = reject
          reader.readAsText(body)
        }),
    ),
  )
  expect(
    events.filter((event) => event.event_name === 'cta_click').map((event) => event.payload.target),
  ).toEqual(['/ca/diagnosi', '/diagnostico', '/ca/contacte', '/ca/projectes/gruas-del-valles'])
})
