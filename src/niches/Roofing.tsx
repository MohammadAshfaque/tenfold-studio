import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { ArrowRight, ArrowUpRight, CloudLightning, Hammer, Home, Layers, Phone, Quote } from 'lucide-react'
import { Button, Reveal, SplitWords, Tween, cx, ease, useNarrow } from '../components/ui'
import { FAQ, Footer, NicheNav, Shell, Stars, scrollToId } from '../kit/Kit'
import { img } from '../lib/img'
import { notify } from '../lib/toast'

const D = 1.2

function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-[18px] font-medium tracking-tight">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-pri text-white">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M3 12 12 5l9 7M6 15l6-4.5 6 4.5M9 18l3-2 3 2" /></svg>
      </span>
      Ridgeway
    </span>
  )
}

export default function Roofing() {
  return (
    <Shell slug="roofing">
      <NicheNav id="roof" logo={<Logo />}
        links={[{ id: 'roofs', label: 'Roofs' }, { id: 'survey', label: 'Survey' }, { id: 'estimate', label: 'Estimate' }, { id: 'reviews', label: 'Our work' }, { id: 'faq', label: 'FAQ' }]}
        cta={<Button variant="pri" size="sm" arrow onClick={() => scrollToId('estimate')}>Book a survey</Button>} />
      <Hero />
      <Courses />
      <Survey />
      <Estimator />
      <Reviews />
      <Faq />
      <Footer className="bg-[#141414] text-white" logo={<span className="text-white"><Logo /></span>} blurb="Slate, tile, lead and flat roofing across Sheffield and the Peak District since 1994. Fully insured, every job photographed."
        cols={{ Roofs: ['Slate', 'Clay tile', 'Zinc', 'Flat roofs'], Services: ['Re-roofing', 'Repairs', 'Leadwork', 'Chimneys'], Company: ['About', 'Our work', 'Reviews', 'Careers'], Contact: ['0114 555 0199', 'hello@ridgeway.co', 'Mon–Sat 7–6', 'Storm line 24/7'] }} />
    </Shell>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

const CARDS = [
  { i: Home, t: 'Re-roofing', d: 'Full strips and re-covers in slate, clay and stone, battened and felted to today’s standard.' },
  { i: CloudLightning, t: 'Repairs & storm calls', d: 'Slipped slates, lifted ridges and leaks made safe within a day, with photos of what we fixed.' },
  { i: Layers, t: 'Leadwork & chimneys', d: 'Flashings, valleys and stacks rebuilt and dressed in lead, so water stays out where roofs meet walls.' },
]

function Hero() {
  return (
    <section id="top" className="container-x pt-[84px]">
      <div className="relative">
        <motion.div initial={{ clipPath: 'inset(8% 8% 8% 8% round 32px)' }} animate={{ clipPath: 'inset(0% 0% 0% 0% round 32px)' }} transition={{ delay: D - 0.15, duration: 1.3, ease }}
          className="relative h-[640px] overflow-hidden rounded-[32px] bg-ink sm:h-[600px]">
          <motion.img initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ delay: D - 0.15, duration: 2.4, ease }} src={img('1635424710928-0544e8512eae', 2000)} alt="Ridgeway roofer at work" className="h-full w-full object-cover" />
          <span className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/35 to-[#7a3a10]/40" />
          <div className="absolute inset-x-6 top-10 text-white sm:inset-x-10 sm:top-14">
            <h1 className="max-w-[680px] font-display text-[44px] font-light leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[76px]">
              <SplitWords inView={false} delay={D} parts={['Keeping your home dry, with roofs laid course by course']} />
            </h1>
          </div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D + 0.7 }} className="absolute right-10 top-1/2 hidden max-w-[220px] text-right text-lg leading-snug text-white lg:block">Slate, tile and lead<br />from Ridgeway.</motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.6, ease, duration: 0.7 }} className="absolute bottom-8 left-6 flex flex-wrap items-center gap-3 sm:left-10 lg:bottom-10">
            <button onClick={() => scrollToId('estimate')} className="group flex h-12 items-center gap-3 rounded-xl bg-white px-5 text-sm font-medium text-pri">Book a survey <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></button>
            <span className="flex items-center gap-2 rounded-lg bg-white/85 px-3 py-1.5 text-xs font-medium text-ink"><span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping rounded-full bg-pri" /><span className="relative h-2 w-2 rounded-full bg-pri" /></span>4 surveys left this week</span>
          </motion.div>
        </motion.div>

        {/* carved corner holding the service cards (desktop) */}
        <div className="relative z-10 -mt-6 grid gap-3 sm:grid-cols-3 lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[62%] lg:rounded-tl-[40px] lg:bg-canvas lg:pl-4 lg:pt-4">
          <span className="corner-cut absolute -left-6 bottom-0 hidden h-6 w-6 rotate-90 [--cut:var(--color-canvas)] lg:block" />
          <span className="corner-cut absolute -top-6 right-0 hidden h-6 w-6 rotate-90 [--cut:var(--color-canvas)] lg:block" />
          {CARDS.map((c, i) => (
            <motion.button key={c.t} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.8 + i * 0.1, duration: 0.8, ease }} onClick={() => scrollToId('roofs')}
              className="group relative flex min-h-[170px] flex-col sm:min-h-[200px] overflow-hidden rounded-[22px] bg-[#1d1d1d] p-5 text-left text-white">
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-pri transition-transform duration-500 ease-out-expo group-hover:scale-y-100" />
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-white text-ink"><c.i className="h-4 w-4" /></span>
              {i === 0 && <span className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-pri transition-colors group-hover:bg-white group-hover:text-pri"><ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" /></span>}
              <span className="relative mt-auto pt-8 text-lg font-medium">{c.t}</span>
              <span className="relative mt-1.5 text-xs leading-relaxed text-white/60 transition-colors group-hover:text-white/90">{c.d}</span>
            </motion.button>
          ))}
        </div>
      </div>
      <Reveal className="mt-8 max-w-sm lg:-mt-24">
        <p className="text-sm leading-relaxed text-muted">We survey every slope, timber and flashing before we price a job, then lay slate, tile and lead to suit homes across Sheffield and the Peak District.</p>
      </Reveal>
    </section>
  )
}

