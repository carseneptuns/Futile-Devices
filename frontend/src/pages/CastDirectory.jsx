import CastCard from '../components/CastCard.jsx'
import { ErrorMessage, Loading } from '../components/States.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useFetch } from '../hooks/useFetch.js'
import { getCast } from '../services/archive.js'

export default function CastDirectory() {
  useDocumentTitle('Cast')
  const { data, error, loading, retry } = useFetch(getCast)

  return (
    <div className="page">
      <h1 className="page-title">Cast directory</h1>
      <p className="lede">The people of the house and those who passed through it.</p>
      {loading && <Loading />}
      {error && <ErrorMessage error={error} onRetry={retry} />}
      {data?.length === 0 && <p className="mt-10">No cast members yet. Run the seed command.</p>}
      <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {data?.map((member) => (
          <CastCard key={member.slug} member={member} headingLevel="h2" />
        ))}
      </div>
    </div>
  )
}
