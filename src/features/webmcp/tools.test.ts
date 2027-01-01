import { createRuntime } from '@doscientos/webmcp'
import { describe, expect, it, vi } from 'vitest'

import { branding } from '~/config/branding'
import caCopy from '~/shared/i18n/ca/home'
import esCopy from '~/shared/i18n/es/home'
import { locales, spanish } from '~/shared/i18n/routes'

import { landingTools, publicPolicy } from './tools'

const catalan = locales.find((locale) => locale.code === 'ca')
if (!catalan) throw new Error('Missing Catalan locale')
const fixture = (locale = spanish as (typeof locales)[number], copy = esCopy) => {
  const navigate = vi.fn()
  const tools = landingTools(locale, copy, navigate)
  const runtime = createRuntime(publicPolicy)
  const invoke = async (name: string, input: unknown = {}) => {
    const tool = tools.find((entry) => entry.name === name)
    if (!tool) throw new Error('Missing tool')
    return runtime.invoke(tool, input)
  }
  return { tools, navigate, invoke, runtime }
}

describe('landing WebMCP contract', () => {
  it('exposes seven unique public tools, none of which writes', () => {
    const { tools } = fixture()
    expect(new Set(tools.map((tool) => tool.name)).size).toBe(7)
    expect(tools.every((tool) => tool.kind !== 'write')).toBe(true)
  })

  it.each([
    [spanish, esCopy],
    [catalan, caCopy],
  ] as const)('returns the published catalog in %s', async (locale, copy) => {
    const { invoke } = fixture(locale, copy)
    const result = await invoke('get_services')
    expect(result.isError).toBeUndefined()
    const data = JSON.parse(result.content[0]?.text ?? '')
    expect(data.map((entry: { title: string }) => entry.title)).toEqual(
      copy.services.map((entry) => entry.title),
    )
    expect(data[0].url).toBe(new URL(locale.routes.customSoftware, branding.url).href)
    expect(data[1].url).toBe(new URL(locale.routes.automation, branding.url).href)
    expect(data[2].url).toBe(new URL(locale.routes.spreadsheetMigration, branding.url).href)
    const faq = await invoke('get_faq')
    expect(JSON.parse(faq.content[0]?.text ?? '')).toEqual(copy.faqs)
  })

  it('returns only official public contact and calendar information', async () => {
    const { invoke, navigate } = fixture()
    const result = await invoke('get_contact_options')
    expect(JSON.parse(result.content[0]?.text ?? '').email).toBe(branding.contact.email)
    const booking = await invoke('get_booking_link')
    expect(JSON.parse(booking.content[0]?.text ?? '')).toEqual({
      bookingUrl: branding.contact.calCom.bookingUrl,
      status: 'booking_not_created',
    })
    expect(navigate).not.toHaveBeenCalled()
  })

  it.each([spanish, catalan])('navigates to the correct localized routes', async (locale) => {
    const { invoke, navigate } = fixture(locale)
    await invoke('open_service', { service: 'automation' })
    expect(navigate).toHaveBeenLastCalledWith(locale.routes.automation)
    await invoke('open_projects')
    expect(navigate).toHaveBeenLastCalledWith(locale.routes.projects)
    const result = await invoke('request_quote')
    expect(navigate).toHaveBeenLastCalledWith(locale.routes.contact + '?ref=webmcp#formulario')
    expect(JSON.parse(result.content[0]?.text ?? '').status).toBe('navigation_requested')
  })

  it.each([
    { service: 'https://evil.example' },
    { service: 'automation', href: '//evil.example' },
    { service: '../admin' },
  ])('rejects arbitrary navigation %j', async (input) => {
    const { invoke, navigate } = fixture()
    expect((await invoke('open_service', input)).isError).toBe(true)
    expect(navigate).not.toHaveBeenCalled()
  })

  it('refuses personal details, does not submit or book anything', async () => {
    const { invoke, navigate } = fixture()
    expect((await invoke('request_quote', { email: 'fake@example.test' })).isError).toBe(true)
    expect((await invoke('get_booking_link', { date: '2027-01-02' })).isError).toBe(true)
    expect(navigate).not.toHaveBeenCalled()
  })

  it('revokes old tool callbacks on disposal', async () => {
    const { invoke, navigate, runtime } = fixture()
    runtime.dispose()
    expect((await invoke('open_projects')).isError).toBe(true)
    expect(navigate).not.toHaveBeenCalled()
  })
})
