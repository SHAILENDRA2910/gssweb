import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { Eyebrow, Reveal } from './ui'

interface PageHeroProps {
  eyebrow: string
  title: ReactNode
  description?: string
  crumb: string
}

/** Consistent hero band for inner pages. */
export default function PageHero({ eyebrow, title, description, crumb }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-14 pt-36 sm:pb-16 sm:pt-44 lg:pb-20">
      <div aria-hidden="true" className="absolute inset-0 bg-grid" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-gold-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-24 size-72 rounded-full bg-gold-100/70 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex max-w-3xl flex-col items-start gap-5">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] font-medium text-ink-400">
            <Link to="/" className="transition-colors hover:text-gold-600">
              Home
            </Link>
            <ChevronDown className="size-3.5 -rotate-90" aria-hidden="true" />
            <span className="text-ink-600" aria-current="page">
              {crumb}
            </span>
          </nav>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-ink-900 text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description ? (
            <p className="max-w-2xl text-lg leading-relaxed text-ink-500">{description}</p>
          ) : null}
        </Reveal>
      </div>
    </section>
  )
}
