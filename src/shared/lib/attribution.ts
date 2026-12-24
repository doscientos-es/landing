import { branding } from '~/config/branding'

import { route, routePath } from '../i18n/routes'
import { createRandomId } from './random-id'

const CAMPAIGN_KEY = 'doscientos:session-campaign'
const FIRST_TOUCH_KEY = 'doscientos:first-touch'
const EVENT_ID_KEY = 'doscientos:event-id'
const VISITOR_ID_KEY = 'doscientos:visitor-id'
const INTERNAL_TRAFFIC_KEY = 'doscientos:internal-traffic'

const TRACKING_ENDPOINT = import.meta.env.PUBLIC_TRACKING_ENDPOINT || 'https://app.doscientos.es'

type Touch = {
  landing_path: string
  referrer: string
  utm_source: string
  utm_medium: string
  utm_campaign: string
  utm_term: string
  utm_content: string
  gclid: string
  fbclid: string
  captured_at: string
}

export type AttributionPayload = {
  event_id: string
  visitor_id: string
  conversion_step: string
  first_landing_path: string
  first_referrer: string
  first_utm_source: string
  first_utm_medium: string
  first_utm_campaign: string
  first_utm_term: string
  first_utm_content: string
  last_landing_path: string
  last_referrer: string
  last_utm_source: string
  last_utm_medium: string
  last_utm_campaign: string
  last_utm_term: string
  last_utm_content: string
  first_gclid: string
  last_gclid: string
  internal_traffic: boolean
}

function params(): URLSearchParams {
  return typeof window === 'undefined'
    ? new URLSearchParams()
    : new URLSearchParams(window.location.search)
}

function isChatGptReferrer(referrer: string): boolean {
  if (!referrer) return false
  try {
    const hostname = new URL(referrer).hostname.toLowerCase()
    return (
      hostname === 'chatgpt.com' ||
      hostname.endsWith('.chatgpt.com') ||
      hostname === 'chat.openai.com'
    )
  } catch {
    return false
  }
}

function hasAnalyticsConsent(): boolean {
  return (
    typeof window !== 'undefined' &&
    (window as unknown as { __DOS_CONSENT?: { analytics?: boolean } | null }).__DOS_CONSENT
      ?.analytics === true
  )
}

function hasMarketingConsent(): boolean {
  return (
    typeof window !== 'undefined' &&
    (window as unknown as { __DOS_CONSENT?: { marketing?: boolean } | null }).__DOS_CONSENT
      ?.marketing === true
  )
}

/**
 * A session-scoped opt-out for the team’s manual landing tests. It is activated
 * explicitly with `?internal_traffic=1` and reset with `?internal_traffic=0`.
 * This avoids relying on fragile office IP lists while leaving real visitors
 * unaffected.
 */
export function isInternalTraffic(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const internalTraffic = params().get('internal_traffic')
    if (internalTraffic === '1' || internalTraffic === 'true') {
      window.sessionStorage.setItem(INTERNAL_TRAFFIC_KEY, '1')
    } else if (internalTraffic === '0' || internalTraffic === 'false') {
      window.sessionStorage.removeItem(INTERNAL_TRAFFIC_KEY)
    }
    return window.sessionStorage.getItem(INTERNAL_TRAFFIC_KEY) === '1'
  } catch {
    return false
  }
}

function referral(raw: string) {
  try {
    const url = new URL(raw)
    if (!['https:', 'http:'].includes(url.protocol)) return ''
    return (url.origin + (url.origin === window.location.origin ? url.pathname : '/')).slice(0, 500)
  } catch {
    return ''
  }
}

