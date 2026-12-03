import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ChevronRight, MapPin, Navigation, Play, Search, X } from 'lucide-react'
import { Reveal, SplitWords, cx, ease, Social } from '../components/ui'
import { Footer, Shell, scrollToId, useTyping } from '../kit/Kit'
import { img } from '../lib/img'
import { notify } from '../lib/toast'

const D = 1.2
const CAPS = 'font-display uppercase font-light tracking-[-0.02em]'

function Logo() {
  return <span className="grid h-11 w-11 place-items-center rounded-full border border-ink font-display text-[13px] font-light">ML</span>
}

function Arrow({ dark }: { dark?: boolean }) {
  return <span className={cx('grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-500 group-hover:translate-x-1', dark ? 'bg-ink text-white' : 'bg-white text-ink group-hover:bg-ink group-hover:text-white')}><ChevronRight className="h-4 w-4" /></span>
}

export default function MedSpa() {
  return (
    <Shell slug="med-spa">
      <Hero />
      <WhyUs />
      <Treatments />
      <Featured />
      <Prices />
      <Booking />
      <Footer className="bg-mist" logo={<Logo />} blurb="A calm, doctor-led aesthetics studio. Skin, body and nail care with results that look like you — just rested."
        cols={{ Skin: ['Facials', 'Peels', 'Microneedling', 'Injectables'], Body: ['Massage', 'Contouring', 'Lymphatic', 'Laser'], Studio: ['Our team', 'Reviews', 'Gift cards', 'Careers'], Visit: ['14 Linden St', 'Mon–Sat 9–8', '+1 (415) 555-0122', 'Parking on site'] }} />
    </Shell>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

const MENU = [
  { t: 'Signature facials', n: '10+ types', p: '1570172619644-dfd03ed5d881' },
  { t: 'Chemical peels', n: '20+ types', p: '1616394584738-fc6e612e71b9' },
  { t: 'Manicure & nails', n: '5 types', p: '1604654894610-df63bc536371' },
]

function Hero() {
  const typed = useTyping(['Hydrafacial near me', 'Gentle chemical peel', 'Lip filler consultation', 'Japanese manicure'])
  const [loc, setLoc] = useState(false)
  return (
    <section id="top" className="container-x pt-4">
      <div className="grid gap-4 overflow-hidden rounded-[32px] bg-canvas lg:grid-cols-2">
        <div className="flex flex-col p-4 sm:p-8">
          <div className="flex items-center gap-3">
            <Logo />
            <button onClick={() => scrollToId('treatments')} className="flex h-9 items-center gap-1 rounded-full bg-mist px-4 text-[11px] font-semibold uppercase tracking-wide">Treatments <ChevronRight className="h-3 w-3 rotate-90" /></button>
            <nav className="hidden gap-5 text-[11px] font-semibold uppercase tracking-wide sm:flex">
              {[['featured', 'Signature'], ['prices', 'Prices'], ['book', 'Contact']].map(([id, l]) => <button key={id} onClick={() => scrollToId(id)} className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-ink after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100">{l}</button>)}
            </nav>
          </div>
          <h1 className={cx(CAPS, 'mt-14 text-[44px] leading-[1.02] sm:text-6xl xl:text-[72px]')}>
            <SplitWords inView={false} delay={D} parts={['Skin that\nfeels like\nyours']} />
          </h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.5, duration: 0.8, ease }} className="mt-auto pt-12">
            <div className="flex items-center gap-3 text-sm font-medium">Our treatments <span className="rounded-full bg-accent/40 px-2.5 py-0.5 text-[11px]">6 directions</span></div>
            <ul className="mt-4">
              {MENU.map((m) => (
                <li key={m.t}>
                  <button onClick={() => scrollToId('treatments')} className="group flex w-full items-center gap-4 border-t border-line py-2.5 text-left">
                    <img src={img(m.p, 100)} alt="" className="h-10 w-10 rounded-lg object-cover transition-transform duration-500 group-hover:scale-110" />
                    <span className="flex-1 text-sm">{m.t}</span>
                    <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted">{m.n}</span>
                    <Arrow />
                  </button>
                </li>
              ))}
            </ul>
            <button onClick={() => scrollToId('treatments')} className="mt-3 text-[11px] font-semibold uppercase tracking-wide underline underline-offset-4">See all</button>
          </motion.div>
        </div>

        <motion.div initial={{ clipPath: 'inset(0 0 0 100% round 28px)' }} animate={{ clipPath: 'inset(0 0 0 0% round 28px)' }} transition={{ delay: D - 0.1, duration: 1.3, ease }} className="relative min-h-[560px] overflow-hidden rounded-[28px] bg-mist lg:m-0">
          <motion.img initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ delay: D - 0.1, duration: 2.2, ease }} src={img('1487412947147-5cebf100ffc2', 1400)} alt="Maison Lune client" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-x-4 top-4 flex items-start justify-between">
            <button onClick={() => setLoc((l) => !l)} className="flex items-center gap-2 rounded-full bg-white/85 py-1.5 pl-1.5 pr-4 text-left backdrop-blur">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-white"><MapPin className="h-3.5 w-3.5" /></span>
              <span className="text-[11px] leading-tight"><span className="block font-semibold">We’re here</span>14 Linden St, SF</span>
            </button>
            <div className="flex gap-2">
              <button onClick={() => scrollToId('book')} className="h-10 rounded-full bg-accent px-5 text-[11px] font-semibold uppercase tracking-wide transition-transform hover:scale-105">Book</button>
              <button onClick={() => notify('Bag is empty — browse gift cards')} aria-label="Bag" className="grid h-10 w-10 place-items-center rounded-full bg-white"><span className="h-3.5 w-3 rounded-sm border-2 border-ink" /></button>
            </div>
          </div>
          <AnimatePresence>
            {loc && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute left-4 top-20 w-60 rounded-2xl bg-white p-4 text-xs shadow-xl">
                <p className="font-semibold">Studio hours</p><p className="mt-1 text-muted">Mon–Sat · 9am–8pm<br />Free parking behind the studio</p>
                <button onClick={() => notify('Opening directions…')} className="mt-3 flex items-center gap-1 font-semibold">Directions <ArrowRight className="h-3 w-3" /></button>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="absolute left-1/2 top-[56%] w-[min(86%,380px)] -translate-x-1/2">
            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-3 text-[13px] shadow-xl">
              <Search className="h-4 w-4" />
              <span className="flex-1 truncate">{typed}<span className="ml-0.5 inline-block h-3.5 w-px animate-pulse bg-ink align-middle" /></span>
              <X className="h-4 w-4 text-muted" />
            </div>
          </div>
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2">
            <button onClick={() => notify('Chat opened with the front desk')} className="flex items-center gap-2 rounded-full bg-white/90 py-1.5 pl-1.5 pr-4 backdrop-blur transition-transform hover:scale-105">
              <img src={img('1580489944761-15a19d654956', 80)} alt="" className="h-8 w-8 rounded-full object-cover" />
              <span className="text-[11px] leading-tight"><span className="flex items-center gap-1 font-semibold"><Navigation className="h-3 w-3" /> Message us</span>Front desk · replies in 5 min</span>
            </button>
            <span className="flex items-center gap-1 rounded-full bg-accent/90 p-1.5 pr-4 text-[11px] font-semibold">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-white"><Social.instagram className="h-3.5 w-3.5" /></span>
              Join 24k on Instagram
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ───────────────────────── Why us: orbit ───────────────────────── */

const WHY = [
  { t: 'Qualified team', d: 'Ten+ years average experience. Our practitioners also train other clinics.' },
  { t: 'Service & calm', d: 'Herbal tea, warm towels and a quiet room — never a production line.' },
  { t: 'Easy to reach', d: 'Central Hayes Valley, with parking right behind the studio.' },
  { t: 'Current methods', d: 'We retrain twice a year so your treatment uses the latest techniques.' },
]

function WhyUs() {
  return (
    <section className="container-x py-16 sm:py-24 lg:py-32">
      <div className="relative mx-auto max-w-5xl">
        <motion.svg viewBox="0 0 600 600" className="absolute left-1/2 top-1/2 hidden h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 text-line md:block" animate={{ rotate: 360 }} transition={{ duration: 80, repeat: Infinity, ease: 'linear' }} fill="none" stroke="currentColor">
          <circle cx="300" cy="300" r="290" /><circle cx="300" cy="300" r="230" /><circle cx="300" cy="300" r="170" strokeDasharray="4 8" />
          <circle cx="300" cy="10" r="6" fill="var(--color-accent)" stroke="none" /><circle cx="70" cy="300" r="4" fill="currentColor" />
        </motion.svg>
        <div className="relative grid gap-4 md:grid-cols-[1fr_200px_1fr] md:items-center">
          <div className="flex flex-col gap-24 max-md:gap-4">
            {[0, 1].map((k) => <WhyCard key={k} i={k} />)}
          </div>
          <h2 className={cx(CAPS, 'order-first py-8 text-center text-4xl md:order-none')}><SplitWords parts={['Why\nus?']} /></h2>
          <div className="flex flex-col gap-24 max-md:gap-4">
            {[2, 3].map((k) => <WhyCard key={k} i={k} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

function WhyCard({ i }: { i: number }) {
  const w = WHY[i]
  return (
    <motion.div initial={{ opacity: 0, scale: 0.9, x: i < 2 ? -30 : 30 }} whileInView={{ opacity: 1, scale: 1, x: 0 }} viewport={{ once: true, margin: '-60px 0px' }} transition={{ delay: (i % 2) * 0.15, duration: 0.8, ease }}
      whileHover={{ y: -6 }} className="rounded-[22px] bg-mist p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <p className="text-lg font-medium leading-tight">{w.t}</p>
        <span className="rounded-full bg-white px-2.5 py-1 text-[11px]">0{i + 1}<span className="text-muted">/04</span></span>
      </div>
      <p className="mt-6 text-sm leading-relaxed text-muted">{w.d}</p>
    </motion.div>
  )
}

/* ───────────────────────── Treatments bento ───────────────────────── */

type Tab = 'Skin' | 'Body' | 'Nails'
const BENTO: Record<Tab, { t: string; p?: string; tone?: string }[]> = {
  Skin: [{ t: 'Consultations', p: '1616394584738-fc6e612e71b9' }, { t: 'Deep cleansing', p: '1570172619644-dfd03ed5d881' }, { t: 'Skin programmes', p: '1512290923902-8a9f81dc236c' }, { t: 'Peels', p: '1540555700478-4be289fbecef' }, { t: 'Ear piercing', p: '1596755389378-c31d21fd1273' }, { t: 'Acne care', tone: 'accent' }],
  Body: [{ t: 'Massage', p: '1515377905703-c4788e51af15' }, { t: 'Lymphatic drainage', p: '1540555700478-4be289fbecef' }, { t: 'Body contouring', p: '1512290923902-8a9f81dc236c' }, { t: 'Spa rituals', p: '1600948836101-f9ffda59d250' }, { t: 'Scalp care', p: '1522337360788-8b13dee7a37e' }, { t: 'Laser', tone: 'accent' }],
  Nails: [{ t: 'Japanese manicure', p: '1604654894610-df63bc536371' }, { t: 'Gel removal', p: '1515377905703-c4788e51af15' }, { t: 'Pedicure', p: '1540555700478-4be289fbecef' }, { t: 'Nail art', p: '1604654894610-df63bc536371' }, { t: 'Hand rituals', p: '1515377905703-c4788e51af15' }, { t: 'Paraffin', tone: 'accent' }],
}
const SPAN = ['md:row-span-2', 'md:row-span-2', 'md:col-span-2', 'md:col-span-2', '', '']

function Treatments() {
  const [tab, setTab] = useState<Tab>('Skin')
  return (
    <section id="treatments" className="container-x pb-24 lg:pb-32">
      <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Choose a direction</p>
      <div className="mt-3 flex flex-wrap items-baseline gap-x-4">
        {(['Skin', 'Body', 'Nails'] as Tab[]).map((t, k) => (
          <span key={t} className="flex items-baseline gap-4">
            {k > 0 && <span className={cx(CAPS, 'text-4xl text-muted/40')}>/</span>}
            <button onClick={() => setTab(t)} className={cx(CAPS, 'text-4xl transition-colors duration-500 sm:text-5xl', tab === t ? 'text-ink' : 'text-muted hover:text-ink')}>{t}</button>
          </span>
        ))}
      </div>
      <div className="mt-10 grid auto-rows-[180px] gap-3 sm:grid-cols-2 md:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {BENTO[tab].map((b, i) => (
            <motion.button key={tab + b.t} layout initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0, transition: { delay: i * 0.05, duration: 0.6, ease } }} exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
              onClick={() => notify(`${b.t} — opening details`)}
              className={cx('group relative overflow-hidden rounded-[22px] p-4 text-left', SPAN[i], b.tone === 'accent' ? 'bg-accent' : 'bg-mist')}>
              {b.p && <img src={img(b.p, 700)} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-110" />}
              {b.p && <span className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-transparent" />}
              <span className={cx('relative text-sm font-medium', b.p && 'text-white')}>{b.t}</span>
              <span className="absolute bottom-3 right-3"><Arrow /></span>
            </motion.button>
          ))}
        </AnimatePresence>
        <a href="#" onClick={(e) => { e.preventDefault(); notify('Opening Instagram') }} className="group relative flex flex-col justify-between rounded-[22px] border border-line p-4 sm:col-span-2 md:col-span-2">
          <span className="text-sm font-medium">More directions on Instagram</span>
          <span className="self-end"><Arrow dark /></span>
        </a>
      </div>
    </section>
  )
}

/* ───────────────────────── Featured procedure ───────────────────────── */

const PROCS = [
  { t: 'Japanese\nmanicure', d: 'An Asian restorative technique that rebuilds nails after gel polish and leaves a natural gloss that lasts up to three weeks.', for: ['Gel-polish allergy', 'Pregnant & nursing', 'Brittle nails'], p: '1604654894610-df63bc536371' },
  { t: 'Hydra\nfacial', d: 'Cleanse, exfoliate and hydrate in one 45-minute session. No downtime — most clients come on a lunch break.', for: ['Dull skin', 'Before events', 'All skin types'], p: '1570172619644-dfd03ed5d881' },
  { t: 'Lymphatic\nmassage', d: 'A slow, rhythmic massage that reduces puffiness and leaves you lighter. Ideal after flights.', for: ['Puffiness', 'Post-flight', 'Recovery'], p: '1515377905703-c4788e51af15' },
]

function Featured() {
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(false)
  const p = PROCS[i]
  return (
    <section id="featured" className="container-x pb-24 lg:pb-32">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Popular procedures</p>
        <div className="flex gap-1.5">{PROCS.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Procedure ${k + 1}`} className={cx('h-1.5 rounded-full transition-all duration-500', k === i ? 'w-8 bg-ink' : 'w-1.5 bg-line')} />)}</div>
      </div>
      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
        <div>
          <AnimatePresence mode="wait">
            <motion.h3 key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease }} className={cx(CAPS, 'whitespace-pre-line text-4xl leading-[1.05] sm:text-5xl')}>{p.t}</motion.h3>
          </AnimatePresence>
          <p className="mt-10 text-sm">Who it’s for:</p>
          <div className="mt-3 flex flex-wrap gap-2">{p.for.map((f) => <span key={f} className="rounded-full bg-mist px-3 py-1.5 text-xs">{f}</span>)}</div>
        </div>
        <div className="relative mx-auto h-72 w-72 sm:h-80 sm:w-80">
          <AnimatePresence mode="popLayout">
            <motion.img key={p.p} src={img(p.p, 700)} alt="" initial={{ opacity: 0, scale: 0.85, rotate: -10 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 1.05, rotate: 8 }} transition={{ duration: 0.7, ease }} className="absolute inset-0 h-full w-full rounded-full object-cover" />
          </AnimatePresence>
          <button onClick={() => { setPlay(true); notify('Playing a 40-second treatment preview') }} aria-label="Play video" className="absolute bottom-4 right-6 grid h-14 w-14 place-items-center rounded-full bg-white shadow-xl transition-transform hover:scale-110">
            <span className="absolute inset-0 animate-ping-slow rounded-full bg-white" />
            <Play className={cx('relative h-5 w-5 fill-ink', play && 'animate-pulse')} />
          </button>
        </div>
        <div className="flex h-full flex-col justify-between gap-8">
          <AnimatePresence mode="wait"><motion.p key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-xs text-sm leading-relaxed text-muted">{p.d}</motion.p></AnimatePresence>
          <button onClick={() => setI((v) => (v + 1) % PROCS.length)} className="group flex items-center gap-3 self-end text-sm">More about the procedure <span className="grid h-9 w-9 place-items-center rounded-full bg-accent transition-transform group-hover:translate-x-1"><ChevronRight className="h-4 w-4" /></span></button>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Prices + booking ───────────────────────── */

const PRICES = [
  ['Hydrafacial Signature', '45 min', 190], ['Gentle chemical peel', '30 min', 120], ['Microneedling', '60 min', 260], ['Lip filler (0.5ml)', '30 min', 320], ['Japanese manicure', '60 min', 65], ['Lymphatic massage', '75 min', 140],
] as const

function Prices() {
  return (
    <section id="prices" className="bg-mist py-16 sm:py-24 lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className={cx(CAPS, 'text-4xl leading-[1.05] sm:text-5xl')}><SplitWords parts={['Honest\nprice list']} /></h2>
          <Reveal delay={0.1}><p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">Every first visit starts with a free 15-minute skin consultation. The price you see is the price you pay.</p></Reveal>
        </div>
        <ul>
          {PRICES.map(([t, m, p], i) => (
            <Reveal key={t} delay={i * 0.04}>
              <li className="group flex items-baseline gap-4 border-b border-line py-5">
                <span className="text-lg transition-transform duration-500 group-hover:translate-x-2">{t}</span>
                <span className="flex-1 border-b border-dotted border-muted/40" />
                <span className="text-xs text-muted">{m}</span>
                <span className="w-16 text-right font-display text-lg font-light">${p}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Booking() {
  const [t, setT] = useState<string>(PRICES[0][0])
  const [done, setDone] = useState(false)
  return (
    <section id="book" className="container-x py-16 sm:py-24 lg:py-32">
      <Reveal>
        <div className="grid overflow-hidden rounded-[32px] lg:grid-cols-2">
          <div className="relative min-h-[320px]"><img src={img('1600948836101-f9ffda59d250', 1200)} alt="Maison Lune studio" className="absolute inset-0 h-full w-full object-cover" /></div>
          <div className="bg-accent p-8 sm:p-12">
            <h2 className={cx(CAPS, 'text-4xl leading-[1.05]')}>Book a visit</h2>
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
                  <p className="text-xl">See you soon ✿</p><p className="mt-2 text-sm text-ink/70">We’ll text a confirmation for your {t.toLowerCase()}.</p>
                  <button onClick={() => setDone(false)} className="mt-6 text-sm underline underline-offset-4">Book another</button>
                </motion.div>
              ) : (
                <motion.form key="f" onSubmit={(e) => { e.preventDefault(); setDone(true) }} className="mt-8 flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {PRICES.slice(0, 4).map(([x]) => (
                      <button type="button" key={x} onClick={() => setT(x)} className={cx('h-9 rounded-full px-4 text-xs transition-colors', t === x ? 'bg-ink text-white' : 'bg-white/60 hover:bg-white')}>{x}</button>
                    ))}
                  </div>
                  <input required placeholder="Your name" className="h-12 rounded-full bg-white/70 px-5 text-sm outline-none transition focus:bg-white" />
                  <input required type="tel" placeholder="Phone number" className="h-12 rounded-full bg-white/70 px-5 text-sm outline-none transition focus:bg-white" />
                  <button className="group flex h-12 items-center justify-center gap-2 rounded-full bg-ink text-xs font-semibold uppercase tracking-wide text-white">Request appointment <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
