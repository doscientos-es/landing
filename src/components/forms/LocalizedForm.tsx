import { Mail, Phone, ArrowRight, CircleAlert, Loader2, Lock } from 'lucide-react'
import { useEffect, useState } from 'react'

import type form from '~/shared/i18n/es/form'
import type { Locale } from '~/shared/i18n/routes'

import { CalEmbed } from './contact/CalEmbed'
import { Field } from './contact/Field'
import { useContactForm } from './contact/useContactForm'
export default function LocalizedForm({
  stayOnPage = false,
  text: t,
  thanks,
  language,
}: {
  stayOnPage?: boolean
  text: typeof form
  thanks: string
  language: Locale['lead']
}) {
  const [channel, setChannel] = useState<'phone' | 'email'>('phone')
  useEffect(() => {
    try {
      if (!stayOnPage && window.sessionStorage.getItem('doscientos:contact-channel') === 'email')
        setChannel('email')
    } catch {
      /* Storage disabled */
    }
  }, [stayOnPage])
  const submitLabel = stayOnPage
    ? 'Continuar para elegir hora'
    : channel === 'phone'
      ? t.call
      : t.mail
  const {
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
  } = useContactForm({
    text: t,
    language,
    thanks,
    stayOnPage,
    channel: stayOnPage ? 'both' : channel,
  })

  if (status === 'success' && !stayOnPage) {
    return (
      <p role="status" className="p-4 text-center">
        {t.received}{' '}
        <a className="underline" href={thanks}>
          {t.confirm}
        </a>
      </p>
    )
  }

  if (status === 'success') {
    return (
      <CalEmbed
        name={formData.name}
        email={formData.email}
        phone={formData.phone}
        leadId={submittedLeadId}
        dedupeKey={dedupeKey}
      />
    )
  }

  return (
    <div className="relative w-full p-1">
      <form data-contact-form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Honeypot anti-spam — off-screen, no display:none para que los bots lo rellenen */}
        <input
          type="text"
          name="website"
          className="pointer-events-none absolute -top-[9999px] -left-[9999px] h-px w-px opacity-0"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="grid gap-4">
          {!stayOnPage && (
            <fieldset>
              <legend className="mb-2 text-sm font-medium">{t.channel}</legend>
              <div className="bg-muted/60 grid grid-cols-2 rounded-full p-1">
                {(['phone', 'email'] as const).map((method) => {
                  const Icon = method === 'phone' ? Phone : Mail
                  return (
                    <label key={method} className="relative cursor-pointer">
                      <input
                        type="radio"
                        name="channel"
                        className="peer sr-only"
                        value={method}
                        checked={channel === method}
                        onChange={() => {
                          setChannel(method)
                          try {
                            window.sessionStorage.setItem('doscientos:contact-channel', method)
                          } catch {
                            /* Storage disabled */
                          }
                        }}
                      />
                      <span className="text-muted-foreground peer-checked:text-foreground peer-focus-visible:outline-primary flex min-h-11 items-center justify-center gap-2 rounded-full text-sm font-medium peer-checked:bg-white peer-checked:shadow-sm peer-focus-visible:outline-2">
                        <Icon className="size-4" aria-hidden="true" />
                        {method === 'phone' ? t.phone : t.email}
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          )}
          <Field
            id="name"
            label={stayOnPage ? 'Nombre completo' : t.name}
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            onFocus={handleFieldFocus}
            placeholder={t.person}
            autoComplete="name"
            enterKeyHint="next"
            error={fieldErrors.name}
            touched={touched.name}
          />

          {(stayOnPage || channel === 'email') && (
            <Field
              id="email"
              type="email"
              label={t.email}
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              onFocus={handleFieldFocus}
              placeholder={t.emailExample}
              autoComplete="email"
              inputMode="email"
              enterKeyHint={stayOnPage ? 'next' : 'send'}
              error={fieldErrors.email}
              touched={touched.email}
            />
          )}
          {(stayOnPage || channel === 'phone') && (
            <Field
              id="phone"
              type="tel"
              label={t.telephone}
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              onFocus={handleFieldFocus}
              placeholder="600 000 000…"
              autoComplete="tel"
              inputMode="tel"
              enterKeyHint={stayOnPage ? 'next' : 'send'}
              error={fieldErrors.phone}
              touched={touched.phone}
            />
          )}

          {stayOnPage ? (
            <Field
              id="company"
              label={t.company}
              value={formData.company}
              onChange={handleChange}
              onBlur={handleBlur}
              onFocus={handleFieldFocus}
              placeholder={t.sector}
              autoComplete="organization"
              enterKeyHint="send"
              optional
            />
          ) : (
            <details className="group" open={!!(formData.message || formData.company) || undefined}>
              <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-medium [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="text-xl group-open:rotate-45">
                  +
                </span>{' '}
                {t.details} <span className="text-muted-foreground font-normal">(opcional)</span>
              </summary>
              <div className="space-y-4 pb-2">
                <Field
                  id="company"
                  label={t.company}
                  value={formData.company}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  onFocus={handleFieldFocus}
                  placeholder={t.sector}
                  autoComplete="organization"
                  enterKeyHint="send"
                  optional
                />
                <Field
                  id="message"
                  label={t.message}
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={handleFieldFocus}
                  onBlur={handleBlur}
                  placeholder={t.example}
                  autoComplete="off"
                  optional
                />
              </div>
            </details>
          )}
        </div>
        <div className="flex pt-2">
          <button
            type="submit"
            disabled={status === 'loading'}
            aria-busy={status === 'loading'}
            className="bg-foreground text-background focus-visible:outline-primary flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-center font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
          >
            {status === 'loading' ? (
              <Loader2 className="size-4 shrink-0 animate-spin" aria-hidden="true" />
            ) : (
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            )}
            {submitLabel}
            {status === 'loading' ? '…' : ''}
          </button>
        </div>
        {status === 'error' && (
          <p
            role="alert"
            className="bg-destructive-surface text-destructive-text flex items-start gap-2 rounded-lg px-3 py-2 text-sm"
          >
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{errorMessage}</span>
          </p>
        )}

        <p className="text-muted-foreground flex items-center justify-center gap-1.5 pt-1 text-xs">
          <Lock className="size-3" aria-hidden="true" />
          <span>
            {t.privacy}{' '}
            <a className="underline underline-offset-2" href="/privacy">
              {t.policy}
            </a>
          </span>
        </p>
      </form>
    </div>
  )
}
