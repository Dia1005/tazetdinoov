import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, Loader2 } from 'lucide-react'
import {
  bookingSchema,
  contactMethods,
  eventFormats,
  type BookingInput,
} from '../../lib/bookingSchema'
import type { EventFormat } from '../../lib/events'
import { contact } from '../../data/siteContent'

type Fields = Omit<BookingInput, 'startedAt'>
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'sending' | 'success' | 'error'

const empty: Fields = {
  name: '',
  contactMethod: '' as Fields['contactMethod'],
  contact: '',
  eventFormat: '' as Fields['eventFormat'],
  eventDate: '',
  description: '',
  guests: '',
  comments: '',
  website: '',
}

const contactHint: Record<
  string,
  { label: string; placeholder: string; type: string; autoComplete: string }
> = {
  WhatsApp: {
    label: 'Номер WhatsApp',
    placeholder: '+7 ___ ___-__-__',
    type: 'tel',
    autoComplete: 'tel',
  },
  Telegram: {
    label: 'Ник или номер в Telegram',
    placeholder: '@username',
    type: 'text',
    autoComplete: 'off',
  },
  Телефон: {
    label: 'Номер телефона',
    placeholder: '+7 ___ ___-__-__',
    type: 'tel',
    autoComplete: 'tel',
  },
  Email: { label: 'Email', placeholder: 'name@mail.ru', type: 'email', autoComplete: 'email' },
  Instagram: {
    label: 'Ник в Instagram',
    placeholder: '@вашник',
    type: 'text',
    autoComplete: 'off',
  },
}

const today = () => new Date().toISOString().slice(0, 10)

