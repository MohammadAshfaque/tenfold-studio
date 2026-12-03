import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Minus, Plus, LocateFixed, MapPin } from 'lucide-react'
import { Button, Reveal, SplitWords, cx, ease } from '../../components/ui'
import { PROPERTIES, fmtPrice, img } from './data'
import { scrollToId, useStore } from './store'

// pin positions in % of the map canvas
const PINS: [number, number][] = [
  [24, 30], [62, 22], [44, 46], [78, 40], [30, 66], [56, 70], [86, 72], [14, 50], [68, 52],
]

export function MapSection() {
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState(1)
  const box = useRef<HTMLDivElement>(null)
  const { setFeaturedId } = useStore()
  const list = PROPERTIES.slice(0, PINS.length)
  const p = list[active]

  return (
    <section id="map" className="container-x pt-24 lg:pt-32">
      <Reveal>
        <div className="card grid gap-6 p-3 lg:grid-cols-[1.25fr_1fr] lg:p-4">
          <div ref={box} className="relative h-[380px] overflow-hidden rounded-[22px] bg-[#eceee8] sm:h-[460px]" data-cursor="Drag">
            <motion.div
              drag
              dragConstraints={box}
              dragElastic={0.08}
              animate={{ scale: zoom }}
              transition={{ duration: 0.6, ease }}
              className="absolute -inset-[15%] cursor-grab active:cursor-grabbing"
            >
              <MapArt />
              {PINS.map(([x, y], k) => (
                <button
                  key={k}
                  onClick={() => setActive(k)}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                  aria-label={`Show ${list[k].name}`}
                >
                  {k === active ? (
                    <motion.span layoutId="map-active" className="relative flex items-center" transition={{ type: 'spring', stiffness: 300, damping: 28 }}>
                      <span className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/40 bg-ink/5" />
                      <span className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 animate-ping-slow rounded-full bg-ink/30" />
                      <span className="relative rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg">{fmtPrice(list[k].price)}</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + k * 0.06, type: 'spring', stiffness: 400, damping: 18 }}
                      className="grid h-7 w-7 place-items-center rounded-full bg-white text-[11px] font-semibold shadow-md ring-1 ring-black/5 transition-transform duration-300 hover:scale-125"
                    >
                      {k + 1}
                    </motion.span>
                  )}
                </button>
              ))}
            </motion.div>

            <div className="absolute right-3 top-3 flex flex-col overflow-hidden rounded-full bg-white shadow-md">
              <button aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(z + 0.25, 1.75))} className="grid h-9 w-9 place-items-center transition-colors hover:bg-mist"><Plus className="h-4 w-4" /></button>
              <span className="mx-2 h-px bg-line" />
              <button aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(z - 0.25, 0.75))} className="grid h-9 w-9 place-items-center transition-colors hover:bg-mist"><Minus className="h-4 w-4" /></button>
            </div>
            <button onClick={() => setZoom(1)} className="absolute bottom-3 right-3 flex h-9 items-center gap-2 rounded-full bg-white px-3.5 text-xs font-medium shadow-md transition-transform hover:scale-105"><LocateFixed className="h-3.5 w-3.5" /> Recenter</button>
          </div>

          <div className="flex flex-col justify-center p-3 lg:p-6">
            <h2 className="heading text-[34px] sm:text-[44px]">
              <SplitWords parts={['Search the Map,\nFind Your Street']} />
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Tap any pin to preview a home. Every listing comes with neighbourhood insights, schools and commute times.
            </p>

            <div className="relative mt-8 min-h-[104px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }} transition={{ duration: 0.4, ease }}
                  className="flex items-center gap-4 rounded-[22px] bg-white p-3"
                >
                  <img src={img(p.cover, 300)} alt="" className="h-16 w-20 shrink-0 rounded-2xl object-cover sm:h-20 sm:w-24" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold tracking-tight">{p.name}</p>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted"><MapPin className="h-3 w-3 shrink-0" />{p.city} · {p.beds} beds · {p.area} m²</p>
                    <p className="mt-1.5 text-lg font-semibold tracking-tight">{fmtPrice(p.price)}</p>
                  </div>
                  <button onClick={() => { setFeaturedId(p.id); scrollToId('properties') }} className="h-9 shrink-0 rounded-full border border-line px-3 text-xs font-medium sm:px-4 transition-colors hover:border-ink">Details</button>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 flex gap-1.5">
              {list.map((_, k) => (
                <button key={k} onClick={() => setActive(k)} aria-label={`Pin ${k + 1}`} className={cx('h-1.5 rounded-full transition-all duration-500', k === active ? 'w-8 bg-ink' : 'w-1.5 bg-ink/20 hover:bg-ink/50')} />
              ))}
            </div>

            <Button arrow className="mt-8 w-fit" onClick={() => scrollToId('contact')}>Send a request</Button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function MapArt() {
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full select-none" aria-hidden>
      <rect width="800" height="600" fill="#eceee8" />
      <path d="M-20 470 C 140 420, 260 520, 420 480 S 700 380, 820 430 L 820 620 L -20 620 Z" fill="#d6e6ee" />
      <rect x="90" y="90" width="150" height="110" rx="14" fill="#dde9d2" />
      <rect x="520" y="300" width="120" height="90" rx="14" fill="#dde9d2" />
      <circle cx="370" cy="200" r="46" fill="#dde9d2" />
      <g stroke="#ffffff" strokeLinecap="round" fill="none">
        <path d="M0 250 H800" strokeWidth="16" />
        <path d="M300 0 V600" strokeWidth="16" />
        <path d="M0 120 C 200 140, 500 60, 800 90" strokeWidth="10" />
        <path d="M560 0 C 540 200, 620 400, 600 600" strokeWidth="10" />
        <path d="M0 380 H800" strokeWidth="8" />
        <path d="M150 0 V600" strokeWidth="6" />
        <path d="M440 0 V600" strokeWidth="6" />
        <path d="M700 0 V600" strokeWidth="6" />
        <path d="M0 320 H800" strokeWidth="5" />
        <path d="M0 190 H800" strokeWidth="5" />
      </g>
      <g fill="#9a9a94" fontSize="11" fontFamily="Plus Jakarta Sans" letterSpacing="2">
        <text x="110" y="150">CENTRAL PARK</text>
        <text x="320" y="244">WEST END</text>
        <text x="470" y="510">RIVERSIDE</text>
        <text x="570" y="372">HARBOR AVE</text>
        <text x="20" y="374">MAIN ST</text>
      </g>
    </svg>
  )
}
