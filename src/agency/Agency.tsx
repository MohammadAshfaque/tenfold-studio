import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, animate } from 'motion/react'
import { ArrowUpRight, Check, Code2, Gauge, LayoutTemplate, MousePointerClick, Palette, Search, Send, Smartphone, Quote } from 'lucide-react'
import { Button, CountUp, Reveal, SplitWords, cx, ease, useNarrow } from '../components/ui'
import { Footer, Marquee, NicheNav, Pill, Stars, Title, scrollToId } from '../kit/Kit'
import { NICHES, type Niche } from '../niches/registry'
import { go } from '../lib/router'
import { img } from '../lib/img'
import { notify } from '../lib/toast'

let seenIntro = false

export function Agency() {
  const [intro] = useState(() => !seenIntro)
  useEffect(() => { seenIntro = true }, [])
  const D = intro ? 1.45 : 0.15

  return (
    <div className="t-krafthouse min-h-screen bg-canvas font-sans text-ink">
      {intro && <Intro />}
      <NicheNav
        id="krafthouse"
        logo={<Logo />}
        links={[{ id: 'work', label: 'Work' }, { id: 'about', label: 'About' }, { id: 'process', label: 'How we work' }, { id: 'services', label: 'Services' }, { id: 'pricing', label: 'Pricing' }]}
        cta={<Button size="sm" arrow onClick={() => scrollToId('contact')}>Contact us</Button>}
      />
      <main>
        <Hero D={D} />
        <NicheStrip />
        <About />
        <Work />
        <Process />
        <Services />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>
      <Footer
        className="bg-canvas"
        logo={<Logo />}
        blurb="A small studio that designs and builds conversion-first websites for local service businesses."
        cols={{ Studio: ['Work', 'About', 'Process', 'Careers'], Niches: ['Real estate', 'HVAC', 'Law firms', 'Dentists'], More: ['Med spas', 'Roofing', 'Gyms', 'Garages'], Social: ['Instagram', 'LinkedIn', 'Dribbble', 'Behance'] }}
        bottom={<p>© 2026 Krafthouse Studio. Every demo brand here is fictional.</p>}
      />
    </div>
  )
}

/** Black or white text, whichever reads better on a hex background. */
function readableOn(hex: string) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] > 0.18 ? '#111' : '#fff'
}

function Logo() {
  return <span className="font-display text-[22px] font-semibold tracking-[-0.04em]">krafthouse<span className="text-[#9bbf2b]">.</span></span>
}

function Intro() {
  const [n, setN] = useState(0)
  useEffect(() => { const c = animate(0, 11, { duration: 1, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => setN(Math.round(v)) }); return () => c.stop() }, [])
  return (
    <motion.div initial={{ clipPath: 'inset(0 0 0% 0)' }} animate={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ delay: 1.15, duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      className="pointer-events-none fixed inset-0 z-[120] flex flex-col justify-between bg-[#0d0d0d] p-6 text-white sm:p-10">
      <p className="text-sm tracking-[0.3em]">KRAFTHOUSE STUDIO</p>
      <div className="flex items-end justify-between">
        <p className="max-w-[240px] text-sm text-white/50">Eleven niches. Eleven design systems. One studio.</p>
        <p className="font-display text-[26vw] font-medium leading-[0.8] tracking-[-0.06em] tabular-nums sm:text-[16vw]">{String(n).padStart(2, '0')}</p>
      </div>
    </motion.div>
  )
}

/** Hand-drawn sparkle that slowly spins. */
function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cx('animate-spin-slow', className)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      {[0, 30, 60, 90, 120, 150].map((r) => <path key={r} d="M32 6 L32 58" transform={`rotate(${r} 32 32)`} />)}
      <circle cx="32" cy="32" r="5" fill="currentColor" />
    </svg>
  )
}

