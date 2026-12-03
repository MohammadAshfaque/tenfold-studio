import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Quote, Star, Send, MapPin, Phone, Mail, Clock } from 'lucide-react'
import { Button, CountUp, Reveal, SectionHead, SplitWords, Segmented, Tween, cx, ease, Social, InlinePic } from '../../components/ui'
import { IMG, img } from './data'
import { scrollToId, useStore } from './store'
import { Logo } from './Navbar'

/* ───────────────────────── Testimonials ───────────────────────── */

const REVIEWS = [
  { q: 'Our agent found a home that wasn’t even listed yet and negotiated well below asking. We couldn’t be happier.', n: 'Kevin Miller', r: 'Investor', p: IMG.p2 },
  { q: 'From the first call to the keys, everything was clear and calm. The video tours saved us weeks of travel.', n: 'Hannah Brooks', r: 'First-time buyer', p: IMG.p5 },
  { q: 'They sold our house in nine days. Beautiful photography and the open house was packed.', n: 'David Chen', r: 'Seller', p: IMG.p4 },
  { q: 'Professional, responsive and genuinely kind. Relocating across the country felt easy.', n: 'Lisa & Marcus T.', r: 'Couple clients', p: IMG.p3 },
  { q: 'The rental management team handles everything. I just read the monthly report.', n: 'Omar Haddad', r: 'Landlord', p: IMG.p1 },
]

