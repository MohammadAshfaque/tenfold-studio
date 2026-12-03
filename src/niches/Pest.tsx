import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Bird, Bug, BugOff, Check, Clock, Leaf, Phone, Rat, ShieldCheck, Snail, Squirrel, Worm } from 'lucide-react'
import { Button, CountUp, Reveal, SplitWords, cx, ease } from '../components/ui'
import { FAQ, Footer, Marquee, NicheNav, Shell, Stars, Title, scrollToId } from '../kit/Kit'
import { img } from '../lib/img'
import { notify } from '../lib/toast'

const D = 1.2

function Logo() {
  return (
    <span className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-pri text-accent"><Leaf className="h-4 w-4" /></span>
      Greenline<span className="font-medium opacity-60">pest</span>
    </span>
  )
}

export default function Pest() {
  return (
    <Shell slug="pest-control">
      <NicheNav id="pest" logo={<Logo />} links={[{ id: 'services', label: 'Services' }, { id: 'identify', label: 'Identify a pest' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }]}
        cta={<Button variant="pri" size="sm" onClick={() => scrollToId('inspect')}>Free inspection</Button>}
        topbar={<><span className="hidden opacity-80 sm:block">Eco-certified · Pet &amp; child safe · Same-day service</span><span className="flex items-center gap-2"><Phone className="h-3 w-3" /> 24/7 emergency line · (555) 300-7378</span></>} />
      <Hero />
      <Services />
      <Guarantee />
      <Identify />
      <About />
      <Reviews />
       <section id="faq" className="container-x grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <Title title={['Before you ask.']} sub="Can’t see your question? Our techs answer the phone, not a bot." />
        <FAQ items={[
          { q: 'Are your treatments safe for kids and pets?', a: 'Yes. We use low-toxicity, targeted products and tell you exactly when rooms are safe to re-enter — usually under an hour.' },
          { q: 'What if the pests come back?', a: 'We come back too, free, for as long as your plan is active. That’s the Greenline guarantee.' },
          { q: 'Do I need to be home?', a: 'Only for the first inspection. Exterior treatments can be done while you’re out.' },
          { q: 'How fast can you get here?', a: 'Same-day for most of the metro area if you call before 2pm.' },
        ]} />
      </section>
      <Inspect />
      <Footer className="bg-ink text-white" logo={<span className="text-white"><Logo /></span>} blurb="Family-owned, eco-first pest control. Licensed, insured and guaranteed since 2009."
        cols={{ Services: ['Ants & roaches', 'Rodents', 'Termites', 'Mosquitoes'], Areas: ['Northside', 'Riverbend', 'Oak Hill', 'Lakeshore'], Company: ['About', 'Reviews', 'Careers', 'Licenses'] }} />
    </Shell>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

const BADGES = [
  { i: Bug, l: 'Ants', pos: { left: '4%', top: '6%' } },
  { i: Rat, l: 'Rodents', pos: { right: '4%', top: '14%' } },
  { i: Worm, l: 'Termites', pos: { right: '4%', top: '52%' } },
  { i: Snail, l: 'Slugs', pos: { left: '4%', top: '44%' } },
]

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-canvas pt-36 lg:pt-44">
      <div className="container-x grid items-center gap-12 pb-20 lg:grid-cols-2">
        <div>
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D }} className="inline-flex items-center gap-2 rounded-full border border-pri/20 bg-white px-3 py-1.5 text-xs font-semibold text-pri">
            <Leaf className="h-3.5 w-3.5" /> Eco-certified · Pet & child safe
          </motion.span>
          <h1 className="mt-6 text-[44px] font-black uppercase leading-[0.95] tracking-[-0.03em] sm:text-6xl lg:text-[76px]">
            <SplitWords inView={false} delay={D + 0.1} parts={['Your home,\n', <span className="text-pri">pest-free</span>, '.\nGuaranteed.']} />
          </h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.5 }} className="mt-6 max-w-md text-lg text-muted">Targeted treatments that stop ants, rodents and termites at the source — and a free return visit if they ever come back.</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.65 }} className="mt-8 flex flex-wrap items-center gap-4">
            <Button variant="pri" arrow onClick={() => scrollToId('inspect')}>Book free inspection</Button>
            <Button variant="outline" onClick={() => scrollToId('identify')}>Identify my pest</Button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D + 0.8 }} className="mt-10 flex flex-wrap gap-6 text-sm font-semibold">
            {['Same-day service', 'Licensed & insured', '4.9 on Google'].map((x) => <span key={x} className="flex items-center gap-2"><span className="grid h-5 w-5 place-items-center rounded-full bg-accent"><Check className="h-3 w-3" strokeWidth={3} /></span>{x}</span>)}
          </motion.div>
        </div>
        <div className="relative mx-auto aspect-[5/5.2] w-full max-w-[540px]">
          <motion.div initial={{ clipPath: 'inset(100% 0 0 0 round 32px)' }} animate={{ clipPath: 'inset(0% 0 0 0 round 32px)' }} transition={{ delay: D, duration: 1.2, ease }} className="absolute inset-0 overflow-hidden rounded-[32px]">
            <img src={img('1585320806297-9794b3e4eeae', 1100)} alt="Protected home" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          </motion.div>
          {/* Shield drawn around the house */}
          <svg viewBox="0 0 200 220" className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] -translate-x-1/2 -translate-y-1/2 text-accent" fill="none">
            <motion.path d="M100 8 L184 40 V110 C184 160 146 196 100 212 C54 196 16 160 16 110 V40 Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeDasharray="1 0"
              initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: D + 0.9, duration: 1.8, ease: 'easeInOut' }} />
            <motion.path d="M100 8 L184 40 V110 C184 160 146 196 100 212 C54 196 16 160 16 110 V40 Z" fill="currentColor" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.18, 0.08] }} transition={{ delay: D + 2.5, duration: 1.2 }} />
          </svg>
          {BADGES.map((b, i) => (
            <motion.div key={b.l} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: D + 0.6 + i * 0.12, type: 'spring', stiffness: 260, damping: 18 }}
              className="absolute flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3.5 text-xs font-bold shadow-lg" style={b.pos}>
              <span className="relative grid h-7 w-7 place-items-center rounded-full bg-red-50 text-red-500">
                <b.i className="h-4 w-4" />
                <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: D + 2 + i * 0.15, duration: 0.35 }} className="absolute h-[2px] w-8 origin-left rotate-45 rounded bg-red-500" />
              </span>
              <span className="relative">{b.l}<motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: D + 2.1 + i * 0.15, duration: 0.35 }} className="absolute left-0 right-0 top-1/2 h-[1.5px] origin-left bg-ink/70" /></span>
            </motion.div>
          ))}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 2.7, duration: 0.6, ease }} className="absolute bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl bg-white/95 p-4 backdrop-blur">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-pri text-accent"><ShieldCheck className="h-5 w-5" /></span>
            <span className="flex-1"><span className="block text-sm font-bold">Home protected</span><span className="text-xs text-muted">Next quarterly visit: in 84 days</span></span>
            <span className="text-2xl font-black text-pri">100%</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Services ───────────────────────── */