export function BookingForm() {
  const [values, setValues] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const startedAt = useRef(0)
  const sending = useRef(false)
  const statusRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  useEffect(() => {
    const onFormat = (e: Event) => {
      const format = (e as CustomEvent<EventFormat>).detail
      setValues((v) => ({ ...v, eventFormat: format }))
      setErrors((er) => ({ ...er, eventFormat: undefined }))
    }
    window.addEventListener('booking:format', onFormat)
    return () => window.removeEventListener('booking:format', onFormat)
  }, [])

  const validate = (v: Fields) => {
    const r = bookingSchema.safeParse({ ...v, startedAt: startedAt.current })
    if (r.success) return {}
    const out: Errors = {}
    for (const issue of r.error.issues) {
      const key = issue.path[0] as keyof Fields
      if (!out[key]) out[key] = issue.message
    }
    return out
  }

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setValues((v) => {
      const next = { ...v, [key]: value }
      if (errors[key]) setErrors((er) => ({ ...er, [key]: validate(next)[key] }))
      return next
    })
  }

  const blur = (key: keyof Fields) => {
    if (!values[key]) return
    setErrors((er) => ({ ...er, [key]: validate(values)[key] }))
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending.current) return
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      document.getElementById(`field-${first}`)?.focus()
      return
    }
    sending.current = true
    setStatus('sending')
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...values, startedAt: startedAt.current }),
      })
      const data = (await res.json().catch(() => null)) as { ok?: boolean } | null
      if (!res.ok || !data?.ok) throw new Error(String(res.status))
      setStatus('success')
      setValues(empty)
    } catch {
      setStatus('error')
    } finally {
      sending.current = false
      requestAnimationFrame(() => statusRef.current?.focus())
    }
  }

  if (status === 'success') {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="flex min-h-[420px] flex-col justify-center gap-8 border border-lime/40 p-8 outline-none md:p-12"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-lime text-obsidian">
          <ArrowRight size={22} className="-rotate-45" aria-hidden />
        </span>
        <p className="display text-[clamp(2rem,1.2rem+2.6vw,3.5rem)] tracking-[-0.03em]">
          {contact.success}
        </p>
        <button
          type="button"
          className="label self-start text-ivory/60 underline-offset-4 hover:text-ivory hover:underline"
          onClick={() => {
            startedAt.current = Date.now()
            setStatus('idle')
          }}
        >
          {contact.again}
        </button>
      </div>
    )
  }

  const hint = contactHint[values.contactMethod] ?? {
    label: 'Ваш контакт',
    placeholder: 'Сначала выберите способ связи',
    type: 'text',
    autoComplete: 'off',
  }
  const fieldProps = (key: keyof Fields) => ({
    id: `field-${key}`,
    name: key,
    'aria-invalid': errors[key] ? (true as const) : undefined,
    'aria-describedby': errors[key] ? `error-${key}` : undefined,
    onBlur: () => blur(key),
    className: 'field-input',
  })

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-describedby="form-note"
      className="grid gap-x-8 gap-y-7 sm:grid-cols-2"
    >
      <Field id="name" label="Ваше имя" required error={errors.name} className="sm:col-span-2">
        <input
          {...fieldProps('name')}
          type="text"
          autoComplete="name"
          required
          placeholder="Как к вам обращаться?"
          value={values.name}
          onChange={(e) => set('name', e.target.value)}
        />
      </Field>

      <fieldset className="sm:col-span-2">
        <legend className="label mb-3 text-ivory/60">
          Как с вами связаться? <Req />
        </legend>
        <div
          className="flex flex-wrap gap-2"
          role="radiogroup"
          aria-describedby={errors.contactMethod ? 'error-contactMethod' : undefined}
        >
          {contactMethods.map((m, i) => (
            <label key={m} className="relative cursor-pointer">
              <input
                id={i === 0 ? 'field-contactMethod' : undefined}
                type="radio"
                name="contactMethod"
                value={m}
                checked={values.contactMethod === m}
                onChange={() => set('contactMethod', m)}
                className="peer sr-only"
              />
              <span className="label flex min-h-11 items-center rounded-full border border-ivory/20 px-5 text-[11px] text-ivory/75 transition hover:border-ivory/60 peer-checked:border-lime peer-checked:bg-lime peer-checked:text-obsidian peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime">
                {m}
              </span>
            </label>
          ))}
        </div>
        <ErrorText id="contactMethod" error={errors.contactMethod} />
      </fieldset>

      <Field
        id="contact"
        label={hint.label}
        required
        error={errors.contact}
        className="sm:col-span-2"
      >
        <input
          {...fieldProps('contact')}
          type={hint.type}
          autoComplete={hint.autoComplete}
          inputMode={hint.type === 'tel' ? 'tel' : undefined}
          required
          placeholder={hint.placeholder}
          value={values.contact}
          onChange={(e) => set('contact', e.target.value)}
        />
      </Field>

      <Field id="eventFormat" label="Формат события" required error={errors.eventFormat}>
        <select
          {...fieldProps('eventFormat')}
          required
          value={values.eventFormat}
          onChange={(e) => set('eventFormat', e.target.value as Fields['eventFormat'])}
        >
          <option value="" disabled>
            Выберите
          </option>
          {eventFormats.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </Field>

      <Field id="eventDate" label="Дата события" required error={errors.eventDate}>
        <input
          {...fieldProps('eventDate')}
          type="date"
          min={today()}
          required
          value={values.eventDate}
          onChange={(e) => set('eventDate', e.target.value)}
        />
      </Field>

      <Field
        id="description"
        label="Расскажите о событии"
        required
        error={errors.description}
        className="sm:col-span-2"
      >
        <textarea
          {...fieldProps('description')}
          rows={3}
          required
          placeholder="Атмосфера, гости, неожиданный поворот…"
          value={values.description}
          onChange={(e) => set('description', e.target.value)}
          className="field-input resize-y"
        />
      </Field>

      <Field id="guests" label="Примерно гостей" error={errors.guests}>
        <input
          {...fieldProps('guests')}
          type="text"
          inputMode="numeric"
          placeholder="например, 60"
          value={values.guests}
          onChange={(e) => set('guests', e.target.value)}
        />
      </Field>

      <Field id="comments" label="Что-то ещё?" error={errors.comments}>
        <input
          {...fieldProps('comments')}
          type="text"
          placeholder="Необязательно"
          value={values.comments}
          onChange={(e) => set('comments', e.target.value)}
        />
      </Field>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label>
          Сайт
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => set('website', e.target.value)}
          />
        </label>
      </div>

      <div className="flex flex-col gap-5 pt-2 sm:col-span-2">
        <div ref={statusRef} tabIndex={-1} aria-live="assertive" className="outline-none">
          {status === 'error' && (
            <p role="alert" className="border-l-2 border-[#ff6b5a] pl-4 text-[0.95rem] text-ivory">
              {contact.error}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={status === 'sending'}
          aria-busy={status === 'sending'}
          className="btn btn-primary w-full sm:w-auto sm:self-start"
        >
          <span>{status === 'sending' ? contact.sending : contact.submit}</span>
          {status === 'sending' ? (
            <Loader2 size={16} className="animate-spin" aria-hidden />
          ) : (
            <ArrowRight size={16} className="btn-arrow" aria-hidden />
          )}
        </button>
        <p id="form-note" className="text-[13px] leading-relaxed text-ivory/45">
          <Req /> {contact.note}
        </p>
      </div>
    </form>
  )
}

function Req() {
  return (
    <span className="text-lime" aria-hidden>
      *
    </span>
  )
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null
  return (
    <p id={`error-${id}`} className="mt-2 text-[13px] text-[#ff8a7d]">
      {error}
    </p>
  )
}

function Field({
  id,
  label,
  required,
  error,
  className = '',
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={`field-${id}`} className="label block text-ivory/60">
        {label} {required && <Req />}
        {required && <span className="sr-only">(обязательно)</span>}
      </label>
      {children}
      <ErrorText id={id} error={error} />
    </div>
  )
}
