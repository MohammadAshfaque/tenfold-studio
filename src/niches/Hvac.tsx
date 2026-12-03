import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CalendarCheck, Check, Clock, Fan, Flame, MapPin, Minus, Plus, ShieldCheck, Snowflake, Sparkles, Target, ThermometerSun, Wind, Wrench, BadgeDollarSign, HardHat } from 'lucide-react'
import { Button, CountUp, Reveal, SplitWords, Tween, cx, ease } from '../components/ui'
import { FAQ, Footer, NicheNav, Stars, Title, scrollToId } from '../kit/Kit'
import { Shell } from '../kit/Kit'
import { img } from '../lib/img'
import { notify } from '../lib/toast'

const D = 1.2

function Logo() {
  return (
    <span className="flex items-center gap-2 text-[19px] font-semibold tracking-tight">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-pri text-white"><Fan className="h-4 w-4 animate-spin-slow" /></span>
      Breezeline
    </span>
  )
}

export default function Hvac() {
  return (
    <Shell slug="hvac">
      <NicheNav id="hvac" logo={<Logo />}
        links={[{ id: 'about', label: 'About' }, { id: 'services', label: 'Services' }, { id: 'plans', label: 'Plans' }, { id: 'reviews', label: 'Reviews' }, { id: 'faq', label: 'FAQ' }]}
        cta={<Button variant="pri" size="sm" arrow onClick={() => scrollToId('book')}>Find a technician</Button>} />
      <Hero />
      <About />
      <Services />
      <Plans />
      <Reviews />
      <Faq />
      <Book />
      <Footer className="bg-ink text-white" logo={<span className="text-white"><Logo /></span>} blurb="Heating, cooling and indoor air quality for homes and small businesses across Austin. Licensed, insured, on time."
        cols={{ Services: ['AC repair', 'Furnace service', 'Duct cleaning', 'Air quality'], Company: ['About', 'Careers', 'Reviews', 'Financing'], Support: ['Book a visit', 'Service area', 'Warranty', 'FAQ'], Contact: ['(512) 555-0188', 'hello@breezeline.co', 'Mon–Sat 7–7', 'Emergency 24/7'] }} />
    </Shell>
  )
}

/* ───────────────────────── Hero: live AC unit ───────────────────────── */

type Mode = 'Cool' | 'Heat' | 'Auto'

