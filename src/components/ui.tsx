import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { cn } from '../lib/utils'

export const EASE: [number, number, number, number] = [0.21, 0.61, 0.35, 1]

/* ---------------------------------------------------------------- */
/* Motion reveal wrapper                                             */
/* ---------------------------------------------------------------- */

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  once?: boolean
}

export function Reveal({ children, delay = 0, y = 26, className, once = true }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-70px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/* ---------------------------------------------------------------- */
/* Logo                                                              */
/* ---------------------------------------------------------------- */

export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <img
      src="/images/brand/logo-squirrel.png"
      alt=""
      aria-hidden="true"
      loading="eager"
      decoding="async"
      width={420}
      height={440}
      style={{ width: size, height: 'auto' }}
      className={cn('object-contain', className)}
    />
  )
}

export function Logo() {
  return (
    <Link to="/" className="group flex shrink-0 items-center" aria-label="Gold Squirrel Studio — home">
      <img
        src="/images/brand/logo-full.png"
        alt=""
        aria-hidden="true"
        width={940}
        height={353}
        className="h-11 w-auto transition-transform duration-500 group-hover:scale-[1.03] sm:h-[52px]"
      />
    </Link>
  )
}

/* ---------------------------------------------------------------- */
/* Eyebrow + Section heading                                         */
/* ---------------------------------------------------------------- */

export function Eyebrow({
  children,
  dark = false,
  className,
}: {
  children: ReactNode
  dark?: boolean
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em]',
        dark
          ? 'border-gold-400/25 bg-gold-400/10 text-gold-300'
          : 'border-gold-300/50 bg-gold-50 text-gold-700',
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-gold-400" aria-hidden="true" />
      {children}
    </span>
  )
}

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
  dark?: boolean
  className?: string
  maxWidth?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
  className,
  maxWidth = 'max-w-2xl',
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          'font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]',
          dark ? 'text-white' : 'text-ink-900',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'text-[17px] leading-relaxed',
            maxWidth,
            dark ? 'text-ink-300' : 'text-ink-500',
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}

/* ---------------------------------------------------------------- */
/* Buttons                                                           */
/* ---------------------------------------------------------------- */

type ButtonVariant = 'primary' | 'secondary' | 'dark-outline' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md'): string {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 select-none'
  const sizes: Record<ButtonSize, string> = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-[15px]',
    lg: 'px-7 py-3.5 text-base',
  }
  const variants: Record<ButtonVariant, string> = {
    primary:
      'bg-gradient-to-b from-gold-300 via-gold-400 to-gold-500 text-ink-950 shadow-gold hover:-translate-y-0.5 hover:brightness-[1.06] hover:shadow-lift active:translate-y-0',
    secondary:
      'border border-ink-200 bg-white text-ink-800 hover:-translate-y-0.5 hover:border-gold-400/70 hover:text-ink-950 hover:shadow-soft',
    'dark-outline':
      'border border-white/20 bg-white/5 text-white backdrop-blur hover:-translate-y-0.5 hover:border-gold-300/50 hover:bg-white/10',
    ghost: 'text-ink-600 hover:text-ink-950',
  }
  return cn(base, sizes[size], variants[variant])
}

export function PrimaryArrow({ className }: { className?: string }) {
  return (
    <svg
      className={cn('size-4 transition-transform duration-300 group-hover:translate-x-0.5', className)}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 8h11M9 3.5 13.5 8 9 12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
