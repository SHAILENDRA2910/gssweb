import { motion } from 'framer-motion'
import type { ProductBarDatum, ProductDonutDatum, ProductLineDatum } from '../data/site'
import { EASE } from './ui'

const GOLD = '#d7b56e'
const INK_300 = '#c3beb1'

/* ---------------------------------------------------------------- */
/* Horizontal bars                                                   */
/* ---------------------------------------------------------------- */

export function BarChart({ data, unit = '' }: { data: ProductBarDatum[]; unit?: string }) {
  const max = Math.max(...data.map((d) => d.value))
  return (
    <div className="flex flex-col gap-3.5">
      {data.map((d, i) => (
        <div key={d.label} className="flex items-center gap-3">
          <span className="w-24 shrink-0 text-right text-[12px] font-medium text-ink-500 sm:w-28">{d.label}</span>
          <div className="relative h-7 min-w-0 flex-1 overflow-hidden rounded-lg bg-ink-100/70">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
              style={{ transformOrigin: 'left', width: `${(d.value / max) * 100}%` }}
              className="absolute inset-y-0 left-0 rounded-lg bg-gradient-to-r from-gold-200 via-gold-400 to-gold-600"
            />
          </div>
          <span className="w-12 shrink-0 text-right font-display text-[13px] font-bold tabular-nums text-ink-900">
            {d.value}
            {unit}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* Line / trend                                                      */
/* ---------------------------------------------------------------- */

export function LineChart({ data, unit = '' }: { data: ProductLineDatum[]; unit?: string }) {
  const W = 640
  const H = 210
  const PAD_X = 12
  const PAD_TOP = 26
  const PAD_BOTTOM = 34
  const values = data.map((d) => d.value)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  // padding band so lines never touch the frame
  const lo = min - span * 0.25
  const hi = max + span * 0.25

  const x = (i: number) => PAD_X + (i / (data.length - 1)) * (W - PAD_X * 2)
  const y = (v: number) => PAD_TOP + (1 - (v - lo) / (hi - lo)) * (H - PAD_TOP - PAD_BOTTOM)

  const points = data.map((d, i) => [x(i), y(d.value)] as const)
  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ')
  const areaPath = `${linePath} L${x(data.length - 1)},${H - PAD_BOTTOM} L${PAD_X},${H - PAD_BOTTOM} Z`

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Trend chart">
        <defs>
          <linearGradient id="line-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0.28" />
            <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="line-stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#b08d3f" />
            <stop offset="60%" stopColor="#d7b56e" />
            <stop offset="100%" stopColor="#e2c68a" />
          </linearGradient>
        </defs>
        {/* grid */}
        {[0.25, 0.5, 0.75].map((t) => (
          <line
            key={t}
            x1={PAD_X}
            x2={W - PAD_X}
            y1={PAD_TOP + t * (H - PAD_TOP - PAD_BOTTOM)}
            y2={PAD_TOP + t * (H - PAD_TOP - PAD_BOTTOM)}
            stroke="#efede6"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
        ))}
        {/* area */}
        <motion.path
          d={areaPath}
          fill="url(#line-fill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.1, delay: 0.5 }}
        />
        {/* line */}
        <motion.path
          d={linePath}
          fill="none"
          stroke="url(#line-stroke)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.4, ease: EASE }}
        />
        {/* dots + labels */}
        {points.map((p, i) => (
          <motion.g
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: 0.9 + i * 0.1, type: 'spring', stiffness: 300, damping: 18 }}
            style={{ transformOrigin: `${p[0]}px ${p[1]}px` }}
          >
            <circle cx={p[0]} cy={p[1]} r="5" fill="#fff" stroke="#b08d3f" strokeWidth="2.5" />
            <text
              x={p[0]}
              y={p[1] - 12}
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#1d1c18"
            >
              {data[i].value}
              {unit}
            </text>
            <text x={p[0]} y={H - 10} textAnchor="middle" fontSize="11.5" fill={INK_300} fontWeight="600">
              {data[i].label}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* Donut                                                             */
/* ---------------------------------------------------------------- */

const DONUT_COLORS = ['#b08d3f', '#d7b56e', '#e2c68a', '#ede3cb', '#f5ecd7']

export function DonutChart({ data }: { data: ProductDonutDatum[] }) {
  const total = data.reduce((s, d) => s + d.value, 0)
  const R = 15.9155 // circumference = 100
  let offset = 25 // start at 12 o'clock

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
      <div className="relative size-44 shrink-0">
        <svg viewBox="0 0 42 42" className="size-full -rotate-0" role="img" aria-label="Distribution chart">
          <circle cx="21" cy="21" r={R} fill="none" stroke="#efede6" strokeWidth="5" />
          {data.map((d, i) => {
            const frac = (d.value / total) * 100
            const off = offset
            offset -= frac
            return (
              <motion.circle
                key={d.label}
                cx="21"
                cy="21"
                r={R}
                fill="none"
                stroke={DONUT_COLORS[i % DONUT_COLORS.length]}
                strokeWidth="5"
                strokeLinecap="butt"
                strokeDasharray={`${frac} ${100 - frac}`}
                initial={{ strokeDashoffset: -off + frac }}
                whileInView={{ strokeDashoffset: -off }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: EASE }}
              />
            )
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl font-bold tabular-nums text-ink-900">100%</span>
          <span className="text-[10.5px] font-semibold uppercase tracking-wider text-ink-400">share</span>
        </div>
      </div>
      <ul className="w-full min-w-0 flex-1 space-y-2.5">
        {data.map((d, i) => (
          <motion.li
            key={d.label}
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: 0.2 + i * 0.08, duration: 0.45, ease: EASE }}
            className="flex items-center gap-2.5"
          >
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-sm"
              style={{ backgroundColor: DONUT_COLORS[i % DONUT_COLORS.length] }}
            />
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-ink-600">{d.label}</span>
            <span className="font-display text-[13.5px] font-bold tabular-nums text-ink-900">{d.value}%</span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* Chart card (frame + title + chooser)                              */
/* ---------------------------------------------------------------- */

import type { ProductChart } from '../data/site'

export function ChartCard({ chart }: { chart: ProductChart }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, ease: EASE }}
      className="card-hover rounded-2xl border border-ink-100 bg-white p-6 shadow-soft hover:shadow-lift sm:p-7"
    >
      <figcaption className="mb-5">
        <h3 className="font-display text-[17px] font-bold tracking-tight text-ink-900">{chart.title}</h3>
        {chart.caption ? <p className="mt-1 text-[13px] text-ink-400">{chart.caption}</p> : null}
      </figcaption>
      {chart.type === 'bars' && chart.bars ? <BarChart data={chart.bars} unit={chart.unit} /> : null}
      {chart.type === 'line' && chart.line ? <LineChart data={chart.line} unit={chart.unit} /> : null}
      {chart.type === 'donut' && chart.donut ? <DonutChart data={chart.donut} /> : null}
    </motion.figure>
  )
}
