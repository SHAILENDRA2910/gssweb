import { AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import CTABand from '../components/CTABand'
import PageHero from '../components/PageHero'
import { CaseStudyModal, Section } from '../components/blocks'
import { Reveal, buttonClasses } from '../components/ui'
import { PRODUCTS, PRODUCT_GROUPS, PROJECTS, type Project } from '../data/site'
import { usePageMeta } from '../lib/utils'

export default function Products() {
  usePageMeta(
    'Products — SaaS Platforms & IP',
    'Gold Squirrel Studio products in four solution families: Automotive Enterprise (Service & Quality Management, DMS, ERP, TLM), Industrial (COILOPS), Business Growth (QIK Leadz) and Education (Exam Portal, Superclasses).',
  )

  const [selectedCase, setSelectedCase] = useState<Project | null>(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  /* Deep links: legacy /products?product=x → /products/x  ·  /products?case=x opens the case study */
  useEffect(() => {
    const pslug = searchParams.get('product')
    if (pslug) {
      navigate(`/products/${pslug}`, { replace: true })
      return
    }
    const cslug = searchParams.get('case')
    if (cslug) {
      const found = PROJECTS.find((p) => p.slug === cslug)
      if (found) setSelectedCase(found)
    }
  }, [searchParams, navigate])

  const clearParam = (key: 'case') => {
    const next = new URLSearchParams(searchParams)
    next.delete(key)
    setSearchParams(next, { replace: true })
  }

  return (
    <>
      <PageHero
        crumb="Products"
        eyebrow="Our products"
        title={
          <>
            SaaS products with <span className="text-gold-600">production miles</span>
          </>
        }
        description="Eight platforms we own, operate and keep improving — organized into four solution families, from automotive enterprise suites to coil floors, sales pipelines and exam halls. Deploy the core, then we tailor it to your business."
      />

      {/* Product families */}
      {PRODUCT_GROUPS.map((group, gi) => {
        const items = PRODUCTS.filter((p) => p.group === group.id)
        return (
          <Section key={group.id} alt={gi % 2 === 1} className={gi === 0 ? '!pt-10' : undefined}>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-5">
                <Reveal>
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-b from-gold-300 to-gold-500 font-display text-xl font-bold text-ink-950 shadow-gold">
                    {group.letter}
                  </span>
                </Reveal>
                <div>
                  <Reveal delay={0.05}>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-[1.7rem]">
                        {group.name}
                      </h2>
                      {group.id === 'A' ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-gold-300 to-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-950 shadow-gold">
                          <Sparkles className="size-3" aria-hidden="true" />
                          Flagship suite
                        </span>
                      ) : null}
                    </div>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <p className="mt-2 max-w-2xl text-[15.5px] leading-relaxed text-ink-500">{group.blurb}</p>
                  </Reveal>
                </div>
              </div>
              <Reveal delay={0.12}>
                <span className="w-fit rounded-full border border-ink-100 bg-white px-4 py-2 text-sm font-semibold text-ink-600 shadow-soft">
                  {items.length} product{items.length === 1 ? '' : 's'}
                </span>
              </Reveal>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 4) * 0.07} className="h-full">
                  <Link
                    to={`/products/${p.slug}`}
                    className="card-hover img-zoom group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white text-left shadow-soft hover:border-gold-300/70 hover:shadow-lift"
                    aria-label={`View ${p.name} details`}
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={p.image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover"
                      />
                      <span className="absolute left-3 top-3 rounded-full border border-white/40 bg-white/85 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-gold-700 backdrop-blur">
                        SaaS product
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-gold-50 text-gold-600 transition-colors group-hover:bg-gold-400 group-hover:text-ink-950">
                          <p.icon className="size-4" aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-[16.5px] font-bold leading-snug tracking-tight text-ink-900 transition-colors group-hover:text-gold-700">
                          {p.name}
                        </h3>
                      </div>
                      <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-ink-500">{p.short}</p>
                      <div className="mt-4 flex items-center justify-between gap-2">
                        {p.modules ? (
                          <span className="rounded-md border border-ink-100 bg-ink-50 px-2 py-1 text-[11px] font-semibold text-ink-600">
                            {p.modules.length} modules
                          </span>
                        ) : (
                          <span />
                        )}
                        <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-gold-700">
                          View details
                          <ArrowUpRight
                            className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            {gi === PRODUCT_GROUPS.length - 1 ? (
              <Reveal delay={0.1} className="mt-10">
                <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-gold-200/70 bg-gold-50 p-6 text-center sm:flex-row sm:text-left">
                  <p className="text-[15px] font-medium leading-relaxed text-ink-700">
                    <span className="font-bold text-ink-900">Every product is a starting point, not a cage.</span>{' '}
                    We deploy the core, then build your custom modules, integrations and reports on top.
                  </p>
                  <Link
                    to={`/contact?type=${encodeURIComponent('Product Enquiry (SaaS)')}`}
                    className={`${buttonClasses('primary')} group shrink-0`}
                  >
                    Book a product demo
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ) : null}
          </Section>
        )
      })}

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <CTABand />
        </div>
      </section>

      <AnimatePresence>
        {selectedCase ? (
          <CaseStudyModal
            project={selectedCase}
            onClose={() => {
              setSelectedCase(null)
              clearParam('case')
            }}
          />
        ) : null}
      </AnimatePresence>
    </>
  )
}
