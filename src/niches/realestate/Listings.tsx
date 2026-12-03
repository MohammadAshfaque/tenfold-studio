import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Bath, BedDouble, Car, Check, ChevronLeft, ChevronRight, Heart, LayoutGrid, List, MapPin, Ruler, Share2, X, SearchX } from 'lucide-react'
import { Button, ChipRow, Segmented, SectionHead, Reveal, Tween, cx, ease } from '../../components/ui'
import { Dropdown } from '../../components/Dropdown'
import { PROPERTIES, fmtPrice, img, type Deal, type PType, type Property, type View } from './data'
import { PRICE_MAX, PRICE_MIN, scrollToId, useStore } from './store'

const SORTS = ['Featured', 'Price: low to high', 'Price: high to low', 'Largest first']
const PER_PAGE = 6

export function Listings() {
  const { results, featuredId, setFeaturedId } = useStore()
  const [sort, setSort] = useState('Featured')
  const [layout, setLayout] = useState<'grid' | 'list'>('grid')
  const [page, setPage] = useState(1)
  const [mapOn, setMapOn] = useState(false)

  const sorted = useMemo(() => {
    const r = [...results]
    if (sort === 'Price: low to high') r.sort((a, b) => a.price - b.price)
    if (sort === 'Price: high to low') r.sort((a, b) => b.price - a.price)
    if (sort === 'Largest first') r.sort((a, b) => b.area - a.area)
    return r
  }, [results, sort])

  const pages = Math.max(1, Math.ceil(sorted.length / PER_PAGE))
  useEffect(() => setPage(1), [results, sort])
  const shown = sorted.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const featured = PROPERTIES.find((p) => p.id === featuredId) ?? PROPERTIES[0]

  return (
    <section id="properties" className="container-x pt-24 lg:pt-32">
      <SectionHead center title={['Discover Best Properties\nTailored to You']} sub="Homes chosen this month, with options for every budget and every kind of life." />

      <div className="mt-12 grid gap-5 lg:grid-cols-[290px_1fr]">
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <FilterSidebar mapOn={mapOn} setMapOn={(v) => { setMapOn(v); if (v) scrollToId('map') }} />
        </Reveal>

        <div className="min-w-0">
          <Reveal delay={0.1}><Featured p={featured} /></Reveal>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-[13px] text-muted">Sort by</span>
              <Dropdown compact value={sort} options={SORTS} onChange={setSort} className="w-[170px]" />
              <div className="relative flex rounded-full bg-mist p-1">
                {(['grid', 'list'] as const).map((l) => (
                  <button key={l} onClick={() => setLayout(l)} aria-label={`${l} view`} className={cx('relative z-0 grid h-8 w-8 place-items-center rounded-full transition-colors', layout === l ? 'text-white' : 'text-muted')}>
                    {layout === l && <motion.span layoutId="layout-toggle" className="absolute inset-0 -z-10 rounded-full bg-ink" />}
                    {l === 'grid' ? <LayoutGrid className="h-3.5 w-3.5" /> : <List className="h-3.5 w-3.5" />}
                  </button>
                ))}
              </div>
            </div>
            <Pager page={page} pages={pages} onChange={setPage} />
          </div>

          <motion.div layout className={cx('mt-5 grid gap-4', layout === 'grid' ? 'sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1')}>
            <AnimatePresence mode="popLayout">
              {shown.map((p, i) => (
                <PropertyCard key={p.id} p={p} i={i} list={layout === 'list'} active={p.id === featuredId} onOpen={() => { setFeaturedId(p.id); scrollToId('properties') }} />
              ))}
            </AnimatePresence>
          </motion.div>
          <AnimatePresence>
            {shown.length === 0 && <EmptyState />}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function EmptyState() {
  const { reset } = useStore()
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="card mt-4 flex flex-col items-center gap-4 p-12 text-center">
      <SearchX className="h-8 w-8" strokeWidth={1.5} />
      <p className="text-lg font-medium tracking-tight">No homes match every filter</p>
      <p className="max-w-xs text-sm text-muted">Loosen a filter or two — or reset and let us surprise you.</p>
      <Button size="sm" arrow onClick={reset}>Reset filters</Button>
    </motion.div>
  )
}

function Pager({ page, pages, onChange }: { page: number; pages: number; onChange: (p: number) => void }) {
  return (
    <div className="flex items-center gap-1 rounded-full bg-mist p-1">
      {Array.from({ length: Math.max(pages, 1) }, (_, k) => k + 1).map((n) => (
        <button key={n} onClick={() => onChange(n)} className={cx('relative z-0 h-8 w-10 rounded-full text-[13px] font-medium transition-colors', page === n ? 'text-white' : 'text-muted hover:text-ink')}>
          {page === n && <motion.span layoutId="list-pager" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
          {n}
        </button>
      ))}
    </div>
  )
}

/* ───────────────────────── Sidebar ───────────────────────── */

function FilterSidebar({ mapOn, setMapOn }: { mapOn: boolean; setMapOn: (v: boolean) => void }) {
  const { filters, set, reset, results } = useStore()
  const [lo, hi] = filters.priceRange
  const pct = (v: number) => ((v - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100
  const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

  return (
    <aside className="card flex flex-col gap-6 p-5">
      <div className="flex items-center justify-between">
        <p className="text-[13px]">
          <span className="inline-block min-w-[1ch] font-semibold"><Tween value={results.length} format={(n) => String(Math.round(n))} /></span> Results
        </p>
        <label className="flex cursor-pointer items-center gap-2 text-[13px]">
          Show on map
          <button role="switch" aria-checked={mapOn} onClick={() => setMapOn(!mapOn)} className={cx('relative h-6 w-10 rounded-full transition-colors duration-300', mapOn ? 'bg-ink' : 'bg-line')}>
            <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 30 }} className={cx('absolute top-1 h-4 w-4 rounded-full bg-white shadow', mapOn ? 'right-1' : 'left-1')} />
          </button>
        </label>
      </div>

      <Segmented id="side-deal" tone="white" options={['Buy', 'Sell', 'Rent'] as const} value={filters.deal} onChange={(v: Deal) => set('deal', v)} />

      <Group title="Range price">
        <div className="relative mt-2 h-5">
          <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded-full bg-line" />
          <div className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-ink" style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }} />
          <input aria-label="Minimum price" type="range" min={PRICE_MIN} max={PRICE_MAX} step={10_000} value={lo} onChange={(e) => set('priceRange', [Math.min(+e.target.value, hi - 100_000), hi])} className="range-thumb" />
          <input aria-label="Maximum price" type="range" min={PRICE_MIN} max={PRICE_MAX} step={10_000} value={hi} onChange={(e) => set('priceRange', [lo, Math.max(+e.target.value, lo + 100_000)])} className="range-thumb" />
        </div>
        <div className="mt-4 flex items-center gap-2 text-[13px]">
          <span className="flex-1 rounded-full bg-white py-2 text-center font-medium tabular-nums">{fmtPrice(lo)}</span>
          <span className="text-muted">to</span>
          <span className="flex-1 rounded-full bg-white py-2 text-center font-medium tabular-nums">{fmtPrice(hi)}</span>
        </div>
      </Group>

      <Group title="Property type">
        <div className="flex flex-wrap gap-2">
          {(['House', 'Villa', 'Apartment', 'Residential'] as PType[]).map((t) => {
            const on = filters.types.includes(t)
            return (
              <button key={t} onClick={() => set('types', toggle(filters.types, t))} className={cx('flex h-8 items-center gap-2 rounded-full border pl-3.5 pr-1.5 text-xs font-medium transition-all duration-300', on ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink/40')}>
                {t}
                <span className={cx('grid h-5 w-5 place-items-center rounded-full transition-colors', on ? 'bg-white text-ink' : 'bg-mist')}>
                  <AnimatePresence>{on && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check className="h-3 w-3" strokeWidth={3} /></motion.span>}</AnimatePresence>
                </span>
              </button>
            )
          })}
        </div>
      </Group>

      <Group title="Bedrooms">
        <div className="flex flex-wrap gap-x-5 gap-y-2.5">
          {[1, 2, 3, 4, 5].map((b) => {
            const on = filters.beds.includes(b)
            return (
              <button key={b} onClick={() => set('beds', toggle(filters.beds, b))} className="group flex items-center gap-2 text-[13px]">
                <span className={cx('grid h-[18px] w-[18px] place-items-center rounded-[5px] border transition-all duration-300', on ? 'border-ink bg-ink text-white' : 'border-ink/25 bg-white group-hover:border-ink')}>
                  {on && <motion.span initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }}><Check className="h-3 w-3" strokeWidth={3} /></motion.span>}
                </span>
                {b === 5 ? '5 and more' : b}
              </button>
            )
          })}
        </div>
      </Group>

      <Group title="Bathroom">
        <Segmented id="side-bath" tone="white" options={['Any', '2+', '3+'] as const} value={filters.bath} onChange={(v) => set('bath', v)} />
      </Group>

      <Group title="View">
        <ChipRow id="side-view" options={['Any', 'Ocean', 'City', 'Garden', 'Courtyard'] as const} value={filters.view} onChange={(v) => set('view', v as 'Any' | View)} />
      </Group>

      <button onClick={reset} className="group flex items-center justify-center gap-2 rounded-full border border-dashed border-ink/25 py-2.5 text-[13px] font-medium transition-colors hover:border-ink">
        <X className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-90" /> Reset filters
      </button>
    </aside>
  )
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-3 text-sm font-semibold">{title}</p>
      {children}
    </div>
  )
}

/* ───────────────────────── Featured ───────────────────────── */

function Featured({ p }: { p: Property }) {
  const { favorites, toggleFav, notify } = useStore()
  const [lightbox, setLightbox] = useState<number | null>(null)
  const fav = favorites.includes(p.id)
  const shots = [p.cover, ...p.gallery]

  return (
    <div>
      <AnimatePresence mode="wait">
        <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease }}>
          <div className="grid h-auto gap-3 sm:h-[420px] sm:grid-cols-[1.35fr_1fr] sm:grid-rows-[minmax(0,1fr)]">
            <button onClick={() => setLightbox(0)} data-cursor="Open" className="group relative aspect-[4/3] min-h-0 overflow-hidden rounded-[24px] sm:aspect-auto">
              <img src={img(p.cover, 1200)} alt={p.name} className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-105" />
            </button>
            <div className="grid min-h-0 grid-cols-2 grid-rows-2 gap-3 sm:grid-rows-[repeat(2,minmax(0,1fr))]">
              {p.gallery.map((g, k) => (
                <motion.button key={g + k} onClick={() => setLightbox(k + 1)} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 + k * 0.06, duration: 0.6, ease }} className="group relative aspect-square min-h-0 overflow-hidden rounded-[20px] sm:aspect-auto">
                  <img src={img(g, 500)} alt="" className="h-full w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-110" />
                  {k === 3 && <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold transition-transform duration-300 group-hover:scale-105">View all {shots.length}</span>}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-8 xl:grid-cols-[1fr_1.1fr]">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[40px] font-medium leading-none tracking-[-0.04em] sm:text-5xl">{fmtPrice(p.price)}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-muted"><MapPin className="h-3.5 w-3.5" />{p.address}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { navigator.clipboard?.writeText(`${location.origin}/#property-${p.id}`); notify('Link copied to clipboard') }} className="flex h-10 items-center gap-2 rounded-full border border-line px-4 text-[13px] font-medium transition-colors hover:border-ink">
                    <Share2 className="h-3.5 w-3.5" /> Share
                  </button>
                  <HeartButton on={fav} onClick={() => toggleFav(p.id)} />
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                <Stat icon={Ruler} n={p.area} u="m²" />
                <Stat icon={BedDouble} n={p.beds} u="beds" />
                <Stat icon={Bath} n={p.baths} u="baths" />
                <Stat icon={Car} n={p.garage} u="garage" />
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="flex h-12 items-center gap-2.5 rounded-full border border-line pl-1.5 pr-4 text-[13px]">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-mist text-[11px] font-semibold">{p.agent.split(' ').map((s) => s[0]).join('')}</span>
                  Agent: {p.agent}
                </span>
                <Button arrow className="flex-1" onClick={() => scrollToId('contact')}>Send a request</Button>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-medium tracking-tight">{p.name}</h3>
                <span className="rounded-full bg-mist px-2.5 py-1 text-[11px] font-medium">{p.type}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.blurb}</p>
              <button onClick={() => setLightbox(0)} className="mt-3 text-[13px] font-medium underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink">Full description</button>
              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3">
                {p.amenities.map((a, k) => (
                  <motion.li key={a} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + k * 0.03 }} className="flex items-center gap-2 text-[13px]">
                    <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} /> {a}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {lightbox !== null && <Lightbox shots={shots} index={lightbox} setIndex={setLightbox} title={p.name} />}
      </AnimatePresence>
    </div>
  )
}

