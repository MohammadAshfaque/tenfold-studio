import { useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Sparkles } from 'lucide-react'

let current: { id: number; msg: string } | null = null
let timer: number | undefined
const subs = new Set<() => void>()
const emit = () => subs.forEach((f) => f())

/** Fire-and-forget toast used by every demo for actions that would hit a backend. */
export function notify(msg: string) {
  current = { id: Date.now(), msg }
  emit()
  window.clearTimeout(timer)
  timer = window.setTimeout(() => { current = null; emit() }, 2600)
}

export function ToastHost() {
  const t = useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => current)
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[95] flex justify-center px-4">
      <AnimatePresence>
        {t && (
          <motion.div key={t.id} initial={{ y: 30, opacity: 0, scale: 0.92 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 16, opacity: 0, scale: 0.96 }} transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="flex items-center gap-3 rounded-full bg-[#0d0d0d] py-2 pl-2 pr-5 font-['Plus_Jakarta_Sans'] text-sm text-white shadow-2xl">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#d6f36b] text-[#0d0d0d]"><Sparkles className="h-3.5 w-3.5" /></span>
            {t.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