/* ───────────────────────── Courses (stacked roof types) ───────────────────────── */

const ROOFS = [
  { t: 'Welsh slate', d: 'Split by hand, blue-grey; right for steep terraces, villas and chapels.', life: 'A century and more', p: '1635424710928-0544e8512eae' },
  { t: 'Yorkshire stone slate', d: 'Heavy sandstone in diminishing courses, the way Peak villages were roofed.', life: 'Re-laid for another century', p: '1597047084897-51e81819a499' },
  { t: 'Clay plain tile', d: 'Small cambered tiles that weather to the colour of the street.', life: 'Seventy years and more', p: '1518780664697-55e3ad937233' },
  { t: 'Interlocking clay tile', d: 'Quicker to lay on long, shallow slopes and rear extensions.', life: 'Sixty years', p: '1568605114967-8130f3a36994' },
  { t: 'Standing-seam zinc', d: 'One sheet from ridge to eaves for dormers, porches and low pitches.', life: 'Sixty years and more', p: '1600585154340-be6161a56a0c' },
  { t: 'Rubber flat roof', d: 'One seamless membrane for garages, dormers and flat extensions.', life: 'Thirty years and more', p: '1449844908441-8829872d2607' },
]

function Courses() {
  const [open, setOpen] = useState<number | null>(null)
  const narrow = useNarrow()
  return (
     <section id="roofs" className="container-x grid gap-12 py-16 sm:py-24 lg:grid-cols-[0.75fr_1.25fr] lg:py-32">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="font-display text-[40px] font-light leading-[1.05] tracking-[-0.03em] sm:text-6xl"><SplitWords parts={['Six roofs we lay,\ncourse by course']} /></h2>
        <Reveal delay={0.15}><p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">Every covering is laid in overlapping courses from the eaves up. We choose it with you for the pitch, the street and the weather your side of the hill gets.</p></Reveal>
        <Reveal delay={0.2}><button onClick={() => scrollToId('estimate')} className="mt-6 border-b border-ink pb-0.5 text-sm font-medium transition-colors hover:border-pri hover:text-pri">Ask which suits your house</button></Reveal>
      </div>
      <div className="flex flex-col" onMouseLeave={() => setOpen(null)}>
        {ROOFS.map((r, i) => {
          const on = open === i
          return (
            <motion.button
              key={r.t}
              initial={{ opacity: 0, x: 80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-40px 0px' }} transition={{ delay: i * 0.08, duration: 0.8, ease }}
              onMouseEnter={() => setOpen(i)} onFocus={() => setOpen(i)} onClick={() => setOpen(on ? null : i)}
              animate={{ height: on ? (narrow ? 190 : 180) : narrow ? 118 : 92 }}
              style={{ zIndex: on ? 20 : 10 - i, marginLeft: narrow ? 0 : i % 2 ? 24 : 0, marginRight: narrow ? 0 : i % 2 ? 0 : 24 }}
              className="relative mb-2 overflow-hidden sm:-mb-3 rounded-[18px] bg-[#1b1b1b] text-left text-white shadow-[0_18px_30px_-18px_rgba(0,0,0,0.8)]"
            >
              <div className="absolute inset-y-0 right-0 w-[60%]">
                <img src={img(r.p, 900)} alt="" className={cx('h-full w-full object-cover transition-all duration-700 ease-out-expo', on ? 'scale-105 opacity-80' : 'opacity-40')} />
                <span className="absolute inset-0 bg-gradient-to-r from-[#1b1b1b] via-[#1b1b1b]/40 to-transparent" />
              </div>
              <div className="relative flex h-full flex-col justify-center px-5 py-4 sm:px-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-lg font-medium">{r.t}</p>
                  <p className="shrink-0 text-right text-xs font-medium text-white/80">{r.life}</p>
                </div>
                <p className="mt-1 max-w-[70%] text-xs leading-relaxed text-white/60 sm:max-w-[60%]">{r.d}</p>
                <AnimatePresence>
                  {on && (
                    <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="mt-4 flex w-fit items-center gap-2 rounded-full bg-pri px-3.5 py-1.5 text-xs font-medium">
                      Price this roof <ArrowRight className="h-3 w-3" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}

/* ───────────────────────── Survey: scroll-driven steps ───────────────────────── */

const STEPS = [
  { t: 'From the street', d: 'The whole roof line first: ridges, sags, and how your roof meets the neighbours’. Most problems announce themselves from across the road.', p: '1600585154340-be6161a56a0c' },
  { t: 'On the scaffold', d: 'Hands on every course. We lift a sample of slates or tiles to check nails, battens and the felt beneath.', p: '1632759145351-1d592919f522' },
  { t: 'In the loft', d: 'Timbers, insulation and daylight. A torch in the loft tells us more about leaks than anything outside.', p: '1621905252507-b35492cc74b4' },
  { t: 'The written report', d: 'Photos of everything we saw, three options at three prices, and a straight answer on what can wait.', p: '1581092160562-40aa08e78837' },
]

function SurveyStep({ i, onActive, s }: { i: number; onActive: (i: number) => void; s: (typeof STEPS)[number] }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' })
  useEffect(() => { if (inView) onActive(i) }, [inView, i, onActive])
  return (
    <div ref={ref} className="flex flex-col justify-center py-8 lg:min-h-[70vh] lg:py-10">
      <p className="text-xs font-semibold text-pri">Step {i + 1}</p>
      <h3 className="mt-3 font-display text-4xl font-light tracking-tight sm:text-5xl">{s.t}</h3>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{s.d}</p>
      <img src={img(s.p, 800)} alt="" className="mt-6 aspect-video w-full rounded-2xl object-cover lg:hidden" />
    </div>
  )
}

function Survey() {
  const [a, setA] = useState(0)
  return (
    <section id="survey" className="container-x pb-12">
      <h2 className="font-display text-[40px] font-light tracking-[-0.03em] sm:text-6xl"><SplitWords parts={['How we read a roof']} /></h2>
      <Reveal delay={0.1}><p className="mt-4 max-w-md text-sm leading-relaxed text-muted">A Ridgeway survey takes about an hour and costs nothing. A senior roofer works round the roof in the same order every time, and photographs as he goes.</p></Reveal>
      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <div className="hidden lg:block">
          <div className="sticky top-28 h-[70vh] overflow-hidden rounded-[28px]">
            <AnimatePresence initial={false}>
              <motion.img key={a} src={img(STEPS[a].p, 1200)} alt="" initial={{ clipPath: 'inset(0 0 100% 0)', zIndex: 1 }} animate={{ clipPath: 'inset(0 0 0% 0)', zIndex: 1 }} exit={{ zIndex: 0 }} transition={{ duration: 0.9, ease }} className="absolute inset-0 h-full w-full object-cover" />
            </AnimatePresence>
            <div className="absolute right-0 top-0 z-10 rounded-bl-[28px] bg-canvas pb-3 pl-3">
              <span className="corner-cut absolute -left-6 top-0 h-6 w-6 [--cut:var(--color-canvas)]" />
              <span className="corner-cut absolute -bottom-6 right-0 h-6 w-6 [--cut:var(--color-canvas)]" />
              <AnimatePresence mode="wait">
                <motion.span key={a} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} className="grid h-14 w-14 place-items-center rounded-full bg-pri text-lg font-medium text-white">{a + 1}</motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>
        <div>
          <div className="sticky top-24 z-10 hidden h-[3px] overflow-hidden rounded-full bg-line lg:block">
            <motion.div className="h-full bg-pri" animate={{ width: `${((a + 1) / STEPS.length) * 100}%` }} transition={{ duration: 0.6, ease }} />
          </div>
          {STEPS.map((s, i) => <SurveyStep key={s.t} i={i} s={s} onActive={setA} />)}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Estimator ───────────────────────── */

const MATERIALS = [
  { t: 'Clay tile', rate: 95 }, { t: 'Welsh slate', rate: 140 }, { t: 'Zinc', rate: 165 }, { t: 'Flat (EPDM)', rate: 70 },
] as const
const PITCH = { Low: 1, Medium: 1.12, Steep: 1.28 } as const

function Estimator() {
  const [area, setArea] = useState(90)
  const [mat, setMat] = useState(0)
  const [pitch, setPitch] = useState<keyof typeof PITCH>('Medium')
  const [scaff, setScaff] = useState(true)
  const base = area * MATERIALS[mat].rate * PITCH[pitch] + (scaff ? 1800 : 0)
  const gbp = (n: number) => '£' + (Math.round(n / 50) * 50).toLocaleString('en-GB')

  return (
    <section id="estimate" className="bg-mist py-16 sm:py-24 lg:py-32">
      <div className="container-x grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-[40px] font-light leading-[1.05] tracking-[-0.03em] sm:text-6xl"><SplitWords parts={['A fair price\nbefore we climb']} /></h2>
          <Reveal delay={0.1}><p className="mt-4 max-w-md text-sm leading-relaxed text-muted">A rough guide for a full re-roof. Your survey turns it into a fixed quote — no ladders, no obligation.</p></Reveal>
          <Reveal delay={0.15} className="mt-10 flex flex-col gap-8">
            <label className="block">
              <div className="mb-3 flex items-baseline justify-between text-sm"><span className="font-medium">Roof area</span><span className="text-lg font-semibold tabular-nums">{area} m²</span></div>
              <div className="relative h-5">
                <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-line" />
                <div className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-pri" style={{ width: `${((area - 30) / 220) * 100}%` }} />
                <input type="range" min={30} max={250} value={area} onChange={(e) => setArea(+e.target.value)} className="range-thumb [&::-webkit-slider-thumb]:border-pri" />
              </div>
            </label>
            <div>
              <p className="mb-3 text-sm font-medium">Covering</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {MATERIALS.map((m, k) => (
                  <button key={m.t} onClick={() => setMat(k)} className={cx('relative z-0 rounded-2xl border p-3 text-left text-sm transition-colors', mat === k ? 'border-ink text-white' : 'border-line bg-canvas hover:border-ink/40')}>
                    {mat === k && <motion.span layoutId="roof-mat" className="absolute inset-0 -z-10 rounded-2xl bg-ink" />}
                    <span className="block font-medium">{m.t}</span><span className={cx('text-xs', mat === k ? 'text-white/60' : 'text-muted')}>£{m.rate}/m²</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <p className="mb-3 text-sm font-medium">Pitch</p>
                <div className="flex rounded-xl bg-canvas p-1">
                  {(Object.keys(PITCH) as (keyof typeof PITCH)[]).map((p) => (
                    <button key={p} onClick={() => setPitch(p)} className={cx('relative z-0 h-9 rounded-lg px-4 text-[13px] font-medium transition-colors', pitch === p ? 'text-white' : 'text-muted')}>
                      {pitch === p && <motion.span layoutId="roof-pitch" className="absolute inset-0 -z-10 rounded-lg bg-pri" />}{p}
                    </button>
                  ))}
                </div>
              </div>
              <label className="mt-7 flex cursor-pointer items-center gap-2 text-sm">
                <input type="checkbox" checked={scaff} onChange={(e) => setScaff(e.target.checked)} className="h-4 w-4 accent-[#d9591a]" /> Include scaffolding
              </label>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="flex h-full flex-col rounded-[32px] bg-[#1b1b1b] p-8 text-white sm:p-10">
            <p className="text-sm text-white/60">Estimated cost</p>
            <p className="mt-2 font-display text-5xl font-light tracking-tight sm:text-6xl"><Tween value={base * 0.92} format={gbp} /> – <Tween value={base * 1.08} format={gbp} /></p>
            <p className="mt-2 text-sm text-white/50">{area} m² · {MATERIALS[mat].t} · {pitch.toLowerCase()} pitch</p>
            <div className="mt-8 space-y-3 border-t border-white/10 pt-6 text-sm">
              {[['Materials & labour', base - (scaff ? 1800 : 0)], ['Scaffolding', scaff ? 1800 : 0], ['Waste & skip', 0]].map(([l, v]) => (
                <div key={l as string} className="flex justify-between"><span className="text-white/60">{l}</span><span className="tabular-nums">{v ? gbp(v as number) : 'Included'}</span></div>
              ))}
            </div>
            <div className="mt-auto flex flex-col gap-3 pt-10 sm:flex-row">
              <Button variant="pri" arrow className="flex-1" onClick={() => notify('Free survey requested — we’ll call to book a time')}>Book a free survey</Button>
              <a href="tel:01145550199" className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm"><Phone className="h-4 w-4" /> 0114 555 0199</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────────────────── Reviews + FAQ ───────────────────────── */

function Reviews() {
  return (
    <section id="reviews" className="container-x py-16 sm:py-24 lg:py-32">
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <div className="relative h-full min-h-[380px] overflow-hidden rounded-[30px]">
            <img src={img('1632759145351-1d592919f522', 1200)} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/10" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <Quote className="h-8 w-8 text-pri" />
              <p className="mt-4 max-w-xl text-2xl font-light leading-snug tracking-tight sm:text-3xl">“They sent forty photos of our roof before quoting. Nobody else even went in the loft.”</p>
              <p className="mt-4 text-sm text-white/70">Helen & Rob, Totley — Welsh slate re-roof</p>
            </div>
          </div>
        </Reveal>
        <div className="grid gap-4">
          <Reveal delay={0.1}>
            <div className="rounded-[30px] bg-pri p-8 text-white">
              <CloudLightning className="h-8 w-8" />
              <p className="mt-6 text-2xl font-medium">Storm damage tonight?</p>
              <p className="mt-2 text-sm text-white/80">We make roofs watertight within 24 hours, then sort the insurance photos.</p>
              <button onClick={() => notify('Calling the storm line…')} className="mt-6 flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-pri transition-transform hover:scale-105"><Phone className="h-4 w-4" /> Call the storm line</button>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="flex h-full items-center justify-between gap-6 rounded-[30px] border border-line p-8">
              <div><p className="font-display text-5xl font-light">4.9</p><Stars className="mt-2" /><p className="mt-2 text-xs text-muted">640 reviews · Checkatrade & Google</p></div>
              <Hammer className="h-14 w-14 text-pri" strokeWidth={1.2} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="container-x grid gap-10 pb-16 lg:grid-cols-[0.8fr_1.2fr]">
      <h2 className="font-display text-[40px] font-light leading-[1.05] tracking-[-0.03em] sm:text-5xl"><SplitWords parts={['Questions we get\non every survey']} /></h2>
      <FAQ tone="line" items={[
        { q: 'Do I need a full re-roof or a repair?', a: 'Usually a repair. If more than a fifth of the slates are failing or the battens are rotten, we’ll show you the photos and explain why a re-roof is better value.' },
        { q: 'How long does a re-roof take?', a: 'A typical semi takes 7–10 working days, weather permitting. We sheet up every night.' },
        { q: 'Are you insured and guaranteed?', a: '£5m public liability, and a 15-year insurance-backed guarantee on every full re-roof.' },
        { q: 'Can you match old slates on a period house?', a: 'Yes — we keep reclaimed Welsh and stone slate in our yard for exactly that.' },
      ]} />
    </section>
  )
}
