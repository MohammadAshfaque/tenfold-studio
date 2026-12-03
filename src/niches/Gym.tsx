import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Dumbbell, Flame, Plus } from 'lucide-react'
import { Button, Reveal, SplitWords, Tween, cx, ease } from '../components/ui'
import { FAQ, Footer, Marquee, NicheNav, Shell, scrollToId } from '../kit/Kit'
import { img } from '../lib/img'
import { notify } from '../lib/toast'

const D = 1.2
const Big = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h2 className={cx('font-display text-[48px] uppercase leading-[0.9] sm:text-7xl lg:text-[96px]', className)}>{children}</h2>
)

function Logo() {
  return <span className="font-display text-2xl uppercase tracking-wide">Iron<span className="text-pri">haus</span></span>
}

export default function Gym() {
  return (
    <Shell slug="gym">
      <NicheNav id="gym" logo={<Logo />} links={[{ id: 'programs', label: 'Programs' }, { id: 'timetable', label: 'Timetable' }, { id: 'plans', label: 'Membership' }, { id: 'coaches', label: 'Coaches' }]}
        cta={<Button variant="pri" size="sm" onClick={() => scrollToId('plans')}>Free day pass</Button>} />
      <Hero />
      <Strip />
      <Programs />
      <Timetable />
      <Plans />
      <Coaches />
       <section id="faq" className="container-x grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <Big className="!text-[48px] sm:!text-7xl">FAQ<span className="text-pri">.</span></Big>
        <FAQ tone="line" items={[
          { q: 'Is there a joining fee?', a: 'Never. And you can freeze your membership for up to 3 months a year, free.' },
          { q: 'I’m a total beginner. Is this for me?', a: 'Yes. Every new member gets two free 1:1 sessions to learn the floor and build a plan.' },
          { q: 'What are the opening hours?', a: '24/7 for members. Staffed 6am–10pm on weekdays and 8am–6pm at weekends.' },
          { q: 'Can I bring a friend?', a: 'Members get 4 guest passes a month on the Pro plan and unlimited on Unlimited.' },
        ]} />
      </section>
      <Join />
      <Footer className="border-t border-line" logo={<Logo />} blurb="Strength, conditioning and community. Open 24/7 in the old ironworks on Mill Lane."
        cols={{ Train: ['Strength', 'HIIT', 'Boxing', 'Mobility'], Club: ['Timetable', 'Coaches', 'Membership', 'Day pass'], Visit: ['14 Mill Lane', 'Open 24/7', 'Free parking', 'Showers & sauna'] }} />
    </Shell>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  const [live, setLive] = useState(47)
  useEffect(() => { const id = setInterval(() => setLive((n) => Math.max(30, Math.min(70, n + Math.round(Math.random() * 4 - 2)))), 2200); return () => clearInterval(id) }, [])
  return (
    <section id="top" className="relative overflow-hidden pt-28">
      <div className="container-x relative">
        <h1 className="font-display text-[19vw] uppercase leading-[0.88] tracking-tight lg:text-[230px] lg:leading-[0.8]">
          <span className="block overflow-hidden"><motion.span initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ delay: D, duration: 1, ease }} className="block">No excuses</motion.span></span>
          <span className="flex items-end gap-4 overflow-hidden lg:gap-8">
            <motion.span initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ delay: D + 0.12, duration: 1, ease }} className="block text-pri">Just</motion.span>
            <motion.span initial={{ width: 0 }} animate={{ width: 'auto' }} transition={{ delay: D + 0.5, duration: 1, ease }} className="mb-[0.08em] hidden h-[0.7em] overflow-hidden rounded-full sm:block">
              <img src={img('1517836357463-d25dfeac3438', 600)} alt="" className="h-full w-[2.2em] max-w-none object-cover" />
            </motion.span>
            <motion.span initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ delay: D + 0.2, duration: 1, ease }} className="block">iron.</motion.span>
          </span>
        </h1>
        <div className="mt-10 grid items-end gap-8 pb-14 lg:grid-cols-[1fr_auto]">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.6 }} className="max-w-md text-lg text-ink/70">A 24/7 strength club with 40+ classes a week, coaches who actually coach and zero joining fees.</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.75 }} className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-3 rounded-full border border-line px-4 py-2.5 text-sm">
              <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pri opacity-75" /><span className="relative h-2.5 w-2.5 rounded-full bg-pri" /></span>
              <span><b className="font-display text-lg tabular-nums"><Tween value={live} format={(n) => String(Math.round(n))} /></b> training right now</span>
            </span>
            <Button variant="pri" arrow onClick={() => scrollToId('plans')}>Claim free day pass</Button>
          </motion.div>
        </div>
      </div>
      <motion.div initial={{ clipPath: 'inset(0 50% 0 50%)' }} animate={{ clipPath: 'inset(0 0% 0 0%)' }} transition={{ delay: D + 0.4, duration: 1.4, ease }} className="relative h-[50vh] min-h-[340px] overflow-hidden">
        <motion.img initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ delay: D + 0.4, duration: 2, ease }} src={img('1534438327276-14e5300c3a48', 1900)} alt="Ironhaus gym floor" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-canvas/70 to-transparent" />
      </motion.div>
    </section>
  )
}

