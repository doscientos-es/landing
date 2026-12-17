import { CircleAlert } from 'lucide-react'

import type { FieldId } from './types'

export type FieldProps = {
  id: FieldId
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void
  autoComplete: string
  type?: string
  placeholder?: string
  error?: string
  touched?: boolean
  optional?: boolean
  autoFocus?: boolean
  inputMode?: React.InputHTMLAttributes<HTMLInputElement>['inputMode']
  enterKeyHint?: React.InputHTMLAttributes<HTMLInputElement>['enterKeyHint']
}

export function Field({
  id,
  label,
  value,
  onChange,
  onBlur,
  onFocus,
  onKeyDown,
  autoComplete,
  type = 'text',
  placeholder,
  error,
  touched,
  optional,
  autoFocus,
  inputMode,
  enterKeyHint,
}: FieldProps) {
  const hasError = Boolean(touched && error)
  const isEmail = type === 'email'

  return (
    <div className="group space-y-1.5">
      <label
        htmlFor={id}
        className="text-muted-foreground group-has-[:focus-visible]:text-primary flex items-center justify-between text-sm font-medium transition-colors"
      >
        <span>{label}</span>
        {optional && <span className="text-muted-foreground text-xs font-normal">Opcional</span>}
      </label>
      <div className="relative">
        <input
          type={type}
          id={id}
          name={id}
          maxLength={{ name: 160, phone: 40, company: 160, email: 254, message: 600 }[id]}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          onFocus={onFocus}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          enterKeyHint={enterKeyHint}
          // biome-ignore lint/a11y/noAutofocus: enfoque intencional al cambiar de paso
          autoFocus={autoFocus}
          autoCapitalize={isEmail ? 'off' : undefined}
          autoCorrect={isEmail ? 'off' : undefined}
          spellCheck={isEmail ? false : undefined}
          aria-required={!optional}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : undefined}
          className={`text-foreground placeholder:text-muted-foreground/80 h-13 w-full scroll-mt-24 rounded-xl border bg-white px-4 text-base transition-colors ${
            hasError ? 'border-destructive-text' : 'border-muted-foreground/30 focus:border-primary'
          }`}
        />
      </div>
      {hasError && (
        <p
          id={`${id}-error`}
          aria-live="polite"
          className="text-destructive-text flex items-start gap-1.5 text-sm"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}
