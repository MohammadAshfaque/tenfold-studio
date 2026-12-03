import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring } from 'motion/react'
import { ease } from './ui'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-white mix-blend-difference" />
}

/** Soft follower dot that grows into a labelled bubble over [data-cursor] elements. */
export function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })
  const [label, setLabel] = useState<string | null>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY)
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor]')
      setLabel(el?.dataset.cursor ?? null)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  if (!enabled) return null
  return (
    <motion.div style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[90]">
      <motion.div
        animate={{ width: label ? 76 : 0, height: label ? 76 : 0, opacity: label ? 1 : 0 }}
        transition={{ duration: 0.35, ease }}
        className="grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#d6f36b] text-[12px] font-semibold text-[#0d0d0d] shadow-xl"
      >
        <AnimatePresence>{label && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>{label}</motion.span>}</AnimatePresence>
      </motion.div>
    </motion.div>
  )
}

