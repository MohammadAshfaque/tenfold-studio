import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeftRight, CalendarCheck, Check, HeartPulse, ShieldCheck, Smile, Sparkles, Stethoscope, Star } from 'lucide-react'
import { Button, CountUp, Reveal, SplitWords, cx, ease } from '../components/ui'
import { FAQ, Footer, NicheNav, Shell, Stars, Title, scrollToId } from '../kit/Kit'
import { img } from '../lib/img'
import { notify } from '../lib/toast'

const D = 1.2
const Em = ({ children }: { children: string }) => <em className="font-serif font-normal italic text-pri">{children}</em>

function Logo() {
  return (
    <span className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
      <span className="grid h-8 w-8 place-items-center rounded-xl bg-pri text-white"><Smile className="h-4 w-4" /></span>
      BrightBay
    </span>
  )
}

export default function Dental() {
  return (
    <Shell slug="dental">
      <NicheNav id="dental" logo={<Logo />} links={[{ id: 'treatments', label: 'Treatments' }, { id: 'results', label: 'Results' }, { id: 'prices', label: 'Prices' }, { id: 'faq', label: 'FAQ' }]}
        cta={<Button variant="pri" size="sm" onClick={() => scrollToId('book')}>Book a visit</Button>} />
      <Hero />
      <Treatments />
      <BeforeAfter />
      <Steps />
      <Prices />
      <Book />
       <section id="faq" className="container-x grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <Title title={['Good ', <Em>questions</Em>, '.']} sub="Still unsure? Text us on (555) 410-2200 — a real nurse replies." />
        <FAQ items={[
          { q: 'Do you accept my insurance?', a: 'We’re in-network with Delta, Cigna, MetLife, Aetna and Guardian. We file the claim for you either way.' },
          { q: 'Does whitening hurt?', a: 'Most patients feel nothing. Some feel mild sensitivity for 24 hours — we pre-treat to keep it minimal.' },
          { q: 'How quickly can I be seen for an emergency?', a: 'Same day. We hold emergency slots every morning and evening.' },
          { q: 'Can I spread the cost of aligners?', a: 'Yes — 0% finance over 12 or 24 months, approved in about two minutes.' },
        ]} />
      </section>
      <Footer className="bg-ink text-white" logo={<Logo />} blurb="Modern family and cosmetic dentistry in Bayview. Gentle hands, honest prices, evening hours."
        cols={{ Treatments: ['Check-ups', 'Whitening', 'Aligners', 'Implants'], Visit: ['Mon–Fri 8–8', 'Sat 9–3', '214 Harbor Ave', 'Free parking'], Practice: ['Our dentists', 'Membership', 'Insurance', 'Careers'] }} />
    </Shell>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 lg:pt-40">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full bg-mist" />
      <div className="container-x relative grid items-center gap-14 pb-24 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D }} className="inline-flex items-center gap-2 rounded-full bg-sand px-3 py-1.5 text-xs font-semibold text-ink">
            <span className="h-1.5 w-1.5 animate-ping-slow rounded-full bg-accent" /> Accepting new patients this week
          </motion.span>
          <h1 className="mt-6 text-[44px] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[72px]">
            <SplitWords inView={false} delay={D + 0.1} parts={['A brighter\n', <Em>smile</Em>, ' starts\nwith one visit.']} />
          </h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.5 }} className="mt-6 max-w-md text-lg text-muted">Family check-ups, whitening and invisible aligners — with prices on the page and evening slots for busy people.</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.65 }} className="mt-8 flex flex-wrap gap-3">
            <Button variant="pri" arrow onClick={() => scrollToId('book')}>Book a visit</Button>
            <Button variant="outline" onClick={() => scrollToId('results')}>See results</Button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D + 0.8 }} className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">{['1544005313-94ddf0286df2', '1531123897727-8f129e1688ce', '1595152772835-219674b2a8a6'].map((p) => <img key={p} src={img(p, 80)} alt="" className="h-10 w-10 rounded-full border-2 border-canvas object-cover" />)}</div>
            <div className="text-sm"><Stars /><span className="text-muted"><b className="text-ink">4.9</b> from 1,240 patients</span></div>
          </motion.div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[480px]">
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: D, duration: 1.1, ease }} className="absolute inset-0 rounded-full bg-pri" />
          <motion.div initial={{ clipPath: 'circle(0% at 50% 50%)' }} animate={{ clipPath: 'circle(50% at 50% 50%)' }} transition={{ delay: D + 0.2, duration: 1.2, ease }} className="absolute inset-4 overflow-hidden rounded-full">
            <img src={img('1606811971618-4486d14f3f99', 1000)} alt="Smiling patient" className="h-full w-full object-cover" />
          </motion.div>
          <svg viewBox="0 0 200 200" className="pointer-events-none absolute -inset-6 animate-spin-slow text-pri/40"><circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 5" /></svg>
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: D + 0.9, duration: 0.7, ease }} className="absolute -left-4 top-10 animate-float rounded-2xl bg-white p-4 shadow-[0_20px_50px_-20px_rgba(106,76,245,0.5)] sm:-left-10">
            <p className="flex items-center gap-1 text-2xl font-extrabold">4.9 <Star className="h-5 w-5 fill-amber-400 text-amber-400" /></p>
            <p className="text-xs text-muted">Google rating</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: D + 1.05, duration: 0.7, ease }} className="absolute -right-2 bottom-10 w-52 rounded-2xl bg-ink p-4 text-white shadow-xl sm:-right-8" style={{ animation: 'float 6s ease-in-out 1s infinite' }}>
            <p className="text-[11px] uppercase tracking-wider text-accent">New patient offer</p>
            <p className="mt-1 text-lg font-bold leading-tight">Exam, X-rays & clean</p>
            <p className="mt-2 flex items-baseline gap-2"><span className="text-3xl font-extrabold">$89</span><span className="text-sm text-white/50 line-through">$240</span></p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Treatments ───────────────────────── */