// Keep the campaign through internal navigation. Only store approved campaign
// fields, never search strings, fragments, form text or advertising identifiers.
function sessionCampaign(touch: Touch): Touch {
  if (!hasAnalyticsConsent()) return touch
  const { utm_source, utm_medium, utm_campaign, utm_content, utm_term } = touch
  try {
    if (
      utm_source ||
      utm_medium ||
      utm_campaign ||
      utm_content ||
      utm_term ||
      touch.gclid ||
      touch.fbclid
    ) {
      window.sessionStorage.setItem(
        CAMPAIGN_KEY,
        JSON.stringify({ utm_source, utm_medium, utm_campaign, utm_content, utm_term }),
      )
    } else if (touch.referrer && new URL(touch.referrer).origin !== window.location.origin) {
      window.sessionStorage.removeItem(CAMPAIGN_KEY)
    } else {
      const cached = JSON.parse(window.sessionStorage.getItem(CAMPAIGN_KEY) || '{}')
      for (const field of [
        'utm_source',
        'utm_medium',
        'utm_campaign',
        'utm_content',
        'utm_term',
      ] as const) {
        if (typeof cached[field] === 'string') touch[field] = cached[field].slice(0, 200)
      }
    }
  } catch {
    /* Storage can be blocked. */
  }
  return touch
}
let previousPage = ''
function currentTouch(): Touch {
  const p = params()
  const referrer =
    typeof document === 'undefined' ? '' : referral(previousPage || document.referrer)
  const chatGptReferral = !p.get('utm_source') && isChatGptReferrer(referrer)
  return {
    landing_path: typeof window === 'undefined' ? '' : window.location.pathname,
    referrer,
    utm_source: p.get('utm_source')?.slice(0, 200) || (chatGptReferral ? 'chatgpt' : ''),
    utm_medium: p.get('utm_medium')?.slice(0, 200) || (chatGptReferral ? 'referral' : ''),
    utm_campaign: p.get('utm_campaign')?.slice(0, 200) || '',
    utm_term: p.get('utm_term')?.slice(0, 200) || '',
    utm_content: p.get('utm_content')?.slice(0, 200) || '',
    gclid: p.get('gclid')?.slice(0, 200) || '',
    fbclid: p.get('fbclid')?.slice(0, 200) || '',
    captured_at: new Date().toISOString(),
  }
}

function readFirstTouch(current: Touch): Touch {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return current
  try {
    const stored = window.localStorage.getItem(FIRST_TOUCH_KEY)
    const touch = stored ? { ...current, ...JSON.parse(stored) } : current
    if (hasMarketingConsent()) {
      if (!stored) window.localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(touch))
      return touch
    }

    // Ad click identifiers are marketing data, not general analytics. Do not
    // retain identifiers captured by an older consent implementation either.
    const analyticsOnlyTouch = { ...touch, gclid: '', fbclid: '' }
    if (!stored || touch.gclid || touch.fbclid || current.gclid || current.fbclid) {
      window.localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(analyticsOnlyTouch))
    }
    return analyticsOnlyTouch
  } catch {
    return hasMarketingConsent() ? current : { ...current, gclid: '', fbclid: '' }
  }
}

export function getOrCreateEventId(): string {
  if (typeof window === 'undefined') return createRandomId()
  try {
    const existing = window.sessionStorage.getItem(EVENT_ID_KEY)
    if (existing) return existing
    const next = createRandomId()
    window.sessionStorage.setItem(EVENT_ID_KEY, next)
    return next
  } catch {
    return createRandomId()
  }
}

export function getOrCreateVisitorId(): string {
  if (typeof window === 'undefined') return createRandomId()
  try {
    const existing = window.localStorage.getItem(VISITOR_ID_KEY)
    if (existing) return existing
    const next = createRandomId()
    window.localStorage.setItem(VISITOR_ID_KEY, next)
    return next
  } catch {
    return createRandomId()
  }
}

export function inferConversionStep(): string {
  const p = params()
  const explicit = p.get('conversion_step')
  if (explicit) return explicit

  const ref = p.get('ref') || ''
  const path = typeof window === 'undefined' ? '' : window.location.pathname
  if (ref.includes('calculadora')) return 'calculator'
  if (ref.startsWith('blog-')) return 'blog_cta'
  if (ref.startsWith('recurso-')) return 'resource_cta'
  if (ref.includes('pack') || path.startsWith('/packs')) return 'pack_cta'
  if (routePath(path).page === 'contact') return 'contact_form'
  if (path.startsWith('/blog')) return 'blog_cta'
  if (path.startsWith('/recursos')) return 'resource_cta'
  if (
    path.startsWith('/diagnostico') ||
    (typeof document !== 'undefined' && document.body?.dataset.page === 'diagnostic')
  )
    return 'diagnostic_form'
  return 'landing_form'
}

