export const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const IMG = {
  h1: '1600596542815-ffad4c1539a9',
  h2: '1600585154340-be6161a56a0c',
  h3: '1613490493576-7fde63acd811',
  h4: '1512917774080-9991f1c4c750',
  h5: '1564013799919-ab600027ffc6',
  h6: '1600047509807-ba8f99d2cdde',
  h7: '1580587771525-78b9dba3b914',
  h8: '1605276374104-dee2a0ed3cd6',
  h9: '1568605114967-8130f3a36994',
  h10: '1613977257363-707ba9348227',
  h11: '1599809275671-b5942cabc7a2',
  h12: '1570129477492-45c003edd2be',
  h13: '1572120360610-d971b9d7767c',
  i1: '1600566753190-17f0baa2a6c3',
  i2: '1600210492486-724fe5c67fb0',
  i3: '1600573472550-8090b5e0745e',
  i4: '1552321554-5fefe8c9ef14',
  i5: '1600566753086-00f18fb6b3ea',
  i6: '1502672260266-1c1ef2d93688',
  p1: '1494790108377-be9c29b29330',
  p2: '1507003211169-0a1dd7228f2d',
  p3: '1438761681033-6461ffad8d80',
  p4: '1500648767791-00dcc994a43e',
  p5: '1534528741775-53994a69daeb',
} as const

export type Deal = 'Buy' | 'Rent' | 'Sell'
export type PType = 'House' | 'Villa' | 'Apartment' | 'Residential'
export type View = 'Ocean' | 'City' | 'Garden' | 'Courtyard'

export interface Property {
  id: number
  name: string
  type: PType
  deal: Deal
  price: number
  city: string
  address: string
  beds: number
  baths: number
  garage: number
  area: number
  view: View
  cover: string
  gallery: string[]
  blurb: string
  agent: string
  amenities: string[]
}

const AMENITIES = [
  'Equipped kitchen', 'Infinity pool', 'Smart home', 'Home cinema', 'Wine cellar',
  'Ocean terrace', 'Solar panels', 'Private gym', 'EV charger',
]

export const PROPERTIES: Property[] = [
  { id: 1, name: 'Casa Solenne', type: 'Villa', deal: 'Buy', price: 2_450_000, city: 'California', address: '18 Coral Bluff Road, Malibu', beds: 4, baths: 3, garage: 2, area: 320, view: 'Ocean', cover: IMG.h3, gallery: [IMG.i1, IMG.i3, IMG.i4, IMG.i2], blurb: 'A sun-washed villa wrapped in floor-to-ceiling glass, with an infinity edge pool and the Pacific framed from every main room.', agent: 'Maya Okafor', amenities: AMENITIES },
  { id: 2, name: 'Linden Court House', type: 'House', deal: 'Buy', price: 1_680_000, city: 'Florida', address: '42 Linden Court, Coral Gables', beds: 4, baths: 3, garage: 2, area: 280, view: 'Courtyard', cover: IMG.h2, gallery: [IMG.i2, IMG.i5, IMG.i3, IMG.i1], blurb: 'Mediterranean lines around a private courtyard pool, a short cycle from the beach and the village cafés.', agent: 'Theo Marsh', amenities: AMENITIES.slice(0, 7) },
  { id: 3, name: 'The Meridian Loft', type: 'Apartment', deal: 'Rent', price: 920_000, city: 'New York', address: '311 W 57th St, Midtown', beds: 2, baths: 2, garage: 1, area: 140, view: 'City', cover: IMG.i6, gallery: [IMG.i6, IMG.i5, IMG.i3, IMG.i4], blurb: 'A corner loft above Midtown with oversized steel windows, white-oak floors and a terrace aimed at the skyline.', agent: 'Ivy Laurent', amenities: AMENITIES.slice(2, 9) },
  { id: 4, name: 'Cedar Hollow', type: 'House', deal: 'Buy', price: 1_950_000, city: 'Oregon', address: '7 Cedar Hollow Lane, Bend', beds: 5, baths: 4, garage: 2, area: 360, view: 'Garden', cover: IMG.h6, gallery: [IMG.i1, IMG.i2, IMG.i3, IMG.i5], blurb: 'Timber and glass family home set among old pines, with an open kitchen and a heated deck for long evenings.', agent: 'Maya Okafor', amenities: AMENITIES.slice(0, 6) },
  { id: 5, name: 'Pacific Crest Estate', type: 'Villa', deal: 'Buy', price: 4_800_000, city: 'California', address: '1 Crest View Drive, Big Sur', beds: 6, baths: 5, garage: 3, area: 540, view: 'Ocean', cover: IMG.h10, gallery: [IMG.i5, IMG.i1, IMG.i4, IMG.i3], blurb: 'A cliff-top estate with a private beach path, guest pavilion and two levels of panoramic Pacific views.', agent: 'Daniel Reyes', amenities: AMENITIES },
  { id: 6, name: 'Harbor Light Suite', type: 'Apartment', deal: 'Rent', price: 540_000, city: 'Washington', address: '88 Harbor Ave, Seattle', beds: 1, baths: 1, garage: 0, area: 78, view: 'City', cover: IMG.i5, gallery: [IMG.i5, IMG.i6, IMG.i3, IMG.i4], blurb: 'A bright one-bed suite with harbour glimpses, a chef-ready kitchen and a residents’ roof garden.', agent: 'Ivy Laurent', amenities: AMENITIES.slice(0, 4) },
  { id: 7, name: 'Atrium Residence', type: 'Residential', deal: 'Buy', price: 1_340_000, city: 'Texas', address: '15 Atrium Way, Austin', beds: 3, baths: 2, garage: 2, area: 230, view: 'Courtyard', cover: IMG.h7, gallery: [IMG.i2, IMG.i1, IMG.i3, IMG.i4], blurb: 'Clean-lined family home organised around a planted atrium, with a double-height living room.', agent: 'Theo Marsh', amenities: AMENITIES.slice(1, 7) },
  { id: 8, name: 'Desert Bloom', type: 'Villa', deal: 'Sell', price: 2_150_000, city: 'Arizona', address: '230 Saguaro Ridge, Scottsdale', beds: 4, baths: 4, garage: 2, area: 310, view: 'Garden', cover: IMG.h4, gallery: [IMG.i1, IMG.i3, IMG.i2, IMG.i5], blurb: 'Indoor-outdoor living at its best: a pool terrace, outdoor kitchen and sunsets over the desert hills.', agent: 'Daniel Reyes', amenities: AMENITIES.slice(0, 8) },
  { id: 9, name: 'Willow Rise', type: 'Residential', deal: 'Buy', price: 1_190_000, city: 'Colorado', address: '64 Willow Rise, Boulder', beds: 3, baths: 2, garage: 1, area: 210, view: 'Garden', cover: IMG.h12, gallery: [IMG.i3, IMG.i2, IMG.i1, IMG.i4], blurb: 'Calm and light-filled, with a lap pool, landscaped garden and mountain views from the main suite.', agent: 'Maya Okafor', amenities: AMENITIES.slice(3, 9) },
  { id: 10, name: 'Palm Terrace', type: 'Villa', deal: 'Rent', price: 3_200_000, city: 'Florida', address: '9 Palm Terrace, Miami Beach', beds: 5, baths: 5, garage: 2, area: 420, view: 'Ocean', cover: IMG.h1, gallery: [IMG.i1, IMG.i4, IMG.i5, IMG.i2], blurb: 'White stucco, deep terraces and palms on every side: a resort-grade villa a minute from the sand.', agent: 'Ivy Laurent', amenities: AMENITIES },
  { id: 11, name: 'Northgate House', type: 'House', deal: 'Sell', price: 860_000, city: 'Washington', address: '27 Northgate Blvd, Spokane', beds: 3, baths: 2, garage: 1, area: 190, view: 'Garden', cover: IMG.h9, gallery: [IMG.i2, IMG.i3, IMG.i1, IMG.i5], blurb: 'A classic family house on a quiet street, freshly renovated with a south-facing garden.', agent: 'Theo Marsh', amenities: AMENITIES.slice(0, 3) },
  { id: 12, name: 'Glasshouse No. 5', type: 'House', deal: 'Buy', price: 2_780_000, city: 'California', address: '5 Glasshouse Lane, Palo Alto', beds: 4, baths: 4, garage: 2, area: 350, view: 'Garden', cover: IMG.h5, gallery: [IMG.i5, IMG.i2, IMG.i4, IMG.i1], blurb: 'A crisp modernist volume with sliding glass walls opening the living space onto a sculpted lawn.', agent: 'Daniel Reyes', amenities: AMENITIES.slice(0, 8) },
]