function Strip() {
  return (
    <div className="-mt-px -rotate-1 bg-pri py-4 text-on-pri">
      <Marquee fast sep={<Flame className="h-6 w-6" />} items={['Strength', 'HIIT', 'Boxing', 'Spin', 'Mobility', 'Olympic lifting', 'Open 24/7'].map((t) => <span key={t} className="font-display text-3xl uppercase sm:text-4xl">{t}</span>)} />
    </div>
  )
}

/* ───────────────────────── Programs ───────────────────────── */

const PROGS = [
  { t: 'Strength', d: 'Barbell programming in small groups. Squat, bench, deadlift — coached.', id: '1583454110551-21f2fa2afe61' },
  { t: 'Conditioning', d: 'Sleds, rowers and assault bikes. 45 minutes of controlled chaos.', id: '1571019613454-1cb2f99b2d8b' },
  { t: 'Boxing', d: 'Pad work, bag rounds and footwork. No sparring unless you ask.', id: '1549060279-7e168fcee0c2' },
  { t: 'Mobility', d: 'Yoga-based recovery so you can keep lifting into your 70s.', id: '1518611012118-696072aa579a' },
]

function Programs() {
  const [a, setA] = useState(0)
  return (
    <section id="programs" className="container-x py-16 sm:py-24 lg:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Big><SplitWords parts={['Pick your\n', <span className="text-pri">poison.</span>]} /></Big>
        <p className="max-w-xs text-ink/60">Four programs, one membership. Mix them however you like.</p>
      </div>
      <div className="mt-14 flex h-[520px] flex-col gap-3 md:flex-row">
        {PROGS.map((p, i) => (
          <motion.button key={p.t} onMouseEnter={() => setA(i)} onClick={() => setA(i)} animate={{ flexGrow: a === i ? 4 : 1 }} transition={{ duration: 0.7, ease }}
            className="relative min-h-[72px] basis-0 overflow-hidden rounded-2xl text-left">
            <img src={img(p.id, 1100)} alt={p.t} className={cx('absolute inset-0 h-full w-full object-cover transition-all duration-700', a === i ? 'scale-100 grayscale-0' : 'scale-110 grayscale')} />
            <div className={cx('absolute inset-0 transition-colors duration-700', a === i ? 'bg-gradient-to-t from-black/85 via-black/20 to-transparent' : 'bg-black/55')} />
            <span className="absolute left-5 top-5 font-display text-xl text-white/60">0{i + 1}</span>
            <div className="absolute inset-x-5 bottom-5 text-white">
              <p className={cx('font-display uppercase leading-none transition-all duration-500', a === i ? 'text-5xl' : 'text-2xl md:[writing-mode:vertical-rl] md:rotate-180')}>{p.t}</p>
              <AnimatePresence>
                {a === i && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.25 }} className="mt-3 flex items-end justify-between gap-4">
                    <p className="max-w-xs text-sm text-white/80">{p.d}</p>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-pri text-on-pri"><ArrowUpRight className="h-5 w-5" /></span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  )
}

/* ───────────────────────── Timetable ───────────────────────── */

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const CLASSES = [
  ['06:00', 'Strength 101', 'Maya', 3], ['07:15', 'HIIT Burner', 'Jonas', 5], ['12:30', 'Lunch Box', 'Kai', 4],
  ['17:30', 'Barbell Club', 'Maya', 4], ['18:30', 'Spin Sprint', 'Ava', 5], ['19:45', 'Mobility Flow', 'Lena', 1],
] as const
const NAMES = ['Strength 101', 'HIIT Burner', 'Boxing Basics', 'Barbell Club', 'Spin Sprint', 'Mobility Flow', 'Lunch Box', 'Oly Lifting']

function Timetable() {
  const [day, setDay] = useState(0)
  const [booked, setBooked] = useState<string[]>([])
  const rows = CLASSES.map(([t, n, c, x], i) => ({ t, n: day ? NAMES[(i + day * 3) % NAMES.length] : n, c, x: day ? ((x + day + i) % 5) + 1 : x, spots: (i * 7 + day * 5) % 14 }))
  return (
    <section id="timetable" className="bg-mist py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <Big><SplitWords parts={['This week', <span className="text-pri">.</span>]} /></Big>
        <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto">
          {DAYS.map((d, i) => (
            <button key={d} onClick={() => setDay(i)} className="relative h-12 shrink-0 rounded-full px-6 font-display text-lg uppercase">
              {day === i && <motion.span layoutId="gym-day" className="absolute inset-0 rounded-full bg-pri" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span className={cx('relative transition-colors', day === i ? 'text-on-pri' : 'text-ink/60')}>{d}</span>
            </button>
          ))}
        </div>
        <div className="mt-8 border-t border-line">
          <AnimatePresence mode="wait">
            <motion.div key={day} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              {rows.map((r, i) => {
                const k = `${day}-${r.t}`
                const on = booked.includes(k)
                return (
                  <motion.div key={k} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05, ease }}
                    className="group grid grid-cols-[70px_1fr_auto] items-center gap-4 border-b border-line py-5 transition-colors hover:bg-canvas sm:grid-cols-[110px_1.4fr_1fr_1fr_auto] sm:px-4">
                    <span className="font-display text-2xl tabular-nums">{r.t}</span>
                    <span><span className="block font-display text-2xl uppercase transition-colors group-hover:text-pri">{r.n}</span><span className="text-xs text-ink/50 sm:hidden">with {r.c}</span></span>
                    <span className="hidden text-sm text-ink/60 sm:block">with {r.c}</span>
                    <span className="hidden items-center gap-1 sm:flex">{[1, 2, 3, 4, 5].map((n) => <span key={n} className={cx('h-4 w-1.5 rounded-full', n <= r.x ? 'bg-accent' : 'bg-line')} />)}<span className="ml-2 text-xs text-ink/50">{r.spots ? `${r.spots} spots` : 'Waitlist'}</span></span>
                    <button onClick={() => { setBooked((b) => (on ? b.filter((x) => x !== k) : [...b, k])); notify(on ? `Cancelled ${r.n}` : `Booked ${r.n} · ${DAYS[day]} ${r.t}`) }}
                      className={cx('flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-all', on ? 'bg-pri text-on-pri' : 'border border-line hover:border-pri hover:text-pri')}>
                      {on ? <><Check className="h-4 w-4" /> Booked</> : <><Plus className="h-4 w-4" /> Book</>}
                    </button>
                  </motion.div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Plans ───────────────────────── */

const PLANS = [
  { t: 'Off-peak', m: 29, f: ['Gym floor 10am–4pm & after 9pm', '4 classes / month', 'App programming'] },
  { t: 'Pro', m: 49, f: ['24/7 gym floor', 'Unlimited classes', '4 guest passes / month', 'Sauna & recovery'], hot: true },
  { t: 'Unlimited', m: 89, f: ['Everything in Pro', '2 PT sessions / month', 'Body-comp scans', 'Unlimited guests'] },
]

function Plans() {
  const [yr, setYr] = useState(false)
  return (
    <section id="plans" className="container-x py-16 sm:py-24 lg:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Big><SplitWords parts={['Join the\n', <span className="text-pri">haus.</span>]} /></Big>
        <div className="flex rounded-full border border-line p-1">
          {['Monthly', 'Annual −20%'].map((l, i) => (
            <button key={l} onClick={() => setYr(i === 1)} className="relative h-11 rounded-full px-5 text-sm font-semibold">
              {yr === (i === 1) && <motion.span layoutId="gym-bill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span className={cx('relative transition-colors', yr === (i === 1) ? 'text-canvas' : 'text-ink/60')}>{l}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        {PLANS.map((p, i) => (
          <Reveal key={p.t} delay={i * 0.08}>
            <div className={cx('group relative flex h-full flex-col rounded-3xl p-8 transition-transform duration-500 hover:-translate-y-2', p.hot ? 'bg-pri text-on-pri' : 'border border-line bg-mist')}>
              {p.hot && <span className="absolute right-6 top-6 rounded-full bg-on-pri px-3 py-1 text-xs font-bold text-pri">Most popular</span>}
              <p className="font-display text-3xl uppercase">{p.t}</p>
              <p className="mt-8 font-display text-7xl"><Tween value={yr ? p.m * 0.8 : p.m} format={(n) => `$${Math.round(n)}`} /><span className="font-sans text-base opacity-60">/mo</span></p>
              <p className="mt-1 text-xs opacity-60">{yr ? `Billed $${Math.round(p.m * 0.8 * 12)} yearly` : 'Cancel anytime'}</p>
              <ul className="mt-8 flex flex-1 flex-col gap-3 text-sm">{p.f.map((f) => <li key={f} className="flex items-center gap-3"><Dumbbell className="h-4 w-4 shrink-0" />{f}</li>)}</ul>
              <button onClick={() => notify(`${p.t} membership — demo only`)} className={cx('mt-10 h-14 rounded-full font-display text-lg uppercase transition-transform active:scale-95', p.hot ? 'bg-on-pri text-pri' : 'bg-ink text-canvas')}>Start {p.t}</button>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ───────────────────────── Coaches ───────────────────────── */

const COACH = [
  { n: 'Maya Brooks', r: 'Head of strength', s: 'Powerlifting · 240kg DL', id: '1594737625785-a6cbdabd333c' },
  { n: 'Jonas Reed', r: 'Conditioning', s: 'Ex-rugby · HYROX coach', id: '1540497077202-7c8a3999166f' },
  { n: 'Ava Lin', r: 'Spin & HIIT', s: 'Former track cyclist', id: '1576678927484-cc907957088c' },
  { n: 'Kai Moreno', r: 'Boxing', s: 'ABA-certified coach', id: '1549060279-7e168fcee0c2' },
]

function Coaches() {
  return (
    <section id="coaches" className="bg-mist py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <Big><SplitWords parts={['Coaches who\n', <span className="text-pri">coach.</span>]} /></Big>
        <div className="no-scrollbar -mx-4 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {COACH.map((c, i) => (
            <Reveal key={c.n} delay={i * 0.08} className="w-[72%] shrink-0 snap-start sm:w-auto">
              <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl">
                <img src={img(c.id, 700)} alt={c.n} className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 text-white">
                  <p className="font-display text-3xl uppercase leading-none">{c.n}</p>
                  <p className="mt-1 text-sm text-pri">{c.r}</p>
                  <p className="grid grid-rows-[0fr] text-xs text-white/70 transition-all duration-500 group-hover:mt-2 group-hover:grid-rows-[1fr]"><span className="overflow-hidden">{c.s}</span></p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Join() {
  const [done, setDone] = useState(false)
  return (
    <section className="container-x pb-24">
      <div className="relative overflow-hidden rounded-[40px] bg-pri p-8 text-on-pri sm:p-14">
        <p className="pointer-events-none absolute -bottom-10 -right-4 hidden font-display text-[200px] uppercase leading-none opacity-10 lg:block">Iron</p>
        <div className="relative grid items-center gap-8 lg:grid-cols-2">
          <h2 className="font-display text-5xl uppercase leading-[0.9] sm:text-7xl">First day<br />is on us.</h2>
          <AnimatePresence mode="wait">
            {done ? (
              <motion.p key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="font-display text-3xl uppercase">Pass sent. See you on the floor.</motion.p>
            ) : (
              <motion.form key="f" exit={{ opacity: 0 }} onSubmit={(e) => { e.preventDefault(); setDone(true) }} className="flex flex-col gap-3 sm:flex-row">
                <input required type="email" placeholder="Your email" className="h-14 shrink-0 rounded-full bg-on-pri/10 sm:flex-1 px-6 text-on-pri outline-none placeholder:text-on-pri/50 focus:bg-on-pri/15" />
                <button className="h-14 rounded-full bg-on-pri px-8 font-display text-lg uppercase text-pri transition-transform active:scale-95">Get my pass</button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
