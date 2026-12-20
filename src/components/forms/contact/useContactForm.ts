import { useEffect, useRef, useState } from 'react'

import { buildAttributionPayload, getMetaAttribution, trackEvent } from '~/shared/lib/attribution'
import { createRandomId } from '~/shared/lib/random-id'

import { type ContactValues, EMPTY_FORM, type FormStatus, STORAGE_KEY } from './types'

const LEADS_ENDPOINT =
  import.meta.env.PUBLIC_LEADS_ENDPOINT || 'https://app.doscientos.es/api/public/leads'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^\+?[\d\s().-]+$/
const DEDUPE_STORAGE_KEY = `${STORAGE_KEY}:dedupe-key`

import type form from '~/shared/i18n/es/form'
import type { Locale } from '~/shared/i18n/routes'
function validate(t: typeof form, name: string, value: string): string {
  value = value.trim()
  switch (name) {
    case 'name':
      if (!value.trim()) return t.missingName
      if (value.trim().length < 2) return t.short
      return ''
    case 'email':
      if (!value.trim()) return t.missingEmail
      if (!EMAIL_RE.test(value)) return t.invalid
      return ''
    case 'phone':
      if (!value.trim()) return t.missingPhone
      if (!PHONE_RE.test(value) || !/^\d{9,15}$/.test(value.replace(/\D/g, ''))) return t.digits
      return ''
    default:
      return ''
  }
}

export function confirmationUrl(thanks: string, trackingEnabled: boolean, paidGoogleVisit: boolean) {
  if (!trackingEnabled) return thanks
  return thanks + (paidGoogleVisit ? '?conversion=google_ads' : '?conversion=lead')
}

