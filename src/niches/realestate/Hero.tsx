import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, CalendarClock, Star } from 'lucide-react'
import { Button, CountUp, SplitWords, ease } from '../../components/ui'
import { HERO_SLIDES, IMG, img } from './data'
import { scrollToId } from './store'
import { notify } from '../../lib/toast'
import { SearchPanel } from './SearchPanel'

export const INTRO = 1.25 // seconds — hero choreography starts as the demo curtain lifts
const SLIDE_MS = 6500

export function Hero() {
  const [i, setI] = useState(0)
  const [rsvp, setRsvp] = useState(false)
  const slide = HERO_SLIDES[i]
  const step = (d: number) => setI((v) => (v + d + HERO_SLIDES.length) % HERO_SLIDES.length)

  useEffect(() => {
    const t = window.setTimeout(() => step(1), SLIDE_MS)
    return () => window.clearTimeout(t)
  }, [i])

  return (
    <section id="home" className="pt-[96px]">
      <div className="container-x grid gap-8 pb-10 pt-6 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:pb-12 lg:pt-10">
        <h1 className="display text-[44px] sm:text-[68px] xl:text-[84px]">
          <SplitWords inView={false} delay={INTRO} parts={[
            'Find the home\n',
            <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.02em]">that finds</span>,
            ' you.',
          ]} />
        </h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: INTRO + 0.4, duration: 0.8, ease }} className="flex flex-col gap-6 lg:pb-3">
          <p className="max-w-[400px] text-[15px] leading-relaxed text-muted">
            Buy, rent or hand us the keys. Vesta pairs hand-picked homes with full-service property management for owners who’d rather not take the 2am call.
          </p>
          <div className="flex items-center gap-8">
            <div><p className="text-3xl font-semibold tracking-tight"><CountUp to={1240} suffix="+" /></p><p className="text-xs text-muted">Homes sold & leased</p></div>
            <div className="h-10 w-px bg-line" />
            <div><p className="flex items-center gap-1 text-3xl font-semibold tracking-tight"><CountUp to={4.9} decimals={1} /><Star className="h-5 w-5 fill-accent text-accent" /></p><p className="text-xs text-muted">From 3,800 reviews</p></div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button arrow onClick={() => scrollToId('properties')}>Browse homes</Button>
            <Button variant="outline" onClick={() => scrollToId('manage')}>Manage my rental</Button>
          </div>
        </motion.div>
      </div>

      <div className="container-x">
        <motion.div
          initial={{ clipPath: 'inset(18% 6% 0% 6% round 40px)' }} animate={{ clipPath: 'inset(0% 0% 0% 0% round 36px)' }} transition={{ delay: INTRO - 0.1, duration: 1.4, ease }}
          className="relative h-[540px] overflow-hidden rounded-[28px] bg-mist sm:h-[560px] sm:rounded-[36px]"
        >
          <AnimatePresence initial={false}>
            <motion.div key={slide.src} className="absolute inset-0" initial={{ opacity: 0, zIndex: 1 }} animate={{ opacity: 1, zIndex: 1 }} exit={{ opacity: 0, zIndex: 0 }} transition={{ duration: 1.2 }}>
              <motion.img src={img(slide.src, 2000)} alt={slide.name} initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: SLIDE_MS / 1000 + 1.5, ease: 'linear' }} className="h-full w-full object-cover" />
            </motion.div>
          </AnimatePresence>
          <span className="absolute inset-0 z-[2] bg-gradient-to-t from-black/55 via-black/5 to-black/10" />

          {/* caption + controls */}
          <div className="absolute inset-x-5 bottom-[158px] z-[3] flex items-end justify-between gap-4 text-white sm:inset-x-8 sm:bottom-40 lg:bottom-32">
            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div key={slide.name} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} transition={{ duration: 0.5, ease }}>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/75">{String(i + 1).padStart(2, '0')} — {slide.place}</p>
                  <p className="mt-2 font-serif text-[32px] italic leading-none sm:text-5xl">{slide.name}</p>
                  <p className="mt-1 text-sm text-white/80">Guide price {slide.price}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <div className="hidden h-[2px] w-28 overflow-hidden rounded-full bg-white/30 sm:block">
                <motion.span key={i} className="block h-full bg-white" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }} />
              </div>
              <button onClick={() => step(-1)} aria-label="Previous home" className="grid h-11 w-11 place-items-center rounded-full border border-white/40 backdrop-blur transition-colors hover:bg-white hover:text-ink"><ArrowLeft className="h-4 w-4" /></button>
              <button onClick={() => step(1)} aria-label="Next home" className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink transition-transform hover:scale-105"><ArrowRight className="h-4 w-4" /></button>
            </div>
          </div>

          {/* open house chip */}
          <motion.button
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: INTRO + 1, duration: 0.7, ease }}
            onClick={() => { setRsvp((r) => !r); notify(rsvp ? 'RSVP cancelled' : 'You’re on the open-house list') }}
            className="absolute left-4 right-4 top-4 z-[3] flex items-center gap-3 rounded-2xl sm:left-auto sm:right-5 sm:top-5 bg-white/90 py-2 pl-2 pr-4 text-left backdrop-blur-xl transition-transform hover:scale-[1.02]"
          >
            <img src={img(IMG.p1, 100)} alt="" className="h-10 w-10 rounded-xl object-cover" />
            <span>
              <span className="flex items-center gap-1.5 text-[11px] text-muted"><CalendarClock className="h-3 w-3" /> Open house · Sat 11–2</span>
              <span className="block text-[13px] font-semibold">{rsvp ? '✓ You’re going' : 'RSVP with Maya'}</span>
            </span>
          </motion.button>

          {/* search docked into the image */}
          <div className="absolute inset-x-3 bottom-3 z-[4] sm:inset-x-4 sm:bottom-4">
            <SearchPanel />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
