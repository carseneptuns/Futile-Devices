import { Loader2 } from 'lucide-react'

// Shared loading / error / empty states
export function Loading({ label = 'Loading…' }) {
  return (
    <div className="flex items-center justify-center gap-3 py-24 text-ink/60">
      <Loader2 className="animate-spin" size={18} />
      <span className="label">{label}</span>
    </div>
  )
}

export function ErrorBox({ message, onRetry }) {
  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <p className="font-serif text-xl italic text-terracotta">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="label mt-6 border border-ink px-5 py-3 hover:bg-ink hover:text-paper">
          Try again
        </button>
      )}
    </div>
  )
}

export function Empty({ children }) {
  return <p className="py-20 text-center font-serif text-xl italic text-ink/60">{children}</p>
}
