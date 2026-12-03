import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Calculator, CheckCircle2, CircleCheck, FileText, FolderOpen, Mail, Phone, TrendingUp, Clock, ShieldCheck } from 'lucide-react'
import { Button, CountUp, Reveal, SplitWords, Tween, cx, ease, Social } from '../components/ui'
import { FAQ, Footer, Shell, Stars, scrollToId } from '../kit/Kit'
import { img } from '../lib/img'
import { notify } from '../lib/toast'

const D = 1.2
const Dot = ({ c = '.' }: { c?: string }) => <span className="text-pri">{c}</span>

function Logo() {
  return (
    <span className="flex flex-col gap-1 leading-none">
      <span className="text-[20px] font-extrabold tracking-tight">ledgerly<span className="text-pri">*</span></span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] opacity-60">accountants</span>
    </span>
  )
}

const NAV = [{ id: 'top', label: 'Home' }, { id: 'services', label: 'Services' }, { id: 'estimate', label: 'Savings' }, { id: 'pricing', label: 'Pricing' }, { id: 'faq', label: 'FAQ' }]

function Nav() {
  const [active, setActive] = useState('top')
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="container-x flex items-center gap-10 py-4">
        <Logo />
        <div className="flex-1">
          <div className="hidden items-center justify-between border-b border-ink/10 pb-2 text-[11px] font-semibold uppercase tracking-wide md:flex">
            <span className="flex gap-5"><span>Offices</span><span>Careers</span><span>FAQs</span></span>
            <span className="flex items-center gap-5 normal-case tracking-normal"><span className="flex items-center gap-1.5"><Phone className="h-3 w-3" /> (555) 802-1234</span><span className="flex items-center gap-1.5"><Mail className="h-3 w-3" /> Email us</span>
              <span className="flex gap-3">{[Social.facebook, Social.x, Social.instagram, Social.linkedin].map((I, k) => <I key={k} className="h-3 w-3" />)}</span></span>
          </div>
          <nav className="flex items-center justify-end gap-1 pt-2 md:justify-between">
            <div className="hidden gap-1 md:flex">
              {NAV.map((n) => (
                <button key={n.id} onClick={() => { setActive(n.id); scrollToId(n.id) }} className="relative px-4 py-3 text-sm font-semibold">
                  {n.label}
                  {active === n.id && <motion.span layoutId="acct-underline" className="absolute inset-x-3 -top-[9px] h-[2px] rounded-full bg-pri" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                </button>
              ))}
            </div>
            <Button variant="pri" size="sm" onClick={() => scrollToId('contact')} className="!h-11 !px-6">Free consultation</Button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default function Accounting() {
  return (
    <Shell slug="accounting">
      <Nav />
      <Hero />
      <Solutions />
      <Estimator />
      <Empower />
      <Pricing />
      <Reviews />
       <section id="faq" className="container-x grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-5xl"><SplitWords parts={['Questions, answered', <Dot c="?" />]} /></h2>
        <FAQ items={[
          { q: 'Can you take over from my current accountant?', a: 'Yes. We handle the handover letter, collect your records and keep every deadline on track — usually within two weeks.' },
          { q: 'Which software do you work with?', a: 'Xero, QuickBooks and FreeAgent. We migrate you for free if you’re on spreadsheets.' },
          { q: 'Do you deal with the IRS for me?', a: 'Yes, we act as your authorised agent and respond to any letters on your behalf.' },
          { q: 'Is there a long contract?', a: 'No. Monthly rolling plans; annual plans just save you two months.' },
        ]} />
      </section>
      <Contact />
      <Footer className="bg-ink text-white" logo={<span className="text-white"><Logo /></span>} blurb="Bookkeeping, tax and advisory for small businesses and the self-employed. Fixed monthly fees, real humans."
        cols={{ Services: ['Bookkeeping', 'Tax returns', 'Payroll', 'Advisory'], Industries: ['Trades', 'Hospitality', 'Agencies', 'E-commerce'], Company: ['About', 'Careers', 'Offices', 'News'], Contact: ['(555) 802-1234', 'hello@ledgerly.co', 'Mon–Fri 8–6', 'Chicago · Denver'] }} />
    </Shell>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-mist pt-[140px]">
      <div className="container-x grid items-end gap-8 lg:grid-cols-2">
        <div className="pb-16 lg:pb-24">
          <h1 className="text-[44px] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[68px]">
            <SplitWords inView={false} delay={D} parts={['Secure your financial\nfuture with Ledgerly', <Dot />]} />
          </h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.5 }} className="mt-6 max-w-md text-lg font-medium leading-snug text-ink/80">Books done monthly, taxes filed early and a real accountant who answers your texts.</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.65 }} className="mt-8 flex flex-wrap items-center gap-4">
            <Button variant="pri" arrow onClick={() => scrollToId('contact')}>Free consultation</Button>
            <span className="flex items-center gap-2 text-sm font-semibold"><Stars /> 4.9 · 600+ clients</span>
          </motion.div>
        </div>
        <div className="relative mx-auto h-[420px] w-full max-w-[500px] sm:h-[520px]">
          <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: D + 0.1, duration: 1.1, ease }} className="absolute inset-x-6 bottom-0 top-6 overflow-hidden rounded-t-[220px]">
            <img src={img('1590650153855-d9e808231d41', 1000)} alt="Ledgerly accountant" className="h-full w-full object-cover object-top" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: D + 0.8, duration: 0.8, ease }} className="absolute left-0 top-24 animate-float rounded-2xl bg-white p-4 shadow-[0_24px_50px_-20px_rgba(15,58,58,0.35)]">
            <p className="text-xs text-muted">Tax refund secured</p>
            <p className="mt-1 text-2xl font-extrabold text-pri"><CountUp to={4280} prefix="+$" /></p>
            <svg viewBox="0 0 120 32" className="mt-2 h-8 w-28 text-pri" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <motion.path d="M2 28 L22 22 L40 25 L60 14 L80 16 L100 6 L118 4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: D + 1.1, duration: 1.2 }} />
            </svg>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: D + 1, duration: 0.8, ease }} className="absolute bottom-16 right-0 flex items-center gap-3 rounded-2xl bg-ink p-3 pr-5 text-white shadow-xl" style={{ animation: 'float 6s ease-in-out 1s infinite' }}>
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-pri"><CheckCircle2 className="h-5 w-5" /></span>
            <span><span className="block text-sm font-bold">November books closed</span><span className="text-xs text-white/60">3 days before deadline</span></span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Solutions ───────────────────────── */