function Stat({ icon: Icon, n, u }: { icon: typeof Ruler; n: number; u: string }) {
  return (
    <div className="group flex items-baseline gap-1.5">
      <Icon className="h-4 w-4 translate-y-0.5 self-center text-muted transition-transform duration-500 group-hover:-rotate-12" />
      <span className="text-2xl font-medium tracking-tight">{n}</span>
      <span className="text-xs text-muted">{u}</span>
    </div>
  )
}

export function HeartButton({ on, onClick, small }: { on: boolean; onClick: () => void; small?: boolean }) {
  return (
    <motion.button whileTap={{ scale: 0.8 }} onClick={(e) => { e.stopPropagation(); onClick() }} aria-label={on ? 'Remove from favourites' : 'Add to favourites'} aria-pressed={on}
      className={cx('relative grid place-items-center rounded-full transition-colors duration-300', small ? 'h-9 w-9 bg-white/90 backdrop-blur' : 'h-10 w-10 border border-line hover:border-ink', on && 'text-rose-500')}>
      <motion.span key={String(on)} initial={on ? { scale: 0.4 } : false} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 12 }}>
        <Heart className={cx('h-4 w-4', on && 'fill-rose-500')} />
      </motion.span>
      <AnimatePresence>
        {on && [...Array(6)].map((_, k) => (
          <motion.span key={k} className="absolute h-1 w-1 rounded-full bg-rose-500"
            initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{ x: Math.cos((k / 6) * Math.PI * 2) * 18, y: Math.sin((k / 6) * Math.PI * 2) * 18, opacity: 0 }}
            transition={{ duration: 0.6, ease }} />
        ))}
      </AnimatePresence>
    </motion.button>
  )
}

