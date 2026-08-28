import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Factory, Headset, Landmark } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS, PRODUCT_DETAILS } from '../data/site'
import { cn } from '../lib/utils'
import { EASE, Eyebrow, Reveal } from './ui'

/* ---------------------------------------------------------------- */
/* Domain chains — built only from existing GSS product data          */
/* ---------------------------------------------------------------- */

const DOMAINS = [
  {
    key: 'service',
    icon: Headset,
    label: 'Service network',
    need: 'After-sales requests hit every channel at once — calls, WhatsApp, walk-ins — and nobody owns the queue.',
    productSlug: 'service-quality-management',
    anchor: { left: '9%', top: '-4%' },
  },
  {
    key: 'dealer',
    icon: Landmark,
    label: 'Dealer operations',
    need: 'Enquiries rot in chats, bays idle while phones queue, and collections surface only at month-end.',
    productSlug: 'dealer-management-system',
    anchor: { left: '44%', top: '-4%' },
  },
  {
    key: 'erp',
    icon: Factory,
    label: 'Manufacturing / ERP',
    need: 'Four plants, four truths — spreadsheets disagree with bins, and closing the month takes nine days.',
    productSlug: 'erp-suite',
    anchor: { left: '79%', top: '-4%' },
  },
]

/* ---------------------------------------------------------------- */
/* Component                                                          */
/* ---------------------------------------------------------------- */