export function buildAttributionPayload(
  conversionStep = inferConversionStep(),
): AttributionPayload {
  const consented = hasAnalyticsConsent()
  const last = consented ? sessionCampaign(currentTouch()) : emptyTouch()
  const first = consented ? readFirstTouch(last) : last
  return {
    event_id: consented ? getOrCreateEventId() : '',
    visitor_id: consented ? getOrCreateVisitorId() : '',
    conversion_step: consented ? conversionStep : '',
    first_landing_path: first.landing_path,
    first_referrer: first.referrer ? referral(first.referrer) : '',
    first_utm_source: first.utm_source,
    first_utm_medium: first.utm_medium,
    first_utm_campaign: first.utm_campaign,
    first_utm_term: first.utm_term,
    first_utm_content: first.utm_content,
    last_landing_path: last.landing_path,
    last_referrer: last.referrer,
    last_utm_source: last.utm_source,
    last_utm_medium: last.utm_medium,
    last_utm_campaign: last.utm_campaign,
    last_utm_term: last.utm_term,
    last_utm_content: last.utm_content,
    first_gclid: hasMarketingConsent() ? first.gclid : '',
    last_gclid: hasMarketingConsent() ? last.gclid : '',
    internal_traffic: consented && isInternalTraffic(),
  }
}

function emptyTouch(): Touch {
  return {
    landing_path: '',
    referrer: '',
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_term: '',
    utm_content: '',
    gclid: '',
    fbclid: '',
    captured_at: '',
  }
}

/** Adds the current visitor context to a Cal.com booking URL for its signed webhook. */
export function buildAttributedCalendarBookingUrl(
  baseUrl: string,
  attribution: AttributionPayload,
  landingRef = '',
): string | null {
  try {
    const url = new URL(baseUrl)
    const metadata: Record<string, string> = {
      eventId: attribution.event_id,
      visitorId: attribution.visitor_id,
      conversionStep: attribution.conversion_step,
      landingPath: attribution.last_landing_path,
      referrer: attribution.last_referrer,
      firstLandingPath: attribution.first_landing_path,
      firstReferrer: attribution.first_referrer,
      firstUtmSource: attribution.first_utm_source,
      firstUtmMedium: attribution.first_utm_medium,
      firstUtmCampaign: attribution.first_utm_campaign,
      firstUtmTerm: attribution.first_utm_term,
      firstUtmContent: attribution.first_utm_content,
      lastUtmSource: attribution.last_utm_source,
      lastUtmMedium: attribution.last_utm_medium,
      lastUtmCampaign: attribution.last_utm_campaign,
      lastUtmTerm: attribution.last_utm_term,
      lastUtmContent: attribution.last_utm_content,
    }
    if (landingRef) metadata.landingRef = landingRef
    for (const [key, value] of Object.entries(metadata)) {
      if (value) url.searchParams.set(`metadata[${key}]`, value)
    }
    return url.toString()
  } catch {
    return null
  }
}

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null
  const prefix = `${encodeURIComponent(name)}=`
  return (
    document.cookie
      .split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith(prefix))
      ?.slice(prefix.length) ?? null
  )
}

/**
 * Meta click/cookie identifiers are only collected after explicit marketing
 * consent. They improve CAPI match quality but are never required to create a
 * lead or to use the form.
 */
export function getMetaAttribution(): {
  marketing_consent: boolean
  meta_fbc: string | null
  meta_fbp: string | null
  meta_fbclid: string | null
} {
  const consent = hasMarketingConsent()
  if (!consent) {
    return { marketing_consent: false, meta_fbc: null, meta_fbp: null, meta_fbclid: null }
  }

  const first = readFirstTouch(currentTouch())
  return {
    marketing_consent: true,
    meta_fbc: readCookie('_fbc'),
    meta_fbp: readCookie('_fbp'),
    meta_fbclid: first.fbclid || null,
  }
}

