export function Loading({ className = 'py-24', label = 'Loading' }) {
  return (
    <div role="status" className={`flex items-center justify-center ${className}`}>
      <p className="text-lg motion-safe:animate-pulse">{label}…</p>
    </div>
  )
}

export function ErrorMessage({ error, onRetry, className = 'py-16' }) {
  return (
    <div role="alert" className={`flex flex-col items-center gap-4 text-center ${className}`}>
      <p className="text-lg">{error.message}</p>
      {onRetry && (
        <button type="button" className="btn" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  )
}