const SOL = [
  { i: Calculator, t: 'Accounting', d: 'Monthly bookkeeping, reconciliations and management accounts you can actually read.' },
  { i: FolderOpen, t: 'Tax management', d: 'Personal and business returns, quarterly estimates and IRS correspondence.' },
  { i: TrendingUp, t: 'Financial planning', d: 'Cash-flow forecasts, pricing reviews and a plan for the next three years.' },
]

function Solutions() {
  return (
     <section id="services" className="container-x py-16 sm:py-24 text-center lg:py-32">
      <h2 className="mx-auto max-w-xl text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-5xl"><SplitWords parts={['Solutions for every\nbusiness need', <Dot />]} /></h2>
      <div className="mt-14 grid gap-5 text-left md:grid-cols-3">
        {SOL.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.08}>
            <div className="group relative h-full overflow-hidden rounded-xl border border-line bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-pri hover:shadow-[0_30px_60px_-30px_rgba(30,174,106,0.45)]">
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-pri transition-transform duration-500 group-hover:scale-x-100" />
              <s.i className="h-6 w-6 text-pri transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-125" />
              <p className="mt-6 text-xl font-bold">{s.t}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.2}>
        <p className="mt-20 text-3xl font-extrabold tracking-[-0.03em]">Need a personalized solution<Dot c="?" /></p>
        <p className="mx-auto mt-4 max-w-md text-muted">Tell us how your business runs and we’ll build a package around it — not the other way round.</p>
        <Button variant="pri" className="mt-6" onClick={() => scrollToId('estimate')}>How we can help?</Button>
      </Reveal>
    </section>
  )
}

/* ───────────────────────── Estimator ───────────────────────── */

const SETUPS = { 'Doing it myself': 1, 'Another accountant': 0.55, 'Spreadsheets + panic': 1.25 } as const