export function buildTrackedWhatsappUrl({
  phone,
  text,
  conversionStep = 'whatsapp_click',
  landingRef = '',
}: {
  phone: string
  text: string
  conversionStep?: string
  landingRef?: string
}): string {
  const url = new URL('/api/public/whatsapp-click', TRACKING_ENDPOINT)
  url.searchParams.set('phone', phone)
  url.searchParams.set('text', text)
  url.searchParams.set('conversion_step', conversionStep)
  if (landingRef) url.searchParams.set('landing_ref', landingRef)
  return url.toString()
}

export function buildDirectWhatsappUrl(trackingHref: string): string | null {
  try {
    const url = new URL(trackingHref)
    if (!url.pathname.endsWith('/api/public/whatsapp-click')) return null
    const phone = (url.searchParams.get('phone') || '').replace(/\D/g, '')
    const target = new URL(`https://wa.me/${phone || branding.contact.whatsapp.number}`)
    const text = url.searchParams.get('text')
    if (text) target.searchParams.set('text', text)
    return target.toString()
  } catch {
    return null
  }
}

/**
 * Client-only attribution bootstrap. Deliberately minimal: no global click
 * hijacking, y el único tráfico de red que genera sale por `sendBeacon`
 * (ver trackEvent). Hace las dos cosas de las que depende ventas:
 *
 * 1. Capture first-touch (referrer/UTMs) only after analytics consent, so the
 *    eventual lead submission can report attribution when permitted.
 * 2. Stamp consented visitor/event IDs onto WhatsApp CTAs; without consent the
 *    link goes directly to WhatsApp and no click event is stored.
 */
export function hydrateWhatsappLinks(): void {
  if (typeof document === 'undefined') return
  if (isInternalTraffic()) return
  const consented = hasAnalyticsConsent()
  const touch = currentTouch()

  const links = document.querySelectorAll<HTMLAnchorElement>(
    'a[data-attribution-tracking-href], a[href*="/api/public/whatsapp-click"]',
  )
  for (const link of links) {
    try {
      const url = new URL(link.dataset.attributionTrackingHref || link.href)
      if (!url.pathname.endsWith('/api/public/whatsapp-click')) continue
      link.dataset.attributionTrackingHref ||= url.toString()
      if (!consented) {
        const directUrl = buildDirectWhatsappUrl(url.toString())
        if (directUrl) link.href = directUrl
        continue
      }
      readFirstTouch(touch)
      const eventId = getOrCreateEventId()
      const visitorId = getOrCreateVisitorId()
      url.searchParams.set('event_id', eventId)
      url.searchParams.set('visitor_id', visitorId)
      url.searchParams.set('analytics_consent', 'true')
      url.searchParams.set('landing_path', touch.landing_path)
      if (touch.referrer) url.searchParams.set('referrer', touch.referrer)
      for (const key of [
        'utm_source',
        'utm_medium',
        'utm_campaign',
        'utm_term',
        'utm_content',
      ] as const) {
        if (touch[key]) url.searchParams.set(key, touch[key])
      }
      link.href = url.toString()
    } catch {
      // Leave the original href untouched if URL parsing fails.
    }
  }
}

/**
 * Stamps direct Cal.com CTAs with the same context the embedded calendar sends.
 * The booking webhook can then link the click, booking and resulting lead.
 */
