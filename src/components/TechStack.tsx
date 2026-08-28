import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { TECH_STACK } from '../data/site'
import { cn } from '../lib/utils'
import { EASE, Reveal } from './ui'

const TAB_DEFS = [
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'databases', label: 'Databases' },
  { id: 'cloud', label: 'Cloud & BI' },
] as const

type TabId = (typeof TAB_DEFS)[number]['id']

/* map our stack onto the four reference tabs */
const TAB_MEMBERS: Record<TabId, string[]> = {
  frontend: ['React', 'TypeScript', 'Tailwind CSS'],
  backend: ['Laravel', 'Node.js', 'PHP', 'Python'],
  databases: ['MySQL', 'PostgreSQL'],
  cloud: ['Docker', 'Azure', 'AWS', 'Power BI', 'OpenAI'],
}

const BLURBS: Record<string, string> = {
  React: 'Component-driven product interfaces',
  TypeScript: 'Type-safe application code',
  'Tailwind CSS': 'Utility-first UI styling',
  Laravel: 'Elegant backend application framework',
  'Node.js': 'Event-driven API runtime',
  PHP: 'Battle-tested web logic',
  Python: 'Automation & data engines',
  MySQL: 'Reliable relational storage',
  PostgreSQL: 'Advanced relational workloads',
  Docker: 'Containerized code environments',
  Azure: 'Enterprise cloud hosting',
  AWS: 'Elastic global infrastructure',
  'Power BI': 'Executive dashboards & reports',
  OpenAI: 'Applied AI integrations',
}

export default function TechStack() {
  const [tab, setTab] = useState<TabId>('frontend')
  const items = TAB_MEMBERS[tab].map((name) => TECH_STACK.find((t) => t.name === name)!)

  const onKeyDown = (e: React.KeyboardEvent) => {
    const idx = TAB_DEFS.findIndex((t) => t.id === tab)
    if (e.key === 'ArrowRight') setTab(TAB_DEFS[(idx + 1) % TAB_DEFS.length].id)
    if (e.key === 'ArrowLeft') setTab(TAB_DEFS[(idx - 1 + TAB_DEFS.length) % TAB_DEFS.length].id)
  }

  return (
    <section aria-labelledby="tech-stack" className="relative overflow-hidden bg-ink-950 py-20 lg:py-24">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-dark" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 size-96 rounded-full bg-gold-500/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 size-96 rounded-full bg-gold-400/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-400">Robust infrastructure</p>
          <h2
            id="tech-stack"
            className="mt-4 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-5xl"
          >
            Technology Stack
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-ink-300">
            We engineer reliable, scalable architectures using advanced frameworks and stable cloud stacks.
          </p>
        </Reveal>

        {/* category tabs */}
        <Reveal delay={0.08}>
          <div
            role="tablist"
            aria-label="Technology categories"
            onKeyDown={onKeyDown}
            className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
          >
            {TAB_DEFS.map((t) => {
              const isActive = tab === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'rounded-full border px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] transition-all duration-300',
                    isActive
                      ? 'border-gold-400 bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-gold'
                      : 'border-white/15 bg-white/[0.04] text-white/60 hover:border-gold-400/40 hover:text-white',
                  )}
                >
                  {t.label}
                  <span className={cn('ml-1.5 text-[10px]', isActive ? 'text-ink-700' : 'text-white/30')}>
                    {TAB_MEMBERS[t.id].length}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* cards — only the active category shows */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.38, ease: EASE }}
              role="tabpanel"
              aria-label={TAB_DEFS.find((t) => t.id === tab)?.label}
              className={cn(
                'mx-auto grid gap-5 sm:grid-cols-2',
                items.length === 5
                  ? 'lg:grid-cols-5'
                  : items.length === 4
                    ? 'lg:grid-cols-4'
                    : items.length === 3
                      ? 'max-w-4xl lg:grid-cols-3'
                      : 'max-w-3xl lg:grid-cols-2',
              )}
            >
              {items.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.06, ease: EASE }}
                  className="card-hover group flex flex-col items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.045] px-6 py-8 text-center backdrop-blur hover:border-gold-400/40 hover:bg-white/[0.07]"
                >
                  <span
                    className="grid size-11 place-items-center rounded-xl transition-transform duration-400 group-hover:scale-110"
                    style={{ backgroundColor: `${t.color}22`, color: t.color }}
                  >
                    <t.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-gold-300">
                    {t.name}
                  </h3>
                  <p className="text-[13.5px] leading-snug text-ink-300">{BLURBS[t.name]}</p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