export function useContactForm({
  text: t,
  language,
  thanks,
  stayOnPage = false,
  channel = 'both',
}: {
  text: typeof form
  language: Locale['lead']
  thanks: string
  stayOnPage?: boolean
  channel?: 'both' | 'phone' | 'email'
}) {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null)
  const submitted = useRef(false)
  const lastField = useRef('')
  const pendingRequest = useRef(false)
  const focusedFields = useRef(new Set<string>())
  const [dedupeKey] = useState(() => {
    if (typeof window === 'undefined') return createRandomId()
    try {
      const existing = window.sessionStorage.getItem(DEDUPE_STORAGE_KEY)
      if (existing) return existing
      const next = createRandomId()
      window.sessionStorage.setItem(DEDUPE_STORAGE_KEY, next)
      return next
    } catch {
      return createRandomId()
    }
  })

  const [formData, setFormData] = useState<ContactValues>(() => {
    if (typeof window === 'undefined') return EMPTY_FORM
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY)
      if (!saved) return EMPTY_FORM
      const parsed = JSON.parse(saved) as Partial<ContactValues>
      return {
        ...EMPTY_FORM,
        name: parsed.name ?? '',
        email: parsed.email ?? '',
        phone: parsed.phone ?? '',
        company: parsed.company ?? '',
        message: parsed.message ?? '',
      }
    } catch {
      return EMPTY_FORM
    }
  })

  const contextParams = useRef({
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_term: '',
    utm_content: '',
    ref: '',
    subject: '',
    resource: '',
    coste: '',
    horas: '',
    page_path: '',
  })

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    contextParams.current = {
      utm_source: params.get('utm_source')?.slice(0, 200) || '',
      utm_medium: params.get('utm_medium')?.slice(0, 200) || '',
      utm_campaign: params.get('utm_campaign')?.slice(0, 200) || '',
      utm_term: params.get('utm_term')?.slice(0, 200) || '',
      utm_content: params.get('utm_content')?.slice(0, 200) || '',
      ref: params.get('ref')?.slice(0, 200) || '',
      subject: params.get('subject')?.slice(0, 300) || '',
      resource: params.get('resource')?.slice(0, 200) || '',
      coste: params.get('coste')?.slice(0, 80) || '',
      horas: params.get('horas')?.slice(0, 80) || '',
      page_path: window.location.pathname,
    }
  }, [])

  useEffect(() => {
    let reported = false
    const view = () => {
      if (reported || !window.__DOS_CONSENT?.analytics) return
      reported = true
      trackEvent('form_view', { conversionStep: 'contact_form' })
    }
    const leave = () => {
      if (!pendingRequest.current && focusedFields.current.size && !submitted.current) {
        trackEvent('form_exit', {
          conversionStep: 'contact_form',
          payload: { field: lastField.current },
        })
      }
    }
    view()
    window.addEventListener('doscientos:consent-updated', view)
    window.addEventListener('pagehide', leave)
    document.addEventListener('astro:before-swap', leave)
    return () => {
      window.removeEventListener('doscientos:consent-updated', view)
      window.removeEventListener('pagehide', leave)
      document.removeEventListener('astro:before-swap', leave)
    }
  }, [])

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(formData))
    } catch {
      // localStorage no disponible (modo privado / SSR)
    }
  }, [formData])

  const validateField = (name: string, value: string) => {
    const error = validate(t, name, value)
    setFieldErrors((prev) => {
      const next = { ...prev }
      if (error) next[name] = error
      else delete next[name]
      return next
    })
    return !error
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (touched[name]) validateField(name, value)
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    validateField(name, value)
  }

  const handleFieldFocus = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const field = e.currentTarget.name
    lastField.current = field
    if (!field || focusedFields.current.has(field)) return
    if (focusedFields.current.size === 0) {
      trackEvent('form_started', { conversionStep: 'contact_form' })
    }
    focusedFields.current.add(field)
    trackEvent('form_field_focus', {
      conversionStep: 'contact_form',
      payload: { field, channel },
    })
  }

  const trackValidationFailure = (field: string) => {
    trackEvent('form_validation_failed', {
      conversionStep: 'contact_form',
      payload: { field },
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (pendingRequest.current || status === 'success') return
    const honeypot = (e.currentTarget as HTMLFormElement).elements.namedItem('website')
    const website = honeypot instanceof HTMLInputElement ? honeypot.value : ''

    // Drop bot submissions before validating the human-facing fields.
    if (website) {
      console.warn('Honeypot triggered')
      setStatus('success')
      return
    }

    const fields =
      channel === 'both' ? (['name', 'email', 'phone'] as const) : (['name', channel] as const)
    const invalidFields = fields.filter((field) => !validateField(field, formData[field]))
    setTouched((prev) => ({ ...prev, name: true, email: true, phone: true }))
    if (invalidFields.length) {
      const firstInvalid = invalidFields[0]
      trackValidationFailure(firstInvalid)
      requestAnimationFrame(() => {
        ;(document.getElementById(firstInvalid) as HTMLInputElement | null)?.focus()
      })
      return
    }

    pendingRequest.current = true
    setStatus('loading')

    const hasLeadContext = Boolean(
      contextParams.current.subject ||
      contextParams.current.ref ||
      contextParams.current.coste ||
      contextParams.current.horas ||
      (contextParams.current.page_path && contextParams.current.page_path !== '/'),
    )
    const contextLines = [
      channel !== 'both' && (channel === 'phone' ? 'Prefiere llamada' : 'Prefiere email'),
      channel !== 'both' && formData.message.trim(),
      contextParams.current.subject && `Asunto: ${contextParams.current.subject}`,
      contextParams.current.ref && `Ref: ${contextParams.current.ref}`,
      hasLeadContext &&
        contextParams.current.page_path &&
        `Pagina: ${contextParams.current.page_path}`,
      contextParams.current.coste && `Coste calculado: ${contextParams.current.coste}`,
      contextParams.current.horas && `Horas calculadas: ${contextParams.current.horas}`,
    ].filter(Boolean)

    trackEvent('form_submit_attempted', { conversionStep: 'contact_form', payload: { channel } })

    const attribution = buildAttributionPayload()
    const analyticsConsent = window.__DOS_CONSENT?.analytics === true
    const permittedAttribution = analyticsConsent ? attribution : null
    const firstTouch = {
      utm_source: attribution.first_utm_source,
      utm_medium: attribution.first_utm_medium,
      utm_campaign: attribution.first_utm_campaign,
      utm_term: attribution.first_utm_term,
      utm_content: attribution.first_utm_content,
      gclid: attribution.first_gclid,
    }
    const metaAttribution = getMetaAttribution()
    const body = {
      ...attribution,
      ...metaAttribution,
      language,
      name: formData.name.trim(),
      email: channel === 'phone' ? '' : formData.email.trim(),
      phone: channel === 'email' ? '' : formData.phone.trim(),
      company: formData.company.trim(),
      message: contextLines.length
        ? `Lead desde formulario de contacto\n${contextLines.join('\n')}`
        : 'Lead desde formulario de contacto',
      dedupeKey,
      website, // honeypot — debe quedar vacío
      utm_source: permittedAttribution?.last_utm_source || firstTouch.utm_source,
      utm_medium: permittedAttribution?.last_utm_medium || firstTouch.utm_medium,
      utm_campaign: permittedAttribution?.last_utm_campaign || firstTouch.utm_campaign,
      utm_term: permittedAttribution?.last_utm_term || firstTouch.utm_term,
      utm_content: permittedAttribution?.last_utm_content || firstTouch.utm_content,
      gclid: analyticsConsent ? firstTouch.gclid : '',
      referrer: attribution.last_referrer,
      landing_path: contextParams.current.page_path,
      landing_ref: contextParams.current.ref,
      landing_subject: contextParams.current.subject,
      resource: contextParams.current.resource,
      calculator_cost: contextParams.current.coste,
      calculator_hours: contextParams.current.horas,
    }

    try {
      const response = await fetch(LEADS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(18000),
      })

      if (!response.ok) {
        trackEvent('form_submit_failed', {
          conversionStep: 'contact_form',
          payload: { channel, reason: String(response.status) },
        })
        setStatus('error')
        setErrorMessage((t.errors as Record<number, string>)[response.status] ?? t.fallback)
        return
      }

      const payload =
        typeof response.json === 'function'
          ? ((await response.json().catch(() => null)) as {
              leadId?: string
            } | null)
          : null

      setStatus('success')
      submitted.current = true
      setSubmittedLeadId(payload?.leadId ?? null)
      try {
        window.sessionStorage.removeItem(STORAGE_KEY)
        window.sessionStorage.removeItem('doscientos:contact-channel')
        window.sessionStorage.removeItem(DEDUPE_STORAGE_KEY)
      } catch {
        // localStorage no disponible
      }
      if (analyticsConsent && 'gtag' in window) {
        // @ts-ignore
        window.gtag('event', 'generate_lead', {
          event_category: 'contact',
          event_label: 'contact_form_multistep',
          page_path: contextParams.current.page_path,
          lead_ref: contextParams.current.ref,
          lead_subject: contextParams.current.subject,
          event_id: attribution.event_id,
          conversion_step: attribution.conversion_step,
        })
      }
      if (analyticsConsent && metaAttribution.marketing_consent) {
        window.dataLayer = window.dataLayer || []
        window.dataLayer.push({
          event: 'generate_lead',
          conversion_step: 'contact_form',
          lead_id: payload?.leadId ?? undefined,
          event_id: attribution.event_id,
        })
      }

      if (metaAttribution.marketing_consent && 'fbq' in window) {
        // @ts-ignore
        window.fbq(
          'track',
          'Lead',
          {
            content_name: 'contact_form_multistep',
            status: 'success',
          },
          { eventID: attribution.event_id },
        )
      }

      // Funnel visitors continue to the embedded calendar without leaving the page.
      if (stayOnPage) return

      // Other confirmed leads see the same thank-you page. The query parameter
      // lets GTM count only Google Ads conversions, while other sources still
      // get a proper confirmation without entering that conversion goal.
      const paidGoogleVisit = Boolean(
        attribution.first_gclid ||
        attribution.last_gclid ||
        ((attribution.first_utm_source || attribution.last_utm_source).toLowerCase() === 'google' &&
          ['cpc', 'ppc', 'paid', 'paidsearch'].includes(
            (attribution.first_utm_medium || attribution.last_utm_medium).toLowerCase(),
          )),
      )
      const conversionTrackingEnabled = analyticsConsent && metaAttribution.marketing_consent
      window.location.assign(confirmationUrl(thanks, conversionTrackingEnabled, paidGoogleVisit))
    } catch (err) {
      trackEvent('form_submit_failed', {
        conversionStep: 'contact_form',
        payload: { channel, reason: 'network' },
      })
      setStatus('error')
      setErrorMessage(t.network)
      console.error('Error completo:', err)
    } finally {
      pendingRequest.current = false
    }
  }

  return {
    status,
    errorMessage,
    fieldErrors,
    touched,
    formData,
    submittedLeadId,
    dedupeKey,
    handleChange,
    handleBlur,
    handleFieldFocus,
    handleSubmit,
  }
}
