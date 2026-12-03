import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { notify as toast } from '../../lib/toast'
import { PROPERTIES, type Deal, type PType, type View, type Property } from './data'

export const PRICE_MIN = 400_000
export const PRICE_MAX = 5_000_000

export interface Filters {
  deal: Deal
  types: PType[]
  query: string
  location: string
  priceRange: [number, number]
  beds: number[]
  bath: 'Any' | '2+' | '3+'
  view: 'Any' | View
}

export const DEFAULT_FILTERS: Filters = {
  deal: 'Buy', types: [], query: '', location: 'Any location',
  priceRange: [PRICE_MIN, PRICE_MAX], beds: [], bath: 'Any', view: 'Any',
}

interface Ctx {
  filters: Filters
  set: <K extends keyof Filters>(k: K, v: Filters[K]) => void
  reset: () => void
  results: Property[]
  featuredId: number
  setFeaturedId: (id: number) => void
  favorites: number[]
  toggleFav: (id: number) => void
  notify: (msg: string) => void
}

const FilterCtx = createContext<Ctx | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)
  const [featuredId, setFeaturedId] = useState(1)
  const [favorites, setFavorites] = useState<number[]>([1])

  const results = useMemo(() => {
    const q = filters.query.trim().toLowerCase()
    return PROPERTIES.filter((p) => {
      if (p.deal !== filters.deal) return false
      if (filters.types.length && !filters.types.includes(p.type)) return false
      if (q && !`${p.name} ${p.address} ${p.city} ${p.type}`.toLowerCase().includes(q)) return false
      if (filters.location !== 'Any location' && p.city !== filters.location) return false
      if (p.price < filters.priceRange[0] || p.price > filters.priceRange[1]) return false
      if (filters.beds.length && !filters.beds.some((b) => (b === 5 ? p.beds >= 5 : p.beds === b))) return false
      if (filters.bath === '2+' && p.baths < 2) return false
      if (filters.bath === '3+' && p.baths < 3) return false
      if (filters.view !== 'Any' && p.view !== filters.view) return false
      return true
    })
  }, [filters])

  const value: Ctx = {
    filters,
    set: (k, v) => setFilters((f) => ({ ...f, [k]: v })),
    reset: () => setFilters(DEFAULT_FILTERS),
    results,
    featuredId,
    setFeaturedId,
    favorites,
    toggleFav: (id) => setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])),
    notify: toast,
  }
  return <FilterCtx.Provider value={value}>{children}</FilterCtx.Provider>
}

export function useStore() {
  const c = useContext(FilterCtx)
  if (!c) throw new Error('useStore must be used inside StoreProvider')
  return c
}

export const scrollToId = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return
  const lenis = (window as unknown as { lenis?: { scrollTo: (t: HTMLElement, o: object) => void } }).lenis
  if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
