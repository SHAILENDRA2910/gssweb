import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Minus,
  Plus,
  Quote,
  Star,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Faq, Industry, Insight, Product, Project, Service, Tech, Testimonial } from '../data/site'
import { PROJECTS } from '../data/site'
import { cn } from '../lib/utils'
import { EASE, Reveal, SectionHeading, buttonClasses } from './ui'
import { Boxes, BrainCircuit, Code2 as CodeIcon, Layers3, Megaphone, type LucideIcon } from 'lucide-react'

/* ---------------------------------------------------------------- */
/* Services                                                          */
/* ---------------------------------------------------------------- */

export function ServiceCard({
  service,
  index = 0,
  dense = false,
}: {
  service: Service
  index?: number
  dense?: boolean
}) {
  const Icon = service.icon
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <Link
        to={`/services#${service.slug}`}
        className="card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white p-6 shadow-soft hover:border-gold-300/70 hover:shadow-lift"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-gold-100/0 blur-2xl transition-all duration-500 group-hover:bg-gold-100"
        />
        <div className="relative">
          <div className="mb-5 inline-grid size-12 place-items-center rounded-xl border border-gold-200/70 bg-gold-50 text-gold-600 transition-all duration-400 group-hover:bg-gradient-to-b group-hover:from-gold-300 group-hover:to-gold-500 group-hover:text-ink-950 group-hover:shadow-gold">
            <Icon className="size-[22px]" aria-hidden="true" />
          </div>
          <h3 className="font-display text-[19px] font-bold tracking-tight text-ink-900">{service.name}</h3>
          <p className={cn('mt-2 text-[15px] leading-relaxed text-ink-500', dense ? '' : 'flex-1')}>
            {service.short}
          </p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 transition-colors group-hover:text-gold-600">
            Learn more
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    </Reveal>
  )
}

/* ---------------------------------------------------------------- */
/* Portfolio                                                         */
/* ---------------------------------------------------------------- */

export function ProjectCard({
  project,
  index = 0,
  onOpen,
}: {
  project: Project
  index?: number
  onOpen: (p: Project) => void
}) {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="card-hover img-zoom group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white text-left shadow-soft hover:border-gold-300/70 hover:shadow-lift"
        aria-label={`View case study: ${project.title}`}
      >
        <div className="relative overflow-hidden">
          <img
            src={project.image}
            alt={`${project.title} — interface preview`}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/40 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-700 backdrop-blur">
              {project.industry}
            </span>
            <span className="rounded-full border border-white/40 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-700 backdrop-blur">
              {project.year}
            </span>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-bold tracking-tight text-ink-900">{project.title}</h3>
          <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-ink-500">{project.overview}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-md border border-ink-100 bg-ink-50 px-2 py-1 text-[11px] font-semibold text-ink-600"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 3 ? (
              <span className="rounded-md border border-gold-200 bg-gold-50 px-2 py-1 text-[11px] font-semibold text-gold-700">
                +{project.tech.length - 3}
              </span>
            ) : null}
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 transition-colors group-hover:text-gold-600">
            View case study
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </button>
    </Reveal>
  )
}

