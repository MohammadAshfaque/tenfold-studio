import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, ChevronsUpDown } from 'lucide-react'
import { cx, ease } from './ui'

export function Dropdown({
  value, options, onChange, icon, className, align = 'left', compact, up,
}: { value: string; options: string[]; onChange: (v: string) => void; icon?: ReactNode; className?: string; align?: 'left' | 'right'; compact?: boolean; up?: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc) }
  }, [open])

  return (
    <div ref={ref} className={cx('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={cx(
          'flex w-full items-center gap-2.5 rounded-xl text-left text-[13px] transition-all duration-300',
          compact ? 'h-9 px-2 hover:bg-mist' : 'h-11 bg-mist px-3.5 hover:bg-line/70',
          open && !compact && 'bg-canvas ring-1 ring-ink',
        )}
      >
        {icon && <span className="text-muted">{icon}</span>}
        <span className="flex-1 truncate">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={value} className="block" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: 0.2 }}>
              {value}
            </motion.span>
          </AnimatePresence>
        </span>
        <ChevronsUpDown className="h-3.5 w-3.5 text-muted" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: up ? 6 : -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.25, ease }}
            className={cx(
              cx('absolute z-30', up ? 'bottom-[calc(100%+6px)]' : 'top-[calc(100%+6px)]'),
              'z-30 max-h-64 min-w-full overflow-auto rounded-2xl border border-line bg-canvas p-1.5 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.25)]',
              align === 'right' ? 'right-0 origin-top-right' : 'left-0 origin-top-left',
            )}
            role="listbox"
          >
            {options.map((o, i) => (
              <motion.li key={o} initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.025 }}>
                <button
                  type="button"
                  onClick={() => { onChange(o); setOpen(false) }}
                  className={cx('flex w-full items-center justify-between gap-6 whitespace-nowrap rounded-xl px-3 py-2 text-left text-[13px] transition-colors', o === value ? 'bg-mist font-medium' : 'hover:bg-mist')}
                >
                  {o}
                  {o === value && <Check className="h-3.5 w-3.5" />}
                </button>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
