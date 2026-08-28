import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS, PRODUCT_GROUPS, type Product } from '../data/site'
import { cn } from '../lib/utils'

/* ---------------------------------------------------------------- */
/* Page card                                                          */
/* ---------------------------------------------------------------- */

function PlateFront({ product, index, total }: { product: Product; index: number; total: number }) {
  const Icon = product.icon
  const group = PRODUCT_GROUPS.find((g) => g.id === product.group)
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-gold-200/80 bg-[#FEFDF8] text-left [backface-visibility:hidden]">
      {/* double gold plate frame */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 rounded-xl border-2 border-gold-400/25" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-4 rounded-lg border border-gold-400/15" />

      {/* product interface preview */}
      <div className="relative mt-4 px-5">
        <div className="img-zoom overflow-hidden rounded-xl border border-ink-100 shadow-soft">
          <img
            src={product.image}
            alt=""
            aria-hidden="true"
            loading={index > 1 ? 'lazy' : 'eager'}
            decoding="async"
            className="aspect-[16/9] w-full object-cover"
            draggable={false}
          />
        </div>
        <span className="absolute -top-1 left-8 rounded-full border border-gold-300/60 bg-gold-50 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold-700 shadow-soft">
          {group ? group.shortName : 'GSS'}
        </span>
      </div>

      {/* content */}
      <div className="relative flex flex-1 flex-col gap-1.5 px-7 pb-5 pt-4">
        <p className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-ink-300">
          <span>GSS Platform</span>
          <span className="text-gold-500">
            0{index + 1} / 0{total}
          </span>
        </p>
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-gold">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <h3 className="font-display text-[21px] font-bold leading-tight tracking-tight text-ink-900">
            {product.name}
          </h3>
        </div>
        <p className="text-[13.5px] leading-snug text-ink-500">{product.short}</p>
        {product.modules ? (
          <p className="mt-1 flex flex-wrap gap-x-2 gap-y-1 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-gold-700/90">
            {product.modules.slice(0, 4).map((m) => (
              <span key={m} className="flex items-center gap-1.5">
                <span className="size-1 rounded-full bg-gold-400" aria-hidden="true" />
                {m}
              </span>
            ))}
          </p>
        ) : (
          <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-ink-400">{product.description}</p>
        )}
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-300">
            Gold Squirrel Studio
          </span>
          <Link
            to={`/products/${product.slug}`}
            className="group inline-flex items-center gap-1 text-[12.5px] font-bold text-gold-700 transition-colors hover:text-gold-600"
          >
            Open platform
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </div>
  )
}

function PlateBack({ index }: { index: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-2xl border border-gold-200/70 bg-[#FBF7EC] [backface-visibility:hidden] [transform:rotateY(180deg)]">
      <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 rounded-xl border-2 border-gold-400/20" />
      <div className="flex h-full flex-col items-center justify-center gap-2">
        <img src="/images/brand/logo-squirrel.png" alt="" aria-hidden="true" className="h-10 w-auto opacity-80" />
        <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-ink-300">GSS Platforms</p>
        <p className="font-display text-4xl font-bold tabular-nums text-gold-300/80">0{index + 1}</p>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* Guide squirrel slots (percent anchors around the card's foot)      */
/* ---------------------------------------------------------------- */

const GUIDE_SLOTS = [
  { left: '2%', bottom: '-11%' },
  { left: '15%', bottom: '-13%' },
  { left: '27%', bottom: '-14.5%' },
  { left: '38%', bottom: '-15%' },
  { left: '50%', bottom: '-15%' },
  { left: '62%', bottom: '-14.5%' },
  { left: '74%', bottom: '-13%' },
  { left: '93%', bottom: '-11%' },
]

/* ---------------------------------------------------------------- */
/* Sketchbook                                                         */
/* ---------------------------------------------------------------- */

interface SketchbookProps {
  products: Product[]
  active: number
  onActiveChange: (next: number) => void
}

export default function Sketchbook({ products, active: page, onActiveChange }: SketchbookProps) {
  const total = products.length
  const [dragRot, setDragRot] = useState<number | null>(null)
  const [interacted, setInteracted] = useState(false)
  const dragging = dragRot !== null
  const startX = useRef(0)
  const prevPage = useRef(page)
  const draggedRef = useRef(false)

  /* after the user's first page change, the helper label recedes */
  useEffect(() => {
    if (prevPage.current !== page) {
      setInteracted(true)
      prevPage.current = page
    }
  }, [page])

  const goTo = useCallback(
    (i: number) => onActiveChange(Math.max(0, Math.min(total - 1, i))),
    [onActiveChange, total],
  )
  const next = useCallback(() => goTo(page + 1), [goTo, page])
  const prev = useCallback(() => goTo(page - 1), [goTo, page])
  const restart = () => goTo(0)

  const onPointerDown = (e: React.PointerEvent) => {
    if (page >= total) return
    startX.current = e.clientX
    ;(e.target as HTMLElement).closest('[data-page]')?.setPointerCapture?.(e.pointerId)
    setDragRot(-1)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragRot === null) return
    const dx = e.clientX - startX.current
    if (Math.abs(dx) > 8) draggedRef.current = true
    setDragRot(Math.max(-185, Math.min(12, dx * 0.55)))
  }
  const onPointerUp = useCallback(() => {
    setDragRot((r) => {
      if (r !== null && r < -55) window.requestAnimationFrame(next)
      return null
    })
  }, [next])

  /* keyboard support */
  const bookRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = bookRef.current
    if (!el) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    el.addEventListener('keydown', onKey)
    return () => el.removeEventListener('keydown', onKey)
  }, [next, prev])

  const slot = GUIDE_SLOTS[Math.min(page, GUIDE_SLOTS.length - 1)]
  const prevSlot = GUIDE_SLOTS[Math.min(prevPage.current, GUIDE_SLOTS.length - 1)]
  const facingLeft = parseFloat(slot.left) < parseFloat(prevSlot?.left ?? slot.left)

  return (
    <div className="flex w-full flex-col items-center" aria-label="GSS platform card deck — drag, swipe or use arrows to browse platforms">
      {/* book + guide squirrel */}
      <div className="relative">
        <div
          ref={bookRef}
          tabIndex={0}
          role="application"
          aria-label="Product cards. Use arrow keys, swipe, or the arrows to explore."
          className="group relative select-none outline-none [perspective:1600px]"
          style={{ width: 'min(430px, 88vw)', height: 'min(470px, 118vw)' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {products.map((product, i) => {
            const flipped = i < page
            const isTop = i === page && !flipped
            const dist = i - page
            const isDraggingTop = isTop && dragging

            const baseTarget = flipped
              ? { rotateY: -177, x: -10 - (page - i) * 3, scale: 1 }
              : { rotateY: 0, x: Math.min(14, dist * 7), scale: 1 - Math.min(4, dist) * 0.012 }

            const animate = isDraggingTop ? { rotateY: dragRot ?? 0, x: 0, scale: 1 } : baseTarget

            return (
              <motion.div
                key={product.slug}
                data-page={i}
                initial={{ rotateY: 0, x: 14, scale: 0.96, opacity: 0 }}
                animate={{ ...animate, opacity: dist < 0 || dist > 4 ? 0 : 1 }}
                transition={
                  isDraggingTop
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 165, damping: 23, delay: flipped ? (page - i) * 0.02 : dist * 0.03 }
                }
                style={{
                  transformStyle: 'preserve-3d',
                  transformOrigin: 'left center',
                  zIndex: flipped ? 40 + i : 100 - i,
                  touchAction: 'pan-y',
                  cursor: isTop ? 'grab' : 'default',
                }}
                className={cn(
                  'absolute inset-0 rounded-2xl transition-shadow duration-500',
                  isTop ? 'shadow-lift' : 'shadow-soft',
                )}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest('a')) return
                  // swallow the click that follows a drag release
                  if (draggedRef.current) {
                    draggedRef.current = false
                    return
                  }
                  if (isTop) next()
                }}
                aria-hidden={flipped}
                whileHover={isTop ? { y: -4 } : undefined}
              >
                <PlateFront product={product} index={i} total={total} />
                <PlateBack index={i} />
                {isTop && page < total ? (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 z-10 block overflow-hidden rounded-br-2xl [backface-visibility:hidden]"
                  >
                    <span className="itp-curl block size-14 origin-bottom-right bg-gradient-to-tl from-gold-300 via-gold-200 to-gold-50 opacity-70 shadow-soft" />
                  </span>
                ) : null}
              </motion.div>
            )
          })}

          {/* cover state */}
          <AnimatePresence>
            {page >= total ? (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-[90] flex flex-col items-center justify-center gap-4 rounded-2xl border border-gold-200/80 bg-[#FEFDF8] text-center shadow-lift"
              >
                <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 rounded-xl border-2 border-gold-400/25" />
                <img src="/images/brand/logo-squirrel.png" alt="" aria-hidden="true" className="h-12 w-auto" />
                <div>
                  <p className="font-display text-xl font-bold tracking-tight text-ink-900">The GSS platform library.</p>
                  <p className="mt-1 text-sm text-ink-500">
                    All {total} platforms, one spine. Work back through the pages.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={restart}
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-gold-300 to-gold-500 px-5 py-2.5 text-sm font-bold text-ink-950 shadow-gold transition-all hover:-translate-y-0.5 hover:brightness-105"
                >
                  <RotateCcw className="size-4 transition-transform duration-500 group-hover:-rotate-180" aria-hidden="true" />
                  Flip back to start
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* ---- the GSS guide squirrel — small, functional, never dominant ---- */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute z-[120] flex flex-col items-center"
          initial={false}
          animate={{ left: slot.left, bottom: slot.bottom }}
          transition={{ type: 'spring', stiffness: 340, damping: 26 }}
          style={{ transform: 'translateX(-50%)' }}
        >
          {/* helper label that recedes after first interaction */}
          <motion.span
            initial={false}
            animate={
              interacted
                ? { scale: 0.72, opacity: 0, y: 8 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            transition={{ duration: 0.45, ease: [0.21, 0.61, 0.35, 1] }}
            className="mb-0.5 whitespace-nowrap rounded-full border border-gold-300/70 bg-white/95 px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-[0.2em] text-gold-700 shadow-soft"
          >
            Explore GSS
          </motion.span>
          <motion.img
            key={page}
            initial={{ y: 0 }}
            animate={{ y: [0, -13, 0], rotate: facingLeft ? [0, 5, 0] : [0, -5, 0] }}
            transition={{ duration: 0.55, ease: [0.21, 0.61, 0.35, 1] }}
            src="/images/hero/gss-squirrel.webp"
            alt=""
            width={900}
            height={1350}
            className="h-10 w-auto drop-shadow-[0_8px_16px_rgba(140,105,45,0.3)] sm:h-11"
            style={{ transform: facingLeft ? 'scaleX(-1)' : 'none' }}
          />
        </motion.div>
      </div>

      {/* controls */}
      <div className="mt-8 flex items-center gap-4 sm:mt-9" role="group" aria-label="Card controls">
        <button
          type="button"
          onClick={prev}
          disabled={page === 0}
          aria-label="Previous platform"
          className="grid size-10 place-items-center rounded-full border border-ink-200 bg-white text-ink-600 shadow-soft transition-all hover:border-gold-400 hover:text-gold-700 disabled:opacity-35"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Platform pages">
          {products.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={i === page}
              aria-label={`Page ${i + 1}: ${p.name}`}
              onClick={() => goTo(i)}
              className={cn(
                // invisible padding grows the touch target without changing the visual dot
                '-my-1.5 h-1.5 rounded-full py-1.5 box-content transition-all duration-400',
                i === page ? 'w-5 bg-gold-500' : i < page ? 'w-1.5 bg-gold-300' : 'w-1.5 bg-ink-200 hover:bg-ink-300',
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          disabled={page >= total}
          aria-label="Next platform"
          className="grid size-10 place-items-center rounded-full border border-ink-200 bg-white text-ink-600 shadow-soft transition-all hover:border-gold-400 hover:text-gold-700 disabled:opacity-35"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
        <span className="hidden items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400 sm:flex">
          <ArrowRight className="size-3.5 text-gold-500" aria-hidden="true" />
          Swipe or tap to flip
        </span>
      </div>
    </div>
  )
}
