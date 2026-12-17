import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import api, { errorMessage } from '../lib/api'
import CastCard from './CastCard'
import { Loading, ErrorBox, Empty } from './AsyncState'

export default function CastSection() {
  const [cast, setCast] = useState(null)
  const [error, setError] = useState('')

  const load = useCallback(() => {
    setError('')
    setCast(null)
    api
      .get('/cast', { params: { featured: 1 } })
      .then((r) => setCast(r.data))
      .catch((e) => setError(errorMessage(e)))
  }, [])

  useEffect(load, [load])

  return (
    <section id="cast" className="bg-paperDeep px-6 py-28 md:px-14 md:py-36">
      <div className="mx-auto max-w-7xl">
        <p className="label mb-4 text-terracotta">The Cast</p>
        <h2 className="max-w-2xl font-display text-5xl font-light italic leading-tight md:text-7xl">
          The faces of the summer
        </h2>

        {error ? (
          <ErrorBox message={error} onRetry={load} />
        ) : !cast ? (
          <Loading label="Loading cast" />
        ) : cast.length === 0 ? (
          <Empty>No cast members yet. Run seed.py to add them.</Empty>
        ) : (
          <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
            {cast.map((m, i) => (
              <CastCard key={m.slug} member={m} index={i} />
            ))}
          </div>
        )}

        <div className="mt-20 flex justify-center">
          <Link
            to="/cast"
            className="label group inline-flex items-center gap-3 bg-ink px-8 py-4 text-paper transition-colors hover:bg-terracotta"
          >
            View More
            <ArrowRight size={16} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
