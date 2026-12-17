import StatusRow from '../components/StatusRow.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useHealth } from '../hooks/useHealth.js'

export default function SystemStatus() {
  useDocumentTitle('System status')
  const { status, data, error, retry } = useHealth()
  // A database_unavailable error still proves that Flask itself answered.
  const apiUp = status === 'ready' || error?.code === 'database_unavailable'
  const apiState = status === 'loading' ? 'loading' : apiUp ? 'ready' : 'error'

  return (
    <div className="page max-w-xl">
      <h1 className="font-display font-bold tracking-tight text-4xl tracking-wide text-ink sm:text-5xl">FUTILE DEVICES</h1>
      <p className="mt-2 text-lg">The Beauty of Call Me by Your Name</p>

      <ul className="mt-12 border-t border-umber/20" aria-live="polite">
        <StatusRow
          label="Flask API"
          state={apiState}
          detail={{ loading: 'Checking', ready: 'Connected', error: 'Unreachable' }[apiState]}
        />
        <StatusRow
          label="MySQL"
          state={status}
          detail={
            status === 'ready'
              ? `${data.database.name} · ${data.database.version.split('-')[0]}`
              : { loading: 'Checking', error: 'Not connected' }[status]
          }
        />
      </ul>

      {error && (
        <div role="alert" className="mt-6">
          <p className="text-sm">{error.message}</p>
          <button
            type="button"
            onClick={retry}
            className="mt-4 cursor-pointer border border-umber px-6 py-2 text-xs tracking-[0.2em] uppercase hover:bg-umber hover:text-ivory"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  )
}
