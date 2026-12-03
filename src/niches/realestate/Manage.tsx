import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, CircleDollarSign, Wrench, Users, ShieldCheck, Clock3 } from 'lucide-react'
import { Button, Reveal, SectionHead, Tween, cx, ease } from '../../components/ui'
import { scrollToId } from './store'

const PORTFOLIO = [
  { name: 'Harbor Lofts', units: 24, occ: 96, rent: 84210, bars: [62, 70, 68, 75, 82, 88], tickets: [['Leaking tap · Unit 4B', 'Fixed'], ['HVAC filter · Unit 12', 'Scheduled'], ['Key fob · Unit 7A', 'Fixed']] },
  { name: 'Cedar Row Homes', units: 8, occ: 100, rent: 31600, bars: [80, 82, 85, 84, 90, 94], tickets: [['Gutter clean · No. 3', 'Scheduled'], ['Smoke alarm · No. 6', 'Fixed']] },
  { name: 'Palm Court Villas', units: 12, occ: 92, rent: 57480, bars: [55, 60, 72, 70, 78, 81], tickets: [['Pool pump · Villa 2', 'In progress'], ['Gate code · Villa 9', 'Fixed'], ['AC service · Villa 5', 'Scheduled']] },
]
const MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US')

const PERKS = [
  { i: Users, t: 'Tenant placement', d: 'Screening, referencing and contracts in 14 days on average.' },
  { i: CircleDollarSign, t: 'Rent on the 1st', d: 'Guaranteed rent option, paid to you whatever happens.' },
  { i: Wrench, t: '24/7 maintenance', d: 'Vetted local trades, photos on every job, no markups.' },
  { i: ShieldCheck, t: 'Compliance handled', d: 'Inspections, certificates and deposit protection on autopilot.' },
]

export function Manage() {
  const [p, setP] = useState(0)
  const d = PORTFOLIO[p]
  const R = 52
  const C = 2 * Math.PI * R

  return (
    <section id="manage" className="container-x pt-24 lg:pt-32">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <SectionHead title={['Own a rental?\n', <span className="font-serif font-normal italic">We’ll run it.</span>]} sub="Full-service property management with an owner portal that shows exactly what your homes are earning — updated daily." />
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {PERKS.map((x, i) => (
              <Reveal key={x.t} delay={i * 0.06}>
                <div className="group h-full rounded-[22px] border border-line p-5 transition-colors duration-500 hover:border-ink">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-mist transition-all duration-500 group-hover:bg-ink group-hover:text-canvas"><x.i className="h-4 w-4" /></span>
                  <p className="mt-4 font-semibold tracking-tight">{x.t}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}><Button arrow className="mt-8" onClick={() => scrollToId('contact')}>Get a free rental appraisal</Button></Reveal>
        </div>

        {/* Owner portal mock */}
        <Reveal delay={0.1}>
          <div className="rounded-[32px] bg-ink p-3 text-canvas shadow-[0_40px_80px_-40px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between px-4 py-3">
              <p className="text-sm font-semibold">Owner portal</p>
              <span className="flex items-center gap-1.5 text-[11px] text-canvas/60"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Live · synced 2 min ago</span>
            </div>
            <div className="flex gap-1 overflow-x-auto rounded-2xl bg-canvas/5 p-1 no-scrollbar">
              {PORTFOLIO.map((x, k) => (
                <button key={x.name} onClick={() => setP(k)} className={cx('relative z-0 h-9 shrink-0 rounded-xl px-4 text-[13px] font-medium transition-colors', p === k ? 'text-ink' : 'text-canvas/60 hover:text-canvas')}>
                  {p === k && <motion.span layoutId="pm-tab" className="absolute inset-0 -z-10 rounded-xl bg-canvas" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  {x.name}
                </button>
              ))}
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-[180px_1fr]">
              <div className="flex flex-col items-center justify-center rounded-2xl bg-canvas/5 p-5">
                <svg viewBox="0 0 120 120" className="h-32 w-32 -rotate-90">
                  <circle cx="60" cy="60" r={R} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="10" />
                  <motion.circle cx="60" cy="60" r={R} fill="none" stroke="var(--color-accent)" strokeWidth="10" strokeLinecap="round" strokeDasharray={C}
                    initial={{ strokeDashoffset: C }} whileInView={{ strokeDashoffset: C * (1 - d.occ / 100) }} animate={{ strokeDashoffset: C * (1 - d.occ / 100) }} transition={{ duration: 1, ease }} />
                </svg>
                <p className="-mt-[86px] mb-[54px] text-2xl font-semibold"><Tween value={d.occ} format={(n) => `${Math.round(n)}%`} /></p>
                <p className="text-xs text-canvas/60">Occupancy · {d.units} units</p>
              </div>
              <div className="rounded-2xl bg-canvas/5 p-5">
                <p className="text-xs text-canvas/60">Rent collected this month</p>
                <p className="mt-1 text-3xl font-semibold tracking-tight"><Tween value={d.rent} format={usd} /></p>
                <div className="mt-5 flex h-28 items-end gap-2">
                  {d.bars.map((b, k) => (
                    <div key={k} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                      <motion.div className={cx('w-full rounded-lg', k === d.bars.length - 1 ? 'bg-accent' : 'bg-canvas/20')} initial={{ height: 0 }} whileInView={{ height: `${b}%` }} animate={{ height: `${b}%` }} transition={{ duration: 0.8, delay: k * 0.05, ease }} />
                      <span className="text-[10px] text-canvas/50">{MONTHS[k]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-3 rounded-2xl bg-canvas/5 p-5">
              <div className="flex items-center justify-between"><p className="text-xs text-canvas/60">Maintenance</p><p className="flex items-center gap-1 text-xs text-canvas/60"><Clock3 className="h-3 w-3" /> avg. fix 26h</p></div>
              <ul className="mt-3 flex flex-col">
                <AnimatePresence mode="popLayout" initial={false}>
                  {d.tickets.map(([t, s], k) => (
                    <motion.li key={d.name + t} layout initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0, transition: { delay: k * 0.06 } }} exit={{ opacity: 0, x: 12 }} className="flex items-center justify-between border-t border-canvas/10 py-2.5 text-[13px] first:border-0">
                      {t}
                      <span className={cx('flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium', s === 'Fixed' ? 'bg-emerald-400/15 text-emerald-300' : s === 'Scheduled' ? 'bg-accent/15 text-accent' : 'bg-sky-400/15 text-sky-300')}>
                        {s === 'Fixed' && <Check className="h-3 w-3" />}{s}
                      </span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
