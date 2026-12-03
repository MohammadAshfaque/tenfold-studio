import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Search, Landmark, KeyRound, BadgeDollarSign, Phone, Mail } from 'lucide-react'
import { Button, InlinePic, Reveal, SectionHead, cx, ease, Social } from '../../components/ui'
import { AGENTS, CITIES, IMG, img } from './data'
import { scrollToId, useStore } from './store'

/* ───────────────────────── Services ───────────────────────── */

const SERVICES = [
  { icon: Search, t: 'Property search', d: 'Hand-picked shortlists, including off-market homes you won’t find online.' },
  { icon: BadgeDollarSign, t: 'Valuation & selling', d: 'Accurate pricing, editorial photography and negotiation that protects your number.' },
  { icon: KeyRound, t: 'Rental management', d: 'Tenant search, contracts, maintenance and monthly reporting — all handled.' },
  { icon: Landmark, t: 'Mortgage advice', d: 'Partner lenders and clear advice to secure the right financing, fast.' },
]

export function Services() {
  return (
    <section id="services" className="container-x pt-24 lg:pt-32">
      <SectionHead
        title={['Everything You Need ', <InlinePic id={IMG.i1} />, ' In\nOne Place']}
        sub="From the first search to the final signature, one team looks after every step."
        action={<Button variant="outline" arrow onClick={() => scrollToId('contact')}>Talk to us</Button>}
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.08}>
            <button onClick={() => scrollToId('contact')} className="group relative flex h-full min-h-[230px] w-full flex-col sm:min-h-[300px] overflow-hidden rounded-[26px] border border-line bg-mist p-6 text-left transition-colors duration-500 hover:border-ink">
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-700 ease-out-expo group-hover:scale-y-100" />
              <div className="relative flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white transition-all duration-500 group-hover:rotate-[-12deg] group-hover:bg-accent group-hover:text-ink">
                  <s.icon className="h-5 w-5" />
                </span>
                <span className="text-xs text-muted transition-colors duration-500 group-hover:text-white/50">0{i + 1}</span>
              </div>
              <div className="relative mt-auto pt-16 transition-colors duration-500 group-hover:text-white">
                <h3 className="text-xl font-medium tracking-tight">{s.t}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/60">{s.d}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium">
                  Learn more <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ───────────────────────── Process ───────────────────────── */

const STEPS = [
  { t: 'Tell us what you need', d: 'A 20-minute call about budget, location, timing and the life you want in your next home.', img: IMG.i2 },
  { t: 'Receive your shortlist', d: 'Within 48 hours you get a curated set of homes — with honest notes on each one.', img: IMG.h6 },
  { t: 'Tour in person or online', d: 'Visit with your agent or join a live video walkthrough from anywhere in the world.', img: IMG.i3 },
  { t: 'Move in with confidence', d: 'We negotiate, coordinate the paperwork and hand you the keys on completion day.', img: IMG.h12 },
]
const STEP_MS = 5000

export function Process() {
  const [s, setS] = useState(0)
  const [hover, setHover] = useState(false)
  useEffect(() => {
    if (hover) return
    const t = window.setTimeout(() => setS((v) => (v + 1) % STEPS.length), STEP_MS)
    return () => window.clearTimeout(t)
  }, [s, hover])

  return (
    <section id="process" className="container-x pt-24 lg:pt-32">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <Reveal className="order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] sm:aspect-[5/4] lg:aspect-[4/5]">
            <AnimatePresence initial={false}>
              <motion.img
                key={STEPS[s].img}
                src={img(STEPS[s].img, 1200)}
                alt=""
                initial={{ clipPath: 'inset(100% 0 0 0)', scale: 1.15, zIndex: 1 }}
                animate={{ clipPath: 'inset(0% 0 0 0)', scale: 1, zIndex: 1 }}
                exit={{ zIndex: 0 }}
                transition={{ duration: 1.1, ease }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between rounded-2xl bg-white/85 p-4 backdrop-blur-xl">
              <AnimatePresence mode="wait">
                <motion.p key={s} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="text-sm font-medium">Step {s + 1} of 4 · {STEPS[s].t}</motion.p>
              </AnimatePresence>
              <span className="text-4xl font-medium tracking-tighter tabular-nums">0{s + 1}</span>
            </div>
          </div>
        </Reveal>

        <div className="order-1 flex flex-col lg:order-2">
          <SectionHead title={['How It Works']} sub="Four clear steps from the first conversation to the day you get your keys." />
          <ol className="mt-10 flex flex-col">
            {STEPS.map((st, k) => (
              <li key={st.t}>
                <button onClick={() => setS(k)} className="group w-full border-t border-line py-6 text-left">
                  <div className="flex items-start gap-5">
                    <span className={cx('grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-semibold transition-all duration-500', k === s ? 'bg-ink text-white' : 'bg-mist text-muted group-hover:bg-line')}>{k + 1}</span>
                    <div className="flex-1">
                      <h3 className={cx('text-xl font-medium tracking-tight transition-colors duration-500 sm:text-2xl', k === s ? 'text-ink' : 'text-muted group-hover:text-ink')}>{st.t}</h3>
                      <AnimatePresence initial={false}>
                        {k === s && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }} className="overflow-hidden">
                            <p className="pt-3 text-sm leading-relaxed text-muted">{st.d}</p>
                            <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-line">
                              <motion.div key={`${s}-${hover}`} className="h-full rounded-full bg-ink" initial={{ width: hover ? '100%' : '0%' }} animate={{ width: '100%' }} transition={{ duration: hover ? 0 : STEP_MS / 1000, ease: 'linear' }} />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Cities ───────────────────────── */

export function Cities() {
  const [open, setOpen] = useState(0)
  const { notify } = useStore()
  return (
    <section id="locations" className="container-x pt-24 lg:pt-32">
      <SectionHead title={['Explore Homes in Top Cities']} sub="Local agents, real market knowledge and homes in the neighbourhoods people love." />
      <Reveal delay={0.1}>
        <div className="mt-12 flex h-[520px] flex-col gap-3 md:h-[460px] md:flex-row">
          {CITIES.map((c, k) => {
            const on = k === open
            return (
              <motion.button
                key={c.name}
                initial={false}
                animate={{ flexGrow: on ? 5 : 1 }}
                onMouseEnter={() => setOpen(k)}
                onFocus={() => setOpen(k)}
                onClick={() => notify(`Showing ${c.homes} homes in ${c.name}`)}
                transition={{ duration: 0.8, ease }}
                style={{ flexBasis: 0 }}
                className="group relative min-h-0 min-w-0 overflow-hidden rounded-[26px] text-left"
              >
                <img src={img(c.img, 1000)} alt={c.name} className={cx('absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-out-expo', on ? 'scale-100 grayscale-0' : 'scale-110 grayscale-[60%]')} />
                <span className={cx('absolute inset-0 bg-gradient-to-t transition-opacity duration-700', on ? 'from-black/65 via-black/10 to-transparent' : 'from-black/50 to-black/20')} />
                <span className={cx('absolute whitespace-nowrap font-medium text-white transition-all duration-700 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:-rotate-90', on ? 'opacity-0' : 'left-5 top-1/2 -translate-y-1/2 opacity-100')}>{c.name}</span>
                <AnimatePresence>
                  {on && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.6, ease } }} exit={{ opacity: 0, transition: { duration: 0.15 } }} className="absolute inset-x-5 bottom-5 flex items-end justify-between text-white">
                      <div>
                        <p className="text-3xl font-medium tracking-tight sm:text-4xl">{c.name}</p>
                        <p className="mt-1 text-sm text-white/75">{c.homes} homes available</p>
                      </div>
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" /></span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}

/* ───────────────────────── Agents ───────────────────────── */

export function Agents() {
  const { notify } = useStore()
  return (
    <section id="agents" className="container-x pt-24 lg:pt-32">
      <SectionHead
        title={['Meet Our Expert Agents']}
        sub="Specialists in their neighbourhoods — reachable by phone, chat or video, seven days a week."
        action={<Button variant="outline" arrow onClick={() => scrollToId('contact')}>Become an agent</Button>}
      />
      <div className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
        {AGENTS.map((a, i) => (
          <Reveal key={a.name} delay={i * 0.08} className="w-[78%] shrink-0 snap-start sm:w-auto">
            <article className="group relative overflow-hidden rounded-[26px] bg-mist">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img src={img(a.photo, 700)} alt={a.name} loading="lazy" className="h-full w-full object-cover grayscale-[35%] transition-all duration-1000 ease-out-expo group-hover:scale-105 group-hover:grayscale-0" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold backdrop-blur">{a.sold} homes sold</span>
                <div className="absolute right-3 top-3 flex flex-col gap-2">
                  {[Social.linkedin, Social.instagram, Social.x].map((Icon, k) => (
                    <a key={k} href="#" onClick={(e) => e.preventDefault()} aria-label="Social profile" style={{ transitionDelay: `${k * 60}ms` }} className="grid h-9 w-9 translate-x-12 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-500 ease-out-expo hover:bg-ink hover:text-white group-hover:translate-x-0 group-hover:opacity-100">
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
                <div className="absolute inset-x-3 bottom-3 flex translate-y-[130%] gap-2 transition-transform duration-500 ease-out-expo group-hover:translate-y-0">
                  <button onClick={() => notify(`Calling ${a.name}…`)} className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-white text-[13px] font-medium transition-colors hover:bg-ink hover:text-white"><Phone className="h-3.5 w-3.5" /> Call</button>
                  <a href={`mailto:${a.email}`} className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-ink text-[13px] font-medium text-white transition-colors hover:bg-ink-soft"><Mail className="h-3.5 w-3.5" /> Email</a>
                </div>
              </div>
              <div className="p-5">
                <p className="text-lg font-semibold tracking-tight">{a.name}</p>
                <p className="mt-0.5 text-[13px] text-muted">{a.role}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
