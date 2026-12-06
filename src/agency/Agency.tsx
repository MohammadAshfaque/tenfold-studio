import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useInView, useScroll, useTransform, animate, type MotionValue } from 'motion/react'
import {
  ArrowRight, ArrowUpRight, BadgeCheck, CalendarCheck, Camera, Check, Clock, Code2, Gauge, Gift, Info, KeyRound, LayoutGrid, MapPin,
  Menu, MessageCircle, Minus, Palette, PenLine, Phone, Plus, Quote, Rocket, Search, Send, ShieldCheck, Star, TrendingUp, Users, X, Zap,
} from 'lucide-react'
import { CountUp, Reveal, RollText, SplitWords, cx, ease, useNarrow } from '../components/ui'
import { FAQ, scrollToId } from '../kit/Kit'
import { NICHES, type Niche } from '../niches/registry'
import { go } from '../lib/router'
import { img } from '../lib/img'
import { notify } from '../lib/toast'

let seenIntro = false
const COBALT = '#3b5bff'
const TANGERINE = '#ff6b35'

export function Agency() {
  const [intro] = useState(() => !seenIntro)
  useEffect(() => { seenIntro = true }, [])
  const D = intro ? 1.5 : 0.15

  return (
    <div className="t-krafthouse dots min-h-screen bg-canvas font-sans text-ink">
      {intro && <Intro />}
      <Nav D={D} />
      <main>
        <Hero D={D} />
        <Statement />
        <QuoteBanner />
        <How />
        <MindMap />
        <Direct />
        <Benefits />
        <Work />
        <Pricing />
        <Contact />
        <Faq />
      </main>
      <SiteFooter />
    </div>
  )
}

/* ───────────────────────── Shared pieces ───────────────────────── */

/** Black or white text, whichever reads better on a hex background. */
function readableOn(hex: string) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] > 0.18 ? '#111' : '#fff'
}

function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cx('flex items-center gap-2', className)}>
      <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-accent font-display text-[20px] font-extrabold leading-none text-[#121211] shadow-[inset_0_-2px_0_rgba(0,0,0,0.12)]">k</span>
      <span className={cx('font-display text-[21px] font-bold tracking-[-0.045em]', light ? 'text-white' : 'text-ink')}>krafthouse</span>
    </span>
  )
}

/** The studio's button: rounded-square, mono label, a little gloss. */
function KBtn({ children, onClick, tone = 'dark', arrow, className, type = 'button' }: { children: ReactNode; onClick?: () => void; tone?: 'dark' | 'lime' | 'white' | 'ghost'; arrow?: boolean; className?: string; type?: 'button' | 'submit' }) {
  const tones = {
    dark: 'bg-ink text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_14px_28px_-14px_rgba(0,0,0,0.7)]',
    lime: 'bg-accent text-[#121211] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_14px_28px_-16px_rgba(90,110,0,0.7)]',
    white: 'bg-white text-ink ring-1 ring-ink/10 shadow-[0_10px_24px_-16px_rgba(0,0,0,0.4)]',
    ghost: 'bg-white/10 text-white ring-1 ring-white/15 hover:bg-white hover:text-ink',
  }[tone]
  return (
    <button type={type} onClick={onClick}
      className={cx('group relative inline-flex h-12 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-[14px] px-6 font-mono text-[13px] font-medium tracking-tight transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]', tones, className)}>
      <RollText>{children}</RollText>
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />}
    </button>
  )
}

const Em = ({ children }: { children: ReactNode }) => <em className="font-serif font-normal italic tracking-[-0.015em]">{children}</em>

function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink ring-1 ring-ink/10', className)}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: COBALT }} />{children}
    </span>
  )
}

function Head({ tag, a, b, sub, className, center = true, children }: { tag?: string; a: string; b: string; sub?: string; className?: string; center?: boolean; children?: ReactNode }) {
  return (
    <div className={cx('flex flex-col', center ? 'items-center text-center' : 'items-start', className)}>
      {tag && <Reveal><Tag>{tag}</Tag></Reveal>}
      <h2 className={cx('font-display text-[40px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-[68px]', tag && 'mt-5')}>
        <SplitWords parts={[a, ' ', <Em>{b}</Em>]} />
      </h2>
      {sub && <Reveal delay={0.12}><p className={cx('mt-5 max-w-xl text-[16px] leading-relaxed text-muted sm:text-[17px]', center && 'mx-auto')}>{sub}</p></Reveal>}
      {children}
    </div>
  )
}

/* Hand-drawn marks. Each path draws itself on when it scrolls into view. */
const PATHS = {
  loop: 'M18 150 C 30 70, 120 30, 118 96 S 40 170, 78 124 S 176 36, 186 92',
  zig: 'M14 46 L44 156 L74 46 L104 156 L134 46 L164 156',
  spiral: 'M100 100 m0 -6 a6 6 0 1 1 -6 6 a14 14 0 1 1 14 14 a24 24 0 1 1 -24 -24 a36 36 0 1 1 36 36 a52 52 0 1 1 -52 -52',
  wave: 'M8 110 Q 32 50 56 110 T 104 110 T 152 110 T 200 110',
  hook: 'M30 30 C 160 20, 180 120, 100 130 C 40 136, 50 70, 110 80',
} as const

function Scribble({ path, color, width = 14, className, delay = 0 }: { path: keyof typeof PATHS; color: string; width?: number; className?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 210 200" fill="none" aria-hidden className={cx('pointer-events-none absolute', className)}>
      <motion.path d={PATHS[path]} stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay, ease: 'easeInOut' }} />
    </svg>
  )
}

function Dashes({ color, className }: { color: string; className?: string }) {
  const marks = [[20, 30, 30], [60, 18, -20], [95, 42, 40], [30, 80, -35], [75, 92, 15], [112, 78, -10], [52, 128, 50], [98, 135, -40], [130, 120, 25]]
  return (
    <svg viewBox="0 0 160 160" aria-hidden className={cx('pointer-events-none absolute', className)}>
      {marks.map(([x, y, r], i) => (
        <motion.rect key={i} x={x} y={y} width="9" height="24" rx="4.5" fill={color} transform={`rotate(${r} ${x + 4} ${y + 12})`}
          initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.06, type: 'spring', stiffness: 300, damping: 14 }}
          style={{ transformOrigin: `${x + 4}px ${y + 12}px` }} />
      ))}
    </svg>
  )
}

