/** Every niche the studio ships, in showcase order. Drives the agency grid, routing and the demo bar. */
export interface Niche {
  slug: string
  niche: string
  brand: string
  pitch: string
  theme: string
  /** Swatches for cards on the agency page: [background, foreground, accent] */
  swatch: [string, string, string]
  font: string
  cover: string
  features: string[]
}

export const NICHES: Niche[] = [
  { slug: 'real-estate', niche: 'Real Estate & Property Mgmt', brand: 'Vesta Estates', pitch: 'Live listing search, map pins, owner portal and a mortgage calculator.', theme: 't-vesta', swatch: ['#f2eee6', '#17211b', '#f0c39a'], font: 'Plus Jakarta Sans', cover: '1613490493576-7fde63acd811', features: ['Listing filters', 'Map search', 'Owner portal'] },
  { slug: 'hvac', niche: 'HVAC', brand: 'Breezeline Air', pitch: 'An interactive thermostat hero, service plans and same-day booking.', theme: 't-hvac', swatch: ['#f5f4ff', '#16143d', '#6c63ff'], font: 'Outfit', cover: '1621905252507-b35492cc74b4', features: ['Live thermostat', 'Plan toggle', 'Service ZIP check'] },
  { slug: 'roofing', niche: 'Roofing', brand: 'Ridgeway Roofing', pitch: 'Layered roof-course cards, a survey walkthrough and an instant estimate.', theme: 't-roof', swatch: ['#1d1d1d', '#ffffff', '#d9591a'], font: 'Hanken Grotesk', cover: '1632759145351-1d592919f522', features: ['Roof estimator', 'Material stack', 'Survey steps'] },
  { slug: 'law', niche: 'Law Firms', brand: 'Harlow & Pierce', pitch: 'Editorial serif type, practice-area hover previews and case results.', theme: 't-law', swatch: ['#f7f7f5', '#111827', '#9a7440'], font: 'Newsreader', cover: '1589829545856-d10d557cf95f', features: ['Practice previews', 'Case results', 'Consult booking'] },
  { slug: 'med-spa', niche: 'Med Spas', brand: 'Maison Lune', pitch: 'Calm bento treatment menus, a "why us" orbit and featured procedures.', theme: 't-spa', swatch: ['#f1f1ee', '#1d1d1b', '#c3d6a5'], font: 'Unbounded', cover: '1570172619644-dfd03ed5d881', features: ['Treatment bento', 'Orbit section', 'Booking'] },
  { slug: 'accounting', niche: 'Accounting', brand: 'Ledgerly', pitch: 'Trust-first layout, a tax-savings estimator and clear package pricing.', theme: 't-acct', swatch: ['#e3efee', '#0f3a3a', '#11844c'], font: 'Manrope', cover: '1554224155-6726b3ff858f', features: ['Savings estimator', 'Packages', 'Checklist'] },
  { slug: 'dental', niche: 'Dentists', brand: 'BrightBay Dental', pitch: 'Before/after smile slider, transparent price list and slot booking.', theme: 't-dental', swatch: ['#f5f3ff', '#17133b', '#6a4cf5'], font: 'Plus Jakarta Sans', cover: '1609840114035-3c981b782dfe', features: ['Before/after', 'Price list', 'Slot picker'] },
  { slug: 'pest-control', niche: 'Pest Control', brand: 'Greenline Pest', pitch: 'A pest identifier, eco guarantees and a free-inspection funnel.', theme: 't-pest', swatch: ['#1e5631', '#ffffff', '#8cc63f'], font: 'Archivo', cover: '1585320806297-9794b3e4eeae', features: ['Pest identifier', 'Guarantee strip', 'Inspection form'] },
  { slug: 'garage', niche: 'Garage & Auto', brand: 'Torque & Co.', pitch: 'Bold workshop look, live service quote and a 60-second booking form.', theme: 't-garage', swatch: ['#0c0c0d', '#f4f4f5', '#e3261c'], font: 'Oswald', cover: '1625047509168-a7026f36de04', features: ['Quote builder', 'Service grid', 'Booking'] },
  { slug: 'gym', niche: 'Gyms', brand: 'Ironhaus', pitch: 'Loud type, a weekly class timetable and monthly/annual membership plans.', theme: 't-gym', swatch: ['#0a0a0a', '#f5f5f0', '#d4ff3a'], font: 'Anton', cover: '1534438327276-14e5300c3a48', features: ['Class timetable', 'Plan toggle', 'Trainer cards'] },
  { slug: 'cafe', niche: 'Cafés & Bakeries', brand: 'Ember & Oat', pitch: 'Warm editorial type, a live order card with cart, menu tabs and table booking.', theme: 't-cafe', swatch: ['#3a1a0f', '#f6ecdd', '#e58a3c'], font: 'Big Shoulders Display', cover: '1567620905732-2d1ec7ab7445', features: ['Order & cart', 'Menu tabs', 'Table booking'] },
]

export const nicheBySlug = (slug: string) => NICHES.find((n) => n.slug === slug)