export default function DigitalWorkspace() {
  const [active, setActive] = useState(0)
  const domain = DOMAINS[active]
  const product = PRODUCTS.find((p) => p.slug === domain.productSlug)!
  const detail = PRODUCT_DETAILS[domain.productSlug]
  const stripModules = (product.modules ?? []).slice(0, 5)

  return (
    <section id="workspace" aria-labelledby="workspace-heading" className="relative overflow-hidden bg-white py-24 lg:py-28">
      {/* workspace texture */}
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-gold-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-[360px] w-[360px] rounded-full bg-gold-100/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex max-w-2xl flex-col items-start gap-4">
          <Eyebrow>GSS Digital Workspace</Eyebrow>
          <h2
            id="workspace-heading"
            className="font-display text-3xl font-bold tracking-tight text-ink-900 text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            From business need to <span className="text-gold-600">a running system</span>
          </h2>
          <p className="text-[17px] leading-relaxed text-ink-500">
            Pick an operation. Watch the thread run: need → platform → modules → operations → measurable outcome.
          </p>
        </Reveal>

        {/* domain switcher + guide squirrel */}
        <div className="relative mt-10">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute z-20 -translate-x-1/2"
            initial={false}
            animate={{ left: domain.anchor.left }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            style={{ top: domain.anchor.top }}
          >
            <img
              key={active}
              src="/images/hero/gss-squirrel.webp"
              alt=""
              width={900}
              height={1350}
              className="guide-hop h-10 w-auto drop-shadow-[0_8px_14px_rgba(140,105,45,0.28)]"
            />
          </motion.div>

          <div role="tablist" aria-label="Workspace domains" className="flex flex-wrap gap-2 pt-9">
            {DOMAINS.map((d, i) => {
              const Icon = d.icon
              const isActive = i === active
              return (
                <button
                  key={d.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(i)}
                  className={cn(
                    'group flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300 sm:px-5',
                    isActive
                      ? 'border-gold-400 bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-gold'
                      : 'border-ink-200 bg-white text-ink-600 hover:border-gold-300 hover:text-ink-950 hover:shadow-soft',
                  )}
                >
                  <Icon className={cn('size-4', isActive ? 'text-ink-950' : 'text-gold-600')} aria-hidden="true" />
                  {d.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* the chain: need → platform → modules → operations → outcome */}
        <AnimatePresence mode="wait">
          <motion.div
            key={domain.key}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative mt-8 rounded-3xl border border-ink-100 bg-gradient-to-b from-white to-ink-50/50 p-5 shadow-soft sm:p-7 lg:p-8"
          >
            {/* subtle live board header */}
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-ink-100 pb-5">
              <div className="flex items-center gap-3">
                <img src="/images/brand/logo-squirrel.png" alt="" aria-hidden="true" className="h-6 w-auto" />
                <span className="font-display text-[12px] font-bold uppercase tracking-[0.18em] text-ink-900">
                  GSS Workspace · {domain.label}
                </span>
              </div>
              <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                <span className="relative flex size-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                </span>
                Live chain
              </span>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.15fr_auto_1.15fr_auto_1.3fr_auto_1.1fr_auto_1.1fr] lg:items-stretch">
              {/* business need */}
              <ChainCard index={0} eyebrow="Business need" eyebrowTone="ink">
                <p className="text-[15px] font-medium leading-relaxed text-ink-700">{domain.need}</p>
              </ChainCard>

              <Connector />

              {/* platform */}
              <ChainCard index={1} eyebrow="GSS platform" eyebrowTone="gold" highlighted>
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-gold">
                    <product.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-[16px] font-bold tracking-tight text-ink-900">{product.name}</p>
                    <p className="text-[12px] text-ink-500">{product.short}</p>
                  </div>
                </div>
                <Link
                  to={`/products/${product.slug}`}
                  className="group mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-gold-700 transition-colors hover:text-gold-600"
                >
                  Open platform
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </ChainCard>

              <Connector />

              {/* modules */}
              <ChainCard index={2} eyebrow="Modules live" eyebrowTone="ink">
                <ul className="flex flex-wrap gap-1.5">
                  {stripModules.map((m, i) => (
                    <motion.li
                      key={m}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.15 + i * 0.07, type: 'spring', stiffness: 300, damping: 20 }}
                      className="rounded-lg border border-gold-200/70 bg-gold-50 px-2.5 py-1 text-[11.5px] font-semibold text-gold-800"
                    >
                      {m}
                    </motion.li>
                  ))}
                </ul>
              </ChainCard>

              <Connector />

              {/* operations */}
              <ChainCard index={3} eyebrow="Operations flow" eyebrowTone="ink">
                <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
                  {(detail?.workflow ?? []).map((step, i) => (
                    <li key={step} className="flex items-center gap-1.5">
                      {i > 0 ? <ArrowRight className="size-3 text-gold-500" aria-hidden="true" /> : null}
                      <span className="whitespace-nowrap text-[12px] font-semibold text-ink-700">{step}</span>
                    </li>
                  ))}
                </ol>
              </ChainCard>

              <Connector />

              {/* outcome */}
              <ChainCard index={4} eyebrow="Business outcome" eyebrowTone="gold" highlighted>
                <div className="grid gap-3">
                  {(detail?.kpis ?? []).slice(0, 2).map((kpi) => (
                    <div key={kpi.label} className="flex items-baseline justify-between gap-3">
                      <span className="font-display text-[22px] font-bold tabular-nums tracking-tight text-ink-900">
                        {kpi.value}
                      </span>
                      <span className="text-right text-[11.5px] font-medium leading-tight text-ink-500">
                        {kpi.label}
                      </span>
                    </div>
                  ))}
                </div>
              </ChainCard>
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-300">
          Switch domains to trace a different platform — the squirrel tracks your focus
        </p>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- */
/* Chain pieces                                                       */
/* ---------------------------------------------------------------- */

function ChainCard({
  children,
  eyebrow,
  eyebrowTone,
  highlighted = false,
  index,
}: {
  children: ReactNode
  eyebrow: string
  eyebrowTone: 'ink' | 'gold'
  highlighted?: boolean
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.45, ease: EASE }}
      className={cn(
        'flex h-full flex-col justify-between rounded-2xl border bg-white p-5',
        highlighted ? 'border-gold-300/80 shadow-gold' : 'border-ink-100 shadow-soft',
      )}
    >
      <p
        className={cn(
          'mb-3 text-[10px] font-bold uppercase tracking-[0.2em]',
          eyebrowTone === 'gold' ? 'text-gold-700' : 'text-ink-400',
        )}
      >
        {eyebrow}
      </p>
      {children}
    </motion.div>
  )
}

function Connector() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center lg:py-0">
      <motion.span
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.35 }}
        className="grid size-8 place-items-center rounded-full border border-gold-300/60 bg-white text-gold-600 shadow-soft max-lg:rotate-90"
      >
        <ArrowRight className="size-3.5" aria-hidden="true" />
      </motion.span>
    </div>
  )
}

