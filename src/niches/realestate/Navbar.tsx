import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ChevronDown, Globe, LogIn, Menu, X, Building2, Home, Hotel, Trees } from 'lucide-react'
import { Button, cx, ease, ArrowDot } from '../../components/ui'
import { img, IMG } from './data'
import { scrollToId, useStore } from './store'

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'properties', label: 'Properties', mega: true },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About Us' },
  { id: 'journal', label: 'Journal' },
] as const

const MORE = [
  { id: 'map', label: 'Map search' },
  { id: 'calculator', label: 'Mortgage calculator' },
  { id: 'agents', label: 'Our agents' },
  { id: 'contact', label: 'Contact' },
]

export function Logo({ light }: { light?: boolean }) {
  return (
    <a href="#home" onClick={(e) => { e.preventDefault(); scrollToId('home') }} className="group flex items-center gap-2.5" aria-label="Vesta Estates home">
      <span className={cx('grid h-8 w-8 place-items-center rounded-[10px] transition-transform duration-700 ease-out-expo group-hover:rotate-[-12deg]', light ? 'bg-white text-ink' : 'bg-ink text-white')}>
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 7l7 11 7-11" /></svg>
      </span>
      <span className={cx('text-[17px] font-semibold tracking-[0.22em]', light && 'text-white')}>VESTA</span>
    </a>
  )
}

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [ids])
  return active
}

const SPY = ['home', 'about', 'properties', 'map', 'services', 'process', 'locations', 'agents', 'testimonials', 'calculator', 'journal', 'contact']
const SPY_TO_LINK: Record<string, string> = { map: 'properties', process: 'services', locations: 'properties', agents: 'about', testimonials: 'about', calculator: 'services', contact: 'journal' }

export function Navbar() {
  const spy = useScrollSpy(SPY)
  const active = SPY_TO_LINK[spy] ?? spy
  const [hover, setHover] = useState<string | null>(null)
  const [mega, setMega] = useState(false)
  const [more, setMore] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const { set, notify } = useStore()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 12)
    setHidden(y > 400 && y > prev && !mega && !more)
  })

  const go = (id: string) => { setMobile(false); setMega(false); setMore(false); scrollToId(id) }
  const pill = hover ?? active

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.5, ease }}
        className={cx('fixed inset-x-0 top-0 z-50 transition-[background,box-shadow] duration-500', scrolled ? 'bg-white/80 shadow-[0_1px_0_rgba(0,0,0,0.05)] backdrop-blur-xl' : 'bg-transparent')}
      >
        <div className="container-x flex h-[76px] items-center justify-between">
          <Logo />

          <nav className="hidden items-center gap-1 rounded-full border border-line bg-white/70 p-1 backdrop-blur lg:flex" onMouseLeave={() => setHover(null)}>
            {LINKS.map((l) => (
              <div key={l.id} className="relative" onMouseEnter={() => { setHover(l.id); setMega('mega' in l); setMore(false) }} onMouseLeave={() => 'mega' in l && setMega(false)}>
                <button onClick={() => go(l.id)} className={cx('relative z-0 flex h-9 items-center gap-1 rounded-full px-4 text-[13px] font-medium transition-colors duration-300', pill === l.id ? 'text-white' : 'text-ink-soft')}>
                  {pill === l.id && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  {l.label}
                  {'mega' in l && <ChevronDown className={cx('h-3.5 w-3.5 transition-transform duration-300', mega && 'rotate-180')} />}
                </button>
                {'mega' in l && (
                  <AnimatePresence>
                    {mega && <MegaMenu onPick={(t) => { set('types', [t]); go('properties') }} />}
                  </AnimatePresence>
                )}
              </div>
            ))}
            <div className="relative" onMouseEnter={() => { setMore(true); setHover(null) }} onMouseLeave={() => setMore(false)}>
              <button aria-label="More pages" className="grid h-9 w-9 place-items-center rounded-full bg-mist transition-colors hover:bg-line">
                <ChevronDown className={cx('h-4 w-4 transition-transform duration-300', more && 'rotate-180')} />
              </button>
              <AnimatePresence>
                {more && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.98 }} transition={{ duration: 0.3, ease }}
                    className="absolute right-0 top-full w-56 pt-3"
                  >
                    <div className="rounded-2xl border border-line bg-white p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.25)]">
                      {MORE.map((m, i) => (
                        <motion.button key={m.id} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }} onClick={() => go(m.id)} className="group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13px] font-medium transition-colors hover:bg-mist">
                          {m.label}
                          <span className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">→</span>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => notify('Language switcher — EN · ES · AR · FR')} aria-label="Change language" className="hidden h-10 w-10 place-items-center rounded-full border border-line bg-white transition-all duration-500 hover:rotate-180 hover:border-ink sm:grid">
              <Globe className="h-4 w-4" />
            </button>
            <span className="hidden sm:block">
              <Button size="sm" className="!h-10" onClick={() => notify('Sign-in flow lives here in the full build')}>
                <span className="flex items-center gap-2">Sign In <LogIn className="h-3.5 w-3.5" /></span>
              </Button>
            </span>
            <button onClick={() => setMobile(true)} aria-label="Open menu" className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white lg:hidden">
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 95% 4%)' }} animate={{ clipPath: 'circle(150% at 95% 4%)' }} exit={{ clipPath: 'circle(0% at 95% 4%)' }} transition={{ duration: 0.7, ease }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink p-6 text-white"
          >
            <div className="flex items-center justify-between">
              <Logo light />
              <button onClick={() => setMobile(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full bg-white/10"><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-14 flex flex-col gap-2">
              {[...LINKS, ...MORE].map((l, i) => (
                <motion.button key={l.id + l.label} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.05, ease, duration: 0.6 }} onClick={() => go(l.id)} className="flex items-center justify-between border-b border-white/10 py-3 text-left text-3xl font-medium tracking-tight">
                  {l.label}
                  <span className="text-sm text-white/40">0{i + 1}</span>
                </motion.button>
              ))}
            </div>
            <Button variant="accent" arrow className="mt-auto" onClick={() => go('contact')}>Book a viewing</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

