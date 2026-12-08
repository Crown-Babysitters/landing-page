import type { ComponentProps, ReactNode } from 'react'
import { a11y } from './a11y'

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={`${id}-err`} role="alert" className="mt-1.5 text-[13px] font-medium text-rose-deep">
      {message}
    </p>
  )
}

type FieldProps = { id: string; label: ReactNode; error?: string; hint?: ReactNode; children: ReactNode; className?: string }

export function Field({ id, label, error, hint, children, className = '' }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-xs leading-normal text-plum-muted">{hint}</p>}
      <FieldError id={id} message={error} />
    </div>
  )
}

export function TextInput({ id, error, ...props }: ComponentProps<'input'> & { id: string; error?: string }) {
  return <input id={id} className="field-input" {...a11y(id, error)} {...props} />
}

export function TextArea({ id, error, ...props }: ComponentProps<'textarea'> & { id: string; error?: string }) {
  return <textarea id={id} className="field-input min-h-[100px] resize-y leading-normal" {...a11y(id, error)} {...props} />
}

export function Select({
  id,
  error,
  placeholder,
  options,
  ...props
}: ComponentProps<'select'> & {
  id: string
  error?: string
  placeholder: string
  options: { value: string; label: string }[] | string[]
}) {
  return (
    <select id={id} className="field-input" {...a11y(id, error)} {...props}>
      <option value="">{placeholder}</option>
      {options.map((o) => {
        const opt = typeof o === 'string' ? { value: o, label: o } : o
        return (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        )
      })}
    </select>
  )
}

export function Consent({ id, error, children, ...props }: ComponentProps<'input'> & { id: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-2.5 text-[13.5px] leading-[1.55] text-plum-muted">
        <input id={id} type="checkbox" className="mt-[3px] size-4 shrink-0 accent-plum" {...a11y(id, error)} {...props} />
        <span>{children}</span>
      </label>
      <FieldError id={id} message={error} />
    </div>
  )
}

export function SubHead({ title, optional, children }: { title: string; optional?: boolean; children?: ReactNode }) {
  return (
    <div className="mt-4 border-t border-[var(--border)] pt-6">
      <h3 className="text-xl">
        {title} {optional && <span className="font-body text-sm font-normal text-plum-muted">(opcional)</span>}
      </h3>
      {children && <p className="mt-1.5 text-[13.5px] text-plum-muted">{children}</p>}
    </div>
  )
}