export function hydrateCalendarBookingLinks(): void {
  if (typeof document === 'undefined' || isInternalTraffic()) return
  const consented = hasAnalyticsConsent()
  const attribution = consented ? buildAttributionPayload('calendar_booking') : null
  const links = document.querySelectorAll<HTMLAnchorElement>('a[data-cal-booking]')

  for (const link of links) {
    const originalUrl = link.dataset.attributionOriginalHref || link.href
    link.dataset.attributionOriginalHref ||= originalUrl
    if (!consented || !attribution) {
      link.href = originalUrl
      if (link.dataset.calBookingTracked === 'true') continue
      link.dataset.calBookingTracked = 'true'
      link.addEventListener('click', () => {
        trackEvent('calendar_booking_clicked', {
          conversionStep: 'calendar_booking',
          payload: { placement: link.dataset.calBookingPlacement ?? 'calendar_booking' },
        })
      })
      continue
    }
    const attributedUrl = buildAttributedCalendarBookingUrl(
      originalUrl,
      attribution,
      link.dataset.calBookingRef ?? '',
    )
    if (attributedUrl) link.href = attributedUrl

    if (link.dataset.calBookingTracked === 'true') continue
    link.dataset.calBookingTracked = 'true'
    link.addEventListener('click', () => {
      trackEvent('calendar_booking_clicked', {
        conversionStep: 'calendar_booking',
        payload: { placement: link.dataset.calBookingPlacement ?? 'calendar_booking' },
      })
    })
  }
}

/**
 * URL de reproducción de la sesión en Microsoft Clarity, si Clarity está
 * cargado (solo con consentimiento analítico). Se resuelve de forma asíncrona
 * y se cachea en memoria: los eventos que se envíen después la adjuntan para
 * que el backoffice pueda enlazar directamente a la grabación del visitante.
 */
let clarityPlaybackUrl: string | null = null

type ClarityMetadata = {
  projectId?: string
  userId?: string
  sessionId?: string
}
type ClarityFn = (
  command: string,
  callback: (metadata: ClarityMetadata) => void,
  sync: boolean,
) => void

export function captureClarityPlayback(): void {
  if (typeof window === 'undefined' || clarityPlaybackUrl) return
  const clarity = (window as unknown as { clarity?: ClarityFn }).clarity
  if (typeof clarity !== 'function') return
  try {
    // El tercer argumento pide a Clarity que espere a tener la sesión lista en
    // lugar de descartar la llamada si todavía se está inicializando.
    clarity(
      'metadata',
      (metadata) => {
        if (!metadata?.projectId || !metadata.userId || !metadata.sessionId) return
        clarityPlaybackUrl = `https://clarity.microsoft.com/player/${metadata.projectId}/${metadata.userId}/${metadata.sessionId}`
      },
      true,
    )
  } catch {
    // Clarity bloqueado o versión sin la API "metadata": seguimos sin enlace.
  }
}

const TRACK_DEDUPE_MS = 200
const lastSentAt = new Map<string, number>()

/**
 * Envía un evento intermedio (page_view, calculator_used, …) al backoffice
 * únicamente tras el consentimiento analítico, sin bloquear nada: `sendBeacon`
 * deja la petición en manos del navegador (fuera
 * del hilo principal y sobreviviendo a la navegación) y solo si no está
 * disponible cae a `fetch` con `keepalive`. Nunca lanza ni espera respuesta.
 *
 * Los eventos idénticos disparados con menos de 200 ms de diferencia se
 * descartan: evita duplicados cuando un mismo handler se registra dos veces
 * (DOMContentLoaded + astro:page-load) o cuando el usuario teclea rápido.
 */
export function trackEvent(
  eventName: string,
  options: { conversionStep?: string; payload?: Record<string, unknown> } = {},
): void {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return
  if (isInternalTraffic()) return

  const dedupeKey = [
    window.location.pathname,
    eventName,
    options.conversionStep,
    options.payload?.field,
    options.payload?.target,
  ].join(':')
  const now = Date.now()
  if (now - (lastSentAt.get(dedupeKey) ?? 0) < TRACK_DEDUPE_MS) return
  lastSentAt.set(dedupeKey, now)

  const touch = currentTouch()
  const body = JSON.stringify({
    event_id: getOrCreateEventId(),
    visitor_id: getOrCreateVisitorId(),
    event_name: eventName,
    conversion_step: options.conversionStep ?? inferConversionStep(),
    landing_path: touch.landing_path,
    landing_ref: params().get('ref')?.slice(0, 200) || null,
    referrer: touch.referrer || null,
    utm_source: touch.utm_source || null,
    utm_medium: touch.utm_medium || null,
    utm_campaign: touch.utm_campaign || null,
    utm_term: touch.utm_term || null,
    utm_content: touch.utm_content || null,
    payload: {
      ...options.payload,
      ...(clarityPlaybackUrl ? { clarity_url: clarityPlaybackUrl } : {}),
    },
  })

  let endpoint: string
  try {
    endpoint = new URL('/api/public/track-event', TRACKING_ENDPOINT).toString()
  } catch {
    return
  }
  // text/plain a propósito: es un content-type de la lista segura de CORS, así
  // que el navegador manda la petición directa, sin preflight OPTIONS. El
  // endpoint parsea el cuerpo como JSON igualmente.
  const contentType = 'text/plain;charset=UTF-8'
  try {
    if (navigator.sendBeacon?.(endpoint, new Blob([body], { type: contentType }))) {
      return
    }
  } catch {
    // sendBeacon puede fallar por tamaño o política: probamos con fetch.
  }
  void Promise.resolve(
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': contentType },
      body,
      keepalive: true,
    }),
  ).catch(() => {
    // El tracking nunca debe romper la navegación.
  })
}