const MEGA = [
  { t: 'Villa', icon: Trees, d: 'Private pools, gardens and views', n: 48 },
  { t: 'House', icon: Home, d: 'Family homes in calm streets', n: 126 },
  { t: 'Apartment', icon: Building2, d: 'Lofts and city penthouses', n: 92 },
  { t: 'Residential', icon: Hotel, d: 'New-build communities', n: 37 },
] as const

function MegaMenu({ onPick }: { onPick: (t: (typeof MEGA)[number]['t']) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }} transition={{ duration: 0.35, ease }}
      className="absolute left-1/2 top-full w-[620px] -translate-x-1/2 pt-3"
    >
      <div className="grid grid-cols-[1fr_210px] gap-2 rounded-3xl border border-line bg-white p-2 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.3)]">
        <div className="grid grid-cols-2 gap-1">
          {MEGA.map((m, i) => (
            <motion.button key={m.t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.04, ease }} onClick={() => onPick(m.t)} className="group flex flex-col items-start gap-3 rounded-2xl p-4 text-left transition-colors hover:bg-mist">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-mist transition-colors duration-300 group-hover:bg-ink group-hover:text-white"><m.icon className="h-4 w-4" /></span>
              <span>
                <span className="flex items-center gap-2 text-sm font-semibold">{m.t}s <span className="rounded-full bg-mist px-2 py-0.5 text-[10px] font-medium text-muted group-hover:bg-white">{m.n}</span></span>
                <span className="mt-1 block text-xs text-muted">{m.d}</span>
              </span>
            </motion.button>
          ))}
        </div>
        <button onClick={() => onPick('Villa')} className="group relative overflow-hidden rounded-2xl text-left">
          <img src={img(IMG.h8, 500)} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-110" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <span className="absolute inset-x-3 bottom-3 flex items-end justify-between text-white">
            <span><span className="block text-[10px] uppercase tracking-[0.16em] text-white/70">New this week</span><span className="text-sm font-semibold">Off-market villas</span></span>
            <ArrowDot size="sm" />
          </span>
        </button>
      </div>
    </motion.div>
  )
}
