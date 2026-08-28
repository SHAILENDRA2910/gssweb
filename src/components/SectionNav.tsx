import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Boxes, Briefcase, Factory, Layers, Newspaper, Workflow } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../lib/utils'

const ITEMS = [
  { id: 'products', label: 'Products', icon: Briefcase },
  { id: 'workspace', label: 'Workspace', icon: Workflow },
  { id: 'services', label: 'Services', icon: Layers },
  { id: 'industries', label: 'Industries', icon: Factory },
  { id: 'stack', label: 'Tech Stack', icon: Boxes },
  { id: 'insights', label: 'Insights', icon: Newspaper },
]

/**
 * Floating pill navigation that appears after the hero, tracks the active
 * section via IntersectionObserver and smooth-scrolls to anchor targets.
 */
export default function SectionNav() {
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 460
      setVisible(window.scrollY > 640 && !nearBottom)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ITEMS.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActive(id)
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.nav
          aria-label="Jump to section"
          initial={{ opacity: 0, y: 28, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 28, x: '-50%' }}
          transition={{ duration: 0.35, ease: [0.21, 0.61, 0.35, 1] }}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-40 sm:bottom-6"
        >
          <div className="flex items-center gap-0.5 rounded-full border border-ink-100/80 bg-white/85 p-1.5 shadow-lift ring-1 ring-ink-950/[0.03] backdrop-blur-xl">
            {ITEMS.map((item) => {
              const Icon = item.icon
              const isActive = active === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={scrollTo(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  title={item.label}
                  className={cn(
                    'relative flex items-center gap-1.5 rounded-full px-3 py-2.5 text-[13px] font-semibold transition-all duration-300 sm:px-3.5',
                    isActive ? 'bg-ink-950 text-white shadow-md' : 'text-ink-500 hover:bg-ink-50 hover:text-ink-900',
                  )}
                >
                  <Icon
                    className={cn('size-4', isActive ? 'text-gold-300' : 'text-ink-400')}
                    aria-hidden="true"
                  />
                  <span className={cn('hidden', isActive ? 'md:inline' : 'sm:inline md:hidden')}>
                    {item.label}
                  </span>
                </a>
              )
            })}
            <span className="mx-1 hidden h-5 w-px bg-ink-100 sm:block" aria-hidden="true" />
            <Link
              to="/contact"
              className="group flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-b from-gold-300 to-gold-500 px-3.5 py-2 text-[13px] font-bold text-ink-950 shadow-gold transition-all hover:brightness-105 sm:px-4"
            >
              Let's Talk
              <ArrowRight
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </motion.nav>
      ) : null}
    </AnimatePresence>
  )
}
