import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowLeft, ArrowRight, ChevronDown, Menu, Plus, Star, X } from 'lucide-react'
import { NICHES, nicheBySlug } from '../niches/registry'
import { go } from '../lib/router'
import { Reveal, SplitWords, cx, ease } from '../components/ui'

export const scrollToId = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return
  const lenis = (window as unknown as { lenis?: { scrollTo: (t: HTMLElement, o: object) => void } }).lenis
  if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.3 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

/* ───────────────────────── Shell ───────────────────────── */

/** Applies a niche theme, plays the intro curtain and mounts the demo switcher. */
export function Shell({ slug, children, className }: { slug: string; children: ReactNode; className?: string }) {
  const n = nicheBySlug(slug)!
  return (
    <div className={cx(n.theme, 'min-h-screen bg-canvas font-sans text-ink', className)}>
      <Curtain label={n.brand} sub={n.niche} bg={n.swatch[1]} fg={n.swatch[0]} dot={n.swatch[2]} font={n.font} />
      {children}
      <DemoBar slug={slug} />
    </div>
  )
}

function Curtain({ label, sub, bg, fg, dot, font }: { label: string; sub: string; bg: string; fg: string; dot: string; font: string }) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      animate={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ delay: 0.75, duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      style={{ background: bg, color: fg }}
      className="pointer-events-none fixed inset-0 z-[120] flex flex-col items-center justify-center gap-3"
    >
      <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="flex items-center gap-2 font-['Plus_Jakarta_Sans'] text-xs uppercase tracking-[0.3em] opacity-70">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: dot }} />{sub}
      </motion.span>
      <span className="overflow-hidden">
        <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.6, ease }} className="block text-5xl tracking-tight sm:text-7xl" style={{ fontFamily: font }}>{label}</motion.span>
      </span>
    </motion.div>
  )
}

