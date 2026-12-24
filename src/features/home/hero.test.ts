// @vitest-environment jsdom

import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

import { branding } from '~/config/branding'
import ca from '~/shared/i18n/ca/home'
import es from '~/shared/i18n/es/home'

const pages = [
  {
    file: 'dist/index.html',
    copy: es,
    headline: 'Software a medida para simplificar el trabajo',
    contact: '/contact',
    thanks: '/contact/gracias',
    cta: 'Cuéntanos tu proyecto',
  },
  {
    file: 'dist/ca/index.html',
    copy: ca,
    headline: 'Programari a mida per simplificar la feina',
    contact: '/ca/contacte',
    thanks: '/ca/contacte/gracies',
    cta: 'Explica’ns el teu projecte',
  },
]

describe('portada bilingüe', () => {
  it.each(pages)('mantiene un mensaje breve en $file', ({ copy, headline }) => {
    expect(copy.headline).toBe(headline)
    expect(copy.subtitle.length).toBeLessThan(80)
  })

  it.skipIf(!existsSync(resolve('dist/index.html'))).each(pages)(
    'conserva los destinos y la jerarquía de las acciones en $file',
    ({ file, copy, contact, thanks, cta }) => {
      const document = new DOMParser().parseFromString(
        readFileSync(resolve(file), 'utf8'),
        'text/html',
      )
      const hero = document.querySelector('#hero')!
      const primary = hero.querySelector<HTMLAnchorElement>('#hero-cta-primary')!

      expect(hero.querySelector('h1')?.textContent?.trim()).toBe(copy.headline)
      expect(hero.querySelector('.hero-subtitle')?.textContent?.trim()).toBe(copy.subtitle)
      expect(primary.getAttribute('href')).toBe(`${contact}?ref=home-hero#formulario`)
      expect(primary.textContent?.trim()).toBe(cta)
      expect(primary.hasAttribute('data-contact-link')).toBe(true)
      expect(primary.classList.contains('bg-foreground')).toBe(true)
      expect(hero.querySelector('#hero-cta-secondary')).toBeNull()
      expect(hero.querySelector('a[data-cal-booking]')).toBeNull()
      expect(document.querySelector('#mobile-menu-button')).not.toBeNull()
      const contactDoc = new DOMParser().parseFromString(
        readFileSync(resolve(`dist${contact}/index.html`), 'utf8'),
        'text/html',
      )
      expect(contactDoc.querySelector('#nav-home-link')).not.toBeNull()
      expect(contactDoc.querySelector('.site-nav [data-language-option]')).not.toBeNull()
      expect(contactDoc.querySelector('#mobile-menu-button')).toBeNull()
      expect(contactDoc.querySelector('#nav-cta')).toBeNull()
      expect(contactDoc.querySelector('#formulario')).not.toBeNull()
      expect(contactDoc.querySelector('[data-contact-footer]')).not.toBeNull()
      expect(contactDoc.querySelector('a[href="/doscientos.vcf"][download]')).not.toBeNull()
      expect(contactDoc.querySelector('[data-contact-footer] a[href="/privacy"]')).not.toBeNull()
      expect(contactDoc.querySelector('a[data-cal-booking]')).toBeNull()
      const thanksDoc = new DOMParser().parseFromString(
        readFileSync(resolve(`dist${thanks}/index.html`), 'utf8'),
        'text/html',
      )
      expect(thanksDoc.querySelector('#mobile-menu-button')).toBeNull()
      expect(
        thanksDoc
          .querySelector('a[data-cal-booking-placement=contact_thanks]')
          ?.getAttribute('href'),
      ).toBe(branding.contact.calCom.bookingUrl)
      expect(hero.querySelector('#hero-window')).not.toBeNull()
    },
  )
})
