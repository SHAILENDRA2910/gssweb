import { ArrowRight, Check, LayoutGrid } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import CTABand from '../components/CTABand'
import PageHero from '../components/PageHero'
import { FaqAccordion, ProcessTimeline, Section, SectionHeading } from '../components/blocks'
import { Reveal, buttonClasses } from '../components/ui'
import { FAQS, PROCESS, SERVICES, SERVICE_CATEGORIES, type ServiceCategory } from '../data/site'
import { cn, usePageMeta } from '../lib/utils'

const TYPE_MAP: Record<string, string> = {
  'software-development': 'Custom Software Development',
  'web-design': 'Web & Mobile Applications',
  'ui-ux-design': 'UI/UX & Design',
  'digital-marketing': 'Digital Transformation & Growth',
  'ai-automation': 'AI & Data Intelligence',
  'api-integration': 'API Integration',
  'cloud-solutions': 'Cloud & DevOps',
  'support-maintenance': 'Support & Maintenance',
}

export default function Services() {
  usePageMeta(
    'Services',
    'Software development, custom ERP, web design, UI/UX, graphic design, digital marketing, AI automation, BI dashboards, API integration and cloud solutions.',
  )
  const [filter, setFilter] = useState<'All' | ServiceCategory>('All')

  const filtered = useMemo(
    () => (filter === 'All' ? SERVICES : SERVICES.filter((s) => s.category === filter)),
    [filter],
  )

  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Our services"
        title={
          <>
            Dealing in all professional <span className="text-gold-600">IT services</span>
          </>
        }
        description="Our services transform complex business challenges into smart digital solutions — helping organizations innovate faster, work smarter and achieve measurable results."
      />

      {/* Filter chips */}
      <div className="sticky top-[74px] z-30 border-y border-ink-100 bg-white/85 py-3.5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-5 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <LayoutGrid className="size-4 shrink-0 text-ink-400" aria-hidden="true" />
          {SERVICE_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={cn(
                'shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300',
                filter === c
                  ? 'border-gold-400 bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-gold'
                  : 'border-ink-200 bg-white text-ink-600 hover:border-gold-300 hover:text-ink-900',
              )}
            >
              {c}
              <span className={cn('ml-1.5 text-xs', filter === c ? 'text-ink-700' : 'text-ink-400')}>
                {c === 'All' ? SERVICES.length : SERVICES.filter((s) => s.category === c).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Service detail cards */}
      <Section className="!pt-14">
        <div className="grid gap-6 lg:grid-cols-2">
          {filtered.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.slug} delay={(i % 2) * 0.08} className="h-full">
                <article
                  id={s.slug}
                  className="card-hover group flex h-full scroll-mt-40 flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white p-7 shadow-soft hover:border-gold-300/70 hover:shadow-lift sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-gold">
                      <Icon className="size-7" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-ink-50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                      {s.category}
                    </span>
                  </div>
                  <h2 className="mt-6 font-display text-[22px] font-bold tracking-tight text-ink-900">{s.name}</h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-500">{s.long}</p>
                  <ul className="mt-6 grid flex-1 gap-2.5 sm:grid-cols-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm font-medium leading-snug text-ink-700">
                        <Check className="mt-0.5 size-4 shrink-0 text-gold-600" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 border-t border-ink-100 pt-5">
                    <Link
                      to={`/contact?type=${encodeURIComponent(TYPE_MAP[s.slug] ?? 'Custom Software Development')}`}
                      className="inline-flex items-center gap-2 text-[15px] font-semibold text-gold-700 transition-colors hover:text-gold-600"
                    >
                      Discuss this service
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Section>

      {/* Process */}
      <Section alt>
        <SectionHeading
          eyebrow="Delivery method"
          title="How engagements run"
          description="The same disciplined process, whether it's a five-page website or a multi-plant ERP."
        />
        <div className="mx-auto mt-16 max-w-4xl">
          <ProcessTimeline steps={PROCESS} />
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title="Before you ask"
              description="Straight answers about pricing, timelines, IP and life after launch."
            />
            <Reveal delay={0.12} className="mt-6">
              <Link to="/contact" className={cn(buttonClasses('secondary'), 'group')}>
                Ask a different question
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <FaqAccordion items={FAQS} />
        </div>
      </Section>

      <section className="bg-white pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <CTABand />
        </div>
      </section>
    </>
  )
}
