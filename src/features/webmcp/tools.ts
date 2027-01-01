import { defineTool, type Policy } from '@doscientos/webmcp'
import { z } from 'zod'

import { branding } from '~/config/branding'
import { company } from '~/config/company'
import type home from '~/shared/i18n/es/home'
import { contactPath, type Locale } from '~/shared/i18n/routes'

const services = ['customSoftware', 'automation', 'spreadsheetMigration'] as const
const empty = z.strictObject({})
const url = z.url()
const navigationResult = z.strictObject({
  status: z.literal('navigation_requested'),
  href: z.string(),
})

// Public information and navigation only. No lead submission or calendar mutation.
export const publicPolicy: Policy = {
  authorize: (tool) => tool.kind === 'read' || tool.kind === 'navigate',
}

export function landingTools(locale: Locale, copy: typeof home, navigate: (href: string) => void) {
  function go(href: string, signal: AbortSignal) {
    signal.throwIfAborted()
    navigate(href)
    return { status: 'navigation_requested' as const, href }
  }

  return [
    defineTool({
      name: 'get_services',
      kind: 'read',
      description:
        'List the software development, automation and data migration services Doscientos offers, with official descriptions and localised links.',
      input: empty,
      output: z.array(
        z.strictObject({ id: z.enum(services), title: z.string(), description: z.string(), url }),
      ),
      execute: () =>
        services.map((id, index) => {
          const service = copy.services[index]
          if (!service) throw new Error('Missing published service copy')
          return {
            id,
            title: service.title,
            description: service.text,
            url: new URL(locale.routes[id], branding.url).href,
          }
        }),
    }),
    defineTool({
      name: 'get_faq',
      kind: 'read',
      description:
        'Read published answers about software prices, timelines, ownership, payment milestones and support. These are general terms, not a bespoke quotation.',
      input: empty,
      output: z.array(z.strictObject({ question: z.string(), answer: z.string() })),
      execute: () => copy.faqs,
    }),
    defineTool({
      name: 'get_contact_options',
      kind: 'read',
      description:
        'Get the official public contact details, service areas and contact form of Doscientos.',
      input: empty,
      output: z.strictObject({
        email: z.email(),
        phone: z.string(),
        office: z.strictObject({
          streetAddress: z.string(),
          postalCode: z.string(),
          addressLocality: z.string(),
          addressRegion: z.string(),
          addressCountry: z.string(),
        }),
        serviceAreas: z.array(z.string()),
        contactUrl: url,
      }),
      execute: () => ({
        email: branding.contact.email,
        phone: branding.contact.whatsapp.displayNumber,
        office: company.officeAddress,
        serviceAreas: company.serviceAreas,
        contactUrl: new URL(locale.routes.contact, branding.url).href,
      }),
    }),
    defineTool({
      name: 'get_booking_link',
      kind: 'read',
      description:
        'Get the official Cal.com link to choose a meeting time with Doscientos. Does not read availability, create a booking or submit personal data.',
      input: empty,
      output: z.strictObject({ bookingUrl: url, status: z.literal('booking_not_created') }),
      execute: () => ({
        bookingUrl: branding.contact.calCom.bookingUrl,
        status: 'booking_not_created' as const,
      }),
    }),
    defineTool({
      name: 'open_service',
      kind: 'navigate',
      description:
        'Navigate to a selected Doscientos service page in the current website language.',
      input: z.strictObject({ service: z.enum(services) }),
      output: navigationResult,
      execute: ({ service }, { signal }) => go(locale.routes[service], signal),
    }),
    defineTool({
      name: 'open_projects',
      kind: 'navigate',
      description: 'Open the published portfolio and case studies of Doscientos.',
      input: empty,
      output: navigationResult,
      execute: (_, { signal }) => go(locale.routes.projects, signal),
    }),
    defineTool({
      name: 'request_quote',
      kind: 'navigate',
      description:
        'Open the existing contact form to discuss a project or request a personal quote. The user must review and submit their own details; no quote or lead is created by this tool.',
      input: empty,
      output: navigationResult,
      execute: (_, { signal }) => go(contactPath(locale, 'webmcp') + '#formulario', signal),
    }),
  ]
}
