import { useEffect, lazy, Suspense, type ComponentType } from 'react'
import Lenis from 'lenis'
import { MotionConfig } from 'motion/react'
import { useRoute } from './lib/router'
import { ToastHost } from './lib/toast'
import { Cursor, ScrollProgress } from './components/Chrome'
import { Agency } from './agency/Agency'

// Each niche demo is its own chunk, so the agency page stays light.
const DEMOS: Record<string, React.LazyExoticComponent<ComponentType>> = {
  'real-estate': lazy(() => import('./niches/realestate/RealEstate')),
  hvac: lazy(() => import('./niches/Hvac')),
  roofing: lazy(() => import('./niches/Roofing')),
  law: lazy(() => import('./niches/Law')),
  'med-spa': lazy(() => import('./niches/MedSpa')),
  accounting: lazy(() => import('./niches/Accounting')),
  dental: lazy(() => import('./niches/Dental')),
  'pest-control': lazy(() => import('./niches/Pest')),
  garage: lazy(() => import('./niches/Garage')),
  gym: lazy(() => import('./niches/Gym')),
  cafe: lazy(() => import('./niches/Cafe')),
}

function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) })
    ;(window as unknown as { lenis: Lenis }).lenis = lenis
    let raf = 0
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy() }
  }, [])
}

export default function App() {
  useSmoothScroll()
  const route = useRoute()
  const slug = route.startsWith('work/') ? route.slice(5) : ''
  const Demo = DEMOS[slug]

  useEffect(() => {
    const lenis = (window as unknown as { lenis?: Lenis }).lenis
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [slug])

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Suspense fallback={<div className="fixed inset-0 bg-[#0d0d0d]" />}>
        {Demo ? <Demo key={slug} /> : <Agency />}
      </Suspense>
      <ToastHost />
      <Cursor />
    </MotionConfig>
  )
}