const TREAT = [
  { i: Stethoscope, t: 'Check-up & clean', d: 'Exam, scale & polish, oral cancer screen.', p: 'from $120' },
  { i: Sparkles, t: 'Whitening', d: 'In-chair or take-home, up to 8 shades.', p: 'from $349', hot: true },
  { i: Smile, t: 'Clear aligners', d: 'Invisible straightening with monthly reviews.', p: 'from $2,900' },
  { i: ShieldCheck, t: 'Implants', d: 'Permanent, natural-looking replacements.', p: 'from $1,950' },
  { i: HeartPulse, t: 'Emergency care', d: 'Same-day slots for pain, chips and swelling.', p: 'from $95' },
  { i: CalendarCheck, t: 'Kids dentistry', d: 'Gentle first visits and fissure sealants.', p: 'Free under 5' },
]

function Treatments() {
  return (
    <section id="treatments" className="bg-mist py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <Title title={['Treatments, with the\n', <Em>price</Em>, ' on the tin.']} action={<Button variant="outline" onClick={() => scrollToId('prices')}>Full price list</Button>} />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TREAT.map((t, i) => (
            <Reveal key={t.t} delay={(i % 3) * 0.07}>
              <button onClick={() => scrollToId('book')} className={cx('group relative flex h-full w-full flex-col overflow-hidden rounded-3xl p-7 text-left transition-all duration-500 hover:-translate-y-1', t.hot ? 'bg-pri text-white' : 'bg-white hover:shadow-[0_30px_60px_-30px_rgba(106,76,245,0.45)]')}>
                <span className={cx('grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110', t.hot ? 'bg-white/15' : 'bg-mist text-pri')}><t.i className="h-5 w-5" /></span>
                <p className="mt-6 text-xl font-bold sm:mt-10">{t.t}</p>
                <p className={cx('mt-2 text-sm', t.hot ? 'text-white/75' : 'text-muted')}>{t.d}</p>
                <div className="mt-6 flex items-center justify-between">
                  <span className={cx('rounded-full px-3 py-1 text-sm font-bold', t.hot ? 'bg-white text-pri' : 'bg-sand text-ink')}>{t.p}</span>
                  <span className={cx('text-sm font-semibold opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100', '-translate-x-2')}>Book →</span>
                </div>
                {t.hot && <span className="absolute right-6 top-6 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-ink">Most booked</span>}
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Before / after ───────────────────────── */

const CASES = [
  { t: 'Whitening', id: '1606811971618-4486d14f3f99', f: 'sepia(0.55) saturate(0.75) brightness(0.92) hue-rotate(-8deg)', n: '6 shades brighter · 1 visit' },
  { t: 'Aligners', id: '1598256989800-fe5f95da9787', f: 'sepia(0.35) contrast(0.9) brightness(0.9)', n: '9 months · 22 trays' },
  { t: 'Veneers', id: '1588776814546-1ffcf47267a5', f: 'sepia(0.6) saturate(0.6) brightness(0.88)', n: '8 porcelain veneers' },
]

function BeforeAfter() {
  const [c, setC] = useState(0)
  const [pos, setPos] = useState(50)
  const box = useRef<HTMLDivElement>(null)
  const drag = useRef(false)
  const move = (x: number) => {
    const r = box.current!.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)))
  }
  const cur = CASES[c]
  return (
    <section id="results" className="container-x py-16 sm:py-24 lg:py-32">
      <Title center title={['Real patients.\n', <Em>Real</Em>, ' results.']} sub="Drag the handle. Every photo is from our own chair, shared with permission." />
      <div className="mt-10 flex justify-center gap-2">
        {CASES.map((x, i) => (
          <button key={x.t} onClick={() => { setC(i); setPos(50) }} className="relative rounded-full px-5 py-2.5 text-sm font-semibold">
            {c === i && <motion.span layoutId="dent-case" className="absolute inset-0 rounded-full bg-pri" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <span className={cx('relative transition-colors', c === i ? 'text-white' : 'text-ink')}>{x.t}</span>
          </button>
        ))}
      </div>
      <Reveal delay={0.1}>
        <div ref={box} className="relative mx-auto mt-8 aspect-[4/3] max-w-4xl sm:aspect-[16/9] cursor-ew-resize select-none overflow-hidden rounded-[32px] touch-none"
          onPointerDown={(e) => { drag.current = true; (e.target as HTMLElement).setPointerCapture(e.pointerId); move(e.clientX) }}
          onPointerMove={(e) => drag.current && move(e.clientX)} onPointerUp={() => (drag.current = false)}>
          <AnimatePresence initial={false}>
            <motion.div key={cur.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0">
              <img src={img(cur.id, 1400)} alt="After" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
              <img src={img(cur.id, 1400)} alt="Before" draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ filter: cur.f, clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
            </motion.div>
          </AnimatePresence>
          <span className="absolute left-5 top-5 z-10 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur">Before</span>
          <span className="absolute right-5 top-5 z-10 rounded-full bg-pri px-3 py-1 text-xs font-semibold text-white">After</span>
          <div className="absolute inset-y-0 z-10 w-0.5 bg-white" style={{ left: `${pos}%` }}>
            <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-pri shadow-xl"><ArrowLeftRight className="h-5 w-5" /></span>
          </div>
          <span className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold backdrop-blur">{cur.n}</span>
        </div>
      </Reveal>
    </section>
  )
}

/* ───────────────────────── Steps ───────────────────────── */

function Steps() {
  const S = [
    { t: 'Book online', d: 'Pick a slot in 60 seconds — evenings and Saturdays included.' },
    { t: 'Meet your dentist', d: '3D scan and a plan with every price written down.' },
    { t: 'Treatment', d: 'Noise-cancelling headphones, Netflix on the ceiling.' },
    { t: 'Smile check-ins', d: 'Free reviews and a text reminder when you’re due.' },
  ]
  return (
     <section className="bg-ink py-16 sm:py-24 text-white lg:py-32">
      <div className="container-x">
        <h2 className="max-w-2xl text-[34px] font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl"><SplitWords parts={['From first click to\n', <em className="font-serif font-normal italic text-accent">final</em>, ' smile.']} /></h2>
        <div className="relative mt-16 grid gap-10 md:grid-cols-4">
          <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: '-20%' }} transition={{ duration: 1.6, ease }} className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-white/25 md:block" />
          {S.map((s, i) => (
            <Reveal key={s.t} delay={0.2 + i * 0.15}>
              <span className="relative grid h-12 w-12 place-items-center rounded-full bg-pri text-lg font-bold ring-8 ring-ink">{i + 1}</span>
              <p className="mt-6 text-xl font-bold">{s.t}</p>
              <p className="mt-2 text-sm text-white/60">{s.d}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-20 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 md:grid-cols-4">
          {[[12, '+', 'Years in Bayview'], [1240, '+', 'Happy patients'], [98, '%', 'Pain-free visits'], [6, '', 'Specialist dentists']].map(([n, s, l]) => (
            <div key={l as string}><p className="text-4xl font-extrabold sm:text-5xl"><CountUp to={n as number} suffix={s as string} /></p><p className="mt-1 text-sm text-white/60">{l}</p></div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Prices ───────────────────────── */

const PRICES = [
  ['New patient exam + X-rays', '$89'], ['Hygiene clean', '$95'], ['White filling', 'from $160'], ['Root canal (front)', 'from $690'],
  ['Crown (porcelain)', 'from $1,100'], ['Take-home whitening', '$349'], ['In-chair whitening', '$590'], ['Clear aligners', 'from $2,900'],
]

function Prices() {
  return (
     <section id="prices" className="container-x grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:py-32">
      <div>
        <Title title={['Honest ', <Em>prices</Em>, '.']} sub="No surprise bills. Your plan lists every cost before we pick up a tool." />
        <div className="mt-10 divide-y divide-line border-y border-line">
          {PRICES.map(([t, p], i) => (
            <motion.div key={t} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="group flex items-center justify-between py-4 transition-[padding] duration-300 hover:px-3">
              <span className="font-medium">{t}</span>
              <span className="mx-4 hidden h-px flex-1 border-b border-dashed border-line sm:block" />
              <span className="font-bold transition-colors group-hover:text-pri">{p}</span>
            </motion.div>
          ))}
        </div>
      </div>
      <Reveal delay={0.15}>
        <div className="relative h-full overflow-hidden rounded-[32px] bg-pri p-8 text-white sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />
          <p className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-bold text-ink">BrightBay Membership</p>
          <p className="mt-3 text-3xl font-extrabold leading-tight">No insurance?<br />No problem.</p>
          <p className="mt-6 flex items-baseline gap-1"><span className="text-6xl font-extrabold">$29</span><span className="text-white/75">/month</span></p>
          <ul className="mt-8 flex flex-col gap-3 text-sm">
            {['2 check-ups & cleans a year', 'All routine X-rays', 'Emergency exam included', '15% off every treatment', 'Free take-home whitening after 12 months'].map((x) => (
              <li key={x} className="flex items-center gap-3"><span className="grid h-5 w-5 place-items-center rounded-full bg-accent text-ink"><Check className="h-3 w-3" strokeWidth={3} /></span>{x}</li>
            ))}
          </ul>
          <Button variant="light" className="mt-10 w-full" onClick={() => notify('Membership signup — demo only')}>Join membership</Button>
        </div>
      </Reveal>
    </section>
  )
}

/* ───────────────────────── Booking ───────────────────────── */

const SLOTS = ['08:30', '09:15', '10:00', '11:30', '13:00', '14:45', '16:00', '17:30', '18:45']
const REASONS = ['Check-up', 'Whitening', 'Aligners', 'Emergency', 'Something else']

function Book() {
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d })
  const [day, setDay] = useState(0)
  const [slot, setSlot] = useState<string | null>(null)
  const [reason, setReason] = useState(REASONS[0])
  const taken = (s: string) => (s.charCodeAt(1) + day * 3) % 4 === 0
  const [done, setDone] = useState(false)

  return (
    <section id="book" className="bg-sand py-16 sm:py-24 lg:py-32">
      <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Title title={['Pick a time\nthat ', <Em>suits</Em>, ' you.']} sub="Real availability, instant confirmation by text. Cancel free up to 24h before." />
          <div className="mt-10 overflow-hidden rounded-3xl">
            <img src={img('1629909613654-28e377c37b09', 1000)} alt="BrightBay clinic" className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
        <Reveal delay={0.1}>
          <div className="rounded-[32px] bg-white p-6 shadow-[0_40px_80px_-40px_rgba(23,19,59,0.3)] sm:p-8">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.1 }} className="grid h-16 w-16 place-items-center rounded-full bg-accent"><Check className="h-8 w-8" strokeWidth={3} /></motion.span>
                  <p className="mt-6 text-2xl font-extrabold">You’re booked!</p>
                  <p className="mt-2 text-muted">{reason} · {days[day].toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })} at {slot}</p>
                  <Button variant="outline" className="mt-8" onClick={() => { setDone(false); setSlot(null) }}>Book another</Button>
                </motion.div>
              ) : (
                <motion.form key="f" exit={{ opacity: 0 }} onSubmit={(e) => { e.preventDefault(); if (!slot) return notify('Pick a time slot first'); setDone(true) }}>
                  <p className="text-sm font-semibold">Reason for visit</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {REASONS.map((r) => <button type="button" key={r} onClick={() => setReason(r)} className={cx('rounded-full border px-4 py-2 text-sm font-medium transition-colors', reason === r ? 'border-pri bg-pri text-white' : 'border-line hover:border-pri')}>{r}</button>)}
                  </div>
                  <p className="mt-7 text-sm font-semibold">Day</p>
                  <div className="no-scrollbar -mx-1 mt-3 flex gap-2 overflow-x-auto px-1">
                    {days.map((d, i) => (
                      <button type="button" key={i} onClick={() => { setDay(i); setSlot(null) }} className="relative flex w-16 shrink-0 flex-col items-center rounded-2xl py-3">
                        {day === i && <motion.span layoutId="dent-day" className="absolute inset-0 rounded-2xl bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                        <span className={cx('relative text-[11px] uppercase', day === i ? 'text-white/60' : 'text-muted')}>{d.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                        <span className={cx('relative text-xl font-bold', day === i && 'text-white')}>{d.getDate()}</span>
                      </button>
                    ))}
                  </div>
                  <p className="mt-7 text-sm font-semibold">Time</p>
                  <motion.div key={day} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 grid grid-cols-3 gap-2">
                    {SLOTS.map((s) => {
                      const off = taken(s)
                      return <button type="button" key={s} disabled={off} onClick={() => setSlot(s)} className={cx('h-11 rounded-xl border text-sm font-semibold tabular-nums transition-all', off ? 'cursor-not-allowed border-transparent bg-mist text-muted line-through' : slot === s ? 'border-pri bg-pri text-white' : 'border-line hover:border-pri')}>{s}</button>
                    })}
                  </motion.div>
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    <input required placeholder="Full name" className="h-12 rounded-xl border border-line px-4 text-sm outline-none focus:border-pri" />
                    <input required type="tel" placeholder="Phone" className="h-12 rounded-xl border border-line px-4 text-sm outline-none focus:border-pri" />
                  </div>
                  <Button variant="pri" className="mt-6 w-full">Confirm {slot ? `· ${slot}` : 'booking'}</Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