/** The floating showcase bar: how a prospect hops between niche demos. */
function DemoBar({ slug }: { slug: string }) {
  const i = NICHES.findIndex((n) => n.slug === slug)
  const n = NICHES[i]
  const prev = NICHES[(i - 1 + NICHES.length) % NICHES.length]
  const next = NICHES[(i + 1) % NICHES.length]
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ y: 120 }} animate={{ y: 0 }} transition={{ delay: 1.5, duration: 0.8, ease }}
      className="fixed inset-x-0 bottom-4 z-[90] flex justify-center px-3 font-['Plus_Jakarta_Sans']"
    >
      <div className="relative flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111]/90 p-1.5 text-white shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl">
        <button onClick={() => go('')} className="group flex h-10 items-center gap-2 rounded-full px-3 text-[13px] font-medium transition-colors hover:bg-white/10" aria-label="Back to Krafthouse">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[#d6f36b] text-[12px] font-bold text-[#111]">K</span>
          <span className="hidden sm:inline">Krafthouse</span>
        </button>
        <span className="h-6 w-px bg-white/15" />
        <button onClick={() => go(`work/${prev.slug}`)} aria-label={`Previous: ${prev.niche}`} className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-white/10"><ArrowLeft className="h-4 w-4" /></button>
        <button onClick={() => setOpen((o) => !o)} className="flex h-10 min-w-0 items-center gap-2 rounded-full px-2 text-left sm:px-3">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: n.swatch[2] }} />
          <span className="min-w-0">
            <span className="block truncate text-[13px] font-semibold leading-tight">{n.niche}</span>
            <span className="hidden text-[11px] leading-tight text-white/50 sm:block">Demo {i + 1} of {NICHES.length}</span>
          </span>
          <ChevronDown className={cx('h-3.5 w-3.5 shrink-0 transition-transform', open && 'rotate-180')} />
        </button>
        <button onClick={() => go(`work/${next.slug}`)} aria-label={`Next: ${next.niche}`} className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-white/10"><ArrowRight className="h-4 w-4" /></button>
        <button onClick={() => { go(''); window.setTimeout(() => scrollToId('contact'), 1300) }} className="hidden h-10 items-center rounded-full bg-[#d6f36b] px-4 text-[13px] font-semibold text-[#111] transition-transform hover:scale-[1.03] sm:flex">
          Get this website
        </button>

        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.25, ease }}
              className="absolute bottom-[calc(100%+10px)] left-1/2 w-[min(92vw,420px)] -translate-x-1/2 rounded-3xl border border-white/10 bg-[#111] p-2">
              <div className="grid grid-cols-2 gap-1">
                {NICHES.map((m, k) => (
                  <button key={m.slug} onClick={() => { setOpen(false); go(`work/${m.slug}`) }} className={cx('flex items-center gap-2.5 rounded-2xl px-3 py-2.5 text-left text-[13px] transition-colors', m.slug === slug ? 'bg-white/10' : 'hover:bg-white/5')}>
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-bold" style={{ background: m.swatch[2], color: m.swatch[2] === '#d4ff3a' || m.swatch[2] === '#f0c39a' || m.swatch[2] === '#c3d6a5' || m.swatch[2] === '#8cc63f' ? '#111' : '#fff' }}>{k + 1}</span>
                    <span className="truncate">{m.niche}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

/* ───────────────────────── Nav ───────────────────────── */

export interface NavProps {
  logo: ReactNode
  links: { id: string; label: string }[]
  cta: ReactNode
  id: string
  tone?: 'light' | 'glass-dark'
  topbar?: ReactNode
}

export function NicheNav({ logo, links, cta, id, tone = 'light', topbar }: NavProps) {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const [mobile, setMobile] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 20)
    setHidden(y > 500 && y > (scrollY.getPrevious() ?? 0))
  })
  const goTo = (s: string) => { setMobile(false); scrollToId(s) }

  return (
    <>
      <motion.header animate={{ y: hidden ? -130 : 0 }} transition={{ duration: 0.5, ease }} className="fixed inset-x-0 top-0 z-50">
        {topbar && (
          <div className={cx('overflow-hidden bg-pri text-[12px] font-medium text-on-pri transition-all duration-500', scrolled ? 'h-0 opacity-0' : 'h-9 opacity-100')}>
            <div className="container-x flex h-9 items-center justify-center gap-6 sm:justify-between">{topbar}</div>
          </div>
        )}
        <div className={cx('transition-all duration-500', scrolled ? (tone === 'glass-dark' ? 'bg-canvas/80 backdrop-blur-xl' : 'bg-canvas/85 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-xl') : 'bg-transparent')}>
          <div className="container-x flex h-[72px] items-center justify-between gap-4">
            <button onClick={() => goTo('top')} className="shrink-0">{logo}</button>
            <nav className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHover(null)}>
              {links.map((l) => (
                <button key={l.id} onMouseEnter={() => setHover(l.id)} onClick={() => goTo(l.id)} className={cx('relative z-0 h-9 rounded-full px-4 text-[13px] font-medium transition-colors duration-300', hover === l.id ? 'text-canvas' : 'text-ink/80')}>
                  {hover === l.id && <motion.span layoutId={`nav-${id}`} className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  {l.label}
                </button>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <span className="hidden sm:block">{cta}</span>
              <button onClick={() => setMobile(true)} aria-label="Open menu" className="grid h-10 w-10 place-items-center rounded-full bg-ink text-canvas lg:hidden"><Menu className="h-4 w-4" /></button>
            </div>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>
        {mobile && (
          <motion.div initial={{ clipPath: 'circle(0% at 95% 4%)' }} animate={{ clipPath: 'circle(150% at 95% 4%)' }} exit={{ clipPath: 'circle(0% at 95% 4%)' }} transition={{ duration: 0.65, ease }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink p-6 text-canvas">
            <div className="flex justify-end"><button onClick={() => setMobile(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full bg-canvas/10"><X className="h-5 w-5" /></button></div>
            <div className="mt-10 flex flex-col">
              {links.map((l, i) => (
                <motion.button key={l.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.05, duration: 0.5, ease }} onClick={() => goTo(l.id)}
                  className="flex items-center justify-between border-b border-canvas/10 py-4 text-left font-display text-3xl">
                  {l.label}<span className="text-sm opacity-40">0{i + 1}</span>
                </motion.button>
              ))}
            </div>
            <div className="mt-auto pb-20">{cta}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ───────────────────────── Pieces ───────────────────────── */

export function Title({ eyebrow, title, sub, center, className, action, size = 'md' }: { eyebrow?: ReactNode; title: (string | ReactNode)[]; sub?: ReactNode; center?: boolean; className?: string; action?: ReactNode; size?: 'md' | 'lg' }) {
  return (
    <div className={cx('flex flex-col gap-5', center ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between', className)}>
      <div className={cx(center && 'flex flex-col items-center')}>
        {eyebrow && <Reveal><div className="mb-4">{eyebrow}</div></Reveal>}
        <h2 className={cx('max-w-3xl font-display tracking-tight', size === 'lg' ? 'text-[40px] leading-[1.02] sm:text-6xl' : 'text-[34px] leading-[1.06] sm:text-5xl')}>
          <SplitWords parts={title} />
        </h2>
        {sub && <Reveal delay={0.12}><p className={cx('mt-4 max-w-lg text-[15px] leading-relaxed text-muted', center && 'mx-auto')}>{sub}</p></Reveal>}
      </div>
      {action && <Reveal delay={0.2}>{action}</Reveal>}
    </div>
  )
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx('inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-xs font-medium', className)}>{children}</span>
}

export function Stars({ n = 5, className }: { n?: number; className?: string }) {
  return <span className={cx('flex gap-0.5', className)}>{[...Array(n)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />)}</span>
}

export function Marquee({ items, className, fast, sep }: { items: ReactNode[]; className?: string; fast?: boolean; sep?: ReactNode }) {
  return (
    <div className={cx('relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]', className)}>
      <div className={cx('flex w-max items-center gap-10 hover:[animation-play-state:paused]', fast ? 'animate-marquee-fast' : 'animate-marquee')}>
        {[...items, ...items].map((it, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10">{it}{sep}</span>
        ))}
      </div>
    </div>
  )
}

export function FAQ({ items, className, tone = 'mist' }: { items: { q: string; a: string }[]; className?: string; tone?: 'mist' | 'line' }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className={cx('flex flex-col gap-3', className)}>
      {items.map((f, i) => {
        const on = open === i
        return (
          <Reveal key={f.q} delay={i * 0.05}>
            <div className={cx('overflow-hidden rounded-[22px] transition-colors duration-500', tone === 'mist' ? (on ? 'bg-ink text-canvas' : 'bg-mist') : cx('border', on ? 'border-ink' : 'border-line'))}>
              <button onClick={() => setOpen(on ? null : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
                <span className="text-[16px] font-medium">{f.q}</span>
                <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.4, ease }} className={cx('grid h-8 w-8 shrink-0 place-items-center rounded-full', on && tone === 'mist' ? 'bg-canvas text-ink' : 'bg-ink text-canvas')}><Plus className="h-4 w-4" /></motion.span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }}>
                    <p className={cx('px-6 pb-6 text-sm leading-relaxed', tone === 'mist' ? 'opacity-70' : 'text-muted')}>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}

export function Footer({ logo, blurb, cols, bottom, className }: { logo: ReactNode; blurb: string; cols: Record<string, string[]>; bottom?: ReactNode; className?: string }) {
  return (
    <footer className={cx('pb-28 pt-20', className)}>
      <div className="container-x">
        <div className="grid gap-10 border-b border-current/10 pb-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            {logo}
            <p className="mt-5 max-w-xs text-sm leading-relaxed opacity-60">{blurb}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {Object.entries(cols).map(([h, items]) => (
              <div key={h}>
                <p className="text-sm font-semibold">{h}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {items.map((it) => (
                    <li key={it}><a href="#" onClick={(e) => e.preventDefault()} className="group inline-flex items-center text-[13px] opacity-60 transition-opacity hover:opacity-100"><span className="mr-0 h-px w-0 bg-current transition-all duration-300 group-hover:mr-2 group-hover:w-3" />{it}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs opacity-60 sm:flex-row">
          {bottom ?? <p>© 2026 · Demo website by Krafthouse Studio</p>}
          <p>Privacy · Terms · Accessibility</p>
        </div>
      </div>
    </footer>
  )
}

/** Animated "typing" placeholder used by several hero search boxes. */
export function useTyping(words: string[], speed = 70, hold = 1400) {
  const [i, setI] = useState(0)
  const [txt, setTxt] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i % words.length]
    const t = window.setTimeout(() => {
      if (!del && txt === w) return setDel(true)
      if (del && txt === '') { setDel(false); setI((v) => v + 1); return }
      setTxt(del ? w.slice(0, txt.length - 1) : w.slice(0, txt.length + 1))
    }, !del && txt === w ? hold : del ? speed / 2 : speed)
    return () => window.clearTimeout(t)
  }, [txt, del, i, words, speed, hold])
  return txt
}