function Hero() {
  const [mode, setMode] = useState<Mode>('Cool')
  const [temp, setTemp] = useState(21)
  const [power, setPower] = useState(true)
  const color = mode === 'Heat' ? '#ff9f6e' : mode === 'Cool' ? '#7cc4ff' : '#9b94ff'
  const speed = power ? Math.max(0.8, 2.6 - Math.abs(temp - 22) * 0.18) : 0

  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-[110px]">
      <div className="line-grid pointer-events-none absolute inset-0 text-pri/[0.06] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="container-x relative flex flex-col items-center text-center">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D }} className="text-sm font-medium text-[#d45a24]">#1 rated HVAC service in Austin</motion.p>
        <h1 className="mt-4 max-w-4xl font-display text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-[68px]">
          <SplitWords inView={false} delay={D + 0.05} parts={['Reliable, Carefree Comfort\nAll Year Round']} />
        </h1>

        {/* AC unit */}
        <motion.div initial={{ opacity: 0, y: 40, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: D + 0.35, duration: 1, ease }} className="relative mt-12 w-full max-w-[560px]">
          <div className="relative h-36 overflow-hidden rounded-[32px] bg-[#8e88ff] shadow-[0_40px_80px_-30px_rgba(108,99,255,0.7)] sm:h-40">
            <motion.svg viewBox="0 0 560 160" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" animate={{ x: [0, -20, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}>
              <path d="M0 0 H600 V58 C 460 20, 360 110, 230 80 S 40 60, 0 90 Z" fill="#c7c3ff" />
              <path d="M0 0 H600 V30 C 480 0, 380 70, 250 52 S 60 30, 0 50 Z" fill="#e4e1ff" opacity=".8" />
            </motion.svg>
            <div className="absolute right-7 top-1/2 flex -translate-y-1/2 items-center gap-3 text-white">
              <AnimatePresence mode="wait">
                <motion.span key={`${temp}-${power}`} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="font-mono text-3xl font-semibold tabular-nums">{power ? `${temp}°` : '--'}</motion.span>
              </AnimatePresence>
              <span className={cx('h-2.5 w-2.5 rounded-full transition-colors', power ? 'bg-emerald-300 shadow-[0_0_12px_#6ee7b7]' : 'bg-white/30')} />
            </div>
            <div className="absolute inset-x-6 bottom-4 flex flex-col gap-1.5">
              {[0, 1, 2].map((k) => <span key={k} className="h-[3px] rounded-full bg-white/50" />)}
            </div>
          </div>
          {/* airflow */}
          <div className="relative mx-auto -mt-1 h-28 w-[88%] overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent)]">
            {[...Array(14)].map((_, k) => (
              <motion.span key={`${k}-${mode}-${power}`} className="absolute top-0 w-[3px] rounded-full" style={{ left: `${4 + k * 7}%`, height: 40, background: color }}
                animate={power ? { y: [-40, 120], opacity: [0, 0.9, 0] } : { opacity: 0 }}
                transition={{ duration: speed || 1, repeat: Infinity, delay: (k % 5) * 0.25, ease: 'easeIn' }} />
            ))}
          </div>

          {/* thermostat */}
          <div className="relative -mt-10 flex flex-wrap items-center justify-center gap-2 rounded-full border border-line bg-canvas/90 p-1.5 shadow-[0_20px_40px_-20px_rgba(22,20,61,0.3)] backdrop-blur sm:flex-nowrap">
            <div className="relative flex rounded-full bg-mist p-1">
              {(['Cool', 'Heat', 'Auto'] as Mode[]).map((m) => (
                <button key={m} onClick={() => setMode(m)} className={cx('relative z-0 flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-colors', mode === m ? 'text-white' : 'text-muted')}>
                  {mode === m && <motion.span layoutId="hvac-mode" className="absolute inset-0 -z-10 rounded-full bg-pri" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  {m === 'Cool' ? <Snowflake className="h-3.5 w-3.5" /> : m === 'Heat' ? <Flame className="h-3.5 w-3.5" /> : <Wind className="h-3.5 w-3.5" />}{m}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => setTemp((t) => Math.max(16, t - 1))} aria-label="Lower temperature" className="grid h-9 w-9 place-items-center rounded-full bg-mist transition-colors hover:bg-pri hover:text-white"><Minus className="h-4 w-4" /></button>
              <span className="w-12 text-center font-semibold tabular-nums">{temp}°C</span>
              <button onClick={() => setTemp((t) => Math.min(30, t + 1))} aria-label="Raise temperature" className="grid h-9 w-9 place-items-center rounded-full bg-mist transition-colors hover:bg-pri hover:text-white"><Plus className="h-4 w-4" /></button>
            </div>
            <button onClick={() => setPower((p) => !p)} className={cx('h-9 rounded-full px-4 text-[13px] font-medium transition-colors', power ? 'bg-ink text-white' : 'bg-mist text-muted')}>{power ? 'On' : 'Off'}</button>
          </div>
          <p className="mt-3 text-xs text-muted">Try it — this is how a tuned system responds. {power ? `Room settles at ${temp}° in about ${Math.max(4, Math.abs(temp - 24) * 3)} min.` : 'System off.'}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.6 }} className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="outline" arrow onClick={() => scrollToId('book')}>Get started</Button>
          <Button variant="dark" arrow onClick={() => scrollToId('services')}>Our services</Button>
        </motion.div>

        <div className="mt-16 grid w-full max-w-5xl gap-6 text-left sm:grid-cols-3">
          {[
            { i: HardHat, t: 'Expert technicians', d: 'NATE-certified, background-checked and paid by the job, not the upsell.', c: 'bg-ink text-white' },
            { i: CalendarCheck, t: 'Flexible scheduling', d: 'Same-day slots, evenings and Saturdays. Two-hour arrival windows.', c: 'bg-accent text-white' },
            { i: BadgeDollarSign, t: 'Transparent pricing', d: 'Flat-rate quotes before we start. No overtime, no surprises.', c: 'bg-pri text-white' },
          ].map((f, k) => (
            <Reveal key={f.t} delay={k * 0.08}>
              <div className="group flex gap-4">
                <span className={cx('grid h-14 w-14 shrink-0 place-items-center rounded-full transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110', f.c)}><f.i className="h-6 w-6" /></span>
                <div><p className="font-semibold">{f.t}</p><p className="mt-1 text-sm leading-relaxed text-muted">{f.d}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── About ───────────────────────── */

function About() {
  return (
    <section id="about" className="container-x grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
      <Reveal>
        <div className="relative">
          <div className="aspect-[4/4.4] overflow-hidden rounded-[28px]">
            <img src={img('1621905252507-b35492cc74b4', 1000)} alt="Breezeline technician" className="h-full w-full object-cover" />
          </div>
          {[{ q: '“Affordable, fast and spotless.”', n: 'Sarah K., homeowner', p: '1580489944761-15a19d654956', cls: 'left-4 bottom-24 sm:-left-8', d: 0 },
            { q: '“Expert technicians who explain.”', n: 'Emily R., landlord', p: '1544005313-94ddf0286df2', cls: 'left-10 bottom-6 sm:left-4', d: 1.5 }].map((c) => (
            <motion.div key={c.n} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease, delay: c.d * 0.2 }} className={cx('absolute', c.cls)}>
              <div className="flex animate-float items-center gap-3 rounded-full bg-canvas py-2 pl-2 pr-5 shadow-[0_20px_40px_-15px_rgba(22,20,61,0.35)]" style={{ animationDelay: `${c.d}s` }}>
                <img src={img(c.p, 80)} alt="" className="h-10 w-10 rounded-full object-cover" />
                <div><p className="text-sm font-semibold">{c.q}</p><p className="text-[11px] text-muted">{c.n}</p></div>
              </div>
            </motion.div>
          ))}
        </div>
      </Reveal>
      <div>
        <Reveal><span className="rounded-full bg-mist px-3.5 py-1.5 text-xs font-medium text-pri">About us</span></Reveal>
        <Title className="mt-5" title={['Quality Heating and\nCooling Services']} sub="Every install comes with an industry-leading 10-year parts warranty and a two-year labour guarantee — in writing." />
        <div className="mt-10 flex flex-col gap-6">
          {[{ i: Clock, t: 'Our story', d: 'Started in 2009 with one van. Today 38 technicians keep 12,000 Austin homes comfortable.' },
            { i: Target, t: 'Our mission', d: 'Comfortable, efficient homes through honest advice and work we’d put in our own houses.' }].map((x, k) => (
            <Reveal key={x.t} delay={0.1 + k * 0.08}>
              <div className="group flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mist text-pri transition-colors duration-500 group-hover:bg-pri group-hover:text-white"><x.i className="h-5 w-5" /></span>
                <div><p className="text-lg font-semibold">{x.t}</p><p className="mt-1 text-sm leading-relaxed text-muted">{x.d}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.25}>
          <div className="mt-10 grid grid-cols-3 gap-3">
            {[{ n: 12000, s: '+', l: 'Homes served' }, { n: 15, l: 'Years in Austin' }, { n: 4.9, d: 1, l: 'Google rating' }].map((s) => (
              <div key={s.l} className="min-w-0 rounded-2xl border border-line p-3 sm:p-4"><p className="text-[19px] font-semibold tracking-tight sm:text-2xl"><CountUp to={s.n} decimals={s.d ?? 0} suffix={s.s ?? ''} /></p><p className="text-xs text-muted">{s.l}</p></div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────────────────── Services ───────────────────────── */

function HouseAir() {
  return (
    <svg viewBox="0 0 260 200" className="h-full w-full" fill="none" stroke="#16143d" strokeWidth="2">
      <motion.g animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }} style={{ originX: '50px', originY: '40px' }}>
        <circle cx="50" cy="40" r="26" fill="#fff" />
        {[0, 120, 240].map((r) => <path key={r} d="M50 40 C 40 22, 60 18, 62 26 Z" fill="#16143d" transform={`rotate(${r} 50 40)`} />)}
      </motion.g>
      <path d="M90 100 L170 50 L250 100 V190 H90 Z" fill="#fff" />
      <rect x="110" y="130" width="36" height="36" /><rect x="196" y="130" width="36" height="36" /><rect x="156" y="146" width="28" height="44" />
      {[{ d: 'M120 120 V70 Q120 60 130 60 H150', c: '#ef8a5d' }, { d: 'M210 120 V80 Q210 70 200 70 H180', c: '#7cc4ff' }, { d: 'M170 120 V40', c: '#6c63ff' }].map((p, k) => (
        <motion.path key={k} d={p.d} stroke={p.c} strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.3 + k * 0.2, ease }} />
      ))}
    </svg>
  )
}

const AC_LIST = ['Air quality testing', 'Duct cleaning', 'Efficiency boosts', 'Quick repairs']

function Services() {
  const [checked, setChecked] = useState<string[]>(['Air quality testing'])
  return (
    <section id="services" className="container-x pb-20 lg:pb-28">
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal className="h-full">
          <div className="flex h-full flex-col rounded-[30px] bg-sand p-8 sm:p-10">
            <span className="w-fit rounded-full bg-canvas px-3 py-1 text-xs font-medium">Services</span>
            <h3 className="mt-5 font-display text-4xl font-semibold tracking-tight">Air Conditioning Services</h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">Installs, tune-ups and repairs for every major brand, backed by a 10-year warranty. Pick what you need — we’ll quote it in one visit.</p>
            <ul className="mt-6 flex flex-col gap-3">
              {AC_LIST.map((a) => {
                const on = checked.includes(a)
                return (
                  <li key={a}>
                    <button onClick={() => setChecked((c) => (on ? c.filter((x) => x !== a) : [...c, a]))} className="flex items-center gap-3 text-sm font-medium">
                      <span className={cx('grid h-6 w-6 place-items-center rounded-md transition-colors duration-300', on ? 'bg-pri text-white' : 'bg-canvas')}>{on && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}><Check className="h-3.5 w-3.5" strokeWidth={3} /></motion.span>}</span>
                      <span className={cx('transition-colors', on && 'text-pri')}>{a}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <div className="mt-auto pt-8"><Button arrow onClick={() => { notify(`Quote request: ${checked.join(', ') || 'general visit'}`) }}>Quote {checked.length || ''} service{checked.length === 1 ? '' : 's'}</Button></div>
          </div>
        </Reveal>
        <div className="grid gap-4">
          <Reveal delay={0.1}>
            <div className="group grid gap-4 rounded-[30px] bg-sand p-8 sm:grid-cols-[1fr_1.1fr] sm:items-end">
              <div className="h-44"><HouseAir /></div>
              <div>
                <p className="font-display text-2xl font-semibold">Air Quality</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">HEPA filtration, UV purifiers and humidity control. Breathe cleaner air every day.</p>
                <button onClick={() => notify('Air quality guide opened')} className="mt-4 text-sm font-semibold text-pri">View more <span className="inline-block transition-transform group-hover:translate-x-1">›</span></button>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[{ i: ThermometerSun, t: 'Furnace & heat pumps', d: 'Winter-ready in one visit.' }, { i: Wrench, t: '24/7 emergency', d: 'At your door in 90 minutes.' }].map((x) => (
                <div key={x.t} className="group rounded-[30px] bg-mist p-7 transition-colors duration-500 hover:bg-pri hover:text-white">
                  <x.i className="h-7 w-7 text-pri transition-colors group-hover:text-white" />
                  <p className="mt-8 text-lg font-semibold">{x.t}</p>
                  <p className="mt-1 text-sm opacity-70">{x.d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Plans ───────────────────────── */

const PLANS = [
  { t: 'Essential', m: 14, f: ['1 tune-up a year', '10% off repairs', 'Priority booking'] },
  { t: 'Comfort+', m: 24, f: ['2 tune-ups (heat + cool)', '15% off repairs', 'No call-out fees', 'Filter delivery'], hot: true },
  { t: 'Total Care', m: 39, f: ['Everything in Comfort+', 'Parts & labour covered', 'Air quality check', '24/7 priority line'] },
]

function Plans() {
  const [yearly, setYearly] = useState(true)
  return (
    <section id="plans" className="bg-mist py-20 lg:py-28">
      <div className="container-x">
        <Title center title={['Maintenance plans that\npay for themselves']} sub="Systems that are serviced twice a year last 5+ years longer and cost up to 30% less to run." />
        <div className="mt-8 flex justify-center">
          <div className="relative flex rounded-full bg-canvas p-1">
            {[false, true].map((y) => (
              <button key={String(y)} onClick={() => setYearly(y)} className={cx('relative z-0 h-10 rounded-full px-5 text-sm font-medium transition-colors', yearly === y ? 'text-white' : 'text-muted')}>
                {yearly === y && <motion.span layoutId="hvac-bill" className="absolute inset-0 -z-10 rounded-full bg-pri" />}
                {y ? 'Yearly · save 2 months' : 'Monthly'}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.08}>
              <div className={cx('relative h-full rounded-[30px] p-8 transition-transform duration-500 hover:-translate-y-1', p.hot ? 'bg-pri text-white' : 'bg-canvas')}>
                {p.hot && <span className="absolute right-6 top-6 flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold"><Sparkles className="h-3 w-3" /> Most chosen</span>}
                <p className="text-lg font-semibold">{p.t}</p>
                <p className="mt-6 font-display text-5xl font-semibold tracking-tight"><Tween value={yearly ? p.m * 10 : p.m} format={(n) => `$${Math.round(n)}`} /><span className="text-base font-normal opacity-60">/{yearly ? 'yr' : 'mo'}</span></p>
                <ul className="mt-8 flex flex-col gap-3">
                  {p.f.map((f) => <li key={f} className="flex items-center gap-2.5 text-sm"><Check className={cx('h-4 w-4', p.hot ? 'text-white' : 'text-pri')} strokeWidth={3} />{f}</li>)}
                </ul>
                <Button variant={p.hot ? 'light' : 'pri'} arrow className="mt-10 w-full" onClick={() => notify(`${p.t} plan selected`)}>Choose {p.t}</Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Reviews ───────────────────────── */

const REVIEWS = [
  { n: 'Emily Johnson', r: 'Homeowner', p: '1580489944761-15a19d654956', q: 'The technician turned up early, found a cracked capacitor in ten minutes and charged exactly what was quoted.' },
  { n: 'Mark Thompson', r: 'Restaurant owner', p: '1595152772835-219674b2a8a6', q: 'Our kitchen AC died on a Friday in July. Breezeline had it running by 6pm. Lifesavers.' },
  { n: 'Sarah Lee', r: 'Landlord, 6 units', p: '1531123897727-8f129e1688ce', q: 'The Comfort+ plan covers all my rentals. Tenants book directly and I just get the report.' },
  { n: 'David Park', r: 'Homeowner', p: '1607990281513-2c110a25bd8c', q: 'Honest advice — they talked me out of a full replacement and saved me $6,000.' },
]

function Reviews() {
  const [i, setI] = useState(0)
  const [step, setStep] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const m = () => { const c = track.current?.firstElementChild as HTMLElement | null; if (c) setStep(c.offsetWidth + 16) }
    m(); window.addEventListener('resize', m); return () => window.removeEventListener('resize', m)
  }, [])
  return (
    <section id="reviews" className="container-x py-20 lg:py-28">
      <Title center title={['What our clients say']} sub="4.9 average from 1,800+ verified Google reviews." />
      <div className="relative mt-12 overflow-hidden">
        <motion.div ref={track} className="flex gap-4" animate={{ x: -i * step }} transition={{ duration: 0.7, ease }}>
          {[...REVIEWS, ...REVIEWS].map((r, k) => (
            <div key={k} className={cx('w-full shrink-0 rounded-[26px] border p-7 text-center transition-colors duration-500 sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]', k === i + 1 ? 'border-pri bg-mist' : 'border-line')}>
              <img src={img(r.p, 120)} alt="" className="mx-auto h-14 w-14 rounded-full object-cover" />
              <p className="mt-3 font-semibold">{r.n}</p><p className="text-xs text-muted">{r.r}</p>
              <Stars className="mt-3 justify-center" />
              <p className="mt-4 text-sm leading-relaxed text-muted">“{r.q}”</p>
            </div>
          ))}
        </motion.div>
      </div>
      <div className="mt-8 flex justify-center gap-2">
        {REVIEWS.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Review ${k + 1}`} className={cx('h-2 rounded-full transition-all duration-500', k === i ? 'w-8 bg-pri' : 'w-2 bg-line')} />)}
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="container-x grid gap-10 pb-20 lg:grid-cols-[0.8fr_1.2fr] lg:pb-28">
      <Title title={['Frequently asked\nquestions']} sub="Can’t see yours? Call us — a real person answers in under a minute." />
      <FAQ items={[
        { q: 'How often should my system be serviced?', a: 'Twice a year: cooling in spring, heating in autumn. It keeps warranties valid and catches small faults early.' },
        { q: 'Do you offer financing on new installs?', a: 'Yes — 0% for 24 months on approved credit, decided in about five minutes.' },
        { q: 'What brands do you work on?', a: 'All major brands including Carrier, Trane, Lennox, Daikin, Rheem and Goodman.' },
        { q: 'Is there a call-out fee?', a: 'A flat $79 diagnostic, waived if you go ahead with the repair. Plan members pay nothing.' },
      ]} />
    </section>
  )
}

/* ───────────────────────── Booking with ZIP check ───────────────────────── */

function Book() {
  const [zip, setZip] = useState('')
  const [res, setRes] = useState<null | boolean>(null)
  return (
    <section id="book" className="container-x pb-10">
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] bg-pri p-8 text-white sm:p-14">
          <div className="dot-grid absolute inset-0 text-white/15" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl"><SplitWords parts={['Too hot? Too cold?\nWe’re close by.']} /></h2>
              <p className="mt-4 max-w-md text-white/75">Enter your ZIP to check coverage and see the next free slot.</p>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setRes(/^7\d{4}$/.test(zip)) }} className="rounded-[28px] bg-white p-3 text-ink">
              <div className="flex items-center gap-2">
                <label className="flex flex-1 items-center gap-2 rounded-full bg-mist px-4"><MapPin className="h-4 w-4 text-pri" />
                  <input value={zip} onChange={(e) => { setZip(e.target.value.replace(/\D/g, '').slice(0, 5)); setRes(null) }} placeholder="ZIP code, e.g. 78701" inputMode="numeric" className="h-12 w-full bg-transparent text-sm outline-none" />
                </label>
                <Button variant="pri" type="submit">Check</Button>
              </div>
              <AnimatePresence mode="wait">
                {res !== null && (
                  <motion.div key={String(res)} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                    <div className={cx('mt-3 flex items-center justify-between gap-3 rounded-2xl p-4 text-sm', res ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800')}>
                      <span className="flex items-center gap-2">{res ? <ShieldCheck className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}{res ? `We cover ${zip}. Next slot: today, 3–5pm.` : `${zip} is outside our area — try a 78xxx ZIP.`}</span>
                      {res && <button type="button" onClick={() => notify('Slot held for 10 minutes')} className="shrink-0 font-semibold underline underline-offset-2">Hold slot</button>}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
