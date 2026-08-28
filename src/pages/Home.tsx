import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, BadgeCheck, Bot, Check, ChevronDown, LayoutGrid } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { StatBand } from '../components/Counter'
import CTABand from '../components/CTABand'
import HeroAutomotive from '../components/HeroAutomotive'
import DigitalWorkspace from '../components/DigitalWorkspace'
import SectionNav from '../components/SectionNav'
import {
  FaqAccordion,
  IndustryMarquee,
  ArticleModal,
  IndustryTabs,
  InsightCard,
  ProductLinkCard,
  Section,
  SectionHeading,
  ServiceCard,
} from '../components/blocks'
import TechStack from '../components/TechStack'
import { EASE, Eyebrow, Reveal, buttonClasses } from '../components/ui'
import {
  FAQS,
  INDUSTRIES,
  INSIGHTS,
  PRODUCTS,
  SERVICES,
  VALUES,
  type Insight,
} from '../data/site'
import { cn } from '../lib/utils'
import { usePageMeta } from '../lib/utils'

/* ---------------------------------------------------------------- */
/* About preview                                                     */
/* ---------------------------------------------------------------- */

const ABOUT_POINTS = [
  'End-to-end project management — one accountable team from idea to launch',
  'Customized technology solutions, fitted to your processes (not the other way round)',
  'Continuous innovation & growth through long-term support partnerships',
]

function AboutPreview() {
  return (
    <Section alt>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative">
          <div className="img-zoom overflow-hidden rounded-[1.8rem] border border-ink-100 shadow-lift">
            <img
              src="/images/about-studio.webp"
              alt="Gold Squirrel Studio team collaborating in their studio"
              loading="lazy"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-7 -right-4 hidden rounded-2xl border border-ink-100 bg-white p-5 shadow-lift sm:block lg:-right-8"
          >
            <div className="flex items-center gap-4">
              <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-b from-gold-300 to-gold-500 font-display text-xl font-bold text-ink-950 shadow-gold">
                10+
              </span>
              <div>
                <p className="font-display text-[15px] font-bold text-ink-900">Years of engineering</p>
                <p className="text-[13px] text-ink-500">Serving businesses since 2016</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col items-start gap-6">
          <SectionHeading
            align="left"
            eyebrow="About Gold Squirrel Studio"
            title={
              <>
                A technology partner obsessed with <span className="text-gold-600">real outcomes</span>
              </>
            }
            description="Gold Squirrel Studio is a software engineering and digital transformation company. We exist to solve real business problems — the manual workflows, disconnected systems and missed opportunities that quietly tax your growth every single day."
          />
          <Reveal delay={0.1}>
            <ul className="space-y-3.5">
              {ABOUT_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] font-medium leading-relaxed text-ink-700">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gold-100 text-gold-700">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.16} className="flex flex-wrap gap-4">
            <Link to="/about" className={cn(buttonClasses('secondary'), 'group')}>
              More about us
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link to="/contact" className={cn(buttonClasses('ghost'), 'group')}>
              <span className="border-b border-transparent transition-colors group-hover:border-gold-500">
                Partner with us
              </span>
              <ArrowUpRight className="size-4 text-gold-600" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>

      {/* Values */}
      <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.07} className="h-full">
            <div className="card-hover group h-full rounded-2xl border border-ink-100 bg-white p-6 shadow-soft hover:border-gold-300/70 hover:shadow-lift">
              <span className="mb-5 inline-grid size-12 place-items-center rounded-2xl bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-gold transition-transform duration-400 group-hover:-rotate-6 group-hover:scale-105">
                <v.icon className="size-[22px]" aria-hidden="true" />
              </span>
              <h3 className="font-display text-[17px] font-bold tracking-tight text-ink-900">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{v.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ---------------------------------------------------------------- */
/* Collapsible services                                              */
/* ---------------------------------------------------------------- */

function CustomServiceCard() {
  return (
    <Reveal delay={0.06} className="h-full">
      <div className="card-hover relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-ink-950 p-6 shadow-lift">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-dark" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 size-44 rounded-full bg-gold-500/25 blur-3xl"
        />
        <div className="relative">
          <span className="mb-5 inline-grid size-12 place-items-center rounded-xl border border-gold-400/30 bg-gold-400/10 text-gold-300">
            <Bot className="size-[22px]" aria-hidden="true" />
          </span>
          <h3 className="font-display text-[19px] font-bold tracking-tight text-white">Need something more custom?</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-300">
            If it involves software, data or design — a unique workflow, an unusual integration, a bold product idea —
            we can engineer it.
          </p>
        </div>
        <Link
          to="/services"
          className={cn(buttonClasses('dark-outline', 'sm'), 'group relative mt-6 self-start')}
        >
          Explore all services
          <ArrowRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </Reveal>
  )
}

function CollapsibleServiceGrid() {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="mt-14">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.slice(0, 6).map((s, i) => (
          <ServiceCard key={s.slug} service={s} index={i} />
        ))}
      </div>
      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            key="more-services"
            id="more-services"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid gap-5 pt-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.slice(6).map((s, i) => (
                <ServiceCard key={s.slug} service={s} index={i} />
              ))}
              <CustomServiceCard />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <div className="mt-9 flex justify-center">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls="more-services"
          className={cn(buttonClasses('secondary', 'md'), 'group')}
        >
          {expanded ? 'Show fewer services' : `Show all ${SERVICES.length} services`}
          <ChevronDown
            className={cn('size-4 text-gold-600 transition-transform duration-300', expanded && 'rotate-180')}
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* Home page                                                         */
/* ---------------------------------------------------------------- */