export function Testimonials() {
  const [i, setI] = useState(0)
  const [step, setStep] = useState(416)
  const track = useRef<HTMLDivElement>(null)
  const max = REVIEWS.length - 1
  useEffect(() => {
    const measure = () => {
      const first = track.current?.firstElementChild as HTMLElement | null
      if (first) setStep(first.offsetWidth + 16)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])
  return (
    <section id="testimonials" className="container-x pt-24 lg:pt-32">
      <SectionHead
        title={['What Our Clients\nSay About Us']}
        action={
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[IMG.p1, IMG.p2, IMG.p3, IMG.p4].map((p) => <img key={p} src={img(p, 90)} alt="" className="h-11 w-11 rounded-full border-2 border-white object-cover" />)}
              <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-white bg-ink text-[11px] font-semibold text-white">12k+</span>
            </div>
            <p className="max-w-[150px] text-[13px] text-muted">Trusted by thousands of owners and buyers</p>
          </div>
        }
      />

      <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="card flex flex-col justify-between p-7">
          <p className="text-sm font-medium">Facts & numbers</p>
          <div>
            <p className="text-[96px] font-medium leading-none tracking-[-0.06em] sm:text-[120px]"><CountUp to={98} suffix="%" /></p>
            <p className="mt-3 max-w-[260px] text-sm text-muted">of clients would recommend us to friends and family.</p>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-line pt-6">
            {[{ n: 1200, s: '+', l: 'Homes sold' }, { n: 4.9, d: 1, l: 'Avg. rating' }, { n: 18, l: 'Years active' }].map((x) => (
              <div key={x.l}><p className="text-2xl font-semibold tracking-tight"><CountUp to={x.n} decimals={x.d ?? 0} suffix={x.s ?? ''} /></p><p className="text-xs text-muted">{x.l}</p></div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="group relative min-h-[380px] overflow-hidden rounded-[28px]">
          <img src={img(IMG.i5, 1200)} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-out-expo group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 text-white">
            <span className="rounded-full bg-white/20 px-3 py-1.5 text-[11px] font-semibold backdrop-blur">Customer story</span>
            <p className="mt-5 max-w-lg text-2xl font-medium leading-snug tracking-tight sm:text-3xl">“Vesta made our first purchase smooth and completely stress-free.”</p>
            <p className="mt-3 text-sm text-white/70">— Amara Rizky, Malibu</p>
          </div>
        </Reveal>
      </div>

      <div className="mt-10 flex items-center justify-between">
        <p className="text-sm font-medium">Hear what our members say</p>
        <div className="flex gap-2">
          <button onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0} aria-label="Previous" className="grid h-11 w-11 place-items-center rounded-full border border-line transition-all hover:border-ink disabled:opacity-30"><ArrowLeft className="h-4 w-4" /></button>
          <button onClick={() => setI((v) => Math.min(max, v + 1))} disabled={i === max} aria-label="Next" className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white transition-all hover:scale-105 disabled:opacity-30"><ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>

      <div className="mt-5 overflow-hidden">
        <motion.div
          ref={track}
          className="flex gap-4"
          animate={{ x: -i * step }}
          transition={{ duration: 0.8, ease }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => { if (info.offset.x < -50) setI((v) => Math.min(max, v + 1)); if (info.offset.x > 50) setI((v) => Math.max(0, v - 1)) }}
        >
          {REVIEWS.map((r, k) => (
            <motion.article
              key={r.n}
              onClick={() => setI(k)}
              animate={{ backgroundColor: k === i ? '#0e0e0c' : '#f5f4f1', color: k === i ? '#ffffff' : '#0e0e0c' }}
              transition={{ duration: 0.5 }}
              className="flex w-[min(400px,85vw)] shrink-0 cursor-grab select-none flex-col justify-between rounded-[26px] p-6 active:cursor-grabbing"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-6 w-6 opacity-40" />
                  <span className="flex gap-0.5">{[...Array(5)].map((_, s) => <Star key={s} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />)}</span>
                </div>
                <p className="mt-5 text-[15px] leading-relaxed">{r.q}</p>
              </div>
              <div className="mt-8 flex items-center gap-3 border-t border-current/10 pt-5">
                <img src={img(r.p, 90)} alt="" className="h-10 w-10 rounded-full object-cover" />
                <div><p className="text-sm font-semibold">{r.n}</p><p className="text-xs opacity-60">{r.r}</p></div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ───────────────────────── Calculator ───────────────────────── */

const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US')

export function Calculator() {
  const [price, setPrice] = useState(1_250_000)
  const [down, setDown] = useState(20)
  const [rate, setRate] = useState(6.2)
  const [term, setTerm] = useState<'10' | '15' | '20' | '30'>('30')

  const loan = price * (1 - down / 100)
  const r = rate / 100 / 12
  const n = +term * 12
  const pi = r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n))
  const tax = (price * 0.011) / 12
  const ins = (price * 0.0035) / 12
  const total = pi + tax + ins
  const parts = [
    { l: 'Principal & interest', v: pi, c: 'bg-accent' },
    { l: 'Property tax', v: tax, c: 'bg-white' },
    { l: 'Home insurance', v: ins, c: 'bg-white/40' },
  ]

  return (
    <section id="calculator" className="container-x pt-24 lg:pt-32">
      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHead title={['Plan Your Budget\nWith Confidence']} sub="Move the sliders to see what your monthly payment could look like — before you fall in love with a home." />
          <Reveal delay={0.1} className="mt-10 flex flex-col gap-8">
            <Slider label="Home price" value={price} min={300_000} max={5_000_000} step={10_000} onChange={setPrice} fmt={usd} />
            <Slider label="Down payment" value={down} min={5} max={60} step={1} onChange={setDown} fmt={(v) => `${Math.round(v)}% · ${usd(price * v / 100)}`} />
            <Slider label="Interest rate" value={rate} min={2} max={10} step={0.1} onChange={setRate} fmt={(v) => `${v.toFixed(1)}%`} />
            <div>
              <p className="mb-3 text-sm font-medium">Loan term (years)</p>
              <Segmented id="calc-term" options={['10', '15', '20', '30'] as const} value={term} onChange={setTerm} className="max-w-sm" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="relative flex h-full flex-col overflow-hidden rounded-[30px] bg-ink p-7 text-white sm:p-9">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
            <p className="text-sm text-white/60">Estimated monthly payment</p>
            <p className="mt-3 text-[56px] font-medium leading-none tracking-[-0.05em] sm:text-7xl"><Tween value={total} format={usd} /></p>
            <p className="mt-2 text-sm text-white/50">Loan amount <Tween value={loan} format={usd} /> over {term} years</p>

            <div className="mt-10 flex h-3 gap-1 overflow-hidden rounded-full">
              {parts.map((p) => (
                <motion.span key={p.l} className={cx('h-full rounded-full', p.c)} animate={{ flexGrow: p.v }} transition={{ duration: 0.6, ease }} style={{ flexBasis: 0 }} />
              ))}
            </div>
            <ul className="mt-6 flex flex-col gap-3">
              {parts.map((p) => (
                <li key={p.l} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2.5 text-white/70"><span className={cx('h-2.5 w-2.5 rounded-full', p.c)} />{p.l}</span>
                  <span className="font-medium"><Tween value={p.v} format={usd} /></span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-10">
              <Button variant="accent" arrow className="w-full" onClick={() => scrollToId('contact')}>Get pre-approved</Button>
              <p className="mt-3 text-center text-[11px] text-white/40">Illustrative estimate only — not a lending offer.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Slider({ label, value, min, max, step, onChange, fmt }: { label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; fmt: (n: number) => string }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <label className="block">
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-lg font-semibold tracking-tight tabular-nums">{fmt(value)}</span>
      </div>
      <div className="relative h-5">
        <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-mist" />
        <div className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-ink" style={{ width: `${pct}%` }} />
        <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} className="range-thumb" />
      </div>
    </label>
  )
}

/* ───────────────────────── Journal ───────────────────────── */

const POSTS = [
  { t: 'Ten questions to ask on every first viewing', c: 'Buying', d: 'Nov 24, 2026', m: '6 min', img: IMG.i3 },
  { t: 'Staging a home that photographs beautifully', c: 'Selling', d: 'Nov 18, 2026', m: '4 min', img: IMG.i1 },
  { t: 'Where prices are heading in coastal markets', c: 'Market', d: 'Nov 09, 2026', m: '8 min', img: IMG.h10 },
]

export function Journal() {
  const { notify } = useStore()
  return (
    <section id="journal" className="container-x pt-24 lg:pt-32">
      <SectionHead title={['Latest From Our Journal']} sub="Practical guides and honest market notes from the people who close the deals." action={<Button variant="outline" arrow onClick={() => notify('Journal index — full build')}>All articles</Button>} />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {POSTS.map((p, i) => (
          <Reveal key={p.t} delay={i * 0.08}>
            <a href="#" onClick={(e) => { e.preventDefault(); notify(`Opening “${p.t}”`) }} className="group block" data-cursor="Read">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
                <img src={img(p.img, 800)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-110" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold backdrop-blur">{p.c}</span>
              </div>
              <div className="mt-5 flex items-center gap-3 text-xs text-muted"><span>{p.d}</span><span className="h-1 w-1 rounded-full bg-muted" /><span>{p.m} read</span></div>
              <div className="mt-2 flex items-start justify-between gap-4">
                <h3 className="text-xl font-medium leading-snug tracking-tight">
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 ease-out-expo group-hover:bg-[length:100%_1px]">{p.t}</span>
                </h3>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-white"><ArrowUpRight className="h-4 w-4" /></span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ───────────────────────── Contact ───────────────────────── */

const INTERESTS = ['Buying', 'Selling', 'Renting', 'Valuation'] as const

export function Contact() {
  const [interest, setInterest] = useState<(typeof INTERESTS)[number]>('Buying')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    window.setTimeout(() => { setLoading(false); setSent(true) }, 1100)
  }

  return (
    <section id="contact" className="container-x pt-24 lg:pt-32">
      <div className="grid gap-5 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col">
          <SectionHead title={['Book a Private\nViewing']} sub="Tell us a little about what you’re after. An agent replies within one working hour." />
          <Reveal delay={0.1} className="mt-10 grid gap-3 sm:grid-cols-2">
            {[
              { i: MapPin, t: 'Visit', d: '120 Ocean Ave, Santa Monica' },
              { i: Phone, t: 'Call', d: '+1 (310) 555-0142' },
              { i: Mail, t: 'Email', d: 'hello@vesta-estates.com' },
              { i: Clock, t: 'Hours', d: 'Mon–Sat · 9am – 7pm' },
            ].map((x) => (
              <div key={x.t} className="group card flex items-center gap-4 p-4 transition-colors duration-500 hover:bg-line/60">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white transition-all duration-500 group-hover:bg-ink group-hover:text-white"><x.i className="h-4 w-4" /></span>
                <div><p className="text-xs text-muted">{x.t}</p><p className="text-sm font-medium">{x.d}</p></div>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="card relative overflow-hidden p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }} className="flex min-h-[440px] flex-col items-center justify-center text-center">
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }} className="grid h-20 w-20 place-items-center rounded-full bg-ink text-accent">
                    <Check className="h-9 w-9" strokeWidth={2.5} />
                  </motion.span>
                  <h3 className="mt-6 text-3xl font-medium tracking-tight">Request received</h3>
                  <p className="mt-2 max-w-xs text-sm text-muted">Maya from our team will call you shortly to confirm a time.</p>
                  <Button variant="outline" size="sm" className="mt-6" onClick={() => setSent(false)}>Send another</Button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-4">
                  <div>
                    <p className="mb-3 text-sm font-medium">I’m interested in</p>
                    <Segmented id="contact-interest" tone="white" options={INTERESTS} value={interest} onChange={setInterest} />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input label="Full name" name="name" placeholder="Jordan Avery" required />
                    <Input label="Phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" />
                  </div>
                  <Input label="Email" name="email" type="email" placeholder="you@example.com" required />
                  <label className="flex flex-col gap-2">
                    <span className="text-[13px] font-medium">Message</span>
                    <textarea rows={4} placeholder="Neighbourhoods, budget, must-haves…" className="resize-none rounded-2xl border border-transparent bg-white px-4 py-3 text-sm outline-none transition-all duration-300 placeholder:text-muted/60 focus:border-ink" />
                  </label>
                  <Button type="submit" arrow className="mt-2" disabled={loading}>
                    {loading ? (
                      <span className="flex items-center gap-2"><motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }} className="block h-4 w-4 rounded-full border-2 border-white/30 border-t-white" /> Sending…</span>
                    ) : (
                      <span className="flex items-center gap-2"><Send className="h-4 w-4" /> Request a viewing</span>
                    )}
                  </Button>
                  <p className="text-center text-[11px] text-muted">Demo form — nothing is sent anywhere.</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Input({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[13px] font-medium">{label}</span>
      <input {...rest} className="h-12 rounded-full border border-transparent bg-white px-5 text-sm outline-none transition-all duration-300 placeholder:text-muted/60 focus:border-ink" />
    </label>
  )
}

/* ───────────────────────── CTA + Footer ───────────────────────── */

export function CTA() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.92, 1])
  const { notify } = useStore()
  const [email, setEmail] = useState('')

  return (
    <section id="cta" className="container-x pt-24 lg:pt-32">
      <motion.div ref={ref} style={{ scale }} className="relative overflow-hidden rounded-[36px] px-6 py-24 text-center text-white sm:py-32">
        <motion.img style={{ y }} src={img(IMG.h10, 2000)} alt="" className="absolute inset-0 -top-[15%] h-[130%] w-full object-cover" />
        <span className="absolute inset-0 bg-black/45" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="display text-[44px] sm:text-6xl lg:text-[80px]">
            <SplitWords parts={['Find Your Dream ', <InlinePic id={IMG.h3} />, '\nHome Faster']} />
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[15px] text-white/80">Get new listings that match your search before they reach the portals.</p>
          <form onSubmit={(e) => { e.preventDefault(); if (email) { notify('You’re on the early-access list'); setEmail('') } }} className="mx-auto mt-8 flex max-w-md items-center gap-2 rounded-full bg-white/15 p-1.5 backdrop-blur-xl ring-1 ring-white/25">
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Your email address" className="flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/60" />
            <Button variant="light" arrow type="submit">Get alerts</Button>
          </form>
        </div>
      </motion.div>
    </section>
  )
}

const COLS = {
  Company: ['Home', 'Properties', 'About Us', 'Services'],
  Explore: ['Villas', 'Apartments', 'New builds', 'Off-market'],
  Resources: ['Journal', 'Guides', 'Mortgage calculator', 'Market reports'],
  Support: ['FAQ', 'Contact', 'Privacy', 'Terms'],
}

export function Footer() {
  return (
    <footer className="container-x pb-28 pt-20">
      <div className="grid gap-10 border-b border-line pb-12 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">A boutique agency for homes with character. Malibu · Miami · New York · London.</p>
          <div className="mt-6 flex gap-2">
            {[Social.x, Social.facebook, Social.linkedin, Social.instagram].map((Icon, k) => (
              <a key={k} href="#" onClick={(e) => e.preventDefault()} aria-label="Social link" className="grid h-10 w-10 place-items-center rounded-full border border-line transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:bg-ink hover:text-white"><Icon className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {Object.entries(COLS).map(([h, items]) => (
            <div key={h}>
              <p className="text-sm font-semibold">{h}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {items.map((it) => (
                  <li key={it}><a href="#" onClick={(e) => e.preventDefault()} className="group inline-flex items-center text-[13px] text-muted transition-colors hover:text-ink"><span className="mr-0 h-px w-0 bg-ink transition-all duration-300 group-hover:mr-2 group-hover:w-3" />{it}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden">
        <motion.p
          initial={{ y: '60%', opacity: 0 }} whileInView={{ y: '0%', opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }}
          className="select-none text-center text-[22vw] font-semibold leading-[0.85] tracking-[-0.06em] text-mist lg:text-[19vw] [-webkit-text-stroke:1px_var(--color-line)]"
        >
          VESTA
        </motion.p>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-muted sm:flex-row">
        <p>© 2026 Vesta Estates. All rights reserved.</p>
        <button onClick={() => scrollToId('home')} className="group flex items-center gap-2 font-medium text-ink">
          Back to top <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:-translate-y-1"><ArrowUpRight className="h-3.5 w-3.5 -rotate-45" /></span>
        </button>
      </div>
    </footer>
  )
}