export const HERO_SLIDES = [
  { src: IMG.h1, name: 'Palm Terrace', place: 'Miami Beach', price: '$3.2M' },
  { src: IMG.h2, name: 'Linden Court', place: 'Coral Gables', price: '$1.68M' },
  { src: IMG.h3, name: 'Casa Solenne', place: 'Malibu', price: '$2.45M' },
  { src: IMG.h4, name: 'Desert Bloom', place: 'Scottsdale', price: '$2.15M' },
  { src: IMG.h10, name: 'Pacific Crest', place: 'Big Sur', price: '$4.8M' },
  { src: IMG.h6, name: 'Cedar Hollow', place: 'Bend', price: '$1.95M' },
  { src: IMG.h7, name: 'Atrium Residence', place: 'Austin', price: '$1.34M' },
  { src: IMG.h5, name: 'Glasshouse No. 5', place: 'Palo Alto', price: '$2.78M' },
]

export const AGENTS = [
  { name: 'Maya Okafor', role: 'Senior Agent · Malibu', photo: IMG.p1, sold: 214, email: 'maya@vesta-estates.com' },
  { name: 'Theo Marsh', role: 'Luxury Homes · Miami', photo: IMG.p2, sold: 187, email: 'theo@vesta-estates.com' },
  { name: 'Ivy Laurent', role: 'City Apartments · New York', photo: IMG.p3, sold: 162, email: 'ivy@vesta-estates.com' },
  { name: 'Daniel Reyes', role: 'Coastal Estates · Big Sur', photo: IMG.p4, sold: 198, email: 'daniel@vesta-estates.com' },
]

export const CITIES = [
  { name: 'New York', homes: 210, img: '1514565131-fce0801e5785' },
  { name: 'Dubai', homes: 98, img: '1512453979798-5ea266f8880c' },
  { name: 'Paris', homes: 87, img: '1502602898657-3e91760cbb34' },
  { name: 'London', homes: 156, img: '1513635269975-59663e0ac1ad' },
  { name: 'Los Angeles', homes: 124, img: '1515263487990-61b07816b324' },
  { name: 'Miami', homes: 143, img: '1506973035872-a4ec16b8e8d9' },
]

export const fmtPrice = (n: number) =>
  n >= 1_000_000 ? `$${+(n / 1_000_000).toFixed(2)}M` : `$${Math.round(n / 1000)}K`