function Squiggle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <motion.path d="M8 30 L14 12" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.2, duration: 0.5 }} />
      <motion.path d="M22 34 L30 16" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.35, duration: 0.5 }} />
      <motion.path d="M38 36 L50 22" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.5 }} />
    </svg>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero({ D }: { D: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const rot = useTransform(scrollYProgress, [0, 1], [0, 8])
  const y = useTransform(scrollYProgress, [0, 1], [0, 80])

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-[96px]">
      <Topo />
      <div className="container-x relative grid items-center gap-10 pb-16 pt-8 lg:grid-cols-[1.25fr_1fr] lg:pb-24 lg:pt-14">
        <div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D, duration: 0.6 }}>
            <Pill className="bg-canvas"><span className="h-1.5 w-1.5 rounded-full bg-[#9bbf2b]" /> Welcome to Krafthouse</Pill>
          </motion.div>
          <h1 className="relative mt-6 font-display text-[42px] font-semibold uppercase leading-[1.02] tracking-[-0.035em] sm:text-6xl xl:text-[76px]">
            <SplitWords inView={false} delay={D + 0.1} parts={['We build websites\nthat book local\nbusinesses ', <Sparkle className="inline-block h-[0.75em] w-[0.75em] -translate-y-[0.08em] align-middle" />]} />
          </h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.5, duration: 0.7, ease }} className="mt-6 max-w-[460px] text-[15px] leading-relaxed text-muted">
            Eleven niches, eleven design systems. From roofers to cafés, we design sites that look premium, load fast and turn visitors into booked calls.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.65, duration: 0.7, ease }} className="mt-8 flex flex-wrap items-center gap-3">
            <Button arrow onClick={() => scrollToId('work')}>Explore 11 demos</Button>
            <Button variant="outline" onClick={() => scrollToId('contact')}>Let’s talk</Button>
            <Squiggle className="-ml-1 h-10 w-14 text-ink" />
          </motion.div>
        </div>

        <motion.div style={{ rotate: rot, y }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: D + 0.2, duration: 1, ease }} className="relative mx-auto w-full max-w-[460px]">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[36px] bg-mist">
            <img src={img('1544005313-94ddf0286df2', 900)} alt="Krafthouse designer" className="h-full w-full object-cover grayscale transition-all duration-1000 ease-out-expo group-hover:scale-105 group-hover:grayscale-0" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <button onClick={() => scrollToId('work')} className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 py-3 text-[13px] font-medium text-canvas transition-transform duration-300 hover:scale-105">
              Websites for 11 niches <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <motion.div initial={{ opacity: 0, x: -30, rotate: -8 }} animate={{ opacity: 1, x: 0, rotate: -4 }} transition={{ delay: D + 0.7, duration: 0.8, ease }} className="absolute left-3 top-6 rounded-2xl bg-canvas p-3 sm:-left-12 sm:top-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] sm:-left-12">
            <p className="text-[13px] font-semibold">250+ sites launched</p>
            <div className="mt-2 flex -space-x-2">
              {['1595152772835-219674b2a8a6', '1580489944761-15a19d654956', '1607990281513-2c110a25bd8c', '1531123897727-8f129e1688ce'].map((p) => <img key={p} src={img(p, 80)} alt="" className="h-7 w-7 rounded-full border-2 border-canvas object-cover" />)}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30, rotate: 8 }} animate={{ opacity: 1, x: 0, rotate: 5 }} transition={{ delay: D + 0.85, duration: 0.8, ease }} className="absolute right-3 top-1/2 rounded-2xl bg-accent px-4 py-3 shadow-xl sm:-right-10">
            <p className="text-2xl font-semibold tracking-tight">3.4×</p>
            <p className="text-[11px] font-medium">more booked calls</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/** Topographic lines in the hero background, drawn once on load. */
function Topo() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full text-ink/[0.07]" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor">
      {[...Array(9)].map((_, i) => (
        <motion.path key={i} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4 + i * 0.08, duration: 2.4, ease }}
          d={`M-50 ${120 + i * 70} C 300 ${20 + i * 60}, 520 ${300 + i * 40}, 820 ${160 + i * 60} S 1300 ${40 + i * 80}, 1500 ${200 + i * 50}`} strokeWidth="1.2" />
      ))}
    </svg>
  )
}

function NicheStrip() {
  return (
    <section className="border-y border-line bg-canvas py-6">
      <Marquee items={NICHES.map((n) => <span key={n.slug} className="whitespace-nowrap font-display text-2xl font-medium tracking-tight" style={{ fontFamily: n.font }}>{n.niche}</span>)} sep={<span className="text-2xl">+</span>} />
    </section>
  )
}

