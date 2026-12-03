import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { ArrowUpRight, Award, Gavel, Handshake, Mail, MessagesSquare, Phone, Plus, Scale, ShieldCheck, Target, Users } from 'lucide-react'
import { Button, CountUp, Reveal, SplitWords, cx, ease, useNarrow } from '../components/ui'
import { FAQ, Footer, Marquee, NicheNav, Shell, Title, scrollToId } from '../kit/Kit'
import { img } from '../lib/img'
import { notify } from '../lib/toast'

const D = 1.2

function Logo() {
  return (
    <span className="flex items-center gap-2 font-display text-[22px] tracking-tight">
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><rect x="3" y="4" width="4" height="16" /><rect x="10" y="9" width="4" height="11" /><rect x="17" y="13" width="4" height="7" /></svg>
      Harlow & Pierce
    </span>
  )
}

export default function Law() {
  return (
    <Shell slug="law">
      <NicheNav id="law" logo={<Logo />}
        topbar={<><span className="hidden opacity-80 sm:block">Free 30-minute consultation · No win, no fee on injury cases</span><span className="flex items-center gap-6"><span className="flex items-center gap-1.5"><Phone className="h-3 w-3" /> +1 (212) 555-0199</span><span className="hidden items-center gap-1.5 md:flex"><Mail className="h-3 w-3" /> counsel@harlowpierce.law</span></span></>}
        links={[{ id: 'about', label: 'About' }, { id: 'practice', label: 'Practice areas' }, { id: 'results', label: 'Case results' }, { id: 'team', label: 'Attorneys' }, { id: 'faq', label: 'FAQ' }]}
        cta={<Button size="sm" onClick={() => scrollToId('consult')} className="!rounded-lg">Book consultation</Button>} />
      <Hero />
      <Trust />
      <About />
      <Practice />
      <Results />
      <Team />
      <Consult />
      <section id="faq" className="container-x grid gap-10 pb-12 pt-24 lg:grid-cols-[0.8fr_1.2fr]">
        <Title title={['Questions clients\nask us first']} sub="Plain answers, no Latin." />
        <FAQ tone="line" items={[
          { q: 'Is the first consultation really free?', a: 'Yes. Thirty minutes with a partner, by phone, video or in our Midtown office. No obligation.' },
          { q: 'How do you charge?', a: 'Fixed fees for most matters, agreed in writing up front. Litigation can be hourly or contingency.' },
          { q: 'Will I deal with a partner or a junior?', a: 'A named partner leads every matter and is your main contact from start to finish.' },
          { q: 'Can you act outside New York?', a: 'We are licensed in New York, New Jersey and Connecticut, and work with trusted firms elsewhere.' },
        ]} />
      </section>
      <Footer className="bg-ink text-white" logo={<span className="text-white"><Logo /></span>} blurb="A boutique firm for individuals, families and owner-led businesses. Plain advice, fixed fees, partner-led."
        cols={{ Practice: ['Family', 'Business', 'Real estate', 'Employment'], Firm: ['About', 'Attorneys', 'Careers', 'Press'], Resources: ['Case results', 'Insights', 'Fee guide', 'FAQ'], Office: ['500 Fifth Ave, NYC', '+1 (212) 555-0199', 'Mon–Fri 8–7', 'Attorney advertising'] }} />
    </Shell>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

const STRIP = [
  { p: '1450101499163-c8848c66ca85', alt: 'Client signing' },
  { p: '1600880292203-757bb62b4baf', alt: 'Consultation', award: true },
  { p: '1556761175-5973dc0f32e7', alt: 'Team meeting' },
]

function Hero() {
  const [hover, setHover] = useState(1)
  const narrow = useNarrow()
  return (
    <section id="top" className="pt-[140px]">
      <div className="container-x grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <h1 className="font-display text-[40px] leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-[76px]">
          <SplitWords inView={false} delay={D} parts={[narrow ? 'Straightforward legal advice for people, companies ' : 'Straightforward legal\nadvice for people,\ncompanies ', <span className="italic text-accent">&</span>, ' families']} />
        </h1>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.5, duration: 0.8, ease }} className="lg:pb-3">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2.5">
              {['1560250097-0b93528c311a', '1573497019940-1c28c88b4f3e', '1607990281513-2c110a25bd8c'].map((p) => <img key={p} src={img(p, 80)} alt="" className="h-9 w-9 rounded-full border-2 border-canvas object-cover" />)}
              <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-canvas bg-ink text-white"><Plus className="h-4 w-4" /></span>
            </div>
            <p className="text-xs text-muted">Rated 4.9/5 from over<br />1,600 client reviews</p>
          </div>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">Harlow & Pierce gives partner-led legal support and fixed-fee plans that protect your rights and get you to a result.</p>
        </motion.div>
      </div>

      <div className="container-x mt-12 flex h-[300px] gap-3 sm:h-[380px]" onMouseLeave={() => setHover(1)}>
        {STRIP.map((s, i) => (
          <motion.div key={s.p} onMouseEnter={() => setHover(i)}
            initial={{ clipPath: 'inset(100% 0 0 0 round 16px)' }} animate={{ clipPath: 'inset(0% 0 0 0 round 16px)', flexGrow: hover === i ? (narrow ? 3 : 1.6) : 1 }}
            transition={{ clipPath: { delay: D + 0.3 + i * 0.12, duration: 1, ease }, flexGrow: { duration: 0.8, ease } }}
            style={{ flexBasis: 0 }} className="relative min-w-0 overflow-hidden rounded-2xl">
            <img src={img(s.p, 1000)} alt={s.alt} className={cx('h-full w-full object-cover transition-transform duration-1000 ease-out-expo', hover === i && 'scale-105')} />
            {s.award && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 1, duration: 0.7, ease }} className="absolute inset-x-2 bottom-2 flex items-center gap-3 rounded-xl bg-canvas p-3 sm:inset-x-5 sm:bottom-5 sm:gap-4 sm:p-4">
                <Award className="h-6 w-6 shrink-0 sm:h-8 sm:w-8" strokeWidth={1.4} />
                <span className="hidden h-10 w-px bg-line sm:block" />
                <span className="min-w-0"><span className="block text-xs text-accent">2025</span><span className="block truncate font-display text-[15px] sm:text-lg">Best Boutique Firm</span><span className="block truncate text-[11px] text-muted">NY Legal Review · New York</span></span>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Trust() {
  const names = ['Interlock', 'Layers', 'Lightbox', 'Magnolia', 'North Star', 'Quartz & Co', 'Halcyon']
  return (
    <section className="mt-6 bg-mist py-6">
      <div className="container-x flex items-center gap-6">
        <p className="shrink-0 text-[13px] leading-tight">Advising founders<br />and families at</p>
        <span className="h-10 w-px bg-line" />
        <Marquee className="flex-1" items={names.map((n) => <span key={n} className="flex items-center gap-2 text-lg font-semibold text-muted/80"><span className="grid h-6 w-6 place-items-center rounded-md border-2 border-current text-[10px]">{n[0]}</span>{n}</span>)} />
      </div>
    </section>
  )
}

/* ───────────────────────── About ───────────────────────── */

const PILLARS = [
  { i: Gavel, t: 'Experienced attorneys', d: 'Six partners with 140 combined years across litigation and transactions.' },
  { i: Target, t: 'Personalized strategies', d: 'Every matter gets a written plan, a fixed budget and a clear definition of “won”.' },
  { i: MessagesSquare, t: 'Transparent communication', d: 'A weekly update whether or not anything happened — and a partner who picks up.' },
]

function About() {
  const [a, setA] = useState(0)
  useEffect(() => { const t = window.setTimeout(() => setA((v) => (v + 1) % PILLARS.length), 4500); return () => window.clearTimeout(t) }, [a])
  return (
     <section id="about" className="container-x grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:py-32">
      <div>
        <Reveal><p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent"><span className="h-px w-8 bg-accent" /> Who we are</p></Reveal>
        <Title className="mt-4" title={['Reliable representation\nwith proven results']} />
        <div className="mt-10 flex flex-col gap-2">
          {PILLARS.map((p, i) => (
            <button key={p.t} onClick={() => setA(i)} className="relative rounded-xl p-5 text-left">
              {a === i && <motion.span layoutId="law-pillar" className="absolute inset-0 rounded-xl bg-mist" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
              <span className="relative flex items-center gap-3 text-lg font-medium"><p.i className="h-5 w-5" strokeWidth={1.6} />{p.t}</span>
              <span className={cx('relative mt-2 block pl-8 text-sm leading-relaxed transition-colors', a === i ? 'text-muted' : 'text-muted/85')}>{p.d}</span>
              {a === i && <motion.span key={a} className="absolute bottom-0 left-5 h-[2px] bg-accent" initial={{ width: 0 }} animate={{ width: 'calc(100% - 40px)' }} transition={{ duration: 4.5, ease: 'linear' }} />}
            </button>
          ))}
        </div>
      </div>
      <Reveal delay={0.1}>
        <div className="relative h-full min-h-[440px] overflow-hidden rounded-2xl">
          <AnimatePresence initial={false}>
            <motion.img key={a} src={img(['1521791055366-0d553872125f', '1589829545856-d10d557cf95f', '1505664194779-8beaceb93744'][a], 1200)} alt="" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1, ease }} className="absolute inset-0 h-full w-full object-cover" />
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  )
}

/* ───────────────────────── Practice: cursor-follow previews ───────────────────────── */

const AREAS = [
  { t: 'Family law', d: 'Divorce, custody and prenups handled with discretion.', p: '1573497019940-1c28c88b4f3e' },
  { t: 'Business & contracts', d: 'Formation, shareholder deals and disputes.', p: '1600880292203-757bb62b4baf' },
  { t: 'Real estate', d: 'Purchases, leases and landlord–tenant matters.', p: '1450101499163-c8848c66ca85' },
  { t: 'Employment', d: 'Contracts, severance and workplace claims.', p: '1556761175-5973dc0f32e7' },
  { t: 'Estate planning', d: 'Wills, trusts and probate without the delay.', p: '1505664194779-8beaceb93744' },
  { t: 'Personal injury', d: 'No win, no fee representation after accidents.', p: '1589829545856-d10d557cf95f' },
]

function Practice() {
  const box = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 22 })
  const sy = useSpring(y, { stiffness: 200, damping: 22 })
  const [hover, setHover] = useState<number | null>(null)

  return (
     <section id="practice" className="bg-ink py-16 sm:py-24 text-white lg:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display text-[40px] leading-[1.04] tracking-[-0.02em] sm:text-6xl"><SplitWords parts={['Practice areas']} /></h2>
          <p className="max-w-sm text-sm text-white/60">Six specialist teams. One partner who knows your file.</p>
        </div>
        <div ref={box} className="relative mt-12" onMouseMove={(e) => { const r = box.current!.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top) }} onMouseLeave={() => setHover(null)}>
          {AREAS.map((a, i) => (
            <button key={a.t} onMouseEnter={() => setHover(i)} onClick={() => scrollToId('consult')} className="group relative flex w-full items-center justify-between gap-6 border-t border-white/15 py-6 text-left last:border-b">
              <span className="flex items-baseline gap-5">
                <span className="text-xs text-white/40">0{i + 1}</span>
                <span className="font-display text-3xl transition-all duration-500 ease-out-expo group-hover:translate-x-3 group-hover:italic group-hover:text-accent sm:text-5xl">{a.t}</span>
              </span>
              <span className="hidden max-w-[260px] text-sm text-white/50 md:block">{a.d}</span>
              <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
            </button>
          ))}
          <motion.div style={{ x: sx, y: sy }} className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block">
            <AnimatePresence>
              {hover !== null && (
                <motion.div key={hover} initial={{ opacity: 0, scale: 0.7, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.35, ease }}
                  className="-translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl shadow-2xl">
                  <img src={img(AREAS[hover].p, 500)} alt="" className="h-52 w-72 object-cover" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Results ───────────────────────── */

const CASES = [
  ['$4.2M', 'Shareholder dispute settled for founder'],
  ['Full custody', 'Granted after an 8-month contested case'],
  ['$1.1M', 'Wrongful termination award'],
  ['Dismissed', 'Commercial lease claim against client'],
  ['$860K', 'Personal injury settlement, Brooklyn'],
]

function Results() {
  return (
    <section id="results" className="container-x py-16 sm:py-24 lg:py-32">
      <Title title={['Results that speak\nfor our clients']} sub="Past results do not guarantee a similar outcome. Every case turns on its own facts." />
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {[{ n: 48, p: '$', s: 'M+', l: 'Recovered for clients' }, { n: 1200, s: '+', l: 'Matters closed' }, { n: 96, s: '%', l: 'Resolved without trial' }].map((x, i) => (
          <Reveal key={x.l} delay={i * 0.08}>
            <div className="rounded-2xl border border-line bg-canvas p-8">
              <p className="font-display text-6xl tracking-tight"><CountUp to={x.n} prefix={x.p ?? ''} suffix={x.s} /></p>
              <p className="mt-2 text-sm text-muted">{x.l}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.2} className="mt-4 overflow-hidden rounded-2xl bg-mist py-5">
        <Marquee items={CASES.map(([a, b]) => <span key={b} className="flex items-center gap-3 whitespace-nowrap"><Scale className="h-4 w-4 text-accent" /><span className="font-display text-xl">{a}</span><span className="text-sm text-muted">{b}</span></span>)} />
      </Reveal>
    </section>
  )
}

/* ───────────────────────── Team ───────────────────────── */

const TEAM = [
  { n: 'Daniel Harlow', r: 'Founding partner · Litigation', p: '1560250097-0b93528c311a' },
  { n: 'Claire Pierce', r: 'Partner · Family & estates', p: '1573497019940-1c28c88b4f3e' },
  { n: 'Marcus Webb', r: 'Partner · Business & employment', p: '1607990281513-2c110a25bd8c' },
]

function Team() {
  return (
    <section id="team" className="bg-mist py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <Title title={['The partners on\nyour file']} action={<Button variant="outline" arrow onClick={() => scrollToId('consult')} className="!rounded-lg">Speak to a partner</Button>} />
        <div className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0">
          {TEAM.map((t, i) => (
            <Reveal key={t.n} delay={i * 0.08} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <div className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  <img src={img(t.p, 700)} alt={t.n} className="h-full w-full object-cover grayscale transition-all duration-1000 ease-out-expo group-hover:scale-105 group-hover:grayscale-0" />
                  <span className="absolute bottom-3 right-3 grid h-11 w-11 translate-y-3 place-items-center rounded-full bg-canvas opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight className="h-4 w-4" /></span>
                </div>
                <p className="mt-4 font-display text-2xl">{t.n}</p>
                <p className="text-sm text-muted">{t.r}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Consult ───────────────────────── */

const MATTERS = ['Family', 'Business', 'Real estate', 'Employment', 'Estate', 'Injury']

function Consult() {
  const days = Array.from({ length: 6 }, (_, k) => { const d = new Date(); d.setDate(d.getDate() + k + 1); return d })
  const [matter, setMatter] = useState('Business')
  const [day, setDay] = useState(0)
  const [slot, setSlot] = useState('10:00')
  return (
    <section id="consult" className="container-x pt-24 lg:pt-32">
      <Reveal>
        <div className="grid overflow-hidden rounded-3xl bg-canvas shadow-[0_40px_80px_-50px_rgba(17,24,39,0.5)] ring-1 ring-line lg:grid-cols-[1fr_1.2fr]">
          <div className="relative min-h-[300px]">
            <img src={img('1589829545856-d10d557cf95f', 1000)} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-0 bg-ink/60" />
            <div className="relative flex h-full flex-col justify-end p-8 text-white">
              <ShieldCheck className="h-8 w-8 text-accent" />
              <p className="mt-4 font-display text-4xl leading-tight">Free 30-minute consultation</p>
              <p className="mt-2 text-sm text-white/70">Confidential from the first word. Covered by attorney–client privilege.</p>
              <div className="mt-6 flex gap-6 text-sm text-white/80"><span className="flex items-center gap-2"><Users className="h-4 w-4" /> Partner-led</span><span className="flex items-center gap-2"><Handshake className="h-4 w-4" /> Fixed fees</span></div>
            </div>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); notify(`Consultation requested · ${days[day].toDateString().slice(0, 10)} at ${slot}`) }} className="flex flex-col gap-6 p-8 sm:p-10">
            <div>
              <p className="mb-3 text-sm font-medium">Type of matter</p>
              <div className="flex flex-wrap gap-2">
                {MATTERS.map((m) => (
                  <button type="button" key={m} onClick={() => setMatter(m)} className={cx('relative z-0 h-9 rounded-lg border px-4 text-[13px] transition-colors', matter === m ? 'border-ink text-white' : 'border-line hover:border-ink/40')}>
                    {matter === m && <motion.span layoutId="law-matter" className="absolute inset-0 -z-10 rounded-lg bg-ink" />}{m}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm font-medium">Pick a day</p>
              <div className="grid grid-cols-6 gap-2">
                {days.map((d, k) => (
                  <button type="button" key={k} onClick={() => setDay(k)} className={cx('rounded-xl border py-2.5 text-center transition-all', day === k ? 'border-accent bg-accent/10' : 'border-line hover:border-ink/30')}>
                    <span className="block text-[11px] text-muted">{d.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                    <span className="block font-display text-xl">{d.getDate()}</span>
                  </button>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {['09:00', '10:00', '11:30', '14:00', '16:30'].map((t) => (
                  <button type="button" key={t} onClick={() => setSlot(t)} className={cx('h-8 rounded-lg px-3 text-xs font-medium transition-colors', slot === t ? 'bg-ink text-white' : 'bg-mist hover:bg-line')}>{t}</button>
                ))}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input required placeholder="Full name" className="h-12 rounded-lg border border-line bg-transparent px-4 text-sm outline-none transition-colors focus:border-ink" />
              <input required type="email" placeholder="Email" className="h-12 rounded-lg border border-line bg-transparent px-4 text-sm outline-none transition-colors focus:border-ink" />
            </div>
            <Button type="submit" arrow className="!rounded-lg">Request consultation</Button>
          </form>
        </div>
      </Reveal>
    </section>
  )
}
