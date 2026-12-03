import { useEffect, useRef, useState, type ReactNode, type ButtonHTMLAttributes } from 'react'
import { motion, useInView, animate } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { img } from '../lib/img'

export const ease = [0.22, 1, 0.36, 1] as const
export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/** Fade + lift into view once. The workhorse scroll reveal. */
export function Reveal({
  children, delay = 0, y = 28, className, once = true,
}: { children: ReactNode; delay?: number; y?: number; className?: string; once?: boolean }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, margin: '-60px 0px' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/** Masked word-by-word rise. Accepts strings and inline nodes (like image pills). */
export function SplitWords({
  parts, className, delay = 0, stagger = 0.06, inView = true,
}: { parts: (string | ReactNode)[]; className?: string; delay?: number; stagger?: number; inView?: boolean }) {
  const tokens: ReactNode[] = []
  parts.forEach((p, i) => {
    if (typeof p !== 'string') {
      tokens.push(<span key={`n${i}`}>{p}</span>)
      return
    }
    for (const w of p.split(/(\n| +)/)) {
      if (!w) continue
      tokens.push(w === '\n' ? '\n' : w.trim() ? w : ' ')
    }
  })
  let n = 0
  const anim = inView
    ? { whileInView: { y: '0%', rotate: 0 }, viewport: { once: true, margin: '-40px 0px' } }
    : { animate: { y: '0%', rotate: 0 } }
  return (
    <span className={className}>
      {tokens.map((t, i) => {
        if (t === ' ') return ' '
        if (t === null) return null
        if (t === '\n') return <br key={i} />
        const k = n++
        return (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom -mb-[0.08em]">
            <motion.span
              className="inline-block will-change-transform"
              initial={{ y: '105%', rotate: 4 }}
              {...anim}
              transition={{ duration: 0.95, delay: delay + k * stagger, ease }}
            >
              {t}
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}

/** Text that rolls up to a duplicate copy on hover of the nearest `.group`. */
export function RollText({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx('relative inline-flex overflow-hidden', className)}>
      <span className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">{children}</span>
      <span aria-hidden className="absolute inset-0 translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0">
        {children}
      </span>
    </span>
  )
}

/** Circle with an arrow that swings 45° on hover. */
export function ArrowDot({ tone = 'light', size = 'md', className }: { tone?: 'light' | 'dark'; size?: 'sm' | 'md'; className?: string }) {
  return (
    <span
      className={cx(
        'relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full transition-colors duration-500',
        size === 'sm' ? 'h-7 w-7' : 'h-9 w-9',
        tone === 'light' ? 'bg-canvas text-ink' : 'bg-ink text-canvas',
        className,
      )}
    >
      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:rotate-45" strokeWidth={2} />
    </span>
  )
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'dark' | 'light' | 'outline' | 'accent' | 'pri'
  arrow?: boolean
  size?: 'sm' | 'md'
}
export function Button({ variant = 'dark', arrow, size = 'md', className, children, ...rest }: BtnProps) {
  const styles = {
    dark: 'bg-ink text-canvas hover:bg-ink-soft',
    light: 'bg-canvas text-ink hover:bg-mist',
    pri: 'bg-pri text-on-pri hover:brightness-110',
    outline: 'border border-line bg-canvas text-ink hover:border-ink',
    accent: 'bg-accent text-ink hover:brightness-95',
  }[variant]
  return (
    <button
      {...rest}
      className={cx(
        'group relative inline-flex shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-full font-medium transition-all duration-300 active:scale-[0.97]',
        size === 'sm' ? 'h-9 px-4 text-[13px]' : 'h-12 px-6 text-sm',
        arrow && (size === 'sm' ? 'pr-1' : 'pr-1.5'),
        styles,
        className,
      )}
    >
      <RollText>{children}</RollText>
      {arrow && <ArrowDot tone={variant === 'dark' || variant === 'pri' ? 'light' : 'dark'} size={size === 'sm' ? 'sm' : 'md'} />}
    </button>
  )
}

/** Rounded image pill that sits inside a headline and widens on hover. */
export function InlinePic({ id, className, children }: { id: string; className?: string; children?: ReactNode }) {
  return (
    <span
      className={cx(
        'relative mx-[0.08em] inline-flex h-[0.78em] w-[1.55em] -translate-y-[0.06em] items-center justify-center overflow-hidden rounded-full align-middle transition-[width] duration-700 ease-out-expo hover:w-[2.1em]',
        className,
      )}
    >
      <img src={img(id, 400)} alt="" className="absolute inset-0 h-full w-full object-cover" />
      {children}
    </span>
  )
}

/** Animated number that counts up when scrolled into view. */
export function CountUp({ to, decimals = 0, prefix = '', suffix = '', duration = 1.8 }: { to: number; decimals?: number; prefix?: string; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px 0px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration, ease, onUpdate: setV })
    return () => c.stop()
  }, [inView, to, duration])
  return <span ref={ref} className="tabular-nums">{prefix}{v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>
}

/** Number that tweens smoothly whenever its value changes. */
export function Tween({ value, format }: { value: number; format: (n: number) => string }) {
  const [v, setV] = useState(value)
  const prev = useRef(value)
  useEffect(() => {
    const c = animate(prev.current, value, { duration: 0.6, ease, onUpdate: setV })
    prev.current = value
    return () => c.stop()
  }, [value])
  return <span className="tabular-nums">{format(v)}</span>
}

/** Segmented control with a sliding pill. `id` must be unique per instance. */
export function Segmented<T extends string>({
  id, options, value, onChange, className, size = 'md', tone = 'light',
}: { id: string; options: readonly T[]; value: T; onChange: (v: T) => void; className?: string; size?: 'sm' | 'md'; tone?: 'light' | 'white' }) {
  return (
    <div className={cx('relative flex rounded-full p-1', tone === 'light' ? 'bg-mist' : 'bg-canvas', className)} role="tablist">
      {options.map((o) => (
        <button
          key={o}
          role="tab"
          aria-selected={value === o}
          onClick={() => onChange(o)}
          className={cx(
            'relative z-0 flex-1 rounded-full font-medium transition-colors duration-300',
            size === 'sm' ? 'h-8 px-3 text-xs' : 'h-9 px-5 text-[13px]',
            value === o ? 'text-canvas' : 'text-muted hover:text-ink',
          )}
        >
          {value === o && (
            <motion.span layoutId={`seg-${id}`} className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
          )}
          {o}
        </button>
      ))}
    </div>
  )
}

/** Chip row where the active chip is a sliding black pill. */
export function ChipRow<T extends string>({ id, options, value, onChange, className }: { id: string; options: readonly T[]; value: T; onChange: (v: T) => void; className?: string }) {
  return (
    <div className={cx('flex flex-wrap gap-1.5', className)}>
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={cx(
            'relative z-0 h-8 rounded-full border px-3.5 text-xs font-medium transition-colors duration-300',
            value === o ? 'border-ink text-canvas' : 'border-line text-muted hover:border-ink/40 hover:text-ink',
          )}
        >
          {value === o && <motion.span layoutId={`chip-${id}`} className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          {o}
        </button>
      ))}
    </div>
  )
}

export function SectionHead({ title, sub, action, center, className }: { title: (string | ReactNode)[]; sub?: string; action?: ReactNode; center?: boolean; className?: string }) {
  return (
    <div className={cx('flex flex-col gap-6', center ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between', className)}>
      <div className={cx(center && 'flex flex-col items-center')}>
        <h2 className="heading max-w-3xl font-display text-[38px] sm:text-5xl lg:text-[58px]">
          <SplitWords parts={title} />
        </h2>
        {sub && (
          <Reveal delay={0.15}>
            <p className={cx('mt-4 max-w-md text-[15px] leading-relaxed text-muted', center && 'mx-auto')}>{sub}</p>
          </Reveal>
        )}
      </div>
      {action && <Reveal delay={0.2}>{action}</Reveal>}
    </div>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-ink" />
      {children}
    </span>
  )
}

/** Simple brand marks drawn inline (no third-party logos). */
export const Social = {
  linkedin: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={p.className}><path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z" /></svg>
  ),
  instagram: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={p.className}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
  ),
  x: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={p.className}><path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58L16.67 19.2Z" /></svg>
  ),
  facebook: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={p.className}><path d="M14 8V6.2c0-.86.2-1.2 1.2-1.2H17V2h-2.6C11.5 2 10.5 3.4 10.5 5.8V8H8v3h2.5v11H14V11h2.6l.4-3H14Z" /></svg>
  ),
}

/** True below the `sm` breakpoint (640px). */
export function useNarrow() {
  const [n, setN] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches)
  useEffect(() => {
    const m = window.matchMedia('(max-width: 639px)')
    const on = () => setN(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return n
}
