import { cloneElement, useState, type FormEvent } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { Check, Loader2 } from 'lucide-react'
import { useSupabase } from '../context/SupabaseContext'
import { cn } from '../utils/cn'
import { easeLuxe } from '../utils/motion'

interface FormState {
  name: string
  email: string
  phone: string
  location: string
  service: string
  budget: string
  message: string
}

const initial: FormState = {
  name: '',
  email: '',
  phone: '',
  location: '',
  service: '',
  budget: '',
  message: '',
}

const budgets = [
  'Under ₹10 Lakh',
  '₹10 – 25 Lakh',
  '₹25 – 50 Lakh',
  '₹50 Lakh – 1 Cr',
  'Above ₹1 Cr',
]

const fieldClass =
  'w-full border-0 border-b border-charcoal/20 bg-transparent px-0 py-3 text-charcoal placeholder:text-ash focus:border-bronze focus:outline-none focus:ring-0 transition-colors'
const labelClass = 'block text-xs font-medium uppercase tracking-[0.14em] text-graphite'

export function ContactForm() {
  const { services, submitInquiry } = useSupabase()
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) next.name = 'Please tell us your name'
    if (!form.email.trim()) next.email = 'An email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Please enter a valid email'
    if (!form.phone.trim()) next.phone = 'A phone number helps us reach you'
    if (!form.message.trim()) next.message = 'Tell us a little about your project'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('submitting')
    const success = await submitInquiry(form)
    if (success) {
      setStatus('success')
      setForm(initial)
    } else {
      setStatus('idle')
      alert('Failed to send enquiry. Please check your connection or contact the studio directly via phone/email.')
    }
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <m.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: easeLuxe }}
            className="flex flex-col items-center justify-center rounded-2xl border border-beige bg-cream/60 px-8 py-20 text-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ink text-ivory">
              <Check strokeWidth={1.5} className="h-8 w-8" />
            </span>
            <h3 className="mt-6 font-serif text-2xl text-ink">Thank you — we’ll be in touch.</h3>
            <p className="mt-3 max-w-md text-graphite">
              Your enquiry has reached the studio. Aditi’s team typically responds within
              one business day to arrange your consultation.
            </p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="mt-8 text-sm font-medium text-bronze link-underline"
            >
              Send another enquiry
            </button>
          </m.div>
        ) : (
          <m.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            noValidate
            className="grid gap-8 sm:grid-cols-2"
          >
            <Field id="cf-name" label="Full name" error={errors.name}>
              <input
                className={fieldClass}
                placeholder="Your name"
                autoComplete="name"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
              />
            </Field>
            <Field id="cf-email" label="Email address" error={errors.email}>
              <input
                type="email"
                className={fieldClass}
                placeholder="you@email.com"
                autoComplete="email"
                inputMode="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
              />
            </Field>
            <Field id="cf-phone" label="Phone" error={errors.phone}>
              <input
                type="tel"
                className={fieldClass}
                placeholder="+91 ..."
                autoComplete="tel"
                inputMode="tel"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
              />
            </Field>
            <Field id="cf-location" label="Project location">
              <input
                className={fieldClass}
                placeholder="City / area"
                autoComplete="address-level2"
                value={form.location}
                onChange={(e) => update('location', e.target.value)}
              />
            </Field>
            <Field id="cf-service" label="Service of interest">
              <select
                className={cn(fieldClass, 'appearance-none')}
                value={form.service}
                onChange={(e) => update('service', e.target.value)}
              >
                <option value="">Select a service</option>
                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </Field>
            <Field id="cf-budget" label="Approx. budget">
              <select
                className={cn(fieldClass, 'appearance-none')}
                value={form.budget}
                onChange={(e) => update('budget', e.target.value)}
              >
                <option value="">Select a range</option>
                {budgets.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </Field>
            <Field id="cf-message" label="Tell us about your project" error={errors.message} className="sm:col-span-2">
              <textarea
                rows={4}
                className={cn(fieldClass, 'resize-none')}
                placeholder="A few words about your space, timeline, and what you’re hoping to achieve…"
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
              />
            </Field>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-9 py-4 text-sm font-medium text-ivory transition-colors duration-500 hover:bg-charcoal disabled:opacity-60"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                    Sending…
                  </>
                ) : (
                  'Send Enquiry'
                )}
              </button>
              <p className="mt-4 text-xs text-ash">
                We respect your privacy. Your details are only used to respond to your enquiry.
              </p>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  )
}

function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactElement
  className?: string
}) {
  const errorId = error ? `${id}-error` : undefined
  // Wire the control to its label and error for screen readers.
  const control = cloneElement(children, {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': errorId,
  } as Record<string, unknown>)
  return (
    <div className={cn('block', className)}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="mt-1">{control}</div>
      {error && (
        <span id={errorId} role="alert" className="mt-1.5 block text-xs text-bronze-dark">
          {error}
        </span>
      )}
    </div>
  )
}
