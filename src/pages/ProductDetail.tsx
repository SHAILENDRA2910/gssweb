import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Plug,
  X,
} from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import CTABand from '../components/CTABand'
import { ChartCard } from '../components/charts'
import { Section, SectionHeading } from '../components/blocks'
import { Eyebrow, Reveal, buttonClasses } from '../components/ui'
import { PRODUCTS, PRODUCT_DETAILS, PRODUCT_GROUPS, PROJECTS } from '../data/site'
import { cn, usePageMeta } from '../lib/utils'

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const product = PRODUCTS.find((p) => p.slug === slug)
  const group = product ? PRODUCT_GROUPS.find((g) => g.id === product.group) : undefined
  const detail = product ? PRODUCT_DETAILS[product.slug] : undefined
  const relatedCase = product?.relatedCase ? PROJECTS.find((c) => c.slug === product.relatedCase) : undefined
  const idx = product ? PRODUCTS.findIndex((p) => p.slug === product.slug) : -1
  const prev = idx > 0 ? PRODUCTS[idx - 1] : null
  const next = idx >= 0 && idx < PRODUCTS.length - 1 ? PRODUCTS[idx + 1] : null

  usePageMeta(
    product ? product.name : 'Products',
    product ? `${product.short} — part of ${group?.name ?? 'our product suite'} at Gold Squirrel Studio.` : undefined,
  )

  if (!product) return <Navigate to="/products" replace />

  const Icon = product.icon

  return (
    <>
      {/* ---------------- Header ---------------- */}
      <section className="relative overflow-hidden pb-10 pt-32 sm:pt-40 lg:pb-14">
        <div aria-hidden="true" className="absolute inset-0 bg-grid" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[460px] w-[820px] -translate-x-1/2 rounded-full bg-gold-200/40 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex max-w-3xl flex-col items-start gap-5">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-ink-400">
              <Link to="/" className="transition-colors hover:text-gold-600">
                Home
              </Link>
              <ChevronDown className="size-3.5 -rotate-90" aria-hidden="true" />
              <Link to="/products" className="transition-colors hover:text-gold-600">
                Products
              </Link>
              <ChevronDown className="size-3.5 -rotate-90" aria-hidden="true" />
              <span className="text-ink-600" aria-current="page">
                {product.name}
              </span>
            </nav>
            <Eyebrow>{group ? `${group.letter} · ${group.name}` : 'Product'}</Eyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-ink-900 text-balance sm:text-5xl lg:text-6xl">
              {product.name}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-ink-500">
              {detail ? detail.tagline : product.short}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to={`/contact?type=${encodeURIComponent('Product Enquiry (SaaS)')}`}
                className={cn(buttonClasses('primary', 'lg'), 'group')}
              >
                Book a product demo
                <ArrowRight className="size-[18px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              {relatedCase ? (
                <Link
                  to={`/products?case=${relatedCase.slug}`}
                  className={cn(buttonClasses('secondary', 'lg'), 'group')}
                >
                  See it in production
                  <ArrowUpRight className="size-[18px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Screenshot + facts ---------------- */}
      <Section className="!pt-2 lg:!pt-4">
        <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          <Reveal>
            <div className="overflow-hidden rounded-[1.8rem] border border-ink-100 bg-white p-2.5 shadow-lift">
              <img
                src={product.image}
                alt={`${product.name} — interface preview`}
                className="aspect-[4/3] w-full rounded-[1.3rem] object-cover"
                fetchPriority="high"
              />
            </div>
          </Reveal>
          <div className="flex flex-col gap-4">
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-ink-100 bg-ink-50/70 p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-700">Who it's for</p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-600">
                  {detail ? detail.audience : product.description}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="flex flex-wrap gap-2">
                {product.modules ? (
                  <span className="rounded-full border border-ink-100 bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-ink-700 shadow-soft">
                    {product.modules.length} modules included
                  </span>
                ) : null}
                {product.proof ? (
                  <span className="rounded-full border border-gold-200/70 bg-gold-50 px-3.5 py-1.5 text-[12.5px] font-semibold text-gold-800">
                    {product.proof.value} · {product.proof.label}
                  </span>
                ) : null}
                <span className="rounded-full border border-gold-200/70 bg-gold-50 px-3.5 py-1.5 text-[12.5px] font-semibold text-gold-800">
                  Cloud SaaS · subscription
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="text-[15px] leading-relaxed text-ink-500">{product.description}</p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ---------------- Pain → Outcome ---------------- */}
      {detail ? (
        <Section alt>
          <div className="grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch lg:gap-8">
            <Reveal className="h-full">
              <div className="h-full rounded-3xl border border-ink-100 bg-white p-7 shadow-soft sm:p-8">
                <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-400">
                  <span className="grid size-6 place-items-center rounded-full bg-ink-100 text-ink-500">
                    <X className="size-3.5" aria-hidden="true" />
                  </span>
                  The friction today
                </p>
                <ul className="mt-5 space-y-3.5">
                  {detail.painPoints.map((point, i) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: -14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ delay: i * 0.07, duration: 0.45, ease: [0.21, 0.61, 0.35, 1] }}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-600"
                    >
                      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-ink-300" aria-hidden="true" />
                      {point}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <div aria-hidden="true" className="hidden items-center lg:flex">
              <motion.span
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.25 }}
                className="grid size-12 place-items-center rounded-full bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-gold"
              >
                <ArrowRight className="size-5" />
              </motion.span>
            </div>
            <Reveal delay={0.1} className="h-full">
              <div className="h-full rounded-3xl border border-gold-300/70 bg-gradient-to-b from-gold-50 to-white p-7 shadow-soft sm:p-8">
                <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-700">
                  <span className="grid size-6 place-items-center rounded-full bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  With {product.name.split('—')[0].trim()}
                </p>
                <ul className="mt-5 space-y-3.5">
                  {detail.outcomes.map((point, i) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ delay: 0.1 + i * 0.07, duration: 0.45, ease: [0.21, 0.61, 0.35, 1] }}
                      className="flex items-start gap-2.5 text-[15px] font-medium leading-relaxed text-ink-700"
                    >
                      <Check className="mt-0.5 size-[18px] shrink-0 text-gold-600" aria-hidden="true" />
                      {point}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Section>
      ) : null}

      {/* ---------------- Capabilities ---------------- */}
      {detail ? (
        <Section>
          <SectionHeading
            eyebrow="Core capabilities"
            title="Built module-deep, not feature-thin"
            description={`Everything inside ${product.name} — each capability designed with the people who run it daily.`}
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {detail.capabilities.map((cap, i) => (
              <Reveal key={cap.title} delay={(i % 3) * 0.08} className="h-full">
                <div className="card-hover group h-full rounded-2xl border border-ink-100 bg-white p-6 shadow-soft hover:border-gold-300/70 hover:shadow-lift">
                  <span className="mb-5 inline-grid size-12 place-items-center rounded-xl border border-gold-200/70 bg-gold-50 text-gold-600 transition-all duration-400 group-hover:bg-gradient-to-b group-hover:from-gold-300 group-hover:to-gold-500 group-hover:text-ink-950 group-hover:shadow-gold">
                    <cap.icon className="size-[22px]" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-[17px] font-bold tracking-tight text-ink-900">{cap.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{cap.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      ) : null}

      {/* ---------------- Workflow + KPIs + Charts (dark band) ---------------- */}
      {detail ? (
        <section className="relative overflow-hidden bg-ink-950 py-20 lg:py-24">
          <div aria-hidden="true" className="absolute inset-0 bg-grid-dark" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-0 size-96 rounded-full bg-gold-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 bottom-0 size-96 rounded-full bg-gold-400/10 blur-3xl"
          />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            {/* workflow rail */}
            <SectionHeading
              dark
              eyebrow="How work flows"
              title="One connected workflow"
              description="Every record moves through one governed pipeline — visible to everyone who needs it."
            />
            <Reveal className="mt-12">
              <ol
                aria-label={`${product.name} workflow`}
                className="flex flex-wrap items-center justify-center gap-y-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:flex-nowrap sm:gap-y-0 sm:p-6"
              >
                {detail.workflow.map((step, i) => (
                  <li key={step} className="flex items-center">
                    {i > 0 ? (
                      <span aria-hidden="true" className="relative mx-2 h-[2px] w-5 overflow-hidden rounded-full bg-white/15 sm:mx-3 sm:w-9">
                        <motion.span
                          aria-hidden="true"
                          className="absolute inset-y-0 w-4 rounded-full bg-gradient-to-r from-transparent via-gold-400 to-transparent"
                          animate={{ left: ['-1rem', '110%'] }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: 'linear', delay: i * 0.25 }}
                        />
                      </span>
                    ) : null}
                    <span className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 sm:px-4">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-b from-gold-300 to-gold-500 font-display text-[11px] font-bold text-ink-950">
                        {i + 1}
                      </span>
                      <span className="whitespace-nowrap text-[13px] font-semibold text-white">{step}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* KPIs */}
            <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {detail.kpis.map((kpi, i) => (
                <Reveal key={kpi.label} delay={i * 0.07}>
                  <div className="card-hover h-full rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur transition-colors hover:border-gold-400/40 sm:p-6">
                    <p className="font-display text-2xl font-bold tracking-tight text-gold-300 sm:text-[1.7rem]">
                      {kpi.value}
                    </p>
                    <p className="mt-1.5 text-[13px] font-semibold text-white">{kpi.label}</p>
                    {kpi.delta ? <p className="mt-0.5 text-[12px] text-ink-400">{kpi.delta}</p> : null}
                  </div>
                </Reveal>
              ))}
            </div>

            {/* charts */}
            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              {detail.charts.map((chart) => (
                <ChartCard key={chart.title} chart={chart} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ---------------- Integrations + related case ---------------- */}
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          {detail ? (
            <div>
              <SectionHeading
                align="left"
                eyebrow="Integrations"
                title="Plays well with your stack"
                description="Connectors and APIs we already include — more are added per deployment."
              />
              <Reveal delay={0.1}>
                <ul className="mt-7 flex flex-wrap gap-2.5">
                  {detail.integrations.map((intg) => (
                    <li
                      key={intg}
                      className="flex items-center gap-2 rounded-full border border-ink-100 bg-white px-4 py-2 text-[13.5px] font-semibold text-ink-700 shadow-soft transition-colors hover:border-gold-300 hover:text-gold-700"
                    >
                      <Plug className="size-3.5 text-gold-600" aria-hidden="true" />
                      {intg}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ) : (
            <span className="hidden lg:block" />
          )}

          {relatedCase ? (
            <Reveal delay={0.15}>
              <Link
                to={`/products?case=${relatedCase.slug}`}
                className="card-hover group flex items-center gap-5 rounded-3xl border border-ink-100 bg-ink-950 p-6 shadow-lift sm:p-7"
              >
                <img
                  src={relatedCase.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="hidden h-24 w-36 shrink-0 rounded-2xl border border-white/15 object-cover sm:block"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-400">
                    Production case study
                  </p>
                  <p className="mt-1.5 font-display text-lg font-bold tracking-tight text-white group-hover:text-gold-200">
                    {relatedCase.title}
                  </p>
                  <p className="mt-1 text-[13.5px] text-ink-300">
                    {relatedCase.metrics[0].value} · {relatedCase.metrics[0].label} — and more
                  </p>
                </div>
                <ArrowUpRight
                  className="size-6 shrink-0 text-gold-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          ) : (
            <Reveal delay={0.15}>
              <div className="flex h-full flex-col justify-center rounded-3xl border border-gold-200/70 bg-gold-50 p-7">
                <p className="font-display text-lg font-bold text-ink-900">Early-adopter onboarding</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-600">
                  {product.name} is onboarding its next cohort now — early customers shape the roadmap and get
                  founder-rate pricing for year one.
                </p>
              </div>
            </Reveal>
          )}
        </div>

        {/* prev / next pager */}
        <Reveal className="mt-16 border-t border-ink-100 pt-8">
          <nav aria-label="More products" className="flex items-center justify-between gap-4">
            {prev ? (
              <Link
                to={`/products/${prev.slug}`}
                className="group flex min-w-0 items-center gap-3 text-left"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-ink-200 text-ink-500 transition-all group-hover:border-gold-400 group-hover:bg-gold-50 group-hover:text-gold-700">
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-400">Previous</span>
                  <span className="block truncate font-display text-[15px] font-bold text-ink-900 transition-colors group-hover:text-gold-700">
                    {prev.name}
                  </span>
                </span>
              </Link>
            ) : (
              <span />
            )}
            <Link
              to="/products"
              className="hidden text-[13px] font-semibold text-ink-500 transition-colors hover:text-gold-700 sm:block"
            >
              All products
            </Link>
            {next ? (
              <Link
                to={`/products/${next.slug}`}
                className="group flex min-w-0 items-center gap-3 text-right"
              >
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-400">Next</span>
                  <span className="block truncate font-display text-[15px] font-bold text-ink-900 transition-colors group-hover:text-gold-700">
                    {next.name}
                  </span>
                </span>
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-ink-200 text-ink-500 transition-all group-hover:border-gold-400 group-hover:bg-gold-50 group-hover:text-gold-700">
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </Reveal>
      </Section>

      <section className="bg-white pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <CTABand />
        </div>
      </section>

    </>
  )
}