export function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-end justify-center bg-ink-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
    >
      <motion.div
        initial={{ opacity: 0, y: 48, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.98 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-white shadow-lift sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-ink-100 bg-white/90 text-ink-700 shadow-soft backdrop-blur transition-colors hover:bg-gold-400 hover:text-ink-950"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        <div className="relative">
          <img
            src={project.image}
            alt={`${project.title} interface`}
            className="h-52 w-full object-cover sm:h-64"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" aria-hidden="true" />
        </div>

        <div className="relative -mt-10 px-6 pb-8 sm:px-10">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-gold-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-800">
              {project.industry}
            </span>
            <span className="rounded-full bg-ink-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-600">
              {project.category}
            </span>
            <span className="rounded-full bg-ink-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-600">
              {project.year}
            </span>
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-600">{project.overview}</p>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <h4 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-700">The challenge</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{project.challenge}</p>
              <h4 className="mt-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-700">Our solution</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{project.solution}</p>
            </div>
            <div>
              <h4 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-700">What we delivered</h4>
              <ul className="mt-3 space-y-2.5">
                {project.outcomes.map((o) => (
                  <li key={o} className="flex gap-2.5 text-[15px] leading-relaxed text-ink-700">
                    <Check className="mt-0.5 size-[18px] shrink-0 text-gold-600" aria-hidden="true" />
                    {o}
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {project.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-gold-200/70 bg-gold-50 p-3 text-center">
                    <p className="font-display text-lg font-bold text-ink-900">{m.value}</p>
                    <p className="mt-0.5 text-[11px] font-medium leading-tight text-ink-500">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-ink-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-ink-100 bg-ink-50 px-2.5 py-1 text-xs font-semibold text-ink-600"
                >
                  {t}
                </span>
              ))}
            </div>
            <Link to="/contact" onClick={onClose} className={cn(buttonClasses('primary', 'sm'), 'group shrink-0')}>
              Start a similar project
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ---------------------------------------------------------------- */
/* Tech stack                                                        */
/* ---------------------------------------------------------------- */

export function TechGrid({ tech, dark = false }: { tech: Tech[]; dark?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
      {tech.map((t, i) => (
        <Reveal key={t.name} delay={i * 0.04}>
          <div
            className={cn(
              'card-hover group flex h-full flex-col items-center gap-3 rounded-2xl border px-3 py-6 text-center',
              dark
                ? 'border-white/10 bg-white/[0.05] hover:border-gold-300/40 hover:bg-white/[0.08]'
                : 'border-ink-100 bg-white shadow-soft hover:border-gold-300/70 hover:shadow-lift',
            )}
          >
            <span
              className="grid size-12 place-items-center rounded-xl transition-transform duration-400 group-hover:scale-110"
              style={{ backgroundColor: dark ? `${t.color}26` : `${t.color}14`, color: t.color }}
            >
              <t.icon className="size-6" aria-hidden="true" />
            </span>
            <span
              className={cn(
                'font-display text-[15px] font-bold tracking-tight',
                dark ? 'text-white' : 'text-ink-900',
              )}
            >
              {t.name}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">{t.category}</span>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* Process timeline                                                  */
/* ---------------------------------------------------------------- */

export function ProcessTimeline({ steps }: { steps: import('../data/site').ProcessStep[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 78%', 'end 62%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 })

  return (
    <div className="relative">
      <ol ref={ref} className="relative space-y-8 md:space-y-0">
        {/* track */}
        <div aria-hidden="true" className="absolute bottom-6 left-[22px] top-2 w-[3px] rounded-full bg-ink-100 md:left-1/2 md:-translate-x-1/2" />
        {/* progress */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute bottom-6 left-[22px] top-2 w-[3px] origin-top rounded-full bg-gradient-to-b from-gold-300 via-gold-400 to-gold-600 md:left-1/2 md:-translate-x-1/2"
        />
        {steps.map((step, i) => {
          const Icon = step.icon
          const left = i % 2 === 0
          return (
            <li key={step.title} className="relative md:grid md:grid-cols-2 md:gap-0 md:pb-14">
              {/* node */}
              <div
                aria-hidden="true"
                className="absolute left-[22px] top-2 z-10 -translate-x-1/2 md:left-1/2 md:top-8"
              >
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
                  className="grid size-11 place-items-center rounded-full border-4 border-white bg-gradient-to-b from-gold-300 to-gold-500 font-display text-[13px] font-bold text-ink-950 shadow-gold"
                >
                  {String(i + 1).padStart(2, '0')}
                </motion.div>
              </div>
              <motion.article
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
                className={cn(
                  'card-hover ml-14 rounded-2xl border border-ink-100 bg-white p-6 shadow-soft hover:border-gold-300/70 hover:shadow-lift md:ml-0 md:w-[calc(100%-3.5rem)]',
                  left ? 'md:col-start-1 md:mr-auto' : 'md:col-start-2 md:ml-auto',
                )}
              >
                <div className="flex items-center gap-3.5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-50 text-gold-600">
                    <Icon className="size-[22px]" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink-900">{step.title}</h3>
                </div>
                <p className="mt-3 text-[15px] font-medium leading-relaxed text-ink-700">{step.description}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-400">{step.detail}</p>
              </motion.article>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* Testimonials                                                      */
/* ---------------------------------------------------------------- */

export function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`Rated ${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn('size-4', i < rating ? 'fill-gold-400 text-gold-400' : 'fill-ink-100 text-ink-100')}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

export function TestimonialCard({ t, index = 0 }: { t: Testimonial; index?: number }) {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <figure className="card-hover relative flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-7 shadow-soft hover:border-gold-300/70 hover:shadow-lift">
        <Quote className="absolute right-6 top-6 size-8 text-gold-100" aria-hidden="true" />
        <Stars rating={t.rating} />
        <blockquote className="mt-4 flex-1 text-[15.5px] leading-relaxed text-ink-700">
          “{t.quote}”
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3.5 border-t border-ink-100 pt-5">
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 font-display text-sm font-bold text-ink-950"
          >
            {t.initials}
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-[15px] font-bold text-ink-900">{t.name}</p>
            <p className="truncate text-[13px] text-ink-500">
              {t.role}, {t.company}
            </p>
          </div>
          <span className="ml-auto hidden shrink-0 rounded-full bg-ink-50 px-2.5 py-1 text-[11px] font-semibold text-ink-500 sm:block">
            {t.industry}
          </span>
        </figcaption>
      </figure>
    </Reveal>
  )
}

/* ---------------------------------------------------------------- */
/* Industries                                                        */
/* ---------------------------------------------------------------- */

export function IndustryTabs({ industries }: { industries: Industry[] }) {
  const [active, setActive] = useState(0)
  const current = industries[active]
  const related = current.related ? PROJECTS.find((p) => p.slug === current.related) : undefined

  const focusTab = (next: number) => {
    setActive(next)
    window.requestAnimationFrame(() => document.getElementById(`industry-tab-${next}`)?.focus())
  }

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      focusTab((active + 1) % industries.length)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      focusTab((active - 1 + industries.length) % industries.length)
    } else if (e.key === 'Home') {
      e.preventDefault()
      focusTab(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      focusTab(industries.length - 1)
    }
  }

  return (
    <Reveal>
      <div className="mx-auto grid gap-5 lg:grid-cols-[300px_1fr] lg:gap-8">
        {/* Tab list */}
        <div
          role="tablist"
          aria-label="Industries we serve"
          aria-orientation="vertical"
          onKeyDown={onTabKeyDown}
          className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {industries.map((ind, i) => {
            const Icon = ind.icon
            const isActive = i === active
            return (
              <button
                key={ind.name}
                type="button"
                role="tab"
                id={`industry-tab-${i}`}
                aria-selected={isActive}
                aria-controls="industry-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  'group flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-300 lg:w-full lg:py-3.5',
                  isActive
                    ? 'border-gold-300/90 bg-gradient-to-b from-gold-50 to-white shadow-lift'
                    : 'border-ink-100 bg-white hover:border-gold-200 hover:bg-gold-50/40',
                )}
              >
                <span
                  className={cn(
                    'grid size-9 shrink-0 place-items-center rounded-xl transition-all duration-300',
                    isActive
                      ? 'bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-gold'
                      : 'bg-ink-50 text-ink-500 group-hover:text-gold-600',
                  )}
                >
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                <span
                  className={cn(
                    'whitespace-nowrap font-display text-[15px] font-bold tracking-tight',
                    isActive ? 'text-ink-950' : 'text-ink-600',
                  )}
                >
                  {ind.name}
                </span>
                <ArrowRight
                  className={cn(
                    'ml-auto hidden size-4 shrink-0 transition-all duration-300 lg:block',
                    isActive ? 'text-gold-600 opacity-100' : 'text-ink-300 opacity-0 group-hover:opacity-100',
                  )}
                  aria-hidden="true"
                />
              </button>
            )
          })}
        </div>

        {/* Panel */}
        <div className="min-h-[420px] md:min-h-[360px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.name}
              role="tabpanel"
              id="industry-panel"
              aria-labelledby={`industry-tab-${active}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="h-full rounded-3xl border border-ink-100 bg-white p-7 shadow-soft sm:p-9"
            >
              <div className="grid h-full gap-8 md:grid-cols-2">
                <div className="flex flex-col items-start">
                  <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-gold">
                    <current.icon className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink-900">
                    {current.name}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-500">{current.detail}</p>
                  <div className="mt-6 inline-flex items-baseline gap-2.5 rounded-2xl border border-gold-200/80 bg-gold-50 px-5 py-3.5">
                    <span className="font-display text-2xl font-bold text-ink-900">{current.stat.value}</span>
                    <span className="text-[12px] font-medium leading-tight text-ink-500">{current.stat.label}</span>
                  </div>
                  {related ? (
                    <Link
                      to={`/products?case=${related.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 transition-colors hover:text-gold-600"
                    >
                      See the {related.title} case study
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  ) : null}
                  {current.practiceLink ? (
                    <Link
                      to={current.practiceLink}
                      className="group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-800 transition-colors hover:text-gold-700"
                    >
                      Explore our dedicated automotive practice
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  ) : null}
                </div>
                <div className="flex flex-col rounded-2xl border border-ink-100 bg-ink-50/60 p-6 sm:p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-700">
                    What we build for {current.name.toLowerCase()}
                  </p>
                  <ul className="mt-4 flex-1 space-y-3">
                    {current.solutions.map((s) => (
                      <li key={s} className="flex items-start gap-2.5 text-[15px] font-medium leading-snug text-ink-700">
                        <Check className="mt-0.5 size-[18px] shrink-0 text-gold-600" aria-hidden="true" />
                        {s}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className={cn(buttonClasses('primary', 'sm'), 'group mt-6 self-start')}>
                    Discuss a project
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Reveal>
  )
}

/* ---------------------------------------------------------------- */
/* Products (SaaS & IP)                                               */
/* ---------------------------------------------------------------- */

export function ProductLinkCard({
  product,
  index = 0,
  onOpen,
}: {
  product: Product
  index?: number
  onOpen?: (p: Product) => void
}) {
  const Icon = product.icon
  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-12 place-items-center rounded-xl border border-gold-200/70 bg-gold-50 text-gold-600 transition-all duration-400 group-hover:bg-gradient-to-b group-hover:from-gold-300 group-hover:to-gold-500 group-hover:text-ink-950 group-hover:shadow-gold">
          <Icon className="size-[22px]" aria-hidden="true" />
        </span>
        <ArrowUpRight
          className="size-4 text-ink-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-600"
          aria-hidden="true"
        />
      </div>
      <h3 className="mt-5 font-display text-[19px] font-bold tracking-tight text-ink-900">{product.name}</h3>
      <p className="mt-1.5 flex-1 text-[14.5px] leading-relaxed text-ink-500">{product.short}</p>
      {product.modules ? (
        <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-md border border-ink-100 bg-ink-50 px-2 py-1 text-[11px] font-semibold text-ink-600">
          <Layers3 className="size-3" aria-hidden="true" />
          {product.modules.length} modules
        </span>
      ) : null}
    </>
  )
  const cls =
    'card-hover group flex h-full w-full flex-col rounded-2xl border border-ink-100 bg-white p-6 text-left shadow-soft hover:border-gold-300/70 hover:shadow-lift'
  return (
    <Reveal delay={(index % 4) * 0.07} className="h-full">
      {onOpen ? (
        <button type="button" onClick={() => onOpen(product)} className={cls} aria-label={`View ${product.name}`}>
          {inner}
        </button>
      ) : (
        <Link to={`/products/${product.slug}`} className={cls} aria-label={`View ${product.name}`}>
          {inner}
        </Link>
      )}
    </Reveal>
  )
}


/* ---------------------------------------------------------------- */
/* Insights (resources)                                              */
/* ---------------------------------------------------------------- */

const INSIGHT_CATEGORY_ICON: Record<Insight['category'], LucideIcon> = {
  'Enterprise Solutions': Boxes,
  'Digital Solutions': Megaphone,
  'AI & Automation': BrainCircuit,
  'Software Products': CodeIcon,
}

export function InsightCard({
  article,
  index = 0,
  onOpen,
}: {
  article: Insight
  index?: number
  onOpen: (a: Insight) => void
}) {
  const Icon = INSIGHT_CATEGORY_ICON[article.category] ?? CodeIcon
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <button
        type="button"
        onClick={() => onOpen(article)}
        className="card-hover group flex h-full w-full flex-col rounded-2xl border border-ink-100 bg-white p-6 text-left shadow-soft hover:border-gold-300/70 hover:shadow-lift"
        aria-label={`Read article: ${article.title}`}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-200/70 bg-gold-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-700">
            <Icon className="size-3.5" aria-hidden="true" />
            {article.category}
          </span>
          <span className="text-[12px] font-medium text-ink-400">{article.date}</span>
        </div>
        <h3 className="mt-4 font-display text-[19px] font-bold leading-snug tracking-tight text-ink-900 transition-colors group-hover:text-gold-700">
          {article.title}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-[14.5px] leading-relaxed text-ink-500">{article.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 transition-colors group-hover:text-gold-600">
          Read article · {article.minutes} min
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </button>
    </Reveal>
  )
}

export function ArticleModal({ article, onClose }: { article: Insight; onClose: () => void }) {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const Icon = INSIGHT_CATEGORY_ICON[article.category] ?? CodeIcon

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-end justify-center bg-ink-950/60 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
    >
      <motion.article
        initial={{ opacity: 0, y: 48, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.98 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white shadow-lift sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article"
          className="sticky-close absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-ink-100 bg-white/90 text-ink-700 shadow-soft backdrop-blur transition-colors hover:bg-gold-400 hover:text-ink-950"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
        <div className="px-6 pb-9 pt-10 sm:px-10 sm:pt-12">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-200/70 bg-gold-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-700">
              <Icon className="size-3.5" aria-hidden="true" />
              {article.category}
            </span>
            <span className="text-[12.5px] font-medium text-ink-400">
              {article.date} · {article.minutes} min read
            </span>
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-ink-900 sm:text-3xl">
            {article.title}
          </h3>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-500">{article.excerpt}</p>

          <div className="mt-8 space-y-9">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h4 className="font-display text-[19px] font-bold tracking-tight text-ink-900">
                  {section.heading}
                </h4>
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)} className="mt-3 text-[15px] leading-[1.75] text-ink-600">
                    {p}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-4 space-y-2.5">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-[15px] font-medium leading-snug text-ink-700">
                        <Check className="mt-0.5 size-[18px] shrink-0 text-gold-600" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-gold-200/70 bg-gold-50 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[15px] font-semibold text-ink-800">
              Want this working in your business?
            </p>
            <Link to="/contact" onClick={onClose} className={cn(buttonClasses('primary', 'sm'), 'group shrink-0')}>
              Talk to our team
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}

/* ---------------------------------------------------------------- */
/* FAQ accordion                                                     */
/* ---------------------------------------------------------------- */

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <Reveal key={item.q} delay={i * 0.04}>
            <div
              className={cn(
                'overflow-hidden rounded-2xl border bg-white transition-colors duration-300',
                isOpen ? 'border-gold-300/80 shadow-soft' : 'border-ink-100 hover:border-ink-200',
              )}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-display text-[16px] font-bold tracking-tight text-ink-900">{item.q}</span>
                <span
                  className={cn(
                    'grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300',
                    isOpen
                      ? 'rotate-180 border-gold-400 bg-gold-400 text-ink-950'
                      : 'border-ink-200 text-ink-500',
                  )}
                >
                  {isOpen ? <Minus className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={`faq-panel-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <p className="px-6 pb-6 text-[15px] leading-relaxed text-ink-500">{item.a}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* Marquee                                                           */
/* ---------------------------------------------------------------- */

export function IndustryMarquee({ industries }: { industries: Industry[] }) {
  // Repeat enough times that the -50% loop seam stays off-screen even on ultrawide displays.
  const reps = industries.length < 6 ? 4 : 2
  const loop = Array.from({ length: reps }, () => industries).flat()
  const display = [...loop, ...loop]
  return (
    <div className="mask-fade-x overflow-hidden" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-12 py-2">
        {display.map((ind, i) => {
          const Icon = ind.icon
          return (
            <span key={`${ind.name}-${i}`} className="flex items-center gap-2.5 text-ink-400 transition-colors hover:text-gold-600">
              <Icon className="size-5" aria-hidden="true" />
              <span className="whitespace-nowrap font-display text-[15px] font-semibold">{ind.name}</span>
              <span className="ml-5 size-1 rounded-full bg-gold-300" />
            </span>
          )
        })}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* Convenience section shells                                        */
/* ---------------------------------------------------------------- */

export function Section({
  children,
  className,
  alt = false,
  id,
}: {
  children: import('react').ReactNode
  className?: string
  alt?: boolean
  id?: string
}) {
  return (
    <section id={id} className={cn('scroll-mt-24 py-24 lg:py-28', alt ? 'bg-ink-50/70' : 'bg-white', className)}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  )
}

export { SectionHeading, ChevronDown }
