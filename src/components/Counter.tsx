import { useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { STATS } from '../data/site'
import { Reveal } from './ui'

function useCountUp(target: number, active: boolean, duration = 1800) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return
    let raf = 0
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(target * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration])
  return value
}

export function Counter({ value, suffix, active }: { value: number; suffix: string; active: boolean }) {
  const current = useCountUp(value, active)
  return (
    <span className="tabular-nums">
      {current}
      <span className="text-gold-500">{suffix}</span>
    </span>
  )
}

/** Animated statistics band used on the home page. */
export function StatBand() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <Reveal y={18}>
      <div
        ref={ref}
        className="grid grid-cols-2 divide-ink-100 rounded-3xl border border-ink-100 bg-white shadow-soft md:grid-cols-4 md:divide-x"
      >
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-1 px-4 py-8 text-center">
            <p className="font-display text-4xl font-bold tracking-tight text-ink-900 lg:text-[2.6rem]">
              <Counter value={s.value} suffix={s.suffix} active={inView} />
            </p>
            <p className="text-[15px] font-semibold text-ink-800">{s.label}</p>
            <p className="text-[13px] text-ink-400">{s.sub}</p>
          </div>
        ))}
      </div>
    </Reveal>
  )
}
