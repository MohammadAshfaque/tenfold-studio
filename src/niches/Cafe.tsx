import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Clock, Coffee, Croissant, Dog, Heart, Leaf, MapPin, Minus, Plus, ShoppingBag, Star, Wheat, Wifi, X } from 'lucide-react'
import { Button, ChipRow, Reveal, Segmented, Social, SplitWords, Tween, cx, ease, useNarrow } from '../components/ui'
import { FAQ, Footer, Marquee, NicheNav, Shell, scrollToId } from '../kit/Kit'
import { img } from '../lib/img'
import { notify } from '../lib/toast'

const D = 1.2
const money = (n: number) => `$${n.toFixed(2)}`

/* ───────────────────────── Cart ───────────────────────── */

type Line = { key: string; name: string; note?: string; price: number; pic: string; qty: number }
type Cart = { lines: Line[]; count: number; total: number; open: boolean; setOpen: (v: boolean) => void; add: (l: Omit<Line, 'qty'>, qty?: number) => void; bump: (key: string, d: number) => void }
const CartCtx = createContext<Cart | null>(null)
const useCart = () => useContext(CartCtx)!

function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([])
  const [open, setOpen] = useState(false)
  const value = useMemo<Cart>(() => ({
    lines, open, setOpen,
    count: lines.reduce((s, l) => s + l.qty, 0),
    total: lines.reduce((s, l) => s + l.qty * l.price, 0),
    add: (l, qty = 1) => {
      setLines((ls) => ls.some((x) => x.key === l.key) ? ls.map((x) => x.key === l.key ? { ...x, qty: x.qty + qty } : x) : [...ls, { ...l, qty }])
      notify(`${qty} × ${l.name} added to your order`)
    },
    bump: (key, d) => setLines((ls) => ls.map((x) => x.key === key ? { ...x, qty: x.qty + d } : x).filter((x) => x.qty > 0)),
  }), [lines, open])
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

function CartButton({ className }: { className?: string }) {
  const { count, setOpen } = useCart()
  return (
    <button onClick={() => setOpen(true)} className={cx('relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-ink px-4 text-[13px] font-semibold text-canvas transition-transform active:scale-95', className)}>
      <ShoppingBag className="h-4 w-4" /> Order
      <motion.span key={count} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 18 }}
        className="grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-ink tabular-nums">{count}</motion.span>
    </button>
  )
}

function CartDrawer() {
  const { lines, total, open, setOpen, bump } = useCart()
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-[70] bg-ink/40 backdrop-blur-sm" />
          <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.55, ease }}
            className="fixed inset-y-0 right-0 z-[71] flex w-full max-w-md flex-col bg-canvas text-ink shadow-2xl">
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <p className="font-display text-3xl font-extrabold uppercase">Your order</p>
              <button onClick={() => setOpen(false)} aria-label="Close order" className="grid h-10 w-10 place-items-center rounded-full bg-mist"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4" data-lenis-prevent>
              {lines.length === 0 ? (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <Coffee className="mx-auto h-10 w-10 text-muted" />
                    <p className="mt-4 font-semibold">Nothing here yet</p>
                    <p className="mt-1 text-sm text-muted">Add a coffee or a bake and pick it up in 10 minutes.</p>
                  </div>
                </div>
              ) : (
                <ul className="flex flex-col gap-4">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li key={l.key} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="flex items-center gap-4">
                        <img src={img(l.pic, 160)} alt="" className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold">{l.name}</p>
                          {l.note && <p className="truncate text-xs text-muted">{l.note}</p>}
                          <p className="mt-1 text-sm font-semibold tabular-nums">{money(l.price * l.qty)}</p>
                        </div>
                        <Stepper value={l.qty} onChange={(v) => bump(l.key, v - l.qty)} min={0} small />
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>
            <div className="border-t border-line px-6 pb-8 pt-5">
              <div className="flex items-center justify-between text-sm"><span className="text-muted">Pick-up · 14 Larder Row</span><span className="font-semibold">~10 min</span></div>
              <div className="mt-2 flex items-end justify-between"><span className="font-semibold">Total</span><span className="font-display text-4xl font-extrabold"><Tween value={total} format={money} /></span></div>
              <Button variant="dark" className="mt-5 w-full" disabled={!lines.length}
                onClick={() => { notify('Demo only: your order would go straight to the counter'); setOpen(false) }}>Place pick-up order</Button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

function Stepper({ value, onChange, min = 1, max = 12, small, tone = 'light' }: { value: number; onChange: (v: number) => void; min?: number; max?: number; small?: boolean; tone?: 'light' | 'dark' }) {
  const b = cx('grid place-items-center rounded-full transition-colors disabled:opacity-30', small ? 'h-8 w-8' : 'h-11 w-11', tone === 'light' ? 'bg-canvas hover:bg-sand' : 'bg-on-pri/10 hover:bg-on-pri/20')
  return (
    <div className={cx('inline-flex shrink-0 items-center gap-1 rounded-full p-1', tone === 'light' ? 'bg-mist' : 'bg-on-pri/5 ring-1 ring-on-pri/15')}>
      <button aria-label="Fewer" className={b} disabled={value <= min} onClick={() => onChange(value - 1)}><Minus className="h-3.5 w-3.5" /></button>
      <span className={cx('text-center font-semibold tabular-nums', small ? 'w-6 text-sm' : 'w-9 text-base')}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={value} initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 12, opacity: 0 }} className="inline-block">{value}</motion.span>
        </AnimatePresence>
      </span>
      <button aria-label="More" className={b} disabled={value >= max} onClick={() => onChange(value + 1)}><Plus className="h-3.5 w-3.5" /></button>
    </div>
  )
}