let visitedPath: string | undefined
let stopObserving: (() => void) | undefined

export function trackPageView(): void {
  if (!hasAnalyticsConsent() || isInternalTraffic()) return
  const path = window.location.pathname
  if (visitedPath === path) return
  visitedPath = path
  buildAttributionPayload()
  trackEvent('page_view', {
    payload: { device: window.matchMedia?.('(max-width:767px)').matches ? 'mobile' : 'desktop' },
  })
}

function observeJourney() {
  stopObserving?.()
  if (!hasAnalyticsConsent() || isInternalTraffic()) return
  const controller = new AbortController()
  const { signal } = controller
  document.addEventListener(
    'click',
    (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null
      if (
        !(link instanceof HTMLAnchorElement) ||
        link.hasAttribute('data-cal-booking') ||
        link.hasAttribute('data-language-option') ||
        event.defaultPrevented
      )
        return
      if (link.origin !== window.location.origin) return
      const { page, projectId } = route(new URL(link.href))
      const isCommercialPage = projectId || (page && page !== 'home' && page !== 'thanks')
      if (
        !isCommercialPage &&
        !/^\/(contact|diagnostico|projects|automatizacion-procesos|open-source|recursos|sobre-nosotros|packs)(\/|$)/.test(
          link.pathname,
        )
      )
        return
      const placement = link.closest('.site-nav,#mobile-menu')
        ? 'menu'
        : link.closest('#hero')
          ? 'hero'
          : link.closest('main')
            ? 'content'
            : 'footer'
      trackEvent('cta_click', { payload: { target: link.pathname.slice(0, 180), placement } })
    },
    { signal, capture: true },
  )
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          observer.unobserve(entry.target)
          trackEvent('section_view', { payload: { target: entry.target.id } })
        }
      },
      { rootMargin: '-72px 0px -15% 0px' },
    )
    document
      .querySelectorAll('main :is(#cases,#services,#method,#open-source,#faq,#precio,#procesos)')
      .forEach((section) => observer.observe(section))
    signal.addEventListener('abort', () => observer.disconnect())
  }
  stopObserving = () => controller.abort()
}

export function initAttribution(): void {
  hydrateWhatsappLinks()
  hydrateCalendarBookingLinks()
  captureClarityPlayback()
  trackPageView()
  observeJourney()
  if (typeof window !== 'undefined' && !window.__DOS_ATTRIBUTION_CONSENT_LISTENER) {
    window.__DOS_ATTRIBUTION_CONSENT_LISTENER = true
    document.addEventListener('astro:before-swap', () => {
      previousPage = hasAnalyticsConsent() ? window.location.href.split(/[?#]/)[0] : ''
      visitedPath = undefined
      stopObserving?.()
    })
    window.addEventListener('doscientos:consent-updated', () => {
      if (!hasAnalyticsConsent()) {
        visitedPath = undefined
        clarityPlaybackUrl = null
        previousPage = ''
        try {
          window.sessionStorage.removeItem(CAMPAIGN_KEY)
        } catch {
          /* Private mode */
        }
      }
      initAttribution()
    })
  }
}
