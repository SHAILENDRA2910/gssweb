import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  Library,
  Mail,
  Menu,
  MessageSquare,
  Phone,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { COMPANY, NAV_LINKS, PRODUCTS_MENU, RESOURCES_MENU } from '../data/site'
import { cn } from '../lib/utils'
import { Logo, buttonClasses } from './ui'

type MenuKey = 'products' | 'resources'

const DESKTOP_ITEMS: Array<
  { type: 'link'; label: string; to: string } | { type: 'menu'; label: string; key: MenuKey }
> = [
  { type: 'link', label: 'Home', to: '/' },
  { type: 'link', label: 'About', to: '/about' },
  { type: 'menu', label: 'Products', key: 'products' },
  { type: 'link', label: 'Services', to: '/services' },
  { type: 'menu', label: 'Resources', key: 'resources' },
  { type: 'link', label: 'Contact', to: '/contact' },
]

const RESOURCE_ICONS: Record<string, typeof Library> = {
  'Insights & Guides': Library,
  'Case Studies': Briefcase,
  FAQs: MessageSquare,
}

const navItemCls = (active: boolean) =>
  cn(
    'relative flex items-center gap-1 rounded-full px-3 py-2 text-[14px] font-medium transition-colors duration-200 xl:px-3.5',
    active ? 'text-ink-950' : 'text-ink-500 hover:text-ink-900',
  )

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState<MenuKey | null>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const headerRef = useRef<HTMLElement>(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setMenu(null)
  }, [location.pathname, location.hash, location.search])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  /* Close mega menu on Escape / outside click */
  useEffect(() => {
    if (!menu) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(null)
    }
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMenu(null)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [menu])

  const openMenu = (m: MenuKey) => {
    window.clearTimeout(closeTimer.current)
    setMenu(m)
  }
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setMenu(null), 110)
  }
  const cancelClose = () => window.clearTimeout(closeTimer.current)

  const activeDot = (
    <motion.span
      layoutId="nav-active"
      aria-hidden="true"
      className="absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-gold-400"
      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
    />
  )

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleClose}
      onMouseEnter={cancelClose}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open || menu
          ? 'border-b border-ink-100/80 bg-white/85 shadow-[0_10px_40px_-24px_rgba(23,21,12,0.35)] backdrop-blur-xl'
          : 'bg-transparent',
      )}
    >
      <div className="relative mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2"
        >
          {DESKTOP_ITEMS.map((item) => {
            if (item.type === 'menu') {
              const isOpen = menu === item.key
              const activeRoute =
                item.key === 'products'
                  ? location.pathname.startsWith('/products')
                  : location.pathname.startsWith('/resources')
              return (
                <div key={item.key} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-controls={`panel-${item.key}`}
                    onClick={() => setMenu(isOpen ? null : item.key)}
                    onMouseEnter={() => openMenu(item.key)}
                    onFocus={() => openMenu(item.key)}
                    className={cn(navItemCls(isOpen || activeRoute), 'cursor-default')}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn('size-3.5 text-ink-400 transition-transform duration-300', isOpen && 'rotate-180')}
                      aria-hidden="true"
                    />
                    {activeRoute && !isOpen ? activeDot : null}
                  </button>
                  {item.key === 'resources' ? (
                    <AnimatePresence>
                      {isOpen ? (
                        <motion.div
                          id="panel-resources"
                          role="region"
                          aria-label="Resources menu"
                          initial={{ opacity: 0, y: -8, x: '-50%' }}
                          animate={{ opacity: 1, y: 0, x: '-50%' }}
                          exit={{ opacity: 0, y: -8, x: '-50%' }}
                          transition={{ duration: 0.2, ease: [0.21, 0.61, 0.35, 1] }}
                          className="absolute left-1/2 top-full z-50 w-[min(26rem,calc(100vw-2.5rem))] pt-3"
                        >
                          <div className="rounded-3xl border border-ink-100 bg-white/97 p-3 shadow-lift backdrop-blur-xl">
                            <ul className="flex flex-col">
                              {RESOURCES_MENU.map((res) => {
                                const Icon = RESOURCE_ICONS[res.name] ?? Library
                                return (
                                  <li key={res.name}>
                                    <Link
                                      to={res.to}
                                      onClick={() => setMenu(null)}
                                      className="group flex items-center gap-3.5 rounded-2xl px-4 py-3.5 transition-colors hover:bg-gold-50"
                                    >
                                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold-50 text-gold-600 transition-all group-hover:bg-gradient-to-b group-hover:from-gold-300 group-hover:to-gold-500 group-hover:text-ink-950">
                                        <Icon className="size-5" aria-hidden="true" />
                                      </span>
                                      <span>
                                        <span className="flex items-center gap-1.5 text-[14.5px] font-semibold text-ink-900 group-hover:text-gold-700">
                                          {res.name}
                                          <ArrowUpRight
                                            className="size-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                                            aria-hidden="true"
                                          />
                                        </span>
                                        <span className="block text-[12.5px] leading-snug text-ink-500">
                                          {res.desc}
                                        </span>
                                      </span>
                                    </Link>
                                  </li>
                                )
                              })}
                            </ul>
                            <div className="border-t border-ink-100 px-4 pb-2 pt-3">
                              <Link
                                to="/resources"
                                onClick={() => setMenu(null)}
                                className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-gold-700 transition-colors hover:text-gold-600"
                              >
                                Browse all resources
                                <ArrowRight
                                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                                  aria-hidden="true"
                                />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  ) : null}
                </div>
              )
            }
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onMouseEnter={() => setMenu(null)}
                onFocus={() => setMenu(null)}
                className={({ isActive }) => navItemCls(isActive)}
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive ? activeDot : null}
                  </>
                )}
              </NavLink>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={COMPANY.phoneHref}
            className="group hidden items-center gap-2 rounded-full px-3 py-2 text-[13.5px] font-semibold text-ink-600 transition-colors hover:text-ink-950 xl:flex"
          >
            <span className="grid size-8 place-items-center rounded-full bg-gold-50 text-gold-600 transition-colors group-hover:bg-gold-400 group-hover:text-ink-950">
              <Phone className="size-[15px]" aria-hidden="true" />
            </span>
            {COMPANY.phone}
          </a>
          <Link
            to="/contact"
            className={cn(buttonClasses('primary', 'sm'), 'group')}
            onMouseEnter={() => setMenu(null)}
          >
            Let's Talk
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid size-11 place-items-center rounded-xl border border-ink-100 bg-white text-ink-800 shadow-soft lg:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {/* ---- Mega menu panels (desktop) ---- */}
      <AnimatePresence>
        {menu === 'products' ? (
          <motion.div
            key={menu}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.21, 0.61, 0.35, 1] }}
            className="absolute inset-x-0 top-full hidden lg:block"
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            <div className="mx-auto max-w-7xl px-5 pb-3 pt-3 sm:px-8">
              {menu === 'products' ? (
                <div
                  id="panel-products"
                  role="region"
                  aria-label="Products and solutions menu"
                  className="rounded-3xl border border-ink-100 bg-white/97 p-7 shadow-lift backdrop-blur-xl"
                >
                  <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
                    {PRODUCTS_MENU.map((cat) => (
                      <div key={cat.name}>
                        <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                          <span className="size-1.5 rounded-full bg-gold-400" aria-hidden="true" />
                          {cat.name}
                        </p>
                        <ul className="space-y-0.5">
                          {cat.items.map((item) => (
                            <li key={item.name}>
                              <Link
                                to={item.to}
                                onClick={() => setMenu(null)}
                                className="group -mx-2 flex flex-col gap-0.5 rounded-xl px-2 py-2 transition-colors hover:bg-gold-50"
                              >
                                <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-900 transition-colors group-hover:text-gold-700">
                                  {item.name}
                                  <ArrowUpRight
                                    className="size-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                                    aria-hidden="true"
                                  />
                                </span>
                                <span className="text-[12.5px] leading-snug text-ink-500">{item.desc}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink-100 pt-5">
                    <p className="text-[13px] text-ink-400">
                      Built for manufacturing, education, automotive and logistics teams.
                    </p>
                    <Link
                      to="/products"
                      onClick={() => setMenu(null)}
                      className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-gold-700 transition-colors hover:text-gold-600"
                    >
                      View all products
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.21, 0.61, 0.35, 1] }}
            className="overflow-hidden border-t border-ink-100 bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Mobile"
              className="flex max-h-[calc(100dvh-74px)] flex-col gap-1 overflow-y-auto px-5 py-6"
            >
              {NAV_LINKS.map((link, i) => {
                const isHash = link.to.includes('#')
                const rowCls = (active: boolean) =>
                  cn(
                    'flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-lg font-semibold transition-colors',
                    active ? 'bg-gold-50 text-gold-700' : 'text-ink-800 hover:bg-ink-50',
                  )
                return (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + i * 0.04, duration: 0.3 }}
                  >
                    {isHash ? (
                      <Link to={link.to} className={rowCls(false)}>
                        {link.label}
                        <ArrowRight className="size-4 opacity-40" aria-hidden="true" />
                      </Link>
                    ) : (
                      <NavLink to={link.to} className={({ isActive }) => rowCls(isActive)}>
                        {link.label}
                        <ArrowRight className="size-4 opacity-40" aria-hidden="true" />
                      </NavLink>
                    )}
                  </motion.div>
                )
              })}

              <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-ink-50 p-4">
                <a href={COMPANY.phoneHref} className="flex items-center gap-3 text-sm font-semibold text-ink-800">
                  <span className="grid size-9 place-items-center rounded-full bg-white text-gold-600 shadow-soft">
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  {COMPANY.phone}
                </a>
                <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 text-sm font-semibold text-ink-800">
                  <span className="grid size-9 place-items-center rounded-full bg-white text-gold-600 shadow-soft">
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  {COMPANY.email}
                </a>
                <Link to="/contact" className={cn(buttonClasses('primary', 'md'), 'mt-2 w-full')}>
                  Let's Talk
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