function Lightbox({ shots, index, setIndex, title }: { shots: string[]; index: number; setIndex: (n: number | null) => void; title: string }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowRight') setIndex((index + 1) % shots.length)
      if (e.key === 'ArrowLeft') setIndex((index - 1 + shots.length) % shots.length)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [index, shots.length, setIndex])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] flex flex-col bg-ink/95 p-4 text-white backdrop-blur sm:p-8" onClick={() => setIndex(null)}>
      <div className="flex items-center justify-between">
        <p className="text-sm"><span className="font-semibold">{title}</span> <span className="text-white/50">· {index + 1} / {shots.length}</span></p>
        <button aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-transform duration-500 hover:rotate-90"><X className="h-5 w-5" /></button>
      </div>
      <div className="relative flex flex-1 items-center justify-center py-6" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.img key={shots[index]} src={img(shots[index], 1800)} alt="" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: 0.4, ease }} className="max-h-[72vh] max-w-full rounded-3xl object-contain" />
        </AnimatePresence>
        <button onClick={() => setIndex((index - 1 + shots.length) % shots.length)} aria-label="Previous" className="absolute left-0 grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition-transform hover:scale-110"><ChevronLeft className="h-5 w-5" /></button>
        <button onClick={() => setIndex((index + 1) % shots.length)} aria-label="Next" className="absolute right-0 grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition-transform hover:scale-110"><ChevronRight className="h-5 w-5" /></button>
      </div>
      <div className="flex justify-center gap-2" onClick={(e) => e.stopPropagation()}>
        {shots.map((s, k) => (
          <button key={s + k} onClick={() => setIndex(k)} className={cx('h-14 w-20 overflow-hidden rounded-xl transition-all duration-300', k === index ? 'ring-2 ring-white' : 'opacity-50 hover:opacity-100')}>
            <img src={img(s, 200)} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </motion.div>
  )
}

/* ───────────────────────── Card ───────────────────────── */

function PropertyCard({ p, i, list, active, onOpen }: { p: Property; i: number; list: boolean; active: boolean; onOpen: () => void }) {
  const { favorites, toggleFav } = useStore()
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: i * 0.05, duration: 0.6, ease } }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
      onClick={onOpen}
      data-cursor="View"
      className={cx('group cursor-pointer overflow-hidden rounded-[24px] bg-mist p-2 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]', list && 'grid gap-4 sm:grid-cols-[260px_1fr]', active && 'ring-1 ring-ink')}
    >
      <div className={cx('relative overflow-hidden rounded-[18px]', list ? 'aspect-[4/3] sm:aspect-auto sm:h-full' : 'aspect-[4/3]')}>
        <img src={img(p.cover, 700)} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-110" />
        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">{p.deal === 'Rent' ? 'For rent' : p.deal === 'Sell' ? 'Valuation' : 'For sale'}</span>
        <span className="absolute right-2.5 top-2.5"><HeartButton small on={favorites.includes(p.id)} onClick={() => toggleFav(p.id)} /></span>
      </div>
      <div className="flex flex-col p-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[17px] font-semibold tracking-tight">{p.name}</h3>
          <span className="text-[11px] text-muted">{p.type}</span>
        </div>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted">{p.blurb}</p>
        <div className="mt-3 flex gap-4 text-xs text-muted">
          <span className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" />{p.beds}</span>
          <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" />{p.baths}</span>
          <span className="flex items-center gap-1"><Ruler className="h-3.5 w-3.5" />{p.area} m²</span>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xl font-semibold tracking-tight">{fmtPrice(p.price)}{p.deal === 'Rent' && <span className="text-xs font-normal text-muted"> · lease</span>}</p>
          <span className="flex h-9 items-center gap-1 overflow-hidden rounded-full bg-ink pl-4 pr-1 text-xs font-medium text-white">
            Book now
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-ink transition-transform duration-500 ease-out-expo group-hover:rotate-45">↗</span>
          </span>
        </div>
      </div>
    </motion.article>
  )
}
