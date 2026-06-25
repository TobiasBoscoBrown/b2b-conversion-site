import { useState, type FormEvent } from 'react'

type Fields = { name: string; email: string; company: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Common free/personal domains — a B2B form should nudge toward work email.
const freeDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'aol.com']

export function DemoForm() {
  const [fields, setFields] = useState<Fields>({ name: '', email: '', company: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  function validate(f: Fields): Errors {
    const e: Errors = {}
    if (!f.name.trim()) e.name = 'Please enter your name.'
    if (!f.email.trim()) {
      e.email = 'Work email is required.'
    } else if (!emailRe.test(f.email.trim())) {
      e.email = 'Enter a valid email address.'
    } else if (freeDomains.includes(f.email.trim().split('@')[1]?.toLowerCase())) {
      e.email = 'Please use your work email.'
    }
    if (!f.company.trim()) e.company = 'Company name is required.'
    return e
  }

  function update<K extends keyof Fields>(key: K, value: string) {
    setFields((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length === 0) setSubmitted(true)
  }

  if (submitted) {
    return (
      <div
        className="flex flex-col items-center justify-center rounded-2xl bg-white p-10 text-center shadow-card ring-1 ring-navy-900/5"
        role="status"
        aria-live="polite"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="mt-5 font-display text-2xl font-700 text-navy-900">You're all set, {fields.name.split(' ')[0]}.</h3>
        <p className="mt-2 max-w-sm text-slate-500">
          Thanks for your interest in Northwind. A revenue specialist will reach out to{' '}
          <span className="font-600 text-navy-900">{fields.email}</span> within one business day to schedule your demo.
        </p>
        <button
          onClick={() => {
            setSubmitted(false)
            setFields({ name: '', email: '', company: '', message: '' })
          }}
          className="mt-6 text-sm font-600 text-indigo-accent hover:underline"
        >
          Submit another request
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl bg-white p-6 shadow-card ring-1 ring-navy-900/5 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" id="name" error={errors.name}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Jordan Rivera"
            className={inputCls(!!errors.name)}
            aria-invalid={!!errors.name}
          />
        </Field>
        <Field label="Work email" id="email" error={errors.email}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="jordan@company.com"
            className={inputCls(!!errors.email)}
            aria-invalid={!!errors.email}
          />
        </Field>
      </div>
      <div className="mt-5">
        <Field label="Company" id="company" error={errors.company}>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            value={fields.company}
            onChange={(e) => update('company', e.target.value)}
            placeholder="Acme Inc."
            className={inputCls(!!errors.company)}
            aria-invalid={!!errors.company}
          />
        </Field>
      </div>
      <div className="mt-5">
        <Field label="What are you hoping to solve?" id="message" optional>
          <textarea
            id="message"
            rows={4}
            value={fields.message}
            onChange={(e) => update('message', e.target.value)}
            placeholder="Tell us about your revenue stack and goals…"
            className={`${inputCls(false)} resize-none`}
          />
        </Field>
      </div>
      <button
        type="submit"
        className="mt-6 w-full rounded-xl bg-indigo-accent px-6 py-3.5 text-sm font-700 text-white shadow-glow transition hover:bg-[#4a4aff] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-accent focus-visible:ring-offset-2"
      >
        Book my demo
      </button>
      <p className="mt-3 text-center text-xs text-slate-400">
        No spam. We'll only use your details to coordinate your demo.
      </p>
    </form>
  )
}

function inputCls(hasError: boolean) {
  return [
    'w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400',
    'focus:outline-none focus:ring-2 focus:ring-indigo-accent/40 transition',
    hasError ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:border-indigo-accent',
  ].join(' ')
}

function Field({
  label,
  id,
  error,
  optional,
  children,
}: {
  label: string
  id: string
  error?: string
  optional?: boolean
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-center gap-1.5 text-sm font-600 text-navy-900">
        {label}
        {optional && <span className="text-xs font-400 text-slate-400">(optional)</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs font-500 text-rose-500" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