const SERV = [
  { i: Bug, t: 'Ants & roaches', d: 'Baiting that reaches the nest, not just the trail.', p: '$149' },
  { i: Rat, t: 'Rodent control', d: 'Entry-point sealing, traps and follow-up checks.', p: '$229' },
  { i: Worm, t: 'Termites', d: 'Inspection, barrier treatment and a 5-year warranty.', p: '$450' },
  { i: Bird, t: 'Bird proofing', d: 'Humane netting and spikes for roofs and solar panels.', p: '$310' },
  { i: Squirrel, t: 'Wildlife removal', d: 'Licensed, humane removal and exclusion.', p: '$275' },
  { i: BugOff, t: 'Mosquito shield', d: 'Monthly yard treatments, spring through fall.', p: '$69/mo' },
]

function Services() {
  return (
    <section id="services" className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <Title title={['Whatever’s bugging\nyou, we’ve got it.']} action={<Button variant="outline" onClick={() => scrollToId('identify')}>Not sure what it is?</Button>} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {SERV.map((s, i) => (
            <Reveal key={s.t} delay={(i % 3) * 0.06} className="bg-white">
              <button onClick={() => scrollToId('inspect')} className="group relative flex h-full w-full flex-col overflow-hidden p-8 text-left">
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-pri transition-transform duration-500 ease-out group-hover:scale-y-100" />
                <span className="relative grid h-14 w-14 place-items-center rounded-full bg-canvas text-pri transition-colors duration-500 group-hover:bg-accent group-hover:text-ink"><s.i className="h-6 w-6" /></span>
                <p className="relative mt-8 text-xl font-bold transition-colors duration-500 group-hover:text-white">{s.t}</p>
                <p className="relative mt-2 text-sm text-muted transition-colors duration-500 group-hover:text-white/70">{s.d}</p>
                <p className="relative mt-6 text-sm font-semibold transition-colors duration-500 group-hover:text-accent">From {s.p} →</p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Guarantee() {
  return (
    <section className="overflow-hidden bg-pri py-6 text-white">
      <Marquee sep={<Leaf className="h-5 w-5 text-accent" />} items={['Free re-treatment guarantee', 'Pet & child safe products', 'Same-day appointments', 'No long contracts', 'Licensed technicians', 'Eco-certified since 2009'].map((t) => <span key={t} className="text-2xl font-black uppercase tracking-tight sm:text-3xl">{t}</span>)} />
    </section>
  )
}

/* ───────────────────────── Pest identifier ───────────────────────── */

const PESTS = {
  Ants: { i: Bug, signs: ['Trails along skirting boards', 'Small soil piles near paving', 'Swarms on warm days'], risk: 2, fix: 'Gel baiting + perimeter spray', time: '45 min', price: '$149' },
  Mice: { i: Rat, signs: ['Droppings in cupboards', 'Gnawed packaging', 'Scratching at night'], risk: 4, fix: 'Seal entry points + tamper-proof stations', time: '90 min', price: '$229' },
  Termites: { i: Worm, signs: ['Hollow-sounding wood', 'Mud tubes on foundations', 'Discarded wings by windows'], risk: 5, fix: 'Soil barrier + bait monitoring', time: 'Half day', price: '$450' },
  Slugs: { i: Snail, signs: ['Silvery trails on patios', 'Holes in leaves', 'Damage after rain'], risk: 1, fix: 'Eco pellets + habitat advice', time: '30 min', price: '$89' },
  Wasps: { i: Bird, signs: ['Papery nest under eaves', 'Heavy traffic at one spot', 'Chewed fence wood'], risk: 4, fix: 'Nest removal in protective gear', time: '40 min', price: '$129' },
} as const
type PestKey = keyof typeof PESTS

function Identify() {
  const [p, setP] = useState<PestKey>('Mice')
  const cur = PESTS[p]
  return (
    <section id="identify" className="container-x py-16 sm:py-24 lg:py-32">
      <Title center title={['What are you\n', <span className="text-pri">dealing with</span>, '?']} sub="Tap what you’ve seen — we’ll tell you the risk, the fix and the price." />
      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {(Object.keys(PESTS) as PestKey[]).map((k) => {
          const I = PESTS[k].i
          return (
            <button key={k} onClick={() => setP(k)} className="relative flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold">
              {p === k && <motion.span layoutId="pest-pick" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <I className={cx('relative h-4 w-4 transition-colors', p === k ? 'text-accent' : 'text-pri')} />
              <span className={cx('relative transition-colors', p === k && 'text-white')}>{k}</span>
            </button>
          )
        })}
      </div>
      <div className="mx-auto mt-10 max-w-4xl">
        <AnimatePresence mode="wait">
          <motion.div key={p} initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }} transition={{ duration: 0.45, ease }}
            className="grid gap-4 rounded-[32px] border border-line bg-white p-6 sm:p-8 md:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted">Signs you’ll notice</p>
              <ul className="mt-4 flex flex-col gap-3">
                {cur.signs.map((s, i) => (
                  <motion.li key={s} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.08 }} className="flex items-start gap-3 rounded-2xl bg-canvas p-4 text-sm font-medium">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-pri text-[11px] font-bold text-white">{i + 1}</span>{s}
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col rounded-3xl bg-pri p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-white/60">Risk to your home</p>
              <div className="mt-3 flex gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => <motion.span key={n} initial={{ scaleY: 0.3, opacity: 0.3 }} animate={{ scaleY: 1, opacity: n <= cur.risk ? 1 : 0.2 }} transition={{ delay: 0.2 + n * 0.06 }} className={cx('h-3 flex-1 origin-bottom rounded-full', n <= cur.risk ? (cur.risk >= 4 ? 'bg-orange-400' : 'bg-accent') : 'bg-white')} />)}
              </div>
              <p className="mt-6 text-xs font-bold uppercase tracking-wider text-white/60">Our fix</p>
              <p className="mt-1 text-xl font-bold">{cur.fix}</p>
              <div className="mt-auto flex items-end justify-between pt-8">
                <span className="flex items-center gap-1.5 text-sm text-white/70"><Clock className="h-4 w-4" /> {cur.time}</span>
                <span className="text-right"><span className="block text-xs text-white/60">from</span><span className="text-4xl font-black text-accent">{cur.price}</span></span>
              </div>
              <Button variant="accent" className="mt-6 w-full" onClick={() => scrollToId('inspect')}>Book {p.toLowerCase()} treatment</Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

/* ───────────────────────── About ───────────────────────── */

function About() {
  return (
     <section id="about" className="bg-ink py-16 sm:py-24 text-white lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-[32px]"><img src={img('1558904541-efa843a96f01', 1100)} alt="Greenline technician" className="aspect-[4/5] w-full object-cover" /></div>
            <div className="absolute -bottom-6 -right-2 rounded-3xl bg-accent p-6 text-ink sm:-right-8">
              <p className="text-5xl font-black"><CountUp to={15} suffix="+" /></p>
              <p className="text-sm font-semibold">years protecting<br />local homes</p>
            </div>
          </div>
        </Reveal>
        <div>
          <h2 className="text-[34px] font-black uppercase leading-[1] tracking-[-0.02em] sm:text-5xl"><SplitWords parts={['Family-owned.\n', <span className="text-accent">Planet-minded.</span>]} /></h2>
          <Reveal delay={0.1}><p className="mt-6 max-w-md text-white/70">We started with one van and a promise: solve the problem without poisoning the garden. 15 years later we still treat every home like our own.</p></Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4">
            {[[18500, '+', 'Homes treated'], [97, '%', 'Fixed first visit'], [42, '', 'Certified techs'], [2, 'h', 'Avg response']].map(([n, s, l], i) => (
              <Reveal key={l as string} delay={0.15 + i * 0.06}>
                <div className="rounded-2xl border border-white/10 p-5"><p className="text-3xl font-black text-accent"><CountUp to={n as number} suffix={s as string} /></p><p className="mt-1 text-sm text-white/60">{l}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  const R = [
    { q: 'Mice gone in a week and they sealed gaps I didn’t know existed. Lovely, careful tech.', n: 'Dana Whitfield', p: '1544005313-94ddf0286df2' },
    { q: 'Termite inspection was thorough and honest — told us we didn’t need the big treatment.', n: 'Marcus Lee', p: '1595152772835-219674b2a8a6' },
    { q: 'Safe around our dog and toddler, explained everything. Ants haven’t been back since spring.', n: 'Priya Shah', p: '1531123897727-8f129e1688ce' },
  ]
  return (
    <section className="container-x py-16 sm:py-24 lg:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-[34px] font-black uppercase leading-none tracking-[-0.02em] sm:text-5xl"><SplitWords parts={['Neighbours say']} /></h2>
        <span className="flex items-center gap-3 text-sm font-semibold"><Stars /> 4.9 · 860 reviews</span>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {R.map((r, i) => (
          <Reveal key={r.n} delay={i * 0.08}>
            <figure className="flex h-full flex-col rounded-3xl bg-white p-7 transition-transform duration-500 hover:-rotate-1 hover:-translate-y-1">
              <Stars />
              <blockquote className="mt-4 flex-1 text-[17px] font-medium leading-relaxed">“{r.q}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3"><img src={img(r.p, 80)} alt="" className="h-10 w-10 rounded-full object-cover" /><span className="text-sm font-bold">{r.n}</span></figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Inspect() {
  const [done, setDone] = useState(false)
  return (
    <section id="inspect" className="container-x pb-24">
      <div className="relative overflow-hidden rounded-[40px] bg-accent p-8 sm:p-14">
        <Leaf className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rotate-12 text-ink/5" />
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <h2 className="text-[34px] font-black uppercase leading-[0.98] tracking-[-0.02em] sm:text-5xl"><SplitWords parts={['Free inspection.\nNo obligation.']} /></h2>
          <AnimatePresence mode="wait">
            {done ? (
              <motion.p key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-xl font-bold">Booked! A technician will call within 2 hours to confirm.</motion.p>
            ) : (
              <motion.form key="f" exit={{ opacity: 0 }} onSubmit={(e) => { e.preventDefault(); setDone(true); notify('Inspection request sent') }} className="grid gap-3 sm:grid-cols-2">
                <input required placeholder="Name" className="h-12 rounded-full bg-white px-5 text-sm outline-none ring-pri focus:ring-2" />
                <input required placeholder="Phone" type="tel" className="h-12 rounded-full bg-white px-5 text-sm outline-none ring-pri focus:ring-2" />
                <input required placeholder="ZIP code" className="h-12 rounded-full bg-white px-5 text-sm outline-none ring-pri focus:ring-2" />
                <Button variant="pri">Book inspection</Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
