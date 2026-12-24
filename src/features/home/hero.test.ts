// @vitest-environment jsdom

import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

import { branding } from '~/config/branding'
import ca from '~/shared/i18n/ca/home'
import es from '~/shared/i18n/es/home'

const pages = [
  { file: 'dist/index.html', copy: es, headline: 'Software a medida para simplificar el trabajo' },
  { file: 'dist/ca/index.html', copy: ca, headline: 'Programari a mida per simplificar la feina' },
]

describe('portada bilingüe', () => {
  it.each(pages)('mantiene un mensaje breve en $file', ({ copy, headline }) => {
    expect(copy.headline).toBe(headline)
    expect(copy.subtitle.length).toBeLessThan(80)
  })

  it.skipIf(!existsSync(resolve('dist/index.html'))).each(pages)(
    'conserva los destinos y la jerarquía de las acciones en $file',
    ({ file, copy }) => {
      const document = new DOMParser().parseFromString(
        readFileSync(resolve(file), 'utf8'),
        'text/html',
      )
      const hero = document.querySelector('#hero')!
      const primary = hero.querySelector<HTMLAnchorElement>('#hero-cta-primary')!
      const secondary = hero.querySelector<HTMLAnchorElement>('#hero-cta-secondary')!

      expect(hero.querySelector('h1')?.textContent?.trim()).toBe(copy.headline)
      expect(hero.querySelector('.hero-subtitle')?.textContent?.trim()).toBe(copy.subtitle)
      expect(primary.getAttribute('href')).toContain('?ref=home-hero')
      expect(primary.classList.contains('bg-foreground')).toBe(true)
      expect(secondary.getAttribute('href')).toBe(branding.contact.calCom.bookingUrl)
      expect(secondary.getAttribute('data-cal-booking-placement')).toBe('home_hero')
      expect(secondary.classList.contains('border')).toBe(false)
      expect(secondary.classList.contains('min-h-11')).toBe(true)
      expect(hero.querySelector('#hero-window')).not.toBeNull()
    },
  )
})
