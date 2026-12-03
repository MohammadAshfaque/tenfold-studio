import { useState } from 'react'
import { BedDouble, CircleDollarSign, MapPin, Search } from 'lucide-react'
import { Button, Segmented } from '../../components/ui'
import { Dropdown } from '../../components/Dropdown'
import { PRICE_MAX, PRICE_MIN, scrollToId, useStore } from './store'
import type { Deal } from './data'

const LOCATIONS = ['Any location', 'California', 'Florida', 'New York', 'Oregon', 'Washington', 'Texas', 'Arizona', 'Colorado']
const PRICES: Record<string, [number, number]> = {
  'Any price': [PRICE_MIN, PRICE_MAX],
  'Under $1M': [PRICE_MIN, 1_000_000],
  '$1M – $2M': [1_000_000, 2_000_000],
  '$2M +': [2_000_000, PRICE_MAX],
}
const ROOMS: Record<string, number[]> = { 'Any rooms': [], '1 Bedroom': [1], '2 Bedrooms': [2], '3 Bedrooms': [3], '4 Bedrooms': [4], '5+ Bedrooms': [5] }

/** Compact search docked into the hero image. Menus open upward so the image never clips them. */
export function SearchPanel() {
  const { filters, set, results } = useStore()
  const [price, setPrice] = useState('Any price')
  const [rooms, setRooms] = useState('Any rooms')

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); scrollToId('properties') }}
      className="grid grid-cols-[1fr_auto] items-center gap-2 rounded-[26px] bg-canvas/95 p-2 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:grid-cols-[1fr_1fr_1fr_auto] lg:grid-cols-[auto_1fr_1fr_1fr_auto]"
    >
      <Segmented id="search-deal" options={['Buy', 'Rent', 'Sell'] as const} value={filters.deal} onChange={(v: Deal) => set('deal', v)} className="col-span-full lg:col-span-1 lg:w-[230px]" />
      <Dropdown up value={filters.location} options={LOCATIONS} onChange={(v) => set('location', v)} icon={<MapPin className="h-4 w-4" />} />
      <Dropdown up className="hidden sm:block" value={price} options={Object.keys(PRICES)} onChange={(v) => { setPrice(v); set('priceRange', PRICES[v]) }} icon={<CircleDollarSign className="h-4 w-4" />} />
      <Dropdown up className="hidden sm:block" value={rooms} options={Object.keys(ROOMS)} onChange={(v) => { setRooms(v); set('beds', ROOMS[v]) }} icon={<BedDouble className="h-4 w-4" />} align="right" />
      <Button type="submit" className="!h-11">
        <span className="flex items-center gap-2"><Search className="h-4 w-4" /><span className="hidden sm:inline">{results.length} homes</span></span>
      </Button>
    </form>
  )
}
