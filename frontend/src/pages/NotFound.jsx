import { Link } from 'react-router-dom'

import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <div className="flex min-h-[80svh] flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-display font-bold tracking-tight text-4xl">Page not found</h1>
      <Link to="/" className="btn">
        Back to the beginning
      </Link>
    </div>
  )
}