export default function Home() {
  usePageMeta(
    'Software Engineering & Digital Transformation',
    'Gold Squirrel Studio builds scalable ERP systems, business software, enterprise applications, websites, AI-powered solutions and digital experiences that accelerate business growth.',
  )
  const [article, setArticle] = useState<Insight | null>(null)

  return (
    <>
      <HeroAutomotive />
      <SectionNav />

      {/* Marquee */}
      <div className="border-y border-ink-100 bg-white py-5">
        <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-400">
          Trusted across industries
        </p>
        <IndustryMarquee industries={INDUSTRIES} />
      </div>

      {/* Stats */}
      <section aria-labelledby="stats-heading" className="bg-white py-20 lg:py-24">
        <h2 id="stats-heading" className="sr-only">
          Company statistics
        </h2>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <StatBand />
        </div>
      </section>

      <AboutPreview />

      {/* Products & solutions preview */}
      <Section id="products">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Our products"
            title="Proven SaaS products, ready to deploy"
            description="Eight platforms with production miles on them — we deploy the core, then tailor modules, integrations and reports to your business."
          />
          <Reveal delay={0.1}>
            <Link to="/products" className={cn(buttonClasses('secondary'), 'group shrink-0')}>
              View all products
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.slice(0, 3).map((p, i) => (
            <ProductLinkCard key={p.slug} product={p} index={i} />
          ))}
          <Reveal delay={0.24} className="h-full">
            <Link
              to="/products"
              className="card-hover group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-ink-950 p-6 shadow-lift"
            >
              <div aria-hidden="true" className="absolute inset-0 bg-grid-dark" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 size-40 rounded-full bg-gold-500/25 blur-3xl"
              />
              <div className="relative">
                <span className="mb-5 inline-grid size-12 place-items-center rounded-xl border border-gold-400/30 bg-gold-400/10 text-gold-300">
                  <LayoutGrid className="size-[22px]" aria-hidden="true" />
                </span>
                <h3 className="font-display text-[19px] font-bold tracking-tight text-white">
                  5 more in the catalogue
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-300">
                  COILOPS, QIK Leadz, TLM, Exam Portal and Superclasses — explore the full product family.
                </p>
              </div>
              <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300 transition-colors group-hover:text-gold-200">
                View all 8 products
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        </div>
      </Section>

      {/* GSS Digital Workspace — interactive chains */}
      <div id="workspace" className="scroll-mt-24">
        <DigitalWorkspace />
      </div>

      {/* Services */}
      <Section id="services" alt>
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Full-stack capability, <span className="text-gold-600">enterprise discipline</span>
            </>
          }
          description="Everything you need to digitize operations and grow — under one accountable roof. No hand-offs, no vendor ping-pong."
        />
        <CollapsibleServiceGrid />
      </Section>

      {/* Industries */}
      <Section id="industries">
        <SectionHeading
          eyebrow="Industries we serve"
          title="Deep domain context, not generic code"
          description="Pick your industry — see exactly what we build for businesses like yours, and the results we measure."
        />
        <div className="mt-14">
          <IndustryTabs industries={INDUSTRIES} />
        </div>
      </Section>

      {/* Tech stack — dark band */}
      <div id="stack" className="scroll-mt-24">
        <TechStack />
      </div>

      {/* Resources / insights */}
      <Section id="insights" alt>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Resources"
            title="Insights from the field"
            description="Short, honest playbooks from ERP floors, exam halls and EV fleets — written for operators, not marketers."
          />
          <Reveal delay={0.1}>
            <Link to="/resources" className={cn(buttonClasses('secondary'), 'group shrink-0')}>
              Browse all resources
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {INSIGHTS.slice(0, 3).map((a, i) => (
            <InsightCard key={a.slug} article={a} index={i} onOpen={setArticle} />
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="flex flex-col items-start gap-5">
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title="Questions, answered honestly"
              description="The things clients usually ask before starting — with the same directness you'll get throughout our engagement."
            />
            <Reveal delay={0.1}>
              <div className="flex items-center gap-3 rounded-2xl border border-gold-200 bg-gold-50 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950">
                  <BadgeCheck className="size-5" aria-hidden="true" />
                </span>
                <p className="text-sm leading-relaxed text-ink-700">
                  <span className="font-bold">Still unsure?</span> Book a free 30-minute discovery call — we'll tell you
                  plainly whether we're the right fit.
                </p>
              </div>
            </Reveal>
          </div>
          <FaqAccordion items={FAQS.slice(0, 5)} />
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-white pb-20 pt-4 lg:pb-28">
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