const BURST = Array.from({ length: 36 }, (_, i) => { const r = i % 2 ? 41 : 50, a = (i / 36) * Math.PI * 2; return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}` }).join(' ')
function Burst({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div animate={{ rotate: [-10, 6, -10] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} className={cx('grid place-items-center', className)}>
      <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 h-full w-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.25)]"><polygon points={BURST} fill="#121211" /></svg>
      <span className="relative text-center font-mono text-[12px] font-semibold uppercase leading-[1.25] tracking-wider text-accent sm:text-[13px]">{children}</span>
    </motion.div>
  )
}

/* ───────────────────────── Intro + nav ───────────────────────── */

function Intro() {
  const [n, setN] = useState(0)
  useEffect(() => { const c = animate(0, 11, { duration: 1, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => setN(Math.round(v)) }); return () => c.stop() }, [])
  return (
    <motion.div initial={{ clipPath: 'inset(0 0 0% 0)' }} animate={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ delay: 1.15, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="pointer-events-none fixed inset-0 z-[120] flex flex-col justify-between bg-[#121211] p-6 text-white sm:p-10">
      <div className="flex items-center justify-between gap-4"><Logo light /><span className="hidden font-mono text-xs text-white/50 sm:block">Websites for local businesses</span></div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <p className="font-display text-[34vw] font-bold leading-[0.8] tracking-[-0.06em] text-accent sm:text-[19vw]">{String(n).padStart(2, '0')}</p>
        <p className="max-w-[240px] pb-2 text-sm text-white/55 sm:text-right">Eleven niches. Eleven design systems. One studio.</p>
      </div>
    </motion.div>
  )
}

const LINKS = [
  { id: 'how', label: 'How it works' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'work', label: 'Work' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'faq', label: 'FAQs' },
]

function Nav({ D }: { D: number }) {
  const [active, setActive] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const ids = ['top', ...LINKS.map((l) => l.id), 'contact']
    const obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])
  const goTo = (id: string) => { setOpen(false); scrollToId(id) }

  return (
    <motion.header initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: D, duration: 0.8, ease }} className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-5">
      <div className="mx-auto max-w-[1060px] rounded-[20px] bg-[#121211]/95 text-white shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
        <div className="flex h-[62px] items-center justify-between gap-3 pl-4 pr-2">
          <button onClick={() => goTo('top')} aria-label="Krafthouse home"><Logo light /></button>
          <nav className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <button key={l.id} onClick={() => goTo(l.id)} className={cx('relative z-0 h-9 rounded-full px-4 text-[13px] font-medium transition-colors duration-300', active === l.id ? 'text-[#121211]' : 'text-white/70 hover:text-white')}>
                {active === l.id && <motion.span layoutId="k-nav" className="absolute inset-0 -z-10 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                {l.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden sm:block"><KBtn tone="ghost" onClick={() => goTo('contact')} className="h-11">Book a call</KBtn></span>
            <button onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="grid h-11 w-11 place-items-center rounded-[14px] bg-white/10 lg:hidden">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden lg:hidden">
              <div className="flex flex-col gap-1 border-t border-white/10 p-2">
                {LINKS.map((l, i) => (
                  <motion.button key={l.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }} onClick={() => goTo(l.id)}
                    className={cx('flex h-12 items-center justify-between rounded-[14px] px-4 text-left text-[15px] font-medium', active === l.id ? 'bg-accent text-[#121211]' : 'text-white/80 hover:bg-white/5')}>
                    {l.label}<span className="font-mono text-xs opacity-50">0{i + 1}</span>
                  </motion.button>
                ))}
                <KBtn tone="lime" arrow onClick={() => goTo('contact')} className="mt-1 w-full">Book a call</KBtn>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

const TAGLINE: Record<string, string> = {
  'real-estate': 'Find the home that fits', hvac: 'Cool again in 60 minutes', roofing: 'Roofs built to outlast', law: 'Counsel you can trust',
  'med-spa': 'Glow, quietly', accounting: 'Taxes, handled', dental: 'Smiles made simple', 'pest-control': 'Pest-free, guaranteed',
  garage: 'Fixed right, first time', gym: 'No excuses. Just iron.', cafe: 'Slow mornings start here',
}

function MiniSite({ n }: { n: Niche }) {
  const [bg, fg, acc] = n.swatch
  return (
    <button onClick={() => go(`work/${n.slug}`)} data-cursor="Open" className="group block w-[268px] shrink-0 text-left sm:w-[340px]">
      <div className="rounded-[18px] bg-white p-1.5 shadow-[0_28px_50px_-26px_rgba(0,0,0,0.55)] ring-1 ring-black/10 transition-transform duration-500 ease-out-expo group-hover:-translate-y-2 group-hover:-rotate-1">
        <div className="overflow-hidden rounded-[13px]" style={{ background: bg, color: fg }}>
          <div className="flex items-center justify-between gap-2 px-3.5 pt-3 text-[9px]">
            <span className="truncate text-[12px] font-semibold" style={{ fontFamily: n.font }}>{n.brand}</span>
            <span className="flex shrink-0 items-center gap-2.5 opacity-80"><span>Services</span><span className="hidden sm:inline">About</span>
              <span className="rounded-full px-2 py-0.5 font-semibold" style={{ background: acc, color: readableOn(acc) }}>Book</span></span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 p-3.5">
            <div className="flex flex-col justify-between">
              <p className="text-[19px] leading-[1.02] tracking-tight sm:text-[22px]" style={{ fontFamily: n.font }}>{TAGLINE[n.slug] ?? n.brand}</p>
              <span className="mt-3 w-fit rounded-full px-2.5 py-1 text-[9px] font-semibold" style={{ background: acc, color: readableOn(acc) }}>Get started →</span>
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-xl">
              <img src={img(n.cover, 400)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-110" />
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 flex items-center gap-2 px-1 text-[13px] font-medium text-[#121211]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#121211]" />{n.niche}
        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
      </p>
    </button>
  )
}

const CLIENTS = [
  { n: 'Northside Plumbing', f: 'font-display font-extrabold tracking-[-0.04em]' },
  { n: 'Oakline Dental', f: 'font-serif italic text-[22px]' },
  { n: 'RIDGE & CO', f: 'font-mono font-semibold tracking-[0.12em] text-[13px]' },
  { n: 'saltmarsh café', f: 'font-display font-medium tracking-[-0.03em] lowercase' },
  { n: 'PEAK PHYSIO', f: 'font-sans font-black tracking-[0.06em] text-[15px]' },
]

function Hero({ D }: { D: number }) {
  return (
    <section id="top" className="px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="relative overflow-hidden rounded-[28px] bg-accent text-[#121211] sm:rounded-[40px]">
        <div className="dots absolute inset-0 opacity-70" />
        <Scribble path="loop" color={COBALT} width={16} delay={D + 0.4} className="-left-16 top-[46%] hidden h-52 w-52 -rotate-12 lg:block lg:-left-6 lg:top-[38%] lg:h-60 lg:w-60" />
        <Dashes color={TANGERINE} className="right-6 top-24 hidden h-52 w-52 lg:block" />
        <Scribble path="zig" color="#121211" width={9} delay={D + 0.8} className="bottom-[46%] right-[9%] hidden h-20 w-20 rotate-12 lg:block" />

        <div className="relative mx-auto flex max-w-[1100px] flex-col items-center px-5 pt-28 text-center sm:pt-36 lg:pt-40">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.05 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/55 px-3.5 py-1.5 text-[13px] font-medium ring-1 ring-black/10 backdrop-blur">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70" style={{ background: COBALT }} /><span className="relative h-2 w-2 rounded-full" style={{ background: COBALT }} /></span>
            2 build slots open for January
          </motion.span>
          <h1 className="mt-6 font-display text-[clamp(34px,9.6vw,46px)] font-semibold leading-[0.98] tracking-[-0.05em] sm:text-[78px] lg:text-[100px]">
            <span className="block"><SplitWords inView={false} delay={D + 0.1} parts={['Websites that book']} /></span>
            <span className="block font-serif font-normal italic tracking-[-0.025em]"><SplitWords inView={false} delay={D + 0.3} parts={['jobs while you sleep']} /></span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.55, duration: 0.7 }} className="mt-6 max-w-[600px] text-[16px] leading-relaxed text-black/70 sm:text-[19px]">
            We design and build conversion-first websites for local businesses. One fixed price, live in 21 days, and no agency runaround.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.7, duration: 0.7 }} className="mt-9 flex flex-wrap justify-center gap-3">
            <KBtn arrow onClick={() => scrollToId('work')}>See the 11 demos</KBtn>
            <KBtn tone="white" onClick={() => scrollToId('pricing')}>View packages</KBtn>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D + 0.9 }} className="mt-7 flex items-center gap-3 text-[13px]">
            <div className="flex -space-x-2">
              {['1595152772835-219674b2a8a6', '1531123897727-8f129e1688ce', '1607990281513-2c110a25bd8c'].map((id) => <img key={id} src={img(id, 80)} alt="" className="h-8 w-8 rounded-full object-cover ring-2 ring-accent" />)}
            </div>
            <span className="flex items-center gap-1 font-semibold"><Star className="h-3.5 w-3.5 fill-[#121211]" /> 4.9</span>
            <span className="text-black/65">from 80+ <span className="hidden sm:inline">local business </span>owners</span>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.6, duration: 1.1, ease }} className="relative mt-14 sm:mt-20">
          <Burst className="absolute right-[6%] -top-14 z-10 h-28 w-28 sm:-top-16 sm:h-36 sm:w-36">Live<br />demos<br />→</Burst>
          <div className="overflow-hidden pb-8 pt-4 [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
            <div className="flex w-max gap-5 animate-marquee [animation-duration:60s] hover:[animation-play-state:paused] sm:gap-6">
              {[...NICHES, ...NICHES].map((n, i) => <MiniSite key={`${n.slug}-${i}`} n={n} />)}
            </div>
          </div>
        </motion.div>

        <div className="relative border-t border-black/10 px-5 py-7">
          <div className="mx-auto flex max-w-[1060px] flex-col items-center gap-5 md:flex-row md:justify-between">
            <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.1em] text-black/60">Trusted by 80+ local businesses</p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[18px] text-black/75">
              {CLIENTS.map((c) => <span key={c.n} className={c.f}>{c.n}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Statement ───────────────────────── */

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

const PROMISES = [
  { i: BadgeCheck, t: 'Fixed price, agreed up front' },
  { i: Rocket, t: 'Live in 21 days or less' },
  { i: PenLine, t: 'Edits until you love it' },
]

function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const words = 'No templates bought off a marketplace. No six-month timelines. No monthly retainer you can’t make sense of. Just a fast, good-looking site that turns visitors into booked jobs.'.split(' ')
  return (
    <section className="container-x py-24 text-center sm:py-32 lg:py-40">
      <h2 className="font-display text-[42px] font-semibold leading-[1] tracking-[-0.045em] sm:text-6xl lg:text-[76px]">
        <span className="block"><SplitWords parts={['All the website.']} /></span>
        <span className="block font-serif font-normal italic tracking-[-0.02em] text-muted"><SplitWords parts={['None of the hassle.']} delay={0.15} /></span>
      </h2>
      <p ref={ref} className="mx-auto mt-10 max-w-[820px] text-[22px] font-medium leading-[1.35] tracking-[-0.02em] sm:text-[30px]">
        {words.map((w, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}
      </p>
      <div className="mt-12 flex flex-wrap justify-center gap-3">
        {PROMISES.map(({ i: Icon, t }, k) => (
          <Reveal key={t} delay={k * 0.08}>
            <span className="inline-flex items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-4 text-[14px] font-medium ring-1 ring-ink/10">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-[#121211]"><Icon className="h-3.5 w-3.5" /></span>{t}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function QuoteBanner() {
  return (
    <section className="container-x">
      <Reveal>
        <div className="relative grid overflow-hidden rounded-[28px] bg-accent text-[#121211] sm:rounded-[36px] md:grid-cols-[1.35fr_1fr]">
          <div className="dots absolute inset-0 opacity-60" />
          <div className="relative flex flex-col items-center justify-center px-7 py-14 text-center sm:px-14 sm:py-20">
            <Quote className="h-9 w-9" />
            <p className="mt-5 max-w-[17ch] font-display text-[32px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl">Your website is the first employee <Em>every</Em> customer meets.</p>
            <p className="mt-6 font-mono text-[12px] text-black/65">Krafthouse principle no. 01</p>
          </div>
          <div className="relative min-h-[300px]">
            <img src={img('1625047509168-a7026f36de04', 900)} alt="A mechanic at work in a local garage" className="absolute inset-0 h-full w-full object-cover grayscale contrast-125" />
            <Scribble path="hook" color={COBALT} width={12} className="-left-6 bottom-4 h-32 w-32" />
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* ───────────────────────── How it works ───────────────────────── */

function StepCard({ n, title, text, children, i }: { n: string; title: string; text: string; children: ReactNode; i: number }) {
  return (
    <Reveal delay={i * 0.1} className="h-full">
      <div className="flex h-full flex-col rounded-[26px] bg-white p-2 ring-1 ring-ink/10 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.35)]">
        <div className="dots relative h-[320px] overflow-hidden rounded-[20px] bg-mist">{children}</div>
        <div className="px-4 pb-4 pt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">Step {n}</p>
          <h3 className="mt-2 font-display text-[26px] font-semibold tracking-[-0.035em]">{title}</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">{text}</p>
        </div>
      </div>
    </Reveal>
  )
}

function PickDemo() {
  const [pages, setPages] = useState(5)
  const [niche, setNiche] = useState(6)
  const [held, setHeld] = useState(false)
  const price = 1900 + pages * 400
  const shown = ['dental', 'roofing', 'cafe', 'law', 'gym', 'hvac']
  return (
    <div className="absolute inset-0 flex items-center justify-center p-5">
      <div className="w-full max-w-[290px] rounded-[18px] bg-white p-4 text-left shadow-[0_20px_40px_-24px_rgba(0,0,0,0.45)] ring-1 ring-ink/10">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[12px] font-semibold"><span className="grid h-6 w-6 place-items-center rounded-md bg-accent font-display text-[13px] font-extrabold text-[#121211]">k</span>Your build</span>
          <span className="rounded-full bg-mist px-2 py-0.5 font-mono text-[10px] text-muted">fixed price</span>
        </div>
        <p className="mt-4 text-[11px] font-medium text-muted">Niche</p>
        <div className="mt-1.5 flex flex-wrap gap-1">
          {shown.map((s) => {
            const nn = NICHES.find((x) => x.slug === s)!, on = NICHES.indexOf(nn) === niche
            return <button key={s} onClick={() => setNiche(NICHES.indexOf(nn))} className={cx('h-7 rounded-full px-2.5 text-[11px] font-medium transition-colors', on ? 'bg-ink text-white' : 'bg-mist text-ink hover:bg-sand')}>{nn.niche.split(' ')[0].replace(',', '')}</button>
          })}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-[11px] font-medium text-muted">Pages</span>
          <div className="flex items-center gap-1 rounded-full bg-mist p-0.5">
            <button aria-label="Fewer pages" onClick={() => setPages((p) => Math.max(1, p - 1))} className="grid h-7 w-7 place-items-center rounded-full bg-white"><Minus className="h-3 w-3" /></button>
            <span className="w-6 text-center text-[13px] font-semibold tabular-nums">{pages}</span>
            <button aria-label="More pages" onClick={() => setPages((p) => Math.min(12, p + 1))} className="grid h-7 w-7 place-items-center rounded-full bg-white"><Plus className="h-3 w-3" /></button>
          </div>
        </div>
        <div className="mt-4 flex items-end justify-between border-t border-line pt-3">
          <span className="font-display text-[30px] font-semibold tracking-[-0.04em] tabular-nums">${price.toLocaleString()}</span>
          <span className="pb-1.5 text-[11px] text-muted">one-time</span>
        </div>
        <button onClick={() => { setHeld(true); notify('Demo: slot held for 48 hours') }} className={cx('mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-[12px] font-mono text-[12px] font-medium transition-colors', held ? 'bg-accent text-[#121211]' : 'bg-ink text-white')}>
          {held ? <><Check className="h-4 w-4" /> Slot held</> : 'Hold my slot'}
        </button>
      </div>
    </div>
  )
}

const TASKS = ['Homepage', 'Booking flow', 'Service pages']
const COLS = ['Brief', 'Design', 'Live']
function BoardDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-80px 0px' })
  const [t, setT] = useState(0)
  useEffect(() => { if (!inView) return; const id = setInterval(() => setT((v) => (v + 1) % 7), 1300); return () => clearInterval(id) }, [inView])
  const col = (i: number) => Math.min(2, Math.max(0, t - i))
  return (
    <div ref={ref} className="absolute inset-0 grid grid-cols-3 gap-2 p-4">
      {COLS.map((c, ci) => (
        <div key={c} className="flex flex-col gap-2 rounded-[14px] bg-white/70 p-2 ring-1 ring-ink/5">
          <p className="flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-wider text-muted">{c}<span className="tabular-nums">{TASKS.filter((_, i) => col(i) === ci).length}</span></p>
          {TASKS.map((task, i) => col(i) === ci && (
            <motion.div key={task} layoutId={`task-${task}`} transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className={cx('rounded-[10px] p-2 text-[11px] font-semibold leading-tight shadow-sm ring-1 ring-ink/10', ci === 2 ? 'bg-accent text-[#121211]' : 'bg-white')}>
              {task}
              <span className="mt-1.5 flex items-center gap-1 font-mono text-[9px] font-normal text-black/55">{ci === 2 ? <><Check className="h-2.5 w-2.5" /> shipped</> : ci === 1 ? <><Clock className="h-2.5 w-2.5" /> in progress</> : 'queued'}</span>
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  )
}

function LaunchDemo() {
  const [live, setLive] = useState(false)
  const bars = [32, 45, 38, 58, 52, 70, 86]
  return (
    <div className="absolute inset-0 flex items-center justify-center p-5">
      <div className="w-full max-w-[290px]">
        <div className="rounded-[18px] bg-white p-4 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.45)] ring-1 ring-ink/10">
          <div className="flex items-center justify-between text-[11px]"><span className="font-semibold">This month</span><span className="flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] text-[#121211]"><TrendingUp className="h-3 w-3" />+38%</span></div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-mist p-2.5"><p className="text-[10px] text-muted">Calls</p><p className="font-display text-[22px] font-semibold tabular-nums"><CountUp to={142} /></p></div>
            <div className="rounded-xl bg-mist p-2.5"><p className="text-[10px] text-muted">Bookings</p><p className="font-display text-[22px] font-semibold tabular-nums"><CountUp to={61} /></p></div>
          </div>
          <div className="mt-3 flex h-14 items-end gap-1.5">
            {bars.map((h, i) => <motion.span key={i} initial={{ height: 0 }} whileInView={{ height: `${h}%` }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.07, duration: 0.6, ease }} className={cx('flex-1 rounded-t-[4px]', i === bars.length - 1 ? 'bg-ink' : 'bg-sand')} />)}
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <button onClick={() => { setLive(false); notify('Demo: edit request sent to your designer') }} className="h-10 flex-1 rounded-[12px] bg-white font-mono text-[12px] font-medium ring-1 ring-ink/10">Request edit</button>
          <button onClick={() => { setLive(true); notify('Demo: site approved, going live') }} className={cx('flex h-10 flex-1 items-center justify-center gap-1.5 rounded-[12px] font-mono text-[12px] font-medium transition-colors', live ? 'bg-ink text-white' : 'bg-accent text-[#121211]')}>
            {live ? <><Check className="h-3.5 w-3.5" /> Live</> : 'Approve'}
          </button>
        </div>
      </div>
    </div>
  )
}

function How() {
  return (
    <section id="how" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <Scribble path="spiral" color="#121211" width={8} className="-left-14 top-10 hidden h-48 w-48 opacity-90 lg:block" />
      <Dashes color={COBALT} className="right-2 top-16 hidden h-32 w-32 lg:block" />
      <div className="container-x">
        <Head tag="How it works" a="Simple process," b="booked-out results." sub="Three steps from first call to a site that rings your phone. You always know what’s happening and what’s next." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <StepCard i={0} n="01" title="Pick & hold a slot" text="Choose your niche and how many pages you need. The price is fixed before we start."><PickDemo /></StepCard>
          <StepCard i={1} n="02" title="We design & build" text="Follow along on a live board. Most sites go from brief to built in under three weeks."><BoardDemo /></StepCard>
          <div className="md:col-span-2 lg:col-span-1">
            <StepCard i={2} n="03" title="Approve & grow" text="Approve it, we launch it, then you get a monthly report on calls, bookings and rankings."><LaunchDemo /></StepCard>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Services mind-map ───────────────────────── */

const DO = [
  { t: 'Web design', i: Palette, x: 12, y: 16 }, { t: 'Local SEO', i: Search, x: 12, y: 39 }, { t: 'Copywriting', i: PenLine, x: 12, y: 62 }, { t: 'Photography', i: Camera, x: 12, y: 85 },
  { t: 'Booking flows', i: CalendarCheck, x: 30, y: 27 }, { t: 'Speed tuning', i: Zap, x: 30, y: 50 }, { t: 'Development', i: Code2, x: 30, y: 73 },
]
const GET = [
  { t: 'More calls', x: 84, y: 14 }, { t: 'Booked jobs', x: 84, y: 32 }, { t: 'Top 3 on Maps', x: 84, y: 50 }, { t: '5★ reviews', x: 84, y: 68 }, { t: 'Repeat customers', x: 84, y: 86 },
]

function MindMap() {
  const curve = (x: number, y: number) => { const X = x * 10, Y = y * 4.8, mx = (500 + X) / 2; return `M500 240 C ${mx} 240, ${mx} ${Y}, ${X} ${Y}` }
  return (
    <section id="services" className="overflow-hidden bg-white/60 py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <Head tag="Services" a="One studio." b="Every piece." sub="From the first sketch to the hundredth Google review, everything a local business needs from its website, under one roof." />

        <Reveal delay={0.1} className="relative mx-auto mt-16 hidden h-[480px] max-w-[1100px] lg:block">
          <svg viewBox="0 0 1000 480" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
            {[...DO, ...GET].map((c, i) => (
              <path key={c.t} d={curve(c.x, c.y)} fill="none" stroke={i < DO.length ? '#121211' : COBALT} strokeOpacity={i < DO.length ? 0.28 : 0.6} strokeWidth="1.5" strokeDasharray="4 6" vectorEffect="non-scaling-stroke"
                className={i < DO.length ? 'animate-[dashflow_1.8s_linear_infinite_reverse]' : 'animate-[dashflow_1.8s_linear_infinite]'} />
            ))}
          </svg>
          <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 200, damping: 14 }}
            className="absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[30px] bg-accent shadow-[0_24px_50px_-20px_rgba(90,110,0,0.7),inset_0_-4px_0_rgba(0,0,0,0.1)] ring-8 ring-white">
            <span className="font-display text-[56px] font-extrabold leading-none text-[#121211]">k</span>
          </motion.div>
          {DO.map(({ t, i: Icon, x, y }, k) => (
            <motion.span key={t} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + k * 0.05 }}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[14px] font-medium shadow-[0_10px_24px_-16px_rgba(0,0,0,0.5)] ring-1 ring-ink/10" style={{ left: `${x}%`, top: `${y}%` }}>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-mist"><Icon className="h-3.5 w-3.5" /></span>{t}
            </motion.span>
          ))}
          {GET.map(({ t, x, y }, k) => (
            <motion.span key={t} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 + k * 0.06 }}
              className={cx('absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-semibold', k === 1 ? 'bg-ink text-white' : 'bg-white ring-1 ring-ink/10')} style={{ left: `${x}%`, top: `${y}%` }}>
              <span className="h-2 w-2 rounded-full" style={{ background: k === 1 ? '#d6f36b' : COBALT }} />{t}
            </motion.span>
          ))}
        </Reveal>

        <div className="mt-12 flex flex-col items-center gap-6 lg:hidden">
          <div className="flex flex-wrap justify-center gap-2">
            {DO.map(({ t, i: Icon }) => <span key={t} className="flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3.5 text-[13px] font-medium ring-1 ring-ink/10"><span className="grid h-6 w-6 place-items-center rounded-full bg-mist"><Icon className="h-3 w-3" /></span>{t}</span>)}
          </div>
          <span className="grid h-20 w-20 place-items-center rounded-[24px] bg-accent font-display text-[40px] font-extrabold text-[#121211] ring-8 ring-white">k</span>
          <div className="flex flex-wrap justify-center gap-2">
            {GET.map(({ t }, k) => <span key={t} className={cx('flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold', k === 1 ? 'bg-ink text-white' : 'bg-white ring-1 ring-ink/10')}><span className="h-1.5 w-1.5 rounded-full" style={{ background: k === 1 ? '#d6f36b' : COBALT }} />{t}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Direct line + benefits ───────────────────────── */

const DIRECT = [
  { i: MessageCircle, t: 'Talk on WhatsApp', d: 'A shared chat with the two people building your site. Quick answers, no ticket numbers.' },
  { i: LayoutGrid, t: 'Live progress board', d: 'See every page move from brief to design to live, with links to preview each one.' },
  { i: KeyRound, t: 'You own everything', d: 'Your domain, your code, your content. Leave any time and take it all with you.' },
]

function Direct() {
  return (
    <section className="container-x py-24 sm:py-32 lg:py-40">
      <Head a="Once you go kraft," b="there’s no going back." />
      <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <Reveal className="h-full">
          <figure className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-[#121211] p-8 text-white sm:p-10">
            <div className="dots-light absolute inset-0" />
            <Scribble path="wave" color="#d6f36b" width={10} className="-right-6 -top-6 h-32 w-40" />
            <Quote className="relative h-8 w-8 text-accent" />
            <blockquote className="relative mt-6 font-display text-[26px] font-medium leading-[1.2] tracking-[-0.03em] sm:text-[34px]">
              No account managers and no junior hand-offs. The person on the first call built our site, and answered my texts at 7am.
            </blockquote>
            <figcaption className="relative mt-auto flex items-center gap-3 pt-10">
              <img src={img('1595152772835-219674b2a8a6', 120)} alt="" className="h-12 w-12 rounded-full object-cover grayscale" />
              <span><b className="block">Marcus Lee</b><span className="text-sm text-white/60">Owner, Ridgeline Roofing</span></span>
              <span className="ml-auto hidden gap-0.5 sm:flex">{[...Array(5)].map((_, k) => <Star key={k} className="h-4 w-4 fill-accent text-accent" />)}</span>
            </figcaption>
          </figure>
        </Reveal>
        <div className="flex flex-col gap-4">
          {DIRECT.map(({ i: Icon, t, d }, k) => (
            <Reveal key={t} delay={k * 0.08}>
              <div className="group flex items-start gap-5 rounded-[24px] bg-white p-6 ring-1 ring-ink/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_40px_-28px_rgba(0,0,0,0.5)] sm:p-7">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-mist transition-colors duration-500 group-hover:bg-accent"><Icon className="h-5 w-5" /></span>
                <div><h3 className="font-display text-[21px] font-semibold tracking-[-0.03em]">{t}</h3><p className="mt-1.5 text-[14px] leading-relaxed text-muted">{d}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const BENEFITS = [
  { i: ShieldCheck, t: 'Fixed price', d: 'Agreed before we start. No hourly billing and no surprise invoices.' },
  { i: Rocket, t: 'Live in 21 days', d: 'A proven system per niche means we skip months of guesswork.' },
  { i: PenLine, t: 'Unlimited revisions', d: 'We refine every page during the build until it’s exactly right.' },
  { i: Users, t: 'Senior team only', d: 'Designed and coded by the founders. Never outsourced.' },
  { i: Gauge, t: 'Fast by default', d: 'Sub-second loads and 95+ PageSpeed scores on every launch.' },
  { i: KeyRound, t: '100% yours', d: 'Domain, code and content belong to you from day one.' },
]

function Benefits() {
  return (
    <section id="benefits" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <Scribble path="loop" color={TANGERINE} width={16} className="-right-16 top-6 hidden h-64 w-64 rotate-90 lg:block" />
      <Scribble path="zig" color={COBALT} width={10} className="-left-6 bottom-20 hidden h-36 w-36 -rotate-12 lg:block" />
      <div className="container-x">
        <Head tag="Benefits" a="Partnership" b="benefits" sub="Krafthouse swaps unreliable freelancers and slow agencies for one fixed price and a team that’s fully in your corner.">
          <Reveal delay={0.2} className="mt-8"><KBtn arrow onClick={() => scrollToId('pricing')}>See packages</KBtn></Reveal>
        </Head>
        <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ i: Icon, t, d }, k) => (
            <Reveal key={t} delay={(k % 3) * 0.08} className="flex flex-col items-center text-center">
              <span className="relative grid h-16 w-16 place-items-center">
                <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full" aria-hidden><path d="M32 4 C 50 3, 61 15, 60 32 C 59 50, 47 61, 31 60 C 14 59, 4 47, 5 31 C 6 16, 17 6, 34 5" fill="none" stroke="#121211" strokeWidth="1.6" strokeLinecap="round" /></svg>
                <Icon className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h3 className="mt-5 font-display text-[21px] font-semibold tracking-[-0.03em]">{t}</h3>
              <p className="mt-2 max-w-[280px] text-[14px] leading-relaxed text-muted">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Work ───────────────────────── */

const GROUPS = {
  All: () => true,
  'Home services': (n: Niche) => ['hvac', 'roofing', 'pest-control', 'garage', 'real-estate'].includes(n.slug),
  Professional: (n: Niche) => ['law', 'accounting', 'real-estate'].includes(n.slug),
  'Health & fitness': (n: Niche) => ['med-spa', 'dental', 'gym'].includes(n.slug),
  'Food & drink': (n: Niche) => ['cafe'].includes(n.slug),
} as const
type Group = keyof typeof GROUPS

function Work() {
  const [g, setG] = useState<Group>('All')
  const list = NICHES.filter(GROUPS[g])
  return (
    <section id="work" className="container-x py-24 sm:py-32 lg:py-40">
      <Head tag="Work" a="Websites, bookings," b="results & more." sub="Eleven niches, eleven design systems. Open any demo: each is a full, interactive website with its own palette, type and signature feature." />
      <Reveal delay={0.15} className="mt-10 flex justify-center">
        <div className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-[16px] bg-white p-1 ring-1 ring-ink/10">
          {(Object.keys(GROUPS) as Group[]).map((k) => (
            <button key={k} onClick={() => setG(k)} className={cx('relative z-0 h-10 shrink-0 whitespace-nowrap rounded-[12px] px-4 text-[13px] font-medium transition-colors', g === k ? 'text-white' : 'text-muted hover:text-ink')}>
              {g === k && <motion.span layoutId="work-filter" className="absolute inset-0 -z-10 rounded-[12px] bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              {k}
            </button>
          ))}
        </div>
      </Reveal>
      <motion.div layout className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((n, i) => <WorkCard key={n.slug} n={n} i={i} index={NICHES.indexOf(n)} />)}
          <Scope key="scope" />
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

function WorkCard({ n, i, index }: { n: Niche; i: number; index: number }) {
  const [bg, fg, acc] = n.swatch
  return (
    <motion.button layout initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.7, ease } }} exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
      onClick={() => go(`work/${n.slug}`)} data-cursor="Open" className="group text-left">
      <div className="h-full overflow-hidden rounded-[26px] bg-white p-2 ring-1 ring-ink/10 transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_40px_70px_-40px_rgba(0,0,0,0.5)]">
        <div className="relative overflow-hidden rounded-[20px]" style={{ background: bg, color: fg }}>
          <div className="flex items-center gap-1.5 px-4 pt-3">
            {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 rounded-full opacity-30" style={{ background: fg }} />)}
            <span className="ml-3 truncate rounded-full px-3 py-0.5 text-[10px] opacity-70" style={{ background: `${fg}14` }}>{n.brand.toLowerCase().replace(/[^a-z]/g, '')}.com</span>
          </div>
          <div className="grid grid-cols-[1.1fr_1fr] gap-3 p-4">
            <div className="flex flex-col justify-between">
              <p className="text-[22px] leading-[1.04] tracking-tight" style={{ fontFamily: n.font }}>{TAGLINE[n.slug] ?? n.brand}</p>
              <span className="mt-4 w-fit rounded-full px-3 py-1.5 text-[10px] font-semibold" style={{ background: acc, color: readableOn(acc) }}>Book now →</span>
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-2xl">
              <img src={img(n.cover, 500)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-110" />
            </div>
          </div>
          <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] font-medium text-[#121211] backdrop-blur">{n.features[0]}</span>
        </div>
        <div className="flex items-start justify-between gap-3 p-4">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{String(index + 1).padStart(2, '0')} · {n.niche}</p>
            <p className="mt-1.5 font-display text-[21px] font-semibold tracking-[-0.03em]">{n.brand}</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{n.pitch}</p>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-ink text-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-accent group-hover:text-[#121211]"><ArrowUpRight className="h-4 w-4" /></span>
        </div>
      </div>
    </motion.button>
  )
}

const SCOPE = ['Web design', 'Booking flows', 'Local SEO', 'Copywriting', 'Brand refresh', 'Photography', 'Google Business', 'Review engine', 'Speed', 'Analytics', 'Email setup', 'others…']
function Scope() {
  return (
    <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative flex flex-col overflow-hidden rounded-[26px] bg-[#121211] p-7 text-white">
      <div className="dots-light absolute inset-0" />
      <div className="relative">
        <p className="font-display text-[32px] font-semibold leading-[1] tracking-[-0.04em]">Wide scope <span className="block font-serif font-normal italic text-white/80">of work</span></p>
        <p className="mt-3 text-[14px] leading-relaxed text-white/60">Everything a local business needs online, in one place, from one team.</p>
        <div className="mt-6 rounded-[18px] bg-white/[0.06] p-4 ring-1 ring-white/10">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-white/50">What we do</p>
          <div className="flex flex-wrap gap-1.5">{SCOPE.map((s) => <span key={s} className="rounded-full bg-white/[0.08] px-2.5 py-1 text-[12px] text-white/85 ring-1 ring-white/10">{s}</span>)}</div>
        </div>
      </div>
      <div className="relative mt-auto pt-6"><KBtn tone="lime" arrow className="w-full" onClick={() => scrollToId('contact')}>Ask about your niche</KBtn></div>
    </motion.div>
  )
}

/* ───────────────────────── Pricing ───────────────────────── */

const PLANS = [
  { t: 'Launch', was: 3900, p: 2900, m: 149, d: 'A sharp one-pager for new and small businesses.', f: [['Niche design system', 'Your niche’s proven layout, adapted to your brand.'], ['Up to 5 sections', 'Hero, services, proof, FAQ and contact.'], ['Call & form tracking', 'See exactly which leads came from the site.'], ['Live in 10 days', 'From kickoff call to launch.']] },
  { t: 'Growth', was: 7900, p: 5900, m: 249, d: 'The full multi-page site most clients choose.', hot: true, f: [['Everything in Launch', 'All of the above, included.'], ['Up to 8 pages', 'Service pages, about, reviews, blog and more.'], ['Booking or quote flow', 'Customers book or request a quote without calling.'], ['Local SEO setup', 'Google Business, schema and service-area pages.'], ['Monthly report', 'Calls, bookings and rankings in one email.']] },
  { t: 'Authority', was: 12900, p: 9800, m: 449, d: 'For multi-location and high-volume teams.', f: [['Everything in Growth', 'All of the above, included.'], ['Unlimited pages', 'As many locations and services as you need.'], ['CRM integration', 'Leads flow straight into your CRM.'], ['Priority support', 'Same-day replies and edits.']] },
] as const

function Tip({ text }: { text: string }) {
  return (
    <span className="group/tip relative ml-auto">
      <Info className="h-3.5 w-3.5 opacity-40 transition-opacity group-hover/tip:opacity-100" aria-label={text} />
      <span className="pointer-events-none absolute bottom-6 right-0 z-10 w-52 rounded-[12px] bg-white p-3 text-left text-[12px] leading-snug text-[#121211] opacity-0 shadow-xl ring-1 ring-black/10 transition-all duration-300 group-hover/tip:-translate-y-1 group-hover/tip:opacity-100">{text}</span>
    </span>
  )
}

function Pricing() {
  const [care, setCare] = useState(true)
  return (
    <section id="pricing" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <Scribble path="spiral" color={COBALT} width={8} className="-left-10 top-24 hidden h-52 w-52 lg:block" />
      <Dashes color={TANGERINE} className="-right-2 bottom-24 hidden h-40 w-40 lg:block" />
      <div className="container-x">
        <Head tag="Limited: 2 slots in January" a="Pick your" b="package" sub="One-time build fee, agreed up front. Add monthly care for hosting, edits and reporting. Pause or cancel care any time." />
        <Reveal delay={0.1} className="mt-8 flex justify-center">
          <button onClick={() => setCare((c) => !c)} role="switch" aria-checked={care} className="flex items-center gap-3 rounded-[16px] bg-white p-1.5 pr-4 text-[13px] font-medium ring-1 ring-ink/10">
            <span className={cx('relative h-7 w-12 rounded-[10px] transition-colors duration-300', care ? 'bg-ink' : 'bg-sand')}>
              <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 30 }} className={cx('absolute top-1 h-5 w-5 rounded-[7px]', care ? 'right-1 bg-accent' : 'left-1 bg-white')} />
            </span>
            Include monthly care plan
          </button>
        </Reveal>
        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => {
            const hot = 'hot' in p
            return (
              <Reveal key={p.t} delay={i * 0.08} className="h-full">
                <div className={cx('relative flex h-full flex-col rounded-[28px] p-2 transition-transform duration-500 hover:-translate-y-1.5', hot ? 'bg-[#121211] text-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)]' : 'bg-white ring-1 ring-ink/10')}>
                  <div className={cx('rounded-[22px] p-6', hot ? 'bg-white/[0.06]' : 'bg-mist')}>
                    <div className="flex items-center justify-between">
                      <p className="font-display text-[22px] font-semibold tracking-[-0.03em]">{p.t}</p>
                      {hot && <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-[#121211]">Most picked</span>}
                    </div>
                    <p className={cx('mt-1.5 text-[14px]', hot ? 'text-white/60' : 'text-muted')}>{p.d}</p>
                    <div className="mt-6 flex items-center gap-2">
                      <span className={cx('font-mono text-[13px] line-through', hot ? 'text-white/45' : 'text-muted')}>${p.was.toLocaleString()}</span>
                      <span className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase" style={{ background: COBALT, color: '#fff' }}>Launch offer</span>
                    </div>
                    <p className="mt-1 font-display text-[52px] font-semibold leading-none tracking-[-0.05em]">${p.p.toLocaleString()}</p>
                    <AnimatePresence initial={false}>
                      {care && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className={cx('mt-2 text-[13px]', hot ? 'text-white/60' : 'text-muted')}>+ ${p.m}/month care</motion.p>}
                    </AnimatePresence>
                    <KBtn tone={hot ? 'lime' : 'dark'} arrow className="mt-6 w-full" onClick={() => scrollToId('contact')}>Start with {p.t}</KBtn>
                  </div>
                  <div className="p-6">
                    <p className={cx('font-mono text-[11px] uppercase tracking-[0.1em]', hot ? 'text-white/50' : 'text-muted')}>What’s included</p>
                    <ul className="mt-4 flex flex-col gap-3.5">
                      {p.f.map(([f, tip]) => (
                        <li key={f} className="flex items-center gap-2.5 text-[14px]">
                          <span className={cx('grid h-5 w-5 shrink-0 place-items-center rounded-[6px]', hot ? 'bg-accent text-[#121211]' : 'bg-ink text-white')}><Check className="h-3 w-3" strokeWidth={3} /></span>
                          {f}<Tip text={tip} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Contact ───────────────────────── */

const QUICK = [
  { i: Phone, t: 'Book a call', d: 'A 15-minute intro, no slides.' },
  { i: Search, t: 'Free site audit', d: 'A 5-point video review of your current site.' },
  { i: Gift, t: 'Refer & earn', d: '$500 for every business you send our way.' },
]

function Contact() {
  const [niche, setNiche] = useState(NICHES[0].niche)
  const [sent, setSent] = useState(false)
  const narrow = useNarrow()
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); notify('Demo only: brief received, nothing was sent') }
  const field = 'h-12 w-full rounded-[14px] bg-mist px-4 text-[14px] outline-none ring-1 ring-transparent transition placeholder:text-muted focus:bg-white focus:ring-ink'
  return (
    <section id="contact" className="container-x pb-24 sm:pb-32 lg:pb-40">
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="h-full">
          <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-accent p-7 text-[#121211] sm:p-10">
            <div className="dots absolute inset-0 opacity-60" />
            <Scribble path="hook" color={COBALT} width={12} className="-right-8 -top-4 h-36 w-36" />
            <h2 className="relative font-display text-[44px] font-semibold leading-[0.98] tracking-[-0.05em] sm:text-[60px]">
              {narrow ? <>Let’s make<br />it <Em>kraft</Em></> : <>Let’s make <br />it <Em>kraft</Em></>}
            </h2>
            <p className="relative mt-4 max-w-sm text-[15px] leading-relaxed text-black/70">Two senior people who design and build, a fixed price, and a site that finally pulls its weight.</p>
            <div className="relative mt-8 flex items-center gap-3 rounded-[18px] bg-white/60 p-3 ring-1 ring-black/10 backdrop-blur">
              <img src={img('1531123897727-8f129e1688ce', 120)} alt="" className="h-12 w-12 rounded-[12px] object-cover" />
              <div className="min-w-0"><p className="font-semibold">Ava & Theo</p><p className="truncate text-[13px] text-black/65">Founders, design and code</p></div>
              <span className="ml-auto flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 font-mono text-[10px]"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />online</span>
            </div>
            <div className="relative mt-4 flex flex-col gap-2">
              {QUICK.map(({ i: Icon, t, d }) => (
                <button key={t} onClick={() => notify(`Demo: “${t}” would open here`)} className="group flex items-center gap-4 rounded-[18px] bg-white/60 p-3 text-left ring-1 ring-black/10 backdrop-blur transition-colors hover:bg-white">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[#121211] text-accent"><Icon className="h-4 w-4" /></span>
                  <span className="min-w-0"><b className="block text-[15px]">{t}</b><span className="block truncate text-[13px] text-black/65">{d}</span></span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 transition-transform group-hover:rotate-45" />
                </button>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="h-full">
          <div className="h-full rounded-[28px] bg-white p-7 ring-1 ring-ink/10 sm:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex h-full min-h-[440px] flex-col items-center justify-center text-center">
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }} className="grid h-20 w-20 place-items-center rounded-[24px] bg-accent text-[#121211]"><Check className="h-9 w-9" strokeWidth={2.5} /></motion.span>
                  <p className="mt-6 font-display text-[28px] font-semibold tracking-[-0.03em]">Brief received</p>
                  <p className="mt-2 text-[14px] text-muted">Your {niche.toLowerCase()} concept is on its way.</p>
                  <button onClick={() => setSent(false)} className="mt-6 font-mono text-[13px] underline underline-offset-4">Send another</button>
                </motion.div>
              ) : (
                <motion.form key="f" onSubmit={submit} className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-display text-[26px] font-semibold tracking-[-0.03em]">Tell us about you</p>
                    <span className="hidden items-center gap-1.5 font-mono text-[11px] text-muted sm:flex"><Clock className="h-3.5 w-3.5" />Reply in ~3h</span>
                  </div>
                  <div>
                    <p className="mb-2.5 text-[13px] font-medium text-muted">Your niche</p>
                    <div className="flex flex-wrap gap-1.5">
                      {NICHES.map((n) => (
                        <button type="button" key={n.slug} onClick={() => setNiche(n.niche)} className={cx('relative z-0 h-8 rounded-full px-3 text-[12px] font-medium transition-colors', niche === n.niche ? 'text-white' : 'bg-mist text-ink hover:bg-sand')}>
                          {niche === n.niche && <motion.span layoutId="contact-niche" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                          {n.niche.replace(' & Property Mgmt', '')}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input required aria-label="Your name" placeholder="Your name" className={field} />
                    <input aria-label="Business name" placeholder="Business name" className={field} />
                  </div>
                  <input required type="email" aria-label="Email address" placeholder="Email address" className={field} />
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input aria-label="City" placeholder="City you serve" className={cx(field, 'pl-10')} />
                  </div>
                  <textarea rows={3} aria-label="Message" placeholder="Anything we should know?" className="w-full resize-none rounded-[14px] bg-mist px-4 py-3.5 text-[14px] outline-none ring-1 ring-transparent transition placeholder:text-muted focus:bg-white focus:ring-ink" />
                  <KBtn type="submit" arrow className="w-full"><span className="flex items-center gap-2"><Send className="h-4 w-4" /> Send my brief</span></KBtn>
                  <p className="text-center text-[12px] text-muted">Demo form: nothing is sent anywhere.</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────────────────── FAQ + footer ───────────────────────── */

function Faq() {
  return (
    <section id="faq" className="container-x grid gap-10 pb-24 sm:pb-32 lg:grid-cols-[0.8fr_1.2fr] lg:pb-40">
      <div>
        <Head center={false} tag="FAQs" a="Good" b="questions" />
        <Reveal delay={0.15}><p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">Still curious? Book a 15-minute call and ask us anything.</p></Reveal>
        <Reveal delay={0.2} className="mt-7"><KBtn arrow onClick={() => scrollToId('contact')}>Book a call</KBtn></Reveal>
      </div>
      <FAQ tone="mist" items={[
        { q: 'How does pricing work?', a: 'You pay a fixed, one-time build fee agreed before we start: half at kickoff, half at launch. Monthly care is optional and covers hosting, edits and a monthly report.' },
        { q: 'How fast will my site be live?', a: 'Launch sites go live in about 10 days and Growth sites in about 21. We start from a proven system for your niche, so there’s no blank-page phase.' },
        { q: 'Do I own the website?', a: 'Yes. The domain, code, content and photos are yours from day one. If you ever leave, we hand everything over.' },
        { q: 'What if I don’t like the design?', a: 'We revise it during the build until you’re happy. Every page is approved by you before it goes live.' },
        { q: 'Do you only work with the eleven niches?', a: 'Those are the niches we have ready-made systems for, but we build for most local service businesses. Ask us about yours.' },
      ]} />
    </section>
  )
}

function SiteFooter() {
  const SHORT: Record<string, string> = { 'real-estate': 'Real estate', hvac: 'HVAC', roofing: 'Roofing', law: 'Law firms', 'med-spa': 'Med spas', accounting: 'Accounting', dental: 'Dentists', 'pest-control': 'Pest control', garage: 'Garages', gym: 'Gyms', cafe: 'Cafés' }
  const cols = { Studio: ['How it works', 'Benefits', 'Pricing', 'FAQs'], Demos: NICHES.slice(0, 6).map((n) => SHORT[n.slug]), More: NICHES.slice(6).map((n) => SHORT[n.slug]), Social: ['Instagram', 'LinkedIn', 'Dribbble', 'Behance'] }
  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[28px] bg-[#121211] text-white sm:rounded-[40px]">
        <div className="dots-light absolute inset-0" />
        <Scribble path="wave" color="#d6f36b" width={14} className="-left-8 bottom-10 h-40 w-56 -rotate-12" />
        <Dashes color={COBALT} className="-right-10 -top-12 h-32 w-32 sm:h-40 sm:w-40" />
        <div className="container-x relative pt-16 sm:pt-20">
          <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-12 md:flex-row md:items-end">
            <h2 className="font-display text-[40px] font-semibold leading-[1] tracking-[-0.045em] sm:text-6xl">Ready when <Em>you are.</Em></h2>
            <KBtn tone="lime" arrow onClick={() => scrollToId('contact')}>Start your project</KBtn>
          </div>
          <div className="grid gap-10 py-12 lg:grid-cols-[1.2fr_2fr]">
            <div>
              <Logo light />
              <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-white/60">A small studio that designs and builds conversion-first websites for local service businesses.</p>
            </div>
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              {Object.entries(cols).map(([h, items]) => (
                <div key={h}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50">{h}</p>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {items.map((it) => {
                      const demo = NICHES.find((n) => SHORT[n.slug] === it)
                      const sec = LINKS.find((l) => l.label === it)
                      return (
                        <li key={it}><button onClick={() => (demo ? go(`work/${demo.slug}`) : sec ? scrollToId(sec.id) : notify('Demo link'))} className="text-[14px] text-white/75 transition-colors hover:text-accent">{it}</button></li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-[12px] text-white/50 sm:flex-row">
            <p>© 2026 Krafthouse Studio. Every demo brand here is fictional.</p>
            <p>Privacy · Terms · Accessibility</p>
          </div>
        </div>
        <p aria-hidden className="pointer-events-none relative -mb-[0.2em] select-none text-center font-display text-[21vw] font-bold leading-[0.85] tracking-[-0.06em] text-white/[0.07] lg:text-[260px]">krafthouse</p>
      </div>
    </footer>
  )
}