/* ───────────────────────── About ───────────────────────── */

const TAGS = ['Web design', 'Local SEO', 'Booking flows', 'Copywriting', 'Brand refresh', 'Speed', 'Analytics']

function About() {
  const box = useRef<HTMLDivElement>(null)
  const narrow = useNarrow()
  return (
    <section id="about" className="bg-mist py-16 sm:py-24 lg:py-32">
      <div className="container-x grid gap-5 lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <Reveal><Pill className="bg-canvas">About us</Pill></Reveal>
            <Title className="mt-5" title={['Meet Krafthouse: your\nwebsite partners']} />
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted">
                We’re not a template shop. Every niche gets its own design system, built from how its customers actually decide — a homeowner with a leaking roof scans differently from a couple choosing a med spa.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <div className="grid grid-cols-3 gap-3">
              {[{ n: 250, s: '+', l: 'Sites launched' }, { n: 11, l: 'Niche systems' }, { n: 98, s: '%', l: 'Client retention' }].map((x) => (
                <div key={x.l} className="rounded-3xl bg-canvas p-5">
                  <p className="font-display text-3xl font-semibold tracking-tight"><CountUp to={x.n} suffix={x.s ?? ''} /></p>
                  <p className="mt-1 text-xs text-muted">{x.l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="grid gap-4">
          <div className="group relative h-64 overflow-hidden rounded-[30px]">
            <img src={img('1522071820081-009f0129c71c', 1000)} alt="Krafthouse team at work" className="h-full w-full object-cover grayscale transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0" />
          </div>
          <div ref={box} className="relative h-80 overflow-hidden sm:h-72 rounded-[30px] bg-[#0d0d0d] p-7 text-white">
            <Waves />
            <p className="relative font-display text-5xl font-semibold tracking-tight"><CountUp to={40} suffix="%" /></p>
            <p className="relative mt-1 text-sm text-white/60">Average lift in enquiries after relaunch</p>
            <p className="absolute right-6 top-7 font-hand text-lg text-white/50">drag us around ↓</p>
            {TAGS.map((t, i) => (
              <motion.span key={t} drag dragConstraints={box} dragElastic={0.2} whileDrag={{ scale: 1.1, rotate: 0, zIndex: 10 }}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.06, type: 'spring', stiffness: 200, damping: 16 }}
                style={{ left: `${narrow ? 3 + (i % 3) * 31 : 6 + (i % 4) * 23}%`, bottom: `${narrow ? 7 + Math.floor(i / 3) * 19 : 10 + Math.floor(i / 4) * 22}%`, rotate: (i % 2 ? 1 : -1) * (4 + i * 2) }}
                className="absolute cursor-grab select-none whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold sm:px-4 sm:py-2 sm:text-[13px] text-[#0d0d0d] shadow-lg active:cursor-grabbing">
                {t}
              </motion.span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Waves() {
  return (
    <svg className="absolute inset-0 h-full w-full text-white/15" viewBox="0 0 600 300" preserveAspectRatio="none" fill="none" stroke="currentColor">
      {[...Array(12)].map((_, i) => (
        <motion.ellipse key={i} cx="460" cy="40" rx={60 + i * 34} ry={30 + i * 22} strokeWidth="1"
          animate={{ rx: [60 + i * 34, 70 + i * 34, 60 + i * 34] }} transition={{ duration: 5, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }} />
      ))}
    </svg>
  )
}

/* ───────────────────────── Work grid ───────────────────────── */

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
    <section id="work" className="container-x py-16 sm:py-24 lg:py-32">
      <Title
        eyebrow={<Pill>Our work</Pill>}
        title={['Eleven niches.\nEleven design systems.']}
        sub="Open any demo: each is a full, interactive website with its own palette, type and signature interaction."
        action={
          <div className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full bg-mist p-1">
            {(Object.keys(GROUPS) as Group[]).map((k) => (
              <button key={k} onClick={() => setG(k)} className={cx('relative z-0 h-9 shrink-0 whitespace-nowrap rounded-full px-4 text-[13px] font-medium transition-colors', g === k ? 'text-canvas' : 'text-muted hover:text-ink')}>
                {g === k && <motion.span layoutId="work-filter" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                {k}
              </button>
            ))}
          </div>
        }
      />
      <motion.div layout className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((n, i) => <WorkCard key={n.slug} n={n} i={i} index={NICHES.indexOf(n)} />)}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

function WorkCard({ n, i, index }: { n: Niche; i: number; index: number }) {
  const [bg, fg, acc] = n.swatch
  const ref = useRef<HTMLButtonElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  return (
    <motion.button
      ref={ref}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.7, ease } }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
      onClick={() => go(`work/${n.slug}`)}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -6, y: ((e.clientX - r.left) / r.width - 0.5) * 6 })
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ transformPerspective: 900 }}
      whileHover={{ y: -6 }}
      className="group text-left"
    >
      <motion.div animate={{ rotateX: tilt.x, rotateY: tilt.y }} transition={{ type: 'spring', stiffness: 200, damping: 20 }} className="overflow-hidden rounded-[26px] border border-line bg-canvas p-2 transition-shadow duration-500 group-hover:shadow-[0_40px_80px_-40px_rgba(0,0,0,0.45)]">
        {/* mini browser */}
        <div className="overflow-hidden rounded-[20px]" style={{ background: bg, color: fg }}>
          <div className="flex items-center gap-1.5 px-4 pt-3">
            {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 rounded-full opacity-30" style={{ background: fg }} />)}
            <span className="ml-3 truncate rounded-full px-3 py-0.5 text-[10px] opacity-60" style={{ background: `${fg}14` }}>{n.brand.toLowerCase().replace(/[^a-z]/g, '')}.com</span>
          </div>
          <div className="relative grid grid-cols-[1.1fr_1fr] gap-3 p-4">
            <div className="flex flex-col justify-between">
              <p className="text-[22px] leading-[1.05] tracking-tight" style={{ fontFamily: n.font }}>{n.brand}</p>
              <span className="mt-4 w-fit rounded-full px-3 py-1.5 text-[10px] font-semibold" style={{ background: acc, color: readableOn(acc) }}>Book now →</span>
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-2xl">
              <img src={img(n.cover, 500)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-110" />
            </div>
          </div>
        </div>
        <div className="flex items-start justify-between gap-3 p-4">
          <div>
            <p className="text-xs text-muted">{String(index + 1).padStart(2, '0')} · {n.niche}</p>
            <p className="mt-1 text-lg font-semibold tracking-tight">{n.brand}</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{n.pitch}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {n.features.map((f) => <span key={f} className="rounded-full bg-mist px-2.5 py-1 text-[11px] font-medium">{f}</span>)}
            </div>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-canvas transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
        </div>
      </motion.div>
    </motion.button>
  )
}

/* ───────────────────────── Process: hanging cards ───────────────────────── */

const STEPS = [
  { t: 'Define', d: 'A 30-minute call on your services, area and ideal customer. We audit competitors and your current site.', r: 6, x: '54%', y: 0 },
  { t: 'Design', d: 'We adapt your niche’s design system to your brand and share a clickable prototype within 7 days.', r: -8, x: '4%', y: 150 },
  { t: 'Build', d: 'Hand-coded, mobile-first and fast. Booking, forms and tracking are wired up and tested.', r: 7, x: '50%', y: 420 },
  { t: 'Launch', d: 'We go live, submit to Google and send a monthly report on calls, forms and rankings.', r: -5, x: '8%', y: 560 },
]

function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1])
  return (
     <section id="process" className="container-x grid gap-12 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:py-32">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <Reveal><Pill>How we work</Pill></Reveal>
        <Title className="mt-5" title={['Let us show you how\nwe drive your brand\nto new heights']} />
        <Reveal delay={0.15}><p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">Four steps, around three weeks, one point of contact. Hover the cards — they’re pinned, not glued.</p></Reveal>
      </div>

      <div ref={ref} className="relative h-auto lg:h-[860px]">
        <svg className="absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 700 860" fill="none" preserveAspectRatio="none">
          <motion.path style={{ pathLength: draw }} d="M520 40 C 400 120, 260 140, 180 200 S 320 420, 480 470 S 260 640, 200 620 S 300 820, 420 830" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 8" className="text-ink/40" />
        </svg>
        <div className="flex flex-col gap-8 lg:block">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: -60, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: s.r }}
              viewport={{ once: true, margin: '-80px 0px' }}
              transition={{ type: 'spring', stiffness: 90, damping: 9, delay: i * 0.1 }}
              whileHover={{ rotate: s.r * -0.4, scale: 1.03 }}
              style={{ '--x': s.x, '--y': `${s.y}px`, transformOrigin: '50% 0%' } as React.CSSProperties}
              className="relative mx-auto w-[88%] max-w-[340px] lg:absolute lg:w-full lg:left-[var(--x)] lg:top-[var(--y)] lg:mx-0"
            >
              <span className="absolute left-1/2 top-3 z-10 h-5 w-5 -translate-x-1/2 rounded-full bg-[#333] shadow-[inset_0_-2px_3px_rgba(0,0,0,0.5),0_3px_6px_rgba(0,0,0,0.3)] ring-4 ring-[#d8d8d8]" />
              <div className="rounded-[26px] bg-canvas p-7 pt-12 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.35)] ring-1 ring-line">
                <p className="text-sm text-muted">0{i + 1}</p>
                <p className="mt-1 font-display text-3xl font-semibold tracking-tight">{s.t}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">{s.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.p initial={{ opacity: 0, rotate: 0 }} whileInView={{ opacity: 1, rotate: 6 }} viewport={{ once: true }} transition={{ delay: 0.8 }} className="mt-10 text-center font-hand text-3xl lg:absolute lg:bottom-0 lg:right-4 lg:mt-0">
          Ready to be delivered!
        </motion.p>
      </div>
    </section>
  )
}

