import { AnimatePresence } from 'framer-motion'
import { ArrowUpRight, BookOpen, Briefcase, LayoutGrid, Library, MessageSquare } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import CTABand from '../components/CTABand'
import PageHero from '../components/PageHero'
import { ArticleModal, FaqAccordion, InsightCard, Section, SectionHeading } from '../components/blocks'
import { Reveal } from '../components/ui'
import { FAQS, INSIGHTS, PROJECTS, type Insight } from '../data/site'
import { cn, usePageMeta } from '../lib/utils'

const TABS = ['All', 'Insights', 'Case Studies', 'FAQs'] as const
type Tab = (typeof TABS)[number]

const PARAM_TO_TAB: Record<string, Tab> = {
  insights: 'Insights',
  'case-studies': 'Case Studies',
  faqs: 'FAQs',
}
const TAB_TO_PARAM: Record<Tab, string | null> = {
  All: null,
  Insights: 'insights',
  'Case Studies': 'case-studies',
  FAQs: 'faqs',
}

export default function Resources() {
  usePageMeta(
    'Resources — Insights, Case Studies & FAQs',
    'Playbooks on ERP rollouts, AI automation and digital growth, plus numbered case studies and straight answers about working with Gold Squirrel Studio.',
  )
  const [searchParams, setSearchParams] = useSearchParams()
  const [tab, setTab] = useState<Tab>(() => PARAM_TO_TAB[searchParams.get('tab') ?? ''] ?? 'All')
  const [article, setArticle] = useState<Insight | null>(null)

  useEffect(() => {
    const fromUrl = PARAM_TO_TAB[searchParams.get('tab') ?? '']
    if (fromUrl) setTab(fromUrl)
  }, [searchParams])

  const selectTab = (t: Tab) => {
    setTab(t)
    const p = TAB_TO_PARAM[t]
    setSearchParams(p ? { tab: p } : {}, { replace: true })
  }

  const counts = useMemo(
    () => ({ Insights: INSIGHTS.length, 'Case Studies': PROJECTS.length, FAQs: FAQS.length }),
    [],
  )

  const showInsights = tab === 'All' || tab === 'Insights'
  const showCases = tab === 'All' || tab === 'Case Studies'
  const showFaqs = tab === 'All' || tab === 'FAQs'

  return (
    <>
      <PageHero
        crumb="Resources"
        eyebrow="Resources"
        title={
          <>
            Insights, proof and <span className="text-gold-600">straight answers</span>
          </>
        }
        description="Field notes from ERP floors, exam halls and EV fleets — plus every case study with its numbers, and candid answers to the questions clients actually ask."
      />

      {/* Filter bar */}
      <div className="sticky top-[74px] z-30 border-y border-ink-100 bg-white/85 py-3.5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
          <LayoutGrid className="size-4 shrink-0 text-ink-400" aria-hidden="true" />
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => selectTab(t)}
              aria-pressed={tab === t}
              className={cn(
                'shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300',
                tab === t
                  ? 'border-gold-400 bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-gold'
                  : 'border-ink-200 bg-white text-ink-600 hover:border-gold-300 hover:text-ink-900',
              )}
            >
              {t}
              <span className={cn('ml-1.5 text-xs', tab === t ? 'text-ink-700' : 'text-ink-400')}>
                {t === 'All' ? INSIGHTS.length + PROJECTS.length + FAQS.length : counts[t]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Insights */}
      {showInsights ? (
        <Section className={cn(tab === 'Insights' && '!pt-14')}>
          {tab === 'All' ? (
            <div className="mb-12 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-gold-50 text-gold-600">
                <Library className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-[22px] font-bold tracking-tight text-ink-900">Insights & guides</h2>
                <p className="text-sm text-ink-500">Short, practical playbooks from live engagements.</p>
              </div>
            </div>
          ) : null}

          {/* Featured */}
          <Reveal>
            <button
              type="button"
              onClick={() => setArticle(INSIGHTS[0])}
              className="card-hover group grid w-full overflow-hidden rounded-3xl border border-ink-100 bg-white text-left shadow-soft hover:border-gold-300/70 hover:shadow-lift lg:grid-cols-[1.2fr_0.8fr]"
              aria-label={`Read featured article: ${INSIGHTS[0].title}`}
            >
              <div className="flex flex-col items-start gap-4 p-7 sm:p-10">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-950">
                    Featured
                  </span>
                  <span className="rounded-full border border-gold-200/70 bg-gold-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                    {INSIGHTS[0].category}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink-900 transition-colors group-hover:text-gold-700 sm:text-[1.7rem]">
                  {INSIGHTS[0].title}
                </h3>
                <p className="text-[15px] leading-relaxed text-ink-500">{INSIGHTS[0].excerpt}</p>
                <span className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-semibold text-gold-700">
                  Read the playbook · {INSIGHTS[0].minutes} min
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
              <div className="relative hidden overflow-hidden bg-ink-950 lg:block">
                <div aria-hidden="true" className="absolute inset-0 bg-grid-dark" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -right-16 size-64 rounded-full bg-gold-500/25 blur-3xl"
                />
                <div className="relative flex h-full items-center justify-center p-10">
                  <BookOpen className="size-28 text-gold-400/80" aria-hidden="true" />
                </div>
              </div>
            </button>
          </Reveal>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {INSIGHTS.slice(1).map((a, i) => (
              <InsightCard key={a.slug} article={a} index={i} onOpen={setArticle} />
            ))}
          </div>
        </Section>
      ) : null}

      {/* Case studies */}
      {showCases ? (
        <Section alt={tab === 'All'} className={cn(tab === 'Case Studies' && '!pt-14')}>
          {tab === 'All' ? (
            <div className="mb-12 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-gold-50 text-gold-600">
                <Briefcase className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-[22px] font-bold tracking-tight text-ink-900">Case studies</h2>
                <p className="text-sm text-ink-500">Every product, with its before-and-after numbers.</p>
              </div>
            </div>
          ) : (
            <SectionHeading
              eyebrow="Case studies"
              title="Proof with numbers"
              description="Each product opens as a full case study on the Products page — challenge, solution, delivery and metrics."
            />
          )}
          <div className="grid gap-4 lg:grid-cols-2">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.07}>
                <Link
                  to={`/products?case=${p.slug}`}
                  className="card-hover group flex items-center gap-5 rounded-2xl border border-ink-100 bg-white p-4 shadow-soft hover:border-gold-300/70 hover:shadow-lift"
                >
                  <img
                    src={p.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="hidden h-24 w-36 shrink-0 rounded-xl border border-ink-100 object-cover sm:block"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-ink-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                        {p.industry}
                      </span>
                      <span className="rounded-md bg-gold-50 px-2 py-0.5 text-[11px] font-semibold text-gold-700">
                        {p.metrics[0].value} · {p.metrics[0].label}
                      </span>
                    </div>
                    <h3 className="mt-2 truncate font-display text-[17px] font-bold tracking-tight text-ink-900 transition-colors group-hover:text-gold-700">
                      {p.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-[13.5px] text-ink-500">{p.overview}</p>
                  </div>
                  <ArrowUpRight
                    className="size-5 shrink-0 text-ink-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-600"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      ) : null}

      {/* FAQs */}
      {showFaqs ? (
        <Section className={cn(tab === 'FAQs' && '!pt-14')}>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              {tab === 'All' ? (
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-gold-50 text-gold-600">
                    <MessageSquare className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-[22px] font-bold tracking-tight text-ink-900">FAQs</h2>
                    <p className="text-sm text-ink-500">The pre-sales questions we hear most.</p>
                  </div>
                </div>
              ) : (
                <SectionHeading
                  align="left"
                  eyebrow="FAQs"
                  title="Straight answers"
                  description="Pricing, timelines, IP ownership and life after launch — answered the way we'd answer them on a call."
                />
              )}
              {tab === 'All' ? (
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink-500">
                  Pricing, timelines, IP ownership and life after launch — answered the way we'd answer them on a call.
                </p>
              ) : null}
            </div>
            <FaqAccordion items={FAQS} />
          </div>
        </Section>
      ) : null}

      <section className="bg-white pb-24 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <CTABand />
        </div>
      </section>

      <AnimatePresence>
        {article ? <ArticleModal article={article} onClose={() => setArticle(null)} /> : null}
      </AnimatePresence>
    </>
  )
}
