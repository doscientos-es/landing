import { ArrowRight, CircleAlert, Loader2, Lock } from 'lucide-react'

import { CalEmbed } from './contact/CalEmbed'
import { Field } from './contact/Field'
import { useContactForm } from './contact/useContactForm'

export default function ContactForm({ stayOnPage = false }: { stayOnPage?: boolean }) {
  const submitLabel = stayOnPage ? 'Continuar para elegir hora' : 'Enviar solicitud'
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
  } = useContactForm({ stayOnPage })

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
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
          <Field
            id="name"
            label="Nombre completo"
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            onFocus={handleFieldFocus}
            placeholder="Ej. Ana García…"
            autoComplete="name"
            enterKeyHint="next"
            error={fieldErrors.name}
            touched={touched.name}
          />

          <Field
            id="email"
            type="email"
            label="Email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            onFocus={handleFieldFocus}
            placeholder="nombre@empresa.es…"
            autoComplete="email"
            inputMode="email"
            enterKeyHint="next"
            error={fieldErrors.email}
            touched={touched.email}
          />
          <Field
            id="phone"
            type="tel"
            label="Teléfono"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            onFocus={handleFieldFocus}
            placeholder="600 000 000…"
            autoComplete="tel"
            inputMode="tel"
            enterKeyHint="next"
            error={fieldErrors.phone}
            touched={touched.phone}
          />

          <Field
            id="company"
            label="Empresa o sector"
            value={formData.company}
            onChange={handleChange}
            onBlur={handleBlur}
            onFocus={handleFieldFocus}
            placeholder="Ej. Logística…"
            autoComplete="organization"
            enterKeyHint="send"
            optional
          />
        </div>
        <div className="flex pt-2">
          <button
            type="submit"
            disabled={status === 'loading'}
            aria-busy={status === 'loading'}
            className="bg-primary text-primary-foreground focus-visible:outline-primary flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-center font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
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
          Usaremos tus datos para gestionar esta consulta.
        </p>
      </form>
    </div>
  )
}