/* ───────────────────────── Services ───────────────────────── */

const SERVICES = [
  { i: Palette, t: 'Brand identity', d: 'Logos, colour and type that look established from day one.' },
  { i: LayoutTemplate, t: 'Website design', d: 'Niche-specific layouts built around how your customers decide.' },
  { i: Code2, t: 'Development', d: 'Hand-coded React sites that score 95+ on Lighthouse.' },
  { i: Search, t: 'Local SEO', d: 'Service-area pages, schema and Google Business Profile setup.' },
  { i: MousePointerClick, t: 'Booking & CRO', d: 'Quote forms, calendars and click-to-call that actually convert.' },
  { i: Smartphone, t: 'Ongoing care', d: 'Hosting, updates and monthly tweaks based on real data.' },
]

function Services() {
  return (
     <section id="services" className="bg-[#0d0d0d] py-16 sm:py-24 text-white lg:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal><span className="inline-flex rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium">What we do</span></Reveal>
            <h2 className="mt-5 max-w-xl font-display text-[34px] leading-[1.06] tracking-tight sm:text-5xl"><SplitWords parts={['We design meaningful,\nnot just quick impressions']} /></h2>
          </div>
          <Reveal delay={0.15}><p className="max-w-sm text-[15px] leading-relaxed text-white/60">Strategy, design, build and growth — one team, one invoice, no hand-offs.</p></Reveal>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.06}>
              <div className="group relative h-full overflow-hidden rounded-[26px] border border-white/10 p-7 transition-colors duration-500 hover:border-white/30">
                <span className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/0 blur-3xl transition-colors duration-700 group-hover:bg-accent/25" />
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-accent group-hover:text-[#0d0d0d]"><s.i className="h-5 w-5" /></span>
                <p className="mt-6 text-xl font-medium tracking-tight sm:mt-10">{s.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Pricing ───────────────────────── */

const PLANS = [
  { t: 'Launch', p: 2900, m: 149, d: 'A sharp one-pager for new businesses.', f: ['Niche design system', 'Up to 5 sections', 'Contact & call tracking', 'Launch in 10 days'] },
  { t: 'Growth', p: 5900, m: 249, d: 'The full multi-page site most clients choose.', f: ['Everything in Launch', 'Up to 8 pages', 'Booking / quote flow', 'Local SEO setup', 'Monthly report'], hot: true },
  { t: 'Authority', p: 9800, m: 449, d: 'For multi-location and high-volume teams.', f: ['Everything in Growth', 'Unlimited pages', 'CRM integration', 'Service-area pages', 'Priority support'] },
]

function Pricing() {
  const [care, setCare] = useState(true)
  return (
    <section id="pricing" className="container-x py-16 sm:py-24 lg:py-32">
      <Title center eyebrow={<Pill>Pricing</Pill>} title={['Simple packages,\nno surprises']} sub="One-time build fee. Add monthly care for hosting, edits and reporting." />
      <Reveal delay={0.1} className="mt-8 flex justify-center">
        <button onClick={() => setCare((c) => !c)} className="flex items-center gap-3 rounded-full bg-mist p-1.5 pr-4 text-[13px] font-medium">
          <span className={cx('relative h-7 w-12 rounded-full transition-colors duration-300', care ? 'bg-ink' : 'bg-line')}>
            <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 30 }} className={cx('absolute top-1 h-5 w-5 rounded-full bg-canvas', care ? 'right-1' : 'left-1')} />
          </span>
          Include monthly care plan
        </button>
      </Reveal>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {PLANS.map((p, i) => (
          <Reveal key={p.t} delay={i * 0.08}>
            <div className={cx('group relative flex h-full flex-col rounded-[30px] p-8 transition-transform duration-500 hover:-translate-y-1.5', p.hot ? 'bg-[#0d0d0d] text-white' : 'bg-mist')}>
              {p.hot && <span className="absolute right-6 top-6 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-[#0d0d0d]">Most popular</span>}
              <p className="text-lg font-semibold">{p.t}</p>
              <p className={cx('mt-1 text-sm', p.hot ? 'text-white/60' : 'text-muted')}>{p.d}</p>
              <p className="mt-8 font-display text-5xl font-semibold tracking-tight">${p.p.toLocaleString()}</p>
              <AnimatePresence initial={false}>
                {care && (
                  <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className={cx('mt-1 text-sm', p.hot ? 'text-white/60' : 'text-muted')}>
                    + ${p.m}/month care
                  </motion.p>
                )}
              </AnimatePresence>
              <ul className="mt-8 flex flex-col gap-3">
                {p.f.map((f) => <li key={f} className="flex items-center gap-2.5 text-sm"><span className={cx('grid h-5 w-5 place-items-center rounded-full', p.hot ? 'bg-accent text-[#0d0d0d]' : 'bg-ink text-canvas')}><Check className="h-3 w-3" strokeWidth={3} /></span>{f}</li>)}
              </ul>
              <div className="mt-auto pt-10">
                <Button variant={p.hot ? 'accent' : 'dark'} arrow className="w-full" onClick={() => scrollToId('contact')}>Start with {p.t}</Button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ───────────────────────── Testimonials ───────────────────────── */

const QUOTES = [
  { q: 'Our old site looked like 2012. Within a month of the relaunch, quote requests nearly doubled — and customers mention the site on the phone.', n: 'Marcus Lee', r: 'Owner, roofing company', p: '1595152772835-219674b2a8a6' },
  { q: 'They understood that patients want prices and reassurance, not jargon. The before/after slider alone sells our whitening.', n: 'Dr. Amara Cole', r: 'Dental clinic founder', p: '1531123897727-8f129e1688ce' },
  { q: 'Fast, opinionated and genuinely nice to work with. The booking flow cut our no-shows and the site loads instantly.', n: 'Jonah Reyes', r: 'Gym owner', p: '1607990281513-2c110a25bd8c' },
]

function Testimonials() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = window.setTimeout(() => setI((v) => (v + 1) % QUOTES.length), 6000); return () => window.clearTimeout(t) }, [i])
  const q = QUOTES[i]
  return (
    <section className="bg-mist py-16 sm:py-24 lg:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative mx-auto aspect-square w-full max-w-[380px]">
          <AnimatePresence mode="popLayout">
            <motion.img key={q.p} src={img(q.p, 700)} alt={q.n} initial={{ opacity: 0, scale: 1.1, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.95, rotate: 4 }} transition={{ duration: 0.8, ease }}
              className="absolute inset-0 h-full w-full rounded-full object-cover grayscale" />
          </AnimatePresence>
          <span className="absolute -right-2 top-6 grid h-16 w-16 place-items-center rounded-full bg-ink text-canvas"><Quote className="h-6 w-6" /></span>
        </div>
        <div>
          <Reveal><Pill className="bg-canvas">Reviews</Pill></Reveal>
          <h2 className="mt-5 font-display text-3xl tracking-tight sm:text-4xl">Here’s what people say about our work</h2>
          <div className="relative mt-8 min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }} transition={{ duration: 0.5, ease }}>
                <Stars />
                <p className="mt-4 text-xl leading-relaxed tracking-tight">“{q.q}”</p>
                <p className="mt-6 font-semibold">{q.n}</p>
                <p className="text-sm text-muted">{q.r}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-6 flex gap-2">
            {QUOTES.map((_, k) => (
              <button key={k} onClick={() => setI(k)} aria-label={`Review ${k + 1}`} className="relative h-2 overflow-hidden rounded-full bg-ink/15 transition-all duration-500" style={{ width: k === i ? 48 : 8 }}>
                {k === i && <motion.span key={i} initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 6, ease: 'linear' }} className="absolute inset-y-0 left-0 bg-ink" />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  const [niche, setNiche] = useState(NICHES[0].niche)
  const [sent, setSent] = useState(false)
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); notify('Brief received — we reply within one working day') }
  return (
    <section id="contact" className="container-x py-16 sm:py-24 lg:py-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-[40px] bg-[#0d0d0d] p-8 text-white sm:p-14">
          <Waves />
          <div className="relative grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-[40px] leading-[1.02] tracking-tight sm:text-6xl"><SplitWords parts={['Let’s start\ndesigning your\nproject']} /></h2>
              <p className="mt-5 max-w-sm text-[15px] text-white/60">Pick your niche, tell us a little about the business and we’ll send a tailored homepage concept — free.</p>
              <div className="mt-8 flex items-center gap-3 text-sm text-white/60"><Gauge className="h-4 w-4" /> Average reply time: 3 hours</div>
            </div>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center rounded-[28px] bg-white/5 p-10 text-center">
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }} className="grid h-20 w-20 place-items-center rounded-full bg-accent text-[#0d0d0d]"><Check className="h-9 w-9" strokeWidth={2.5} /></motion.span>
                  <p className="mt-6 text-2xl font-medium">Thanks — brief received</p>
                  <p className="mt-2 text-sm text-white/60">Your {niche.toLowerCase()} concept is on its way.</p>
                  <button onClick={() => setSent(false)} className="mt-6 text-sm underline underline-offset-4">Send another</button>
                </motion.div>
              ) : (
                <motion.form key="f" onSubmit={submit} className="flex flex-col gap-4">
                  <div>
                    <p className="mb-3 text-[13px] text-white/60">Your niche</p>
                    <div className="flex flex-wrap gap-1.5">
                      {NICHES.map((n) => (
                        <button type="button" key={n.slug} onClick={() => setNiche(n.niche)} className={cx('relative z-0 h-8 rounded-full border px-3 text-xs font-medium transition-colors', niche === n.niche ? 'border-accent text-[#0d0d0d]' : 'border-white/15 text-white/70 hover:border-white/40')}>
                          {niche === n.niche && <motion.span layoutId="contact-niche" className="absolute inset-0 -z-10 rounded-full bg-accent" />}
                          {n.niche.replace(' & Property Mgmt', '')}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input required placeholder="Your name" className="h-12 rounded-full border border-white/15 bg-transparent px-5 text-sm outline-none transition-colors placeholder:text-white/40 focus:border-accent" />
                    <input placeholder="Business name" className="h-12 rounded-full border border-white/15 bg-transparent px-5 text-sm outline-none transition-colors placeholder:text-white/40 focus:border-accent" />
                  </div>
                  <input required type="email" placeholder="Email address" className="h-12 rounded-full border border-white/15 bg-transparent px-5 text-sm outline-none transition-colors placeholder:text-white/40 focus:border-accent" />
                  <textarea rows={3} placeholder="Anything we should know?" className="resize-none rounded-3xl border border-white/15 bg-transparent px-5 py-4 text-sm outline-none transition-colors placeholder:text-white/40 focus:border-accent" />
                  <Button type="submit" variant="accent" arrow><span className="flex items-center gap-2"><Send className="h-4 w-4" /> Send a message</span></Button>
                  <p className="text-center text-[11px] text-white/40">Demo form — nothing is sent anywhere.</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
