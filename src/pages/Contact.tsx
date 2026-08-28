import { ArrowRight, Check, ChevronDown, Clock, Loader2, Mail, MapPin, Phone, Send, ShieldCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { FaqAccordion, Section, SectionHeading } from '../components/blocks'
import { Reveal } from '../components/ui'
import { BUDGET_RANGES, COMPANY, FAQS, PROJECT_TYPES } from '../data/site'
import { cn, usePageMeta } from '../lib/utils'

/* ---------------------------------------------------------------- */
/* Form                                                              */
/* ---------------------------------------------------------------- */

interface FormState {
  name: string
  company: string
  email: string
  phone: string
  type: string
  budget: string
  message: string
}

const EMPTY: FormState = { name: '', company: '', email: '', phone: '', type: '', budget: '', message: '' }

const inputCls = (invalid: boolean) =>
  cn(
    // text-base (16px) prevents iOS Safari's focus zoom — accessibility win on mobile
    'h-12 w-full rounded-xl border bg-white px-4 text-base text-ink-900 placeholder:text-ink-300 shadow-[inset_0_1px_2px_rgba(23,21,12,0.03)] transition-all focus:outline-none focus:ring-4 focus:ring-gold-400/20',
    invalid ? 'border-red-300 focus:border-red-400' : 'border-ink-200 hover:border-ink-300 focus:border-gold-400',
  )

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string
  error?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[13px] font-semibold text-ink-800">
        {label} {required ? <span className="text-gold-600">*</span> : <span className="font-normal text-ink-400">(optional)</span>}
      </span>
      {children}
      {error ? (
        <p role="alert" className="text-[13px] font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  )
}

function ContactForm() {
  const [searchParams] = useSearchParams()
  const [form, setForm] = useState<FormState>(() => ({
    ...EMPTY,
    type: searchParams.get('type') ?? '',
  }))
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [refId, setRefId] = useState('')

  useEffect(() => {
    const type = searchParams.get('type')
    if (type && PROJECT_TYPES.includes(type)) {
      setForm((f) => ({ ...f, type }))
      setStatus((s) => (s === 'sent' ? 'idle' : s))
    }
  }, [searchParams])

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const validate = (): boolean => {
    const next: typeof errors = {}
    if (form.name.trim().length < 2) next.name = 'Please tell us your name.'
    if (form.company.trim().length < 2) next.company = 'Company name helps us prepare better.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid work email.'
    if (form.phone && !/^[+\d][\d\s-]{7,15}$/.test(form.phone.trim()))
      next.phone = 'Please enter a valid phone number.'
    if (!form.type) next.type = 'Please choose what you need help with.'
    if (!form.budget) next.budget = 'A rough budget range helps us scope honestly.'
    if (form.message.trim().length < 10) next.message = 'Tell us a little more about the project (10+ characters).'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')
    window.setTimeout(() => {
      setRefId(`GSS-${Date.now().toString(36).toUpperCase()}`)
      setStatus('sent')
    }, 1100)
  }

  if (status === 'sent') {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-5 rounded-3xl border border-gold-200 bg-gradient-to-b from-gold-50 to-white p-10 text-center shadow-soft">
        <span className="grid size-16 place-items-center rounded-full bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-gold">
          <Check className="size-8" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink-900">Message received.</h2>
          <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-ink-500">
            Thank you, {form.name.split(' ')[0]}. Our team will reply from{' '}
            <span className="font-semibold text-ink-800">{COMPANY.email}</span> within one business day.
          </p>
        </div>
        <div className="rounded-xl border border-ink-100 bg-white px-5 py-3 text-sm">
          <span className="text-ink-400">Reference ID: </span>
          <span className="font-mono font-bold text-ink-900">{refId}</span>
        </div>
        <div className="flex flex-wrap justify-center gap-3 text-sm text-ink-500">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-gold-600" aria-hidden="true" /> NDA available on request
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-4 text-gold-600" aria-hidden="true" /> Reply within 24 hours
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY)
            setStatus('idle')
          }}
          className="mt-2 text-sm font-semibold text-gold-700 underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="rounded-3xl border border-ink-100 bg-white p-6 shadow-lift sm:p-9"
      aria-label="Project enquiry form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" required error={errors.name}>
          <input aria-label="Your name" className={inputCls(!!errors.name)} placeholder="Priya Sharma" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
        </Field>
        <Field label="Company" required error={errors.company}>
          <input aria-label="Company name" className={inputCls(!!errors.company)} placeholder="Acme Manufacturing Pvt. Ltd." value={form.company} onChange={set('company')} aria-invalid={!!errors.company} />
        </Field>
        <Field label="Email" required error={errors.email}>
          <input aria-label="Work email" type="email" className={inputCls(!!errors.email)} placeholder="you@company.com" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} />
        </Field>
        <Field label="Phone" error={errors.phone}>
          <input aria-label="Phone number" type="tel" className={inputCls(!!errors.phone)} placeholder="+91 98765 43210" value={form.phone} onChange={set('phone')} aria-invalid={!!errors.phone} />
        </Field>
        <Field label="Project Type" required error={errors.type}>
          <div className="relative">
            <select aria-label="Project type" className={cn(inputCls(!!errors.type), 'appearance-none pr-10', !form.type && 'text-ink-300')} value={form.type} onChange={set('type')} aria-invalid={!!errors.type}>
              <option value="" disabled>
                Select a service…
              </option>
              {PROJECT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          </div>
        </Field>
        <Field label="Budget" required error={errors.budget}>
          <div className="relative">
            <select aria-label="Budget range" className={cn(inputCls(!!errors.budget), 'appearance-none pr-10', !form.budget && 'text-ink-300')} value={form.budget} onChange={set('budget')} aria-invalid={!!errors.budget}>
              <option value="" disabled>
                Select a range…
              </option>
              {BUDGET_RANGES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          </div>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Message" required error={errors.message}>
            <textarea
              aria-label="Project message"
              rows={5}
              className={cn(inputCls(!!errors.message), 'h-auto resize-y py-3.5 leading-relaxed')}
              placeholder="Tell us about your business, the problem you're trying to solve, and any deadlines that matter…"
              value={form.message}
              onChange={set('message')}
              aria-invalid={!!errors.message}
            />
          </Field>
        </div>
      </div>

      <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="max-w-xs text-[13px] leading-relaxed text-ink-400">
          By submitting, you agree to be contacted about your enquiry. We never share your details.
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-gold-300 via-gold-400 to-gold-500 px-8 py-3.5 text-[15px] font-semibold text-ink-950 shadow-gold transition-all hover:-translate-y-0.5 hover:brightness-105 disabled:translate-y-0 disabled:opacity-70"
        >
          {status === 'sending' ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send Message
              <Send className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}

/* ---------------------------------------------------------------- */
/* Page                                                              */
/* ---------------------------------------------------------------- */

const INFO_CARDS = [
  {
    icon: Phone,
    label: 'Phone',
    value: COMPANY.phone,
    sub: 'Mon–Sat, 9:00am – 6:30pm IST',
    href: COMPANY.phoneHref,
  },
  {
    icon: Mail,
    label: 'Email',
    value: COMPANY.email,
    sub: 'We reply within 24 hours',
    href: `mailto:${COMPANY.email}`,
  },
]

export default function Contact() {
  usePageMeta(
    'Contact Us',
    'Talk to Gold Squirrel Studio about your next software, ERP, AI, cloud or digital project. Office in Pimpri-Chinchwad, Maharashtra. Call +91 84464 07709.',
  )

  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Contact us"
        title={
          <>
            We are always <span className="text-gold-600">open to talk</span>
          </>
        }
        description="Your trusted technology partner for digital transformation and growth. Tell us what's slowing your business down — we'll bring the plan."
      />

      <Section className="!pt-2">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Info column */}
          <div className="flex flex-col gap-5">
            <Reveal>
              <div className="rounded-3xl bg-ink-950 p-7 sm:p-8">
                <div aria-hidden="true" className="pointer-events-none absolute" />
                <h2 className="font-display text-xl font-bold tracking-tight text-white">Let's get in touch</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-300">
                  Prefer a human? Call or email us directly — a senior engineer (not a sales bot) will respond.
                </p>
                <div className="mt-6 space-y-3.5">
                  {INFO_CARDS.map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition-colors hover:border-gold-400/40"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-400/15 text-gold-300 transition-colors group-hover:bg-gold-400 group-hover:text-ink-950">
                        <c.icon className="size-5" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                          {c.label}
                        </span>
                        <span className="block font-semibold text-white">{c.value}</span>
                        <span className="block text-[12px] text-ink-400">{c.sub}</span>
                      </span>
                    </a>
                  ))}
                  <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-400/15 text-gold-300">
                      <MapPin className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">Visit our office</p>
                      <address className="mt-0.5 text-[14px] not-italic leading-relaxed text-ink-200">
                        {COMPANY.address}
                      </address>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex items-center gap-4 rounded-2xl border border-gold-200 bg-gold-50 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <p className="text-sm leading-relaxed text-ink-700">
                  <span className="font-bold">Sharing something sensitive?</span> We're happy to sign an NDA before
                  you send any documentation.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Form column */}
          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </Section>

      {/* Map */}
      <Section alt>
        <SectionHeading
          eyebrow="Find us"
          title="B-920, Gera's Imperium Gateway"
          description="Right beside Nashik Phata Metro Station, Pimpri-Chinchwad — easy to reach from Pune and the PCMC industrial belt. Coffee's on us."
        />
        <Reveal className="mt-12">
          <div className="relative overflow-hidden rounded-3xl border border-ink-100 shadow-lift">
            <iframe
              title="Gold Squirrel Studio office location — Gera's Imperium Gateway, Nashik Phata, Pimpri-Chinchwad"
              src={COMPANY.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-[420px] w-full"
            />
            <div className="pointer-events-none absolute inset-x-4 bottom-4 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-sm">
              <div className="pointer-events-auto rounded-2xl border border-ink-100 bg-white/95 p-5 shadow-lift backdrop-blur">
                <div className="flex items-start gap-3.5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950">
                    <MapPin className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-bold text-ink-900">{COMPANY.name}</p>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-ink-500">{COMPANY.address}</p>
                    <a
                      href={COMPANY.mapLink}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-gold-700 hover:text-gold-600"
                    >
                      Get directions
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeading
            align="left"
            eyebrow="Good to know"
            title="Before you hit send"
            description="Quick answers about budgets, timelines and how first conversations usually go."
          />
          <FaqAccordion items={FAQS.slice(0, 4)} />
        </div>
      </Section>
    </>
  )
}