function Estimator() {
  const [rev, setRev] = useState(450000)
  const [staff, setStaff] = useState(6)
  const [setup, setSetup] = useState<keyof typeof SETUPS>('Doing it myself')
  const savings = (rev * 0.018 + staff * 420) * SETUPS[setup]
  const hours = Math.round((8 + staff * 1.5) * SETUPS[setup] * 12)
  const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US')

  return (
    <section id="estimate" className="bg-sand py-16 sm:py-24 lg:py-32">
      <div className="container-x grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-5xl"><SplitWords parts={['What could you\nsave this year', <Dot c="?" />]} /></h2>
          <p className="mt-4 max-w-md text-muted">Based on 600+ Ledgerly clients in their first year with us. Move the sliders.</p>
          <div className="mt-10 flex flex-col gap-8">
            {[{ l: 'Annual revenue', v: rev, set: setRev, min: 50000, max: 3000000, step: 10000, f: usd }, { l: 'Team size', v: staff, set: setStaff, min: 1, max: 50, step: 1, f: (n: number) => `${n} people` }].map((s) => (
              <label key={s.l} className="block">
                <div className="mb-3 flex justify-between text-sm"><span className="font-semibold">{s.l}</span><span className="font-bold tabular-nums">{s.f(s.v)}</span></div>
                <div className="relative h-5">
                  <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-line" />
                  <div className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-pri" style={{ width: `${((s.v - s.min) / (s.max - s.min)) * 100}%` }} />
                  <input type="range" min={s.min} max={s.max} step={s.step} value={s.v} onChange={(e) => s.set(+e.target.value)} className="range-thumb [&::-webkit-slider-thumb]:border-pri" />
                </div>
              </label>
            ))}
            <div>
              <p className="mb-3 text-sm font-semibold">Current setup</p>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(SETUPS) as (keyof typeof SETUPS)[]).map((s) => (
                  <button key={s} onClick={() => setSetup(s)} className={cx('flex h-10 items-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-colors', setup === s ? 'border-pri bg-pri/10 text-ink' : 'border-line bg-white hover:border-pri/50')}>
                    <span className={cx('grid h-4 w-4 place-items-center rounded-full border-2 transition-colors', setup === s ? 'border-pri' : 'border-line')}>{setup === s && <motion.span layoutId="acct-radio" className="h-1.5 w-1.5 rounded-full bg-pri" />}</span>{s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <Reveal delay={0.1}>
          <div className="h-full rounded-2xl bg-ink p-8 text-white sm:p-10">
            <p className="text-sm text-white/60">Estimated first-year savings</p>
            <p className="mt-2 text-6xl font-extrabold tracking-[-0.04em] text-pri sm:text-7xl"><Tween value={savings} format={usd} /></p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-white/5 p-5"><Clock className="h-5 w-5 text-pri" /><p className="mt-3 text-3xl font-bold"><Tween value={hours} format={(n) => `${Math.round(n)}h`} /></p><p className="text-xs text-white/60">Hours back per year</p></div>
              <div className="rounded-xl bg-white/5 p-5"><ShieldCheck className="h-5 w-5 text-pri" /><p className="mt-3 text-3xl font-bold">0</p><p className="text-xs text-white/60">Late-filing penalties</p></div>
            </div>
            <ul className="mt-8 flex flex-col gap-2 text-sm text-white/80">
              {['Missed deductions recovered', 'Quarterly tax estimates', 'Payroll on autopilot'].map((x) => <li key={x} className="flex items-center gap-2"><CircleCheck className="h-4 w-4 text-pri" />{x}</li>)}
            </ul>
            <Button variant="pri" className="mt-8 w-full" onClick={() => scrollToId('contact')}>Claim my free review</Button>
            <p className="mt-3 text-center text-[11px] text-white/40">Illustrative only — your review gives a real number.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────────────────── Empower ───────────────────────── */

function Empower() {
  const items = ['Financial assessment reports', 'Income tax planning and consulting', 'Payroll and sales taxes', 'Year-end accounts']
  return (
     <section className="container-x grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:py-32">
      <Reveal>
        <div className="group overflow-hidden rounded-xl">
          <img src={img('1556761175-5973dc0f32e7', 1100)} alt="Ledgerly team" className="aspect-[5/4] w-full object-cover transition-transform duration-[1500ms] ease-out-expo group-hover:scale-105" />
        </div>
      </Reveal>
      <div>
        <h2 className="text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-5xl"><SplitWords parts={['Empowering you to\nmake sound financial\ndecisions', <Dot />]} /></h2>
        <Reveal delay={0.1}><p className="mt-5 max-w-md text-muted">Every client gets a named accountant, a shared dashboard and a 15-minute call each month to talk numbers in plain English.</p></Reveal>
        <div className="mt-8 flex flex-col items-start gap-2">
          {items.map((x, i) => (
            <motion.span key={x} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.08, duration: 0.6, ease }}
              className="flex items-center gap-2.5 rounded-md bg-sand px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-pri hover:text-white">
              <CircleCheck className="h-4 w-4" /> {x}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Pricing ───────────────────────── */

const PKG = [
  { t: 'Sole trader', m: 129, f: ['Bookkeeping (up to 80 tx/mo)', 'Annual tax return', 'Quarterly estimates'] },
  { t: 'Small business', m: 289, f: ['Bookkeeping (up to 400 tx/mo)', 'Payroll up to 10', 'Sales tax filings', 'Monthly check-in call'], hot: true },
  { t: 'Growth', m: 549, f: ['Unlimited transactions', 'Payroll up to 50', 'Cash-flow forecasting', 'Quarterly board pack'] },
]

function Pricing() {
  const [annual, setAnnual] = useState(false)
  return (
    <section id="pricing" className="bg-mist py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <div className="text-center">
          <h2 className="text-[34px] font-extrabold tracking-[-0.03em] sm:text-5xl"><SplitWords parts={['Fixed fees. No surprises', <Dot />]} /></h2>
          <button onClick={() => setAnnual((a) => !a)} className="mt-8 inline-flex items-center gap-3 text-sm font-semibold">
            Monthly
            <span className={cx('relative h-7 w-12 rounded-full transition-colors', annual ? 'bg-pri' : 'bg-ink/20')}><motion.span layout className={cx('absolute top-1 h-5 w-5 rounded-full bg-white', annual ? 'right-1' : 'left-1')} /></span>
            Annual <span className="rounded-full bg-pri/15 px-2 py-0.5 text-xs text-pri">2 months free</span>
          </button>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {PKG.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.08}>
              <div className={cx('relative h-full rounded-xl p-8', p.hot ? 'bg-ink text-white' : 'bg-white')}>
                {p.hot && <span className="absolute -top-3 left-8 rounded-full bg-pri px-3 py-1 text-xs font-bold text-white">Most popular</span>}
                <FileText className={cx('h-6 w-6', p.hot ? 'text-pri' : 'text-ink')} />
                <p className="mt-5 text-lg font-bold">{p.t}</p>
                <p className="mt-4 text-5xl font-extrabold tracking-tight"><Tween value={annual ? p.m * 10 / 12 : p.m} format={(n) => `$${Math.round(n)}`} /><span className="text-base font-medium opacity-60">/mo</span></p>
                <ul className="mt-6 flex flex-col gap-2.5 text-sm">{p.f.map((f) => <li key={f} className="flex items-center gap-2"><CircleCheck className="h-4 w-4 text-pri" />{f}</li>)}</ul>
                <Button variant={p.hot ? 'pri' : 'dark'} className="mt-8 w-full" onClick={() => notify(`${p.t} package — we’ll be in touch`)}>Get started</Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  const R = [
    { q: 'Ledgerly found $11k in deductions my last accountant missed. Paid for itself in week one.', n: 'Tom Alvarez', r: 'Electrical contractor', p: '1595152772835-219674b2a8a6' },
    { q: 'I text my accountant a photo of a receipt and it’s done. Tax season is boring now — in a good way.', n: 'Priya Shah', r: 'Studio owner', p: '1531123897727-8f129e1688ce' },
    { q: 'Monthly numbers I understand, and a forecast that let me hire our fourth person with confidence.', n: 'Hannah Cole', r: 'Café owner', p: '1544005313-94ddf0286df2' },
  ]
  return (
    <section className="container-x py-16 sm:py-24 lg:py-32">
      <div className="grid gap-5 md:grid-cols-3">
        {R.map((r, i) => (
          <Reveal key={r.n} delay={i * 0.08}>
            <figure className="h-full rounded-xl border border-line p-7 transition-colors duration-500 hover:border-pri">
              <Stars />
              <blockquote className="mt-4 font-medium leading-relaxed">“{r.q}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3"><img src={img(r.p, 80)} alt="" className="h-10 w-10 rounded-full object-cover" /><span><span className="block text-sm font-bold">{r.n}</span><span className="text-xs text-muted">{r.r}</span></span></figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [ok, setOk] = useState(false)
  return (
    <section id="contact" className="bg-pri py-20 text-white">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <h2 className="text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-5xl"><SplitWords parts={['Book your free\n30-minute review.']} /></h2>
        <AnimatePresence mode="wait">
          {ok ? (
            <motion.p key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-xl font-semibold">Thanks! An accountant will call you within one business day.</motion.p>
          ) : (
            <motion.form key="f" onSubmit={(e) => { e.preventDefault(); setOk(true) }} className="flex flex-col gap-3 sm:flex-row">
              <input required placeholder="Name" className="h-12 shrink-0 rounded-full bg-white/15 sm:flex-1 px-5 text-sm outline-none placeholder:text-white/70 focus:bg-white/25" />
              <input required type="email" placeholder="Email" className="h-12 shrink-0 rounded-full bg-white/15 sm:flex-1 px-5 text-sm outline-none placeholder:text-white/70 focus:bg-white/25" />
              <Button variant="dark">Book review</Button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
