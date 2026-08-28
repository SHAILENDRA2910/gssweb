import { ArrowRight, ArrowUp, Check, Clock, Linkedin, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { COMPANY, NAV_LINKS, SERVICES, SOCIALS } from '../data/site'

const SOCIAL_ICONS: Record<string, typeof Linkedin> = {
  LinkedIn: Linkedin,
  'Twitter / X': Twitter,
  Instagram: Instagram,
  YouTube: Youtube,
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setDone(true)
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-7 sm:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 size-72 rounded-full bg-gold-500/20 blur-3xl"
      />
      <div className="relative grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">Newsletter</p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Engineering insights, once a month.
          </h2>
          <p className="mt-2 max-w-md text-[15px] leading-relaxed text-ink-300">
            Practical notes on ERP, AI automation and digital transformation for Indian businesses. No spam, ever.
          </p>
        </div>
        {done ? (
          <div className="flex items-center gap-3 rounded-2xl border border-gold-400/30 bg-gold-400/10 p-5 text-[15px] font-medium text-gold-200">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gold-400 text-ink-950">
              <Check className="size-5" aria-hidden="true" />
            </span>
            You're on the list. Watch your inbox for the next edition.
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-col gap-2">
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="h-12 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-base text-white placeholder:text-ink-400 focus:border-gold-400 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-gold-300 to-gold-500 px-6 text-[15px] font-semibold text-ink-950 shadow-gold transition-all hover:-translate-y-0.5 hover:brightness-105"
              >
                Subscribe
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
            {error ? <p className="px-2 text-sm text-gold-300">{error}</p> : null}
          </form>
        )}
      </div>
    </div>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-ink-300">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-dark opacity-60" />
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 lg:pt-20">
        <Newsletter />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          {/* Brand */}
          <div>
            <Link to="/" aria-label="Gold Squirrel Studio — home" className="inline-block">
              <img
                src="/images/brand/logo-full.png"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                width={940}
                height={353}
                className="h-[96px] w-auto"
              />
            </Link>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ink-300">
              {COMPANY.tagline}. Enterprise software, ERP, AI and digital experiences engineered in India for businesses worldwide.
            </p>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map((s) => {
                const Icon = SOCIAL_ICONS[s.label] ?? Linkedin
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Gold Squirrel Studio on ${s.label}`}
                    className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-ink-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-400/50 hover:bg-gold-400 hover:text-ink-950"
                  >
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Company */}
          <nav aria-label="Company">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">Company</h2>
            <ul className="mt-5 space-y-3 text-[15px]">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">Services</h2>
            <ul className="mt-5 space-y-3 text-[15px]">
              {SERVICES.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services#${s.slug}`} className="transition-colors hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">Get in touch</h2>
            <ul className="mt-5 space-y-4 text-[15px]">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-[18px] shrink-0 text-gold-400" aria-hidden="true" />
                <span>{COMPANY.address}</span>
              </li>
              <li>
                <a href={COMPANY.phoneHref} className="flex gap-3 transition-colors hover:text-white">
                  <Phone className="mt-0.5 size-[18px] shrink-0 text-gold-400" aria-hidden="true" />
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="flex gap-3 transition-colors hover:text-white">
                  <Mail className="mt-0.5 size-[18px] shrink-0 text-gold-400" aria-hidden="true" />
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-[18px] shrink-0 text-gold-400" aria-hidden="true" />
                {COMPANY.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-ink-400 sm:flex-row">
          <p>
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Engineered with care in India
            <span className="text-gold-400" aria-hidden="true">
              ·
            </span>
            <span className="text-gold-300">Est. {COMPANY.established}</span>
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="group grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-ink-300 transition-all hover:border-gold-400/50 hover:bg-gold-400 hover:text-ink-950"
          >
            <ArrowUp className="size-[18px] transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