/* ───────────────────────── Page ───────────────────────── */

function Logo({ big }: { big?: boolean }) {
  return (
    <span className={cx('font-display font-black uppercase leading-none tracking-tight', big ? 'text-[19vw] lg:text-[250px]' : 'text-[26px]')}>
      Ember<span className={cx('font-script mx-[0.06em]', big ? 'text-accent' : 'text-ember')}>&amp;</span>Oat
    </span>
  )
}

export default function Cafe() {
  return (
    <Shell slug="cafe">
      <CartProvider>
        <NicheNav id="cafe" logo={<Logo />}
          links={[{ id: 'order', label: 'Order' }, { id: 'menu', label: 'Menu' }, { id: 'process', label: 'Our coffee' }, { id: 'visit', label: 'Visit' }]}
          cta={<CartButton />}
          topbar={<><span>Fresh bakes out of the oven at 7am, 11am and 2pm</span><span className="hidden sm:inline">Free oat milk swap, always</span></>} />
        <Hero />
        <Band />
        <Signature />
        <Manifesto />
        <Menu />
        <Process />
        <Visit />
        <Reviews />
        <section id="faq" className="container-x grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="font-display text-[56px] font-black uppercase leading-[0.85] sm:text-7xl">Good to <span className="font-script text-ember">know</span></h2>
          <FAQ tone="line" items={[
            { q: 'Can I order ahead and skip the queue?', a: 'Yes. Order on this page and your drinks are ready at the pick-up shelf in about 10 minutes.' },
            { q: 'Do you have gluten-free or vegan options?', a: 'Every day: a gluten-free banana loaf, a vegan cookie and oat, almond or soy milk at no extra charge.' },
            { q: 'Are dogs welcome?', a: 'Very. Water bowls by the door and a dog biscuit jar on the counter.' },
            { q: 'Do you take bookings for groups?', a: 'Tables for up to 8 can be booked online. For bigger groups or private hire, call the café.' },
          ]} />
        </section>
        <Closing />
        <CartDrawer />
        <FloatingCart />
      </CartProvider>
    </Shell>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

function SpinBadge({ text, className, children }: { text: string; className?: string; children?: ReactNode }) {
  return (
    <div className={cx('relative grid place-items-center rounded-full', className)}>
      <motion.svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" animate={{ rotate: 360 }} transition={{ duration: 16, ease: 'linear', repeat: Infinity }}>
        <defs><path id={`c-${text.length}`} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
        <text className="fill-current text-[10.5px] font-bold uppercase tracking-[0.22em]"><textPath href={`#c-${text.length}`}>{text}</textPath></text>
      </motion.svg>
      {children}
    </div>
  )
}

function Hero() {
  const { add } = useCart()
  const rise = (i: number) => ({ initial: { y: '105%' }, animate: { y: 0 }, transition: { delay: D + i * 0.1, duration: 1, ease } })
  return (
    <section id="top" className="container-x pt-24 sm:pt-28">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D - 0.2, duration: 1, ease }}
        className="relative overflow-hidden rounded-[28px] bg-pri p-4 text-on-pri sm:rounded-[40px] sm:p-6 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="flex flex-col px-2 pb-2 pt-4 sm:px-4 lg:py-6">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D }} className="inline-flex w-fit items-center gap-2 rounded-full border border-on-pri/20 px-3.5 py-1.5 text-xs font-medium">
              <Wheat className="h-3.5 w-3.5 text-accent" /> Bakery & coffee house · since 2019
            </motion.span>
            <h1 className="mt-6 font-display text-[68px] font-black uppercase leading-[0.84] tracking-tight sm:text-[112px] lg:text-[100px] xl:text-[124px]">
              <span className="block overflow-hidden"><motion.span {...rise(0)} className="block">Slow</motion.span></span>
              <span className="block overflow-hidden"><motion.span {...rise(1)} className="block">mornings</motion.span></span>
              <span className="block overflow-hidden pb-[0.12em]">
                <motion.span {...rise(2)} className="flex items-baseline gap-[0.12em]">
                  <span className="font-script text-[0.62em] text-accent">start</span> here
                </motion.span>
              </span>
            </h1>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.5 }} className="mt-6 max-w-md text-[15px] leading-relaxed text-on-pri/75 sm:text-base">
              Small-batch sourdough, coffee roasted three streets away and pancakes worth getting up for. Order ahead or stay a while.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.6 }} className="mt-8 flex flex-wrap items-center gap-3">
              <Button variant="accent" arrow onClick={() => scrollToId('order')}>Order ahead</Button>
              <button onClick={() => scrollToId('visit')} className="h-12 shrink-0 rounded-full border border-on-pri/25 px-6 text-sm font-medium transition-colors hover:bg-on-pri hover:text-pri">Book a table</button>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D + 0.8 }} className="mt-auto flex items-center gap-4 pt-10">
              <div className="flex -space-x-2">
                {['1494790108377-be9c29b29330', '1500648767791-00dcc994a43e', '1438761681033-6461ffad8d80'].map((id) => <img key={id} src={img(id, 80)} alt="" className="h-9 w-9 rounded-full object-cover ring-2 ring-pri" />)}
              </div>
              <div className="text-sm"><span className="flex items-center gap-1 font-semibold"><Star className="h-3.5 w-3.5 fill-accent text-accent" /> 4.9 from 2,300 reviews</span><span className="text-on-pri/65">“Best flat white in the neighbourhood”</span></div>
            </motion.div>
          </div>

          <div className="relative">
            <motion.div initial={{ clipPath: 'inset(100% 0 0 0 round 24px)' }} animate={{ clipPath: 'inset(0% 0 0 0 round 24px)' }} transition={{ delay: D + 0.1, duration: 1.3, ease }}
              className="relative h-[440px] overflow-hidden rounded-[24px] sm:h-[560px] lg:h-full lg:min-h-[640px]">
              <motion.img initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ delay: D + 0.1, duration: 2, ease }} src={img('1567620905732-2d1ec7ab7445', 1200)} alt="Maple syrup poured over a pancake stack" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            </motion.div>
            <motion.div initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: D + 0.9, type: 'spring', stiffness: 160, damping: 14 }}
              className="absolute right-4 top-4 sm:right-6 sm:top-6">
              <SpinBadge text="Fresh today · baked at 6am · " className="h-28 w-28 bg-accent text-ink sm:h-32 sm:w-32">
                <Croissant className="h-8 w-8" />
              </SpinBadge>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 1, duration: 0.8, ease }}
              className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-[20px] bg-canvas p-3 text-ink shadow-xl sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[340px]">
              <img src={img('1528207776546-365bb710ee93', 200)} alt="" className="h-14 w-14 shrink-0 rounded-2xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Today’s special</p>
                <p className="truncate font-semibold">Blueberry pancake stack</p>
                <p className="text-sm font-semibold tabular-nums">$12.50</p>
              </div>
              <button aria-label="Add pancake stack to order" onClick={() => add({ key: 'pancakes', name: 'Blueberry pancake stack', price: 12.5, pic: '1528207776546-365bb710ee93' })}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-canvas transition-transform hover:rotate-90"><Plus className="h-5 w-5" /></button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function Band() {
  const items = ['Sourdough', 'Single origin', 'Oat flat white', 'Butter croissants', 'Maple pancakes', 'Cold brew']
  return (
    <div className="overflow-hidden py-10 sm:py-14">
      <div className="-mx-4 -rotate-2 bg-accent py-4 text-ink">
        <Marquee items={items.map((t) => <span key={t} className="font-display text-3xl font-extrabold uppercase sm:text-4xl">{t}</span>)} sep={<span className="font-script text-3xl">✺</span>} />
      </div>
    </div>
  )
}

