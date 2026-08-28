import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Sketchbook from './Sketchbook'
import { Eyebrow, Reveal, buttonClasses } from './ui'
import { PRODUCTS } from '../data/site'
import { cn } from '../lib/utils'

const STRIP_PRODUCTS = PRODUCTS.filter((p) => p.group === 'A' || p.group === 'B')

/* ---------------------------------------------------------------- */
/* Hero                                                               */
/* ---------------------------------------------------------------- */

export default function HeroAutomotive() {
  const [active, setActive] = useState(0)
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#FBFAF7] pb-8 pt-[6.75rem] sm:pt-28 lg:pt-[7.5rem]"
    >
      {/* ivory wash + faint grid + champagne glow */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#FBFAF7] via-[#FAF7EF] to-white" />
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/3 h-[460px] w-[700px] rounded-full bg-gold-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/3 h-[380px] w-[380px] rounded-full bg-gold-100/60 blur-3xl"
      />
      <p className="sr-only">
        Gold Squirrel Studio builds connected enterprise software with strong automotive expertise — browse all eight
        platforms in the interactive sketchbook.
      </p>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.46fr_0.54fr] lg:gap-6">
        {/* ---------------- Left: copy (unchanged) ---------------- */}
        <div className="flex flex-col items-start gap-6 pb-2">
          <Reveal y={14}>
            <Eyebrow>Automotive Expertise • Enterprise SaaS • Digital Engineering</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h1
              id="hero-heading"
              className="font-display text-[2.4rem] font-bold leading-[1.06] tracking-[-0.028em] text-ink-900 text-balance sm:text-[3.1rem] lg:text-[3.6rem]"
            >
              Software Built for Automotive.{' '}
              <span className="relative inline-block">
                <span className="text-gold-600">Designed to Scale Beyond.</span>
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 w-full"
                  viewBox="0 0 220 10"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 8C60 2.5 160 2.5 218 6.5"
                    stroke="#C99A3D"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.55"
                  />
                </svg>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="max-w-xl text-[17px] leading-[1.72] text-ink-500" style={{ letterSpacing: '-0.004em' }}>
              Connected SaaS platforms built around real-world automotive and manufacturing operations — designed to
              evolve across industries.
            </p>
          </Reveal>
          <Reveal delay={0.24} className="flex flex-wrap items-center gap-4">
            <Link to="/products" className={cn(buttonClasses('primary', 'lg'), 'group')}>
              Explore Our Platforms
              <ArrowRight
                className="size-[18px] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link to="/contact" className={cn(buttonClasses('secondary', 'lg'), 'group')}>
              Build With GSS
              <ArrowUpRight
                className="size-[18px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        {/* ---------------- Right: the GSS product sketchbook ---------------- */}
        <Reveal delay={0.22} y={30} className="flex min-w-0 justify-center lg:justify-end">
          <div className="w-full max-w-[520px]">
            <Sketchbook products={STRIP_PRODUCTS} active={active} onActiveChange={setActive} />
          </div>
        </Reveal>
        <p className="mt-1 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400 lg:hidden">
          Swipe through all {STRIP_PRODUCTS.length} platforms
        </p>
      </div>

      {/* ---------------- GSS platforms — editorial index ---------------- */}
      <Reveal y={10} className="relative mx-auto mt-2 max-w-7xl px-5 sm:px-8 lg:mt-4">
        <div className="border-t border-ink-100 py-6 lg:py-8">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-gold-700">GSS Platforms</p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-300">
              01–05 automotive foundation · 06–08 beyond automotive
            </p>
          </div>
          <ol className="grid gap-x-8 gap-y-0 sm:grid-cols-2 xl:grid-cols-4">
            {PRODUCTS.map((p, i) => {
              const workspaceIdx = STRIP_PRODUCTS.indexOf(p)
              const isActive = workspaceIdx >= 0 && workspaceIdx === active
              return (
                <li key={p.slug}>
                  <Link
                    to={`/products/${p.slug}`}
                    onMouseEnter={() => {
                      if (workspaceIdx >= 0) setActive(workspaceIdx)
                    }}
                    onFocus={() => {
                      if (workspaceIdx >= 0) setActive(workspaceIdx)
                    }}
                    className={cn(
                      'group flex items-baseline gap-3 border-b py-3.5 transition-colors duration-300',
                      isActive ? 'border-gold-400/90 bg-gold-50/60' : 'border-ink-100 hover:border-gold-300 hover:bg-ink-50/50',
                    )}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <span
                      className={cn(
                        'font-display text-[11px] font-bold tabular-nums transition-colors',
                        isActive ? 'text-gold-600' : 'text-ink-300',
                      )}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={cn(
                        'text-[13.5px] font-semibold tracking-tight transition-colors',
                        isActive ? 'text-ink-950' : 'text-ink-600 group-hover:text-ink-900',
                      )}
                    >
                      {p.name}
                    </span>
                    {i >= 5 ? (
                      <span className="ml-auto rounded-full border border-ink-100 bg-white px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-wider text-ink-400">
                        beyond
                      </span>
                    ) : null}
                    <ArrowUpRight
                      className={cn(
                        'size-3.5 transition-all duration-300',
                        i < 5 ? '' : 'ml-0',
                        isActive
                          ? '-translate-y-0.5 translate-x-0.5 text-gold-600 opacity-100'
                          : i >= 5
                            ? 'text-ink-300 group-hover:text-gold-600'
                            : 'ml-auto text-ink-300 opacity-0 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-600 group-hover:opacity-100',
                      )}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              )
            })}
          </ol>
        </div>
      </Reveal>
    </section>
  )
}
