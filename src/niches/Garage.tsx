import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, BadgeCheck, CarFront, Check, Clock, Gauge, Phone, ShieldCheck, Wrench, Zap } from 'lucide-react'
import { Button, CountUp, Reveal, SplitWords, Tween, cx, ease } from '../components/ui'
import { FAQ, Footer, Marquee, NicheNav, Shell, Stars, scrollToId } from '../kit/Kit'
import { img } from '../lib/img'
import { notify } from '../lib/toast'

const D = 1.2
const H = ({ children, className }: { children: ReactNode; className?: string }) => <h2 className={cx('font-display text-[40px] font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl', className)}>{children}</h2>

function Logo() {
  return (
    <span className="flex items-center gap-2 font-display text-xl font-bold uppercase tracking-wide">
      <span className="grid h-8 w-8 place-items-center rounded-md bg-pri text-white"><Wrench className="h-4 w-4" /></span>
      Torque<span className="text-pri">&</span>Co.
    </span>
  )
}

export default function Garage() {
  return (
    <Shell slug="garage">
      <NicheNav id="garage" logo={<Logo />} links={[{ id: 'services', label: 'Services' }, { id: 'why', label: 'Why us' }, { id: 'quote', label: 'Get a quote' }, { id: 'faq', label: 'FAQ' }]}
        cta={<Button variant="pri" size="sm" onClick={() => scrollToId('quote')} className="!rounded-md">Book service</Button>}
        topbar={<><span className="hidden opacity-80 sm:block">Free collection within 5 miles · 12-month warranty</span><span className="flex items-center gap-2"><Phone className="h-3 w-3" /> (555) 867-5309 · Mon–Sat 7:30–18:00</span></>} />
      <Hero />
      <Brands />
      <Services />
      <Why />
      <Quote />
      <How />
       <section id="faq" className="container-x grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <H>Straight<br /><span className="text-pri">answers.</span></H>
        <FAQ tone="line" items={[
          { q: 'Will servicing with you affect my manufacturer warranty?', a: 'No. We use OEM-spec parts and stamp your digital service book, so your warranty stays intact.' },
          { q: 'Do I get a courtesy car?', a: 'Yes — free on any job over three hours, or we’ll collect and deliver within 5 miles.' },
          { q: 'Can I see what you found?', a: 'Every inspection comes with a video walk-around sent to your phone before we touch anything.' },
          { q: 'Do you work on EVs and hybrids?', a: 'We have two high-voltage certified technicians and a dedicated EV bay.' },
        ]} />
      </section>
      <Footer className="border-t border-line" logo={<Logo />} blurb="Independent workshop for every make and model. Dealer-level diagnostics without the dealer prices."
        cols={{ Services: ['Servicing', 'MOT & inspection', 'Brakes', 'Diagnostics'], Workshop: ['Unit 4, Forge Park', 'Mon–Sat 7:30–18:00', 'EV certified', 'Courtesy cars'], Company: ['About', 'Reviews', 'Careers', 'Fleet'] }} />
    </Shell>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

const BAYS = [
  { b: 'Bay 1', car: 'BMW 3 Series', job: 'Major service', p: 72 },
  { b: 'Bay 2', car: 'Tesla Model Y', job: 'Brake fluid & tyres', p: 38 },
  { b: 'Bay 3', car: 'Ford Transit', job: 'Diagnostics', p: 91 },
]

function Hero() {
  const [t, setT] = useState(0)
  useEffect(() => { const id = setInterval(() => setT((x) => x + 1), 1600); return () => clearInterval(id) }, [])
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      <motion.img initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }} src={img('1625047509168-a7026f36de04', 1900)} alt="Torque & Co. workshop" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-canvas via-canvas/80 to-canvas/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-transparent" />
      <div className="container-x relative flex min-h-[100svh] flex-col justify-end pb-16 pt-40">
        <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: D }} className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-pri sm:text-sm sm:tracking-[0.2em]">
              <span className="h-px w-8 shrink-0 bg-pri sm:w-10" /> Independent workshop · Est. 1998
            </motion.p>
            <h1 className="mt-6 font-display text-[56px] font-bold uppercase leading-[0.88] tracking-tight sm:text-8xl lg:text-[124px]">
              <SplitWords inView={false} delay={D + 0.1} parts={['Fixed right.\n', <span className="text-pri">First</span>, ' time.']} />
            </h1>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.5 }} className="mt-6 max-w-lg text-lg text-ink/70">Servicing, repairs and diagnostics for every make — with a video health-check sent to your phone before any work starts.</motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.65 }} className="mt-8 flex flex-wrap gap-3">
              <Button variant="pri" arrow className="!rounded-md" onClick={() => scrollToId('quote')}>Instant quote</Button>
              <Button variant="outline" className="!rounded-md !bg-transparent" onClick={() => notify('Calling (555) 867-5309 — demo')}>Call the workshop</Button>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.9, duration: 0.8, ease }} className="rounded-xl border border-line bg-mist/80 p-5 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <p className="font-display text-sm font-bold uppercase tracking-widest">Live workshop</p>
              <span className="flex items-center gap-2 text-xs text-ink/60"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative h-2 w-2 rounded-full bg-emerald-400" /></span>3 bays active</span>
            </div>
            <div className="mt-4 flex flex-col gap-3">
              {BAYS.map((b, i) => {
                const p = Math.min(100, b.p + ((t * (i + 2)) % 9))
                return (
                  <div key={b.b} className="rounded-lg bg-canvas p-3">
                    <div className="flex items-center justify-between text-sm"><span className="font-semibold">{b.car}</span><span className="text-xs text-ink/50">{b.b}</span></div>
                    <div className="mt-1 flex items-center justify-between text-xs text-ink/60"><span>{b.job}</span><span className="tabular-nums">{p}%</span></div>
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-line"><motion.div className="h-full rounded-full bg-pri" animate={{ width: `${p}%` }} transition={{ duration: 0.8, ease }} /></div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D + 1 }} className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
          {[[25, '+', 'Years on the tools'], [14200, '+', 'Cars serviced'], [4.9, '', 'Google rating'], [12, 'mo', 'Parts & labour warranty']].map(([n, s, l]) => (
            <div key={l as string}><p className="font-display text-4xl font-bold"><CountUp to={n as number} decimals={n === 4.9 ? 1 : 0} suffix={s as string} /></p><p className="mt-1 text-xs uppercase tracking-wider text-ink/50">{l}</p></div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Brands() {
  const B = ['VOLKRAFT', 'NORDMOTOR', 'KAIZEN', 'STRADA', 'AXLEWORKS', 'HALDEN', 'MERIDIAN', 'TORINO']
  return (
    <section className="border-y border-line bg-mist py-6">
      <Marquee sep={<span className="h-1.5 w-1.5 rotate-45 bg-pri" />} items={B.map((b) => <span key={b} className="font-display text-2xl font-bold tracking-[0.15em] text-ink/40 transition-colors hover:text-ink">{b}</span>)} />
    </section>
  )
}

/* ───────────────────────── Services ───────────────────────── */

const SERV = [
  { t: 'Full service', p: '$189', id: '1486262715619-67b85e0b08d3' },
  { t: 'Brakes & discs', p: '$149', id: '1619642751034-765dfdf7c58e' },
  { t: 'Diagnostics', p: '$79', id: '1530046339160-ce3e530c7d2f' },
  { t: 'Tyres & alignment', p: '$59', id: '1487754180451-c456f719a1fc' },
  { t: 'EV & hybrid', p: '$129', id: '1503376780353-7e6692767b70' },
  { t: 'Bodywork', p: 'Quote', id: '1492144534655-ae79c964c9d7' },
]

function Services() {
  return (
    <section id="services" className="container-x py-16 sm:py-24 lg:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <H><SplitWords parts={['What we\n', <span className="text-pri">work on.</span>]} /></H>
        <p className="max-w-sm text-ink/60">Every make, every model. Fixed prices on the jobs you book most.</p>
      </div>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERV.map((s, i) => (
          <Reveal key={s.t} delay={(i % 3) * 0.07}>
            <button onClick={() => scrollToId('quote')} className="group relative block aspect-[4/3.4] w-full overflow-hidden rounded-xl text-left">
              <img src={img(s.id, 900)} alt={s.t} className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <span className="absolute left-5 top-5 font-display text-sm font-bold text-white/60">0{i + 1}</span>
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-white">
                <div>
                  <p className="font-display text-2xl font-bold uppercase">{s.t}</p>
                  <span className="mt-2 block h-[3px] w-10 bg-pri transition-all duration-500 group-hover:w-24" />
                </div>
                <span className="rounded-md bg-white px-3 py-1.5 font-display text-sm font-bold text-black">{s.p === 'Quote' ? 'Quote' : `from ${s.p}`}</span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Why() {
  const W = [
    { i: Gauge, t: 'Dealer-level diagnostics', d: 'Same scan tools as the main dealers, at independent prices.' },
    { i: ShieldCheck, t: '12-month warranty', d: 'Parts and labour, nationwide, on every repair.' },
    { i: Zap, t: 'EV certified', d: 'High-voltage trained techs and a dedicated EV bay.' },
    { i: Clock, t: 'Same-day turnaround', d: 'Most services done while you work. Courtesy car included.' },
    { i: BadgeCheck, t: 'Video health-checks', d: 'See what we see before you approve a single dollar.' },
    { i: CarFront, t: 'Collect & deliver', d: 'Free within 5 miles of the workshop.' },
  ]
  return (
    <section id="why" className="bg-mist py-16 sm:py-24 lg:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <H><SplitWords parts={['Why drivers\n', <span className="text-accent">stick with us.</span>]} /></H>
          <Reveal delay={0.1}><div className="mt-8 overflow-hidden rounded-xl"><img src={img('1486262715619-67b85e0b08d3', 1000)} alt="Technician at work" className="aspect-[4/3] w-full object-cover" /></div></Reveal>
          <Reveal delay={0.15}><div className="mt-6 flex items-center gap-3"><Stars /><span className="text-sm text-ink/60"><b className="text-ink">4.9/5</b> from 2,300+ drivers</span></div></Reveal>
        </div>
        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {W.map((w, i) => (
            <Reveal key={w.t} delay={(i % 2) * 0.08} className="bg-mist">
              <div className="group h-full p-6 transition-colors duration-500 hover:bg-canvas sm:p-8">
                <span className="grid h-12 w-12 place-items-center rounded-md border border-line text-pri transition-all duration-500 group-hover:rotate-[-8deg] group-hover:border-pri group-hover:bg-pri group-hover:text-white"><w.i className="h-5 w-5" /></span>
                <p className="mt-5 font-display text-xl font-bold uppercase sm:mt-6">{w.t}</p>
                <p className="mt-2 text-sm text-ink/60">{w.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Quote builder ───────────────────────── */

const VEHICLES = { Hatchback: 1, 'Saloon / Estate': 1.15, 'SUV / 4x4': 1.3, Van: 1.4 } as const
const JOBS = [
  { t: 'Full service', p: 189 }, { t: 'Oil & filter', p: 69 }, { t: 'Brake pads (front)', p: 149 }, { t: 'Diagnostics', p: 79 },
  { t: 'Air-con regas', p: 89 }, { t: 'Wheel alignment', p: 59 },
]

function Quote() {
  const [v, setV] = useState<keyof typeof VEHICLES>('Hatchback')
  const [sel, setSel] = useState<string[]>(['Full service'])
  const [reg, setReg] = useState('')
  const [done, setDone] = useState(false)
  const sub = JOBS.filter((j) => sel.includes(j.t)).reduce((a, j) => a + j.p, 0) * VEHICLES[v]
  const disc = sel.length >= 3 ? sub * 0.1 : 0
  const total = sub - disc
  const toggle = (t: string) => setSel((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]))

  return (
    <section id="quote" className="container-x py-16 sm:py-24 lg:py-32">
      <H><SplitWords parts={['Price it.\n', <span className="text-pri">Book it.</span>, ' Done.']} /></H>
      <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-xl border border-line bg-mist p-6 sm:p-8">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-widest text-ink/50">Registration</span>
            <div className="mt-2 flex h-14 overflow-hidden rounded-md border-2 border-[#f2c200] bg-[#f2c200]">
              <span className="grid w-10 place-items-center bg-accent text-[10px] font-bold text-white">US</span>
              <input value={reg} onChange={(e) => setReg(e.target.value.toUpperCase().slice(0, 8))} placeholder="ENTER REG" className="w-full bg-transparent px-4 font-display text-2xl font-bold tracking-[0.2em] text-black outline-none placeholder:text-black/40" />
            </div>
          </label>
          <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-ink/50">Vehicle type</p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(Object.keys(VEHICLES) as (keyof typeof VEHICLES)[]).map((k) => (
              <button key={k} onClick={() => setV(k)} className="relative h-12 rounded-md border border-line text-sm font-semibold">
                {v === k && <motion.span layoutId="garage-veh" className="absolute inset-0 rounded-md border-2 border-pri bg-pri/10" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className="relative">{k}</span>
              </button>
            ))}
          </div>
          <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-ink/50">What does it need?</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {JOBS.map((j) => {
              const on = sel.includes(j.t)
              return (
                <button key={j.t} onClick={() => toggle(j.t)} className={cx('flex h-14 items-center gap-3 rounded-md border px-4 text-left text-sm font-semibold transition-colors', on ? 'border-pri bg-canvas' : 'border-line hover:border-ink/40')}>
                  <span className={cx('grid h-5 w-5 shrink-0 place-items-center rounded transition-colors', on ? 'bg-pri text-white' : 'border border-line')}>{on && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}><Check className="h-3.5 w-3.5" strokeWidth={3} /></motion.span>}</span>
                  <span className="flex-1">{j.t}</span>
                  <span className="tabular-nums text-ink/50">${Math.round(j.p * VEHICLES[v])}</span>
                </button>
              )
            })}
          </div>
          <p className="mt-4 text-xs text-ink/50">Tip: pick 3 or more jobs and save 10%.</p>
        </div>
        <div className="flex flex-col rounded-xl bg-pri p-6 text-white sm:p-8">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-1 flex-col items-start justify-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-pri"><Check className="h-7 w-7" strokeWidth={3} /></span>
                <p className="mt-6 font-display text-4xl font-bold uppercase">Booked in.</p>
                <p className="mt-2 text-white/80">{reg || 'Your car'} · {sel.length} job{sel.length === 1 ? '' : 's'} · ${Math.round(total)}. We’ll text a drop-off time.</p>
                <button onClick={() => setDone(false)} className="mt-8 text-sm font-semibold underline underline-offset-4">Edit booking</button>
              </motion.div>
            ) : (
              <motion.div key="q" exit={{ opacity: 0 }} className="flex flex-1 flex-col">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/90">Your quote</p>
                <div className="mt-4 flex min-h-[90px] flex-col gap-2 sm:min-h-[140px] border-b border-white/20 pb-4">
                  <AnimatePresence initial={false}>
                    {JOBS.filter((j) => sel.includes(j.t)).map((j) => (
                      <motion.div key={j.t} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex justify-between text-sm">
                        <span>{j.t}</span><span className="tabular-nums">${Math.round(j.p * VEHICLES[v])}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {sel.length === 0 && <p className="text-sm text-white/60">Pick at least one job.</p>}
                  {disc > 0 && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-between text-sm font-semibold text-white"><span>Multi-job saving</span><span>−${Math.round(disc)}</span></motion.div>}
                </div>
                <p className="mt-6 font-display text-6xl font-bold leading-none tabular-nums sm:text-7xl"><Tween value={total} format={(n) => `$${Math.round(n)}`} /></p>
                <p className="mt-2 text-sm text-white/90">Fixed price · incl. parts, labour & tax</p>
                <Button variant="light" arrow className="mt-8 w-full !rounded-md lg:mt-auto" onClick={() => (sel.length ? setDone(true) : notify('Pick at least one job'))}>Book this quote</Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function How() {
  const S = [['Get a quote', 'Fixed price in 30 seconds.'], ['Drop off', 'Or we collect, free within 5 miles.'], ['Video check', 'Approve anything extra from your phone.'], ['Drive away', 'Washed, stamped and warrantied.']]
  return (
    <section className="border-y border-line bg-mist py-20">
      <div className="container-x grid gap-8 md:grid-cols-4">
        {S.map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.1} className="relative">
            <p className="font-display text-6xl font-bold text-pri/90">0{i + 1}</p>
            <p className="mt-3 font-display text-2xl font-bold uppercase">{t}</p>
            <p className="mt-1 text-sm text-ink/60">{d}</p>
            {i < 3 && <motion.span initial={{ x: -10, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 + i * 0.1 }} className="absolute right-2 top-6 hidden text-ink/30 md:block"><ArrowRight className="h-8 w-8" /></motion.span>}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
