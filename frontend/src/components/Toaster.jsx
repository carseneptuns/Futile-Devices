import { AnimatePresence, motion } from 'framer-motion'
import { useToast } from '../store/toast'

export default function Toaster() {
  const toasts = useToast((s) => s.toasts)
  const dismiss = useToast((s) => s.dismiss)
  return (
    <div className="pointer-events-none fixed inset-x-0 top-20 z-[90] flex flex-col items-center gap-2 px-4">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.button
            key={t.id}
            layout
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            onClick={() => dismiss(t.id)}
            className={`pointer-events-auto max-w-md rounded-sm px-5 py-3 text-left font-serif text-base shadow-lg ${
              t.type === 'error'
                ? 'bg-terracotta text-paper'
                : t.type === 'success'
                ? 'bg-olive text-paper'
                : 'bg-ink text-paper'
            }`}
          >
            {t.message}
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  )
}