/* ───────────────────────── Signature order card ───────────────────────── */

const DRINKS = [
  { key: 'flat', name: 'Oat Flat White', short: 'Flat white', base: 4.2, pic: '1572442388796-11668a67e53d', blurb: 'Double ristretto of our Ember house blend with silky steamed milk. Notes of cocoa, toffee and red apple.' },
  { key: 'iced', name: 'Iced Maple Latte', short: 'Iced latte', base: 4.9, pic: '1461023058943-07fcbe16d735', blurb: 'Espresso over ice with our own maple and sea-salt syrup. Sweet, cold and gone too fast.' },
  { key: 'capp', name: 'Classic Cappuccino', short: 'Cappuccino', base: 3.9, pic: '1541167760496-1628856ab772', blurb: 'Equal parts espresso, milk and foam, finished with a dusting of dark chocolate.' },
] as const
const SIZES = ['Small', 'Regular', 'Large'] as const
const MILKS = ['Whole', 'Oat', 'Almond', 'Soy'] as const

function Signature() {
  const { add } = useCart()
  const [d, setD] = useState(0)
  const [size, setSize] = useState<(typeof SIZES)[number]>('Regular')
  const [milk, setMilk] = useState<(typeof MILKS)[number]>('Oat')
  const [shot, setShot] = useState(false)
  const [qty, setQty] = useState(1)
  const drink = DRINKS[d]
  const unit = drink.base + (size === 'Small' ? -0.5 : size === 'Large' ? 0.7 : 0) + (shot ? 0.8 : 0)
  const note = [size, `${milk} milk`, shot && 'extra shot'].filter(Boolean).join(' · ')

  return (
    <section id="order" className="container-x py-16 sm:py-24 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative mx-auto w-full max-w-[560px]">
          <div className="relative aspect-square">
            <div className="absolute inset-[6%] rounded-full bg-sand" />
            <AnimatePresence mode="wait">
              <motion.img key={drink.key} src={img(drink.pic, 900)} alt={drink.name}
                initial={{ opacity: 0, rotate: -25, scale: 0.85 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 25, scale: 0.85 }} transition={{ duration: 0.6, ease }}
                className="absolute inset-[11%] h-[78%] w-[78%] rounded-full object-cover shadow-[0_30px_60px_-20px_rgba(43,20,12,0.55)]" />
            </AnimatePresence>
            <SpinBadge text="Best seller · best seller · " className="absolute left-0 top-[4%] h-24 w-24 bg-ink text-canvas sm:h-32 sm:w-32">
              <span className="font-script text-2xl text-accent sm:text-3xl">no.1</span>
            </SpinBadge>
            <div className="absolute bottom-[6%] right-0 rounded-2xl bg-canvas px-4 py-3 shadow-lg ring-1 ring-line">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Ready in</p>
              <p className="font-display text-3xl font-extrabold leading-none">~4 min</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <div className="flex flex-wrap gap-2">
              {DRINKS.map((x, i) => (
                <button key={x.key} onClick={() => setD(i)} className={cx('relative z-0 flex h-11 items-center gap-2 rounded-full border pl-1 pr-4 text-[13px] font-semibold transition-colors', d === i ? 'border-ink text-canvas' : 'border-line text-ink hover:border-ink/40')}>
                  {d === i && <motion.span layoutId="drink-pill" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  <img src={img(x.pic, 80)} alt="" className="h-9 w-9 rounded-full object-cover" />{x.short}
                </button>
              ))}
            </div>
          </Reveal>
          <AnimatePresence mode="wait">
            <motion.div key={drink.key} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
              <h2 className="mt-8 font-display text-[54px] font-black uppercase leading-[0.86] sm:text-7xl">{drink.name}</h2>
              <div className="mt-4 flex items-center gap-3 text-sm">
                <span className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-accent text-accent" />)}</span>
                <span className="text-muted">4.9 · 812 reviews</span>
              </div>
              <p className="mt-5 max-w-md leading-relaxed text-muted">{drink.blurb}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 grid gap-6">
            <div>
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider">Size</p>
              <Segmented id="cafe-size" options={SIZES} value={size} onChange={setSize} className="max-w-sm" />
            </div>
            <div>
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider">Milk <span className="font-medium normal-case tracking-normal text-muted">· plant milks are free</span></p>
              <ChipRow id="cafe-milk" options={MILKS} value={milk} onChange={setMilk} />
            </div>
            <label className="flex w-fit cursor-pointer items-center gap-3 text-sm font-medium">
              <button role="switch" aria-checked={shot} onClick={() => setShot(!shot)} className={cx('relative h-7 w-12 shrink-0 rounded-full transition-colors', shot ? 'bg-accent' : 'bg-sand')}>
                <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 30 }} className={cx('absolute top-1 h-5 w-5 rounded-full bg-ink', shot ? 'right-1' : 'left-1')} />
              </button>
              Extra shot <span className="text-muted">+$0.80</span>
            </label>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-line pt-8">
            <span className="mr-auto font-display text-5xl font-black tabular-nums"><Tween value={unit * qty} format={money} /></span>
            <Stepper value={qty} onChange={setQty} max={9} />
            <Button variant="dark" arrow onClick={() => add({ key: `${drink.key}-${note}`, name: drink.name, note, price: unit, pic: drink.pic }, qty)}>Add to order</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Manifesto band ───────────────────────── */

const TAGS = [
  { t: 'small batch', c: 'bg-accent text-ink', pos: 'left-[6%] top-[12%] -rotate-6' },
  { t: 'oven at 5am', c: 'bg-canvas text-ink', pos: 'right-[8%] top-[10%] rotate-3' },
  { t: 'dog friendly', c: 'bg-sand text-ink', pos: 'left-[10%] bottom-[12%] rotate-2' },
  { t: 'roasted in-house', c: 'bg-on-pri/10 text-on-pri ring-1 ring-on-pri/25', pos: 'right-[6%] bottom-[16%] -rotate-3' },
  { t: 'no rush', c: 'bg-canvas text-ink', pos: 'left-[44%] bottom-[6%] -rotate-2' },
]

function Manifesto() {
  const box = useRef<HTMLDivElement>(null)
  return (
    <section className="container-x">
      <div ref={box} className="relative overflow-hidden rounded-[28px] bg-pri px-6 py-16 text-on-pri sm:rounded-[40px] sm:px-12 sm:py-24 lg:py-36">
        <p className="mx-auto max-w-4xl text-center font-display text-[40px] font-extrabold uppercase leading-[0.95] sm:text-6xl lg:text-7xl">
          <SplitWords parts={['We bake before the city wakes, pour like we mean it and ', <span className="font-script text-accent normal-case">remember</span>, ' your order by the third visit.']} stagger={0.035} />
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-2 lg:hidden">
          {TAGS.map((x) => <span key={x.t} className={cx('rounded-full px-4 py-2 text-sm font-semibold', x.c)}>{x.t}</span>)}
        </div>
        {TAGS.map((x, i) => (
          <motion.span key={x.t} drag dragConstraints={box} dragElastic={0.2} whileDrag={{ scale: 1.1, cursor: 'grabbing' }}
            initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-40px 0px' }} transition={{ delay: 0.3 + i * 0.08, type: 'spring', stiffness: 200, damping: 14 }}
            className={cx('absolute hidden cursor-grab select-none rounded-full px-5 py-2.5 text-[15px] font-semibold shadow-lg lg:block', x.c, x.pos)}>
            {x.t}
          </motion.span>
        ))}
        <p className="mt-8 hidden text-center text-xs text-on-pri/55 lg:block">Psst: the tags are draggable.</p>
      </div>
    </section>
  )
}

/* ───────────────────────── Menu ───────────────────────── */

const MENU = {
  Coffee: [
    { n: 'Flat white', d: 'Double ristretto, steamed milk', p: 4.2, pic: '1509042239860-f550ce710b93', tag: 'Most loved' },
    { n: 'Cold brew', d: 'Steeped 18 hours, served over ice', p: 4.6, pic: '1461023058943-07fcbe16d735' },
    { n: 'Pour-over', d: 'Rotating single origin, ask the bar', p: 5.0, pic: '1442512595331-e89e73853f31' },
    { n: 'Long black', d: 'Two shots over hot water', p: 3.4, pic: '1514432324607-a09d9b4aefdd' },
  ],
  Brunch: [
    { n: 'Blueberry pancakes', d: 'Three stacked, maple, whipped butter', p: 12.5, pic: '1528207776546-365bb710ee93', tag: 'Weekend hit' },
    { n: 'Egg & avo toast', d: 'Sourdough, chilli flakes, lemon', p: 11.0, pic: '1525351484163-7529414344d8' },
    { n: 'Brioche French toast', d: 'Banana, berries, honey mascarpone', p: 13.0, pic: '1484723091739-30a097e8f929' },
    { n: 'Breakfast plate', d: 'Eggs your way, toast, greens', p: 14.5, pic: '1533089860892-a7c6f0a88666' },
  ],
  Bakery: [
    { n: 'Butter croissant', d: '27 layers, French butter', p: 3.8, pic: '1555507036-ab1f4038808a', tag: 'Out at 7am' },
    { n: 'Seeded sourdough', d: 'Whole loaf, 36-hour ferment', p: 7.5, pic: '1509440159596-0249088772ff' },
    { n: 'Choc-chunk cookie', d: 'Brown butter, sea salt', p: 3.2, pic: '1558961363-fa8fdf82db35' },
    { n: 'Glazed doughnut', d: 'Filled to order, ask for today’s', p: 3.6, pic: '1551024601-bec78aea704b' },
  ],
} as const
type Cat = keyof typeof MENU
const CATS = Object.keys(MENU) as Cat[]
const CAT_ICON: Record<Cat, typeof Coffee> = { Coffee, Brunch: Heart, Bakery: Croissant }

function Menu() {
  const { add } = useCart()
  const [cat, setCat] = useState<Cat>('Coffee')
  return (
    <section id="menu" className="py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[60px] font-black uppercase leading-[0.85] sm:text-8xl">
            <SplitWords parts={['The ', <span className="font-script text-ember">daily</span>, '\n', 'menu']} />
          </h2>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist">
            {CATS.map((c) => {
              const Icon = CAT_ICON[c]
              return (
                <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
                  className={cx('relative z-0 flex h-12 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors duration-300', cat === c ? 'text-canvas' : 'bg-mist text-ink hover:bg-sand')}>
                  {cat === c && <motion.span layoutId="menu-tab" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  <Icon className="h-4 w-4" />{c}
                </button>
              )
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={cat} initial="h" animate="s" exit="x" variants={{ s: { transition: { staggerChildren: 0.07 } } }}
            className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 lg:gap-5">
            {MENU[cat].map((m) => (
              <motion.article key={m.n} variants={{ h: { opacity: 0, y: 30 }, s: { opacity: 1, y: 0, transition: { duration: 0.6, ease } }, x: { opacity: 0, y: -16, transition: { duration: 0.25 } } }}
                className="group w-[78%] shrink-0 snap-start sm:w-auto">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-sand">
                  <img src={img(m.pic, 700)} alt={m.n} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                  {'tag' in m && <span className="absolute left-3 top-3 rounded-full bg-canvas px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">{m.tag}</span>}
                  <button aria-label={`Add ${m.n} to order`} onClick={() => add({ key: `m-${m.n}`, name: m.n, price: m.p, pic: m.pic })}
                    className="absolute bottom-3 right-3 flex h-11 items-center gap-1.5 rounded-full bg-ink pl-3 pr-4 text-[13px] font-semibold text-canvas shadow-lg transition-transform hover:scale-105 active:scale-95">
                    <Plus className="h-4 w-4" /> Add
                  </button>
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-extrabold uppercase leading-none">{m.n}</h3>
                    <p className="mt-1.5 text-sm text-muted">{m.d}</p>
                  </div>
                  <span className="shrink-0 font-display text-2xl font-extrabold tabular-nums">{money(m.p)}</span>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

/* ───────────────────────── Bean to cup ───────────────────────── */

const STEPS = [
  { t: 'Sourced', d: 'Direct-trade beans from two farms in Huila, Colombia, and Sidama, Ethiopia.', pic: '1447933601403-0c6688de566e' },
  { t: 'Roasted', d: 'Roasted every Tuesday, three streets away, in 12 kg batches.', pic: '1511920170033-f8396924c348' },
  { t: 'Brewed', d: 'Dialled in each morning. Weighed, timed and tasted before we open.', pic: '1497935586351-b67a49e012bf' },
  { t: 'Poured', d: 'Steamed to 62°C and poured by a barista who knows your name.', pic: '1495474472287-4d71bcdd2085' },
]

function Process() {
  return (
    <section id="process" className="bg-mist py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[56px] font-black uppercase leading-[0.85] sm:text-8xl">
            <SplitWords parts={['From bean', '\n', 'to ', <span className="font-script text-ember">cup</span>]} />
          </h2>
          <Reveal><p className="max-w-sm text-[15px] leading-relaxed text-muted">Four steps, no shortcuts. It is why our house blend tastes the same on a Monday as it does on a Saturday.</p></Reveal>
        </div>
        <div className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 lg:gap-5">
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.08} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <div className={cx('group', i % 2 === 1 && 'lg:mt-14')}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[24px]">
                  <img src={img(s.pic, 700)} alt={s.t} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-canvas font-display text-xl font-black text-ink">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-3xl font-extrabold uppercase">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Visit & booking ───────────────────────── */

const HOURS = [['Mon', '7:00–18:00'], ['Tue', '7:00–18:00'], ['Wed', '7:00–18:00'], ['Thu', '7:00–18:00'], ['Fri', '7:00–19:00'], ['Sat', '8:00–17:00'], ['Sun', '8:00–16:00']] as const
const DAYS = ['Today', 'Tomorrow', 'Sat', 'Sun'] as const
const TIMES = ['8:00', '9:30', '10:30', '11:30', '12:30', '14:00'] as const
const FULL: Record<string, string[]> = { Today: ['9:30', '11:30'], Tomorrow: ['10:30'], Sat: ['9:30', '10:30', '11:30'], Sun: ['10:30', '12:30'] }

function useOpenNow() {
  const now = new Date()
  const idx = (now.getDay() + 6) % 7
  const [open, close] = HOURS[idx][1].split('–').map((t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m })
  const mins = now.getHours() * 60 + now.getMinutes()
  return { idx, isOpen: mins >= open && mins < close, closes: HOURS[idx][1].split('–')[1], opens: HOURS[idx][1].split('–')[0] }
}

function Visit() {
  const { idx, isOpen, closes, opens } = useOpenNow()
  const [party, setParty] = useState(2)
  const [day, setDay] = useState<(typeof DAYS)[number]>('Today')
  const [time, setTime] = useState<string>('8:00')
  const [name, setName] = useState('')
  const full = FULL[day]

  return (
    <section id="visit" className="container-x py-16 sm:py-24 lg:py-32">
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
        <Reveal className="relative min-h-[460px] overflow-hidden rounded-[28px] sm:rounded-[36px]">
          <img src={img('1554118811-1e0d58224f24', 1200)} alt="Inside the café" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
          <div className="relative flex h-full flex-col p-6 text-white sm:p-8">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md">
              <span className="relative flex h-2 w-2">{isOpen && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />}<span className={cx('relative h-2 w-2 rounded-full', isOpen ? 'bg-emerald-400' : 'bg-amber-400')} /></span>
              {isOpen ? `Open now · until ${closes}` : `Closed · opens ${opens}`}
            </span>
            <div className="mt-auto pt-24">
              <h2 className="font-display text-[54px] font-black uppercase leading-[0.85] sm:text-7xl">Come <span className="font-script text-accent">say hi</span></h2>
              <p className="mt-4 flex items-center gap-2 text-sm text-white/85"><MapPin className="h-4 w-4 shrink-0" /> 14 Larder Row, Old Market Quarter</p>
              <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {HOURS.map(([d, h], i) => (
                  <li key={d} className={cx('flex justify-between gap-2 rounded-lg px-2 py-1', i === idx ? 'bg-white text-ink font-semibold' : 'text-white/80')}><span>{d}</span><span className="tabular-nums">{h.replace(':00', '').replace(':00', '')}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="rounded-[28px] bg-pri p-6 text-on-pri sm:rounded-[36px] sm:p-10">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent"><Clock className="h-4 w-4" /> Table booking</p>
          <h3 className="mt-3 font-display text-5xl font-black uppercase leading-[0.9] sm:text-6xl">Save me a seat</h3>
          <div className="mt-8 grid gap-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm font-semibold">Guests</span>
              <Stepper value={party} onChange={setParty} max={8} tone="dark" />
            </div>
            <div>
              <p className="mb-2.5 text-sm font-semibold">Day</p>
              <div className="flex flex-wrap gap-2">
                {DAYS.map((x) => (
                  <button key={x} onClick={() => { setDay(x); if (FULL[x].includes(time)) setTime(TIMES.find((t) => !FULL[x].includes(t))!) }}
                    className={cx('relative z-0 h-10 rounded-full px-4 text-[13px] font-semibold transition-colors', day === x ? 'text-ink' : 'bg-on-pri/10 hover:bg-on-pri/20')}>
                    {day === x && <motion.span layoutId="cafe-day" className="absolute inset-0 -z-10 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                    {x}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2.5 text-sm font-semibold">Time</p>
              <div className="grid grid-cols-3 gap-2">
                {TIMES.map((t) => {
                  const isFull = full.includes(t)
                  return (
                    <button key={t} disabled={isFull} onClick={() => setTime(t)}
                      className={cx('h-11 rounded-xl text-sm font-semibold tabular-nums transition-colors', isFull ? 'cursor-not-allowed text-on-pri/40 line-through ring-1 ring-on-pri/10' : time === t ? 'bg-on-pri text-pri' : 'ring-1 ring-on-pri/25 hover:ring-on-pri/60')}>
                      {t}
                    </button>
                  )
                })}
              </div>
            </div>
            <form className="flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); notify(`Demo only: table for ${party}, ${day.toLowerCase()} at ${time}${name ? ` for ${name}` : ''}`) }}>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name"
                className="h-12 min-w-0 shrink-0 rounded-full bg-on-pri/10 px-5 text-sm text-on-pri outline-none ring-1 ring-on-pri/20 placeholder:text-on-pri/55 focus:ring-accent sm:flex-1" />
              <Button variant="accent" type="submit">Book {party} · {time}</Button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────────────────── Reviews + gram ───────────────────────── */

const REVIEWS = [
  { q: 'The pancakes are unreal and the oat flat white is the best I’ve had outside Melbourne.', n: 'Priya S.', s: 'Google review' },
  { q: 'I order ahead every morning on the way to the station. Ready on the shelf, every time.', n: 'Tom W.', s: 'Regular since 2021' },
  { q: 'Warm, unhurried and the sourdough sells out by noon for a reason.', n: 'Lena M.', s: 'Local food blog' },
]
const GRAM = ['1501339847302-ac426a4a7cbb', '1509042239860-f550ce710b93', '1504754524776-8f4f37790ca0', '1498804103079-a6351b050096', '1517433670267-08bbd4be890f', '1600093463592-8e36ae95ef56', '1559925393-8be0ec4767c8']

function Reviews() {
  const narrow = useNarrow()
  return (
    <section className="overflow-hidden bg-mist py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <h2 className="max-w-3xl font-display text-[48px] font-black uppercase leading-[0.88] sm:text-7xl">
          <SplitWords parts={narrow ? ['Loved by', '\n', 'the ', <span className="font-script text-ember">regulars</span>] : ['Loved by the ', <span className="font-script text-ember">regulars</span>]} />
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.n} delay={i * 0.08}>
              <figure className={cx('flex h-full flex-col rounded-[24px] p-7', i === 1 ? 'bg-pri text-on-pri' : 'bg-canvas')}>
                <span className="flex gap-0.5">{[...Array(5)].map((_, k) => <Star key={k} className="h-4 w-4 fill-accent text-accent" />)}</span>
                <blockquote className="mt-5 text-lg font-medium leading-snug">“{r.q}”</blockquote>
                <figcaption className="mt-auto pt-6 text-sm"><b>{r.n}</b> <span className={i === 1 ? 'text-on-pri/65' : 'text-muted'}>· {r.s}</span></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="mt-16">
        <div className="container-x mb-5 flex items-center justify-between gap-4">
          <p className="flex items-center gap-2 font-semibold"><Social.instagram className="h-5 w-5" /> @emberandoat</p>
          <button onClick={() => notify('Demo only: this would open Instagram')} className="text-sm font-semibold underline underline-offset-4">Follow along</button>
        </div>
        <Marquee items={GRAM.map((id) => (
          <div key={id} className="group relative h-56 w-56 overflow-hidden rounded-[22px] sm:h-64 sm:w-64">
            <img src={img(id, 500)} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <span className="absolute inset-0 grid place-items-center bg-ink/40 opacity-0 transition-opacity group-hover:opacity-100"><Heart className="h-8 w-8 fill-white text-white" /></span>
          </div>
        ))} />
      </div>
    </section>
  )
}

/* ───────────────────────── Closing + footer ───────────────────────── */

const PERKS = [
  { i: Leaf, t: 'Organic flour', d: 'Stone-milled, local' },
  { i: Coffee, t: 'Roasted in-house', d: 'Every Tuesday' },
  { i: Dog, t: 'Dog friendly', d: 'Biscuits on the bar' },
  { i: Wifi, t: 'Free wifi', d: 'And plenty of plugs' },
]

function Closing() {
  return (
    <div className="rounded-t-[32px] bg-pri text-on-pri sm:rounded-t-[48px]">
      <div className="container-x grid grid-cols-2 gap-6 border-b border-on-pri/15 py-12 lg:grid-cols-4">
        {PERKS.map(({ i: Icon, t, d }, k) => (
          <Reveal key={t} delay={k * 0.06} className="flex items-center gap-3 sm:gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-ink sm:h-14 sm:w-14"><Icon className="h-5 w-5 sm:h-6 sm:w-6" /></span>
            <span className="min-w-0"><b className="block text-sm sm:text-base">{t}</b><span className="text-xs text-on-pri/65 sm:text-sm">{d}</span></span>
          </Reveal>
        ))}
      </div>
      <div className="container-x overflow-hidden pt-10 text-center">
        <Reveal><Logo big /></Reveal>
      </div>
      <Footer logo={<Logo />} blurb="A neighbourhood bakery and coffee house on Larder Row. Baking since 2019, still up before the sun."
        cols={{ Eat: ['Coffee', 'Brunch', 'Bakery', 'Catering'], Visit: ['14 Larder Row', 'Open 7 days', 'Book a table', 'Private hire'], Shop: ['Beans', 'Gift cards', 'Merch', 'Subscriptions'], Follow: ['Instagram', 'TikTok', 'Newsletter', 'Careers'] }} className="!pt-10" />
    </div>
  )
}

function FloatingCart() {
  const { count } = useCart()
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} className="fixed bottom-24 right-4 z-40 sm:hidden">
          <CartButton className="h-12 shadow-xl" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
