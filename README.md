# Krafthouse Studio

Krafthouse Studio is a showcase site for a web agency that builds websites for local businesses. It has an agency home page plus eleven interactive demo websites, one per niche, each with its own palette, typography and signature interaction.

| Niche | Demo brand | Signature interaction |
|---|---|---|
| Real estate & property management | Vesta Estates | Listing filters, map search, owner portal |
| HVAC | Breezeline Air | Live thermostat hero, plan toggle, ZIP check |
| Roofing | Ridgeway Roofing | Roof-course cards, survey steps, roof estimator |
| Law firms | Harlow & Pierce | Practice-area hover previews, consult booking |
| Med spas | Maison Lune | Treatment bento, rotating "why us" orbit |
| Accounting | Ledgerly | Tax-savings estimator, package pricing |
| Dentists | BrightBay Dental | Before/after slider, slot booking |
| Pest control | Greenline Pest | Pest identifier, inspection form |
| Garage & auto | Torque & Co. | Live workshop board, quote builder |
| Gyms | Ironhaus | Class timetable, membership plan toggle |
| Cafés & bakeries | Ember & Oat | Order card with cart drawer, menu tabs, table booking |

All brands, reviews and prices are fictional, and every form is demo-only: nothing is sent anywhere.

## Stack

React 19, TypeScript, Vite, Tailwind CSS v4, Motion and Lenis smooth scrolling.

## Run locally

```bash
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

- Agency page: `#/`
- A demo: `#/work/<slug>`, for example `#/work/dental`

## Build

```bash
npm run build
```

The static site is written to `dist/`.

## Where things live

- `src/agency/`: the Krafthouse agency page
- `src/niches/`: one file (or folder) per niche demo, plus `registry.ts` listing them
- `src/kit/`: shared demo pieces (shell, nav, FAQ, footer)
- `src/components/`: shared UI and animation helpers
- `src/index.css`: per-niche theme colours and fonts
