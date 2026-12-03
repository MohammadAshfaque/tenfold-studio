import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { Bath, BedDouble, Bookmark, ChevronDown, CircleHelp, Ruler } from 'lucide-react'
import { Button, InlinePic, Reveal, SplitWords, cx, ease } from '../../components/ui'
import { IMG, img } from './data'
import { useStore } from './store'

const PRESS = ['Habitat Weekly', 'Casa & Form', 'The Estate Review', 'Modern Dwelling', 'Atlas Living', 'Northfield Journal', 'Coastline Mag']

export function Partners() {
  return (
    <section id="partners" className="container-x pt-6">
      <Reveal>
        <div className="flex items-center gap-6 overflow-hidden rounded-[22px] border border-line px-6 py-5">
          <span className="shrink-0 text-xs font-medium text-muted">Featured in</span>
          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
            <div className="flex w-max animate-marquee gap-14 hover:[animation-play-state:paused]">
              {[...PRESS, ...PRESS].map((p, i) => (
                <span key={i} className={cx('whitespace-nowrap text-lg text-muted/80 transition-colors duration-300 hover:text-ink', i % 2 ? 'font-serif italic text-xl' : 'font-semibold tracking-tight')}>
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

const FAQ = [
  { q: 'Can I sell my home with you?', a: 'Yes. We handle valuation, photography, listing and every single viewing — you just approve the offer.' },
  { q: 'How long does buying take?', a: 'Most clients complete within 6–10 weeks of their first viewing, paperwork included.' },
  { q: 'Do you offer virtual tours?', a: 'Every listing comes with a live video walkthrough hosted by the agent who knows it best.' },
  { q: 'Can you help with financing?', a: 'Our partner lenders give you an agreement in principle within 48 hours.' },
  { q: 'Do you list off-market homes?', a: 'Around a third of what we sell never appears online. Ask your agent for the private list.' },
  { q: 'What does it cost to sell?', a: 'A single, fixed success fee — no upfront costs and no surprises at completion.' },
]
const TAGS = ['Verified', 'Honest', 'Trusted', 'Luxury']

export function About() {
  const [more, setMore] = useState(false)
  const [saved, setSaved] = useState(false)
  const { notify } = useStore()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const cardY = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section id="about" className="container-x pt-24 lg:pt-32">
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Reveal className="card p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-start">
            <h2 className="heading text-[36px] sm:text-5xl lg:text-[54px]">
              <SplitWords parts={['Discover and own\nBeautiful ', <InlinePic id={IMG.h13} />, ' Places']} />
            </h2>
            <div className="flex max-w-[260px] flex-wrap gap-2 xl:justify-end">
              {TAGS.map((t, i) => (
                <motion.span key={t} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.08, type: 'spring', stiffness: 300, damping: 20 }}
                  className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-medium transition-transform duration-300 hover:-translate-y-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink" />{t}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-3 rounded-full bg-white p-1.5 pl-2">
            <span className="flex items-center gap-3 text-[13px]">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-mist"><ChevronDown className={cx('h-4 w-4 transition-transform duration-500', more && 'rotate-180')} /></span>
              <span className="hidden sm:inline">Answers to what buyers and sellers ask us most</span>
              <span className="sm:hidden">Common questions</span>
            </span>
            <Button size="sm" arrow onClick={() => setMore((m) => !m)}>{more ? 'Show less' : 'Show more'}</Button>
          </div>

          <motion.div layout className="mt-4 grid gap-3 sm:grid-cols-3">
            <AnimatePresence initial={false}>
              {FAQ.slice(0, more ? 6 : 3).map((f, i) => (
                <motion.article
                  layout
                  key={f.q}
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: i >= 3 ? (i - 3) * 0.07 : 0, duration: 0.6, ease } }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
                  className="group rounded-[22px] bg-white p-5 transition-shadow duration-500 hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.25)]"
                >
                  <CircleHelp className="h-5 w-5 transition-transform duration-500 group-hover:rotate-[20deg]" strokeWidth={1.6} />
                  <h3 className="mt-6 text-lg font-medium leading-snug tracking-tight">{f.q}</h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted">{f.a}</p>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </Reveal>

        <Reveal delay={0.1}>
          <div ref={ref} className="group relative h-full min-h-[460px] overflow-hidden rounded-[28px]" data-cursor="View">
            <motion.img style={{ y }} src={img(IMG.h8, 1000)} alt="Palm-lined white villa" className="absolute inset-[-10%] h-[120%] w-[120%] max-w-none object-cover transition-transform duration-[1500ms] ease-out-expo group-hover:scale-105" />
            <motion.div style={{ y: cardY }} className="absolute inset-x-4 bottom-4 rounded-[22px] bg-white p-5">
              <div className="flex items-start justify-between">
                <h3 className="text-xl font-medium tracking-tight">Sunny Meadows Estate</h3>
                <motion.button whileTap={{ scale: 0.85 }} onClick={() => { setSaved((s) => !s); notify(saved ? 'Removed from saved homes' : 'Saved to your shortlist') }} aria-label="Save" className={cx('grid h-9 w-9 place-items-center rounded-xl border transition-colors duration-300', saved ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink')}>
                  <Bookmark className={cx('h-4 w-4', saved && 'fill-white')} />
                </motion.button>
              </div>
              <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted">
                <span className="flex items-center gap-1.5"><BedDouble className="h-3.5 w-3.5" />4 Beds</span>
                <span className="flex items-center gap-1.5"><Bath className="h-3.5 w-3.5" />2 Bathrooms</span>
                <span className="flex items-center gap-1.5"><Ruler className="h-3.5 w-3.5" />250 m²</span>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <p className="text-2xl font-semibold tracking-tight">$10,000<span className="text-sm font-normal text-muted">/month</span></p>
                <Button size="sm" arrow onClick={() => notify('Opening Sunny Meadows Estate')}>Show more</Button>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
