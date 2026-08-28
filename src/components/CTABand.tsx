import { ArrowRight, Check, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { COMPANY } from '../data/site'
import { Eyebrow, Reveal, buttonClasses } from './ui'
import { cn } from '../lib/utils'

const ASSURANCES = ['Free discovery call', 'NDA on request', 'Reply within 24 hours']

export default function CTABand() {
  return (
    <Reveal>
      <section
        aria-label="Call to action"
        className="relative overflow-hidden rounded-[2rem] bg-ink-950 px-6 py-14 sm:rounded-[2.5rem] sm:px-12 sm:py-16 lg:px-16 lg:py-20"
      >
        <div aria-hidden="true" className="absolute inset-0 bg-grid-dark" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-gold-500/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-10 size-96 rounded-full bg-gold-400/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-10 top-10 hidden rotate-12 lg:block"
        >
          <div className="size-24 rounded-3xl border border-gold-400/30 bg-gold-400/10 backdrop-blur-sm" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 right-40 hidden -rotate-6 lg:block"
        >
          <div className="size-14 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm" />
        </div>

        <div className="relative flex max-w-2xl flex-col items-start gap-6">
          <Eyebrow dark>Let's build together</Eyebrow>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-[2.9rem] lg:leading-[1.1]">
            Ready to transform your business?
          </h2>
          <p className="text-[17px] leading-relaxed text-ink-300">
            Tell us where your operations hurt — we'll show you exactly how technology can fix it, with a clear plan,
            honest pricing and a team that has done it 120+ times.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/contact" className={cn(buttonClasses('primary', 'lg'), 'group')}>
              Let's Talk
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <a href={COMPANY.phoneHref} className={cn(buttonClasses('dark-outline', 'lg'))}>
              <Phone className="size-4" aria-hidden="true" />
              {COMPANY.phone}
            </a>
          </div>
          <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-300">
            {ASSURANCES.map((a) => (
              <li key={a} className="flex items-center gap-2">
                <Check className="size-4 text-gold-400" aria-hidden="true" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Reveal>
  )
}
