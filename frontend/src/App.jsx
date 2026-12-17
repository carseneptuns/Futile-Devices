import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'

import ErrorBoundary from './components/ErrorBoundary.jsx'
import Layout from './components/Layout.jsx'
import { Loading } from './components/States.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const CastDirectory = lazy(() => import('./pages/CastDirectory.jsx'))
const CastDetail = lazy(() => import('./pages/CastDetail.jsx'))
const Places = lazy(() => import('./pages/Places.jsx'))
const Postcard = lazy(() => import('./pages/Postcard.jsx'))
const Notes = lazy(() => import('./pages/Notes.jsx'))
const LaFoto = lazy(() => import('./pages/LaFoto.jsx'))
const MysteryOfLove = lazy(() => import('./pages/MysteryOfLove.jsx'))
const VisionOfGideon = lazy(() => import('./pages/VisionOfGideon.jsx'))
const SystemStatus = lazy(() => import('./pages/SystemStatus.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const SpeakOrDie = lazy(() => import('./pages/SpeakOrDie.jsx'))

export default function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loading className="min-h-svh" />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="cast" element={<CastDirectory />} />
            <Route path="cast/:slug" element={<CastDetail />} />
            <Route path="place" element={<Places />} />
            <Route path="place/:slug" element={<Places />} />
            <Route path="postcard" element={<Postcard />} />
            <Route path="notes" element={<Notes />} />
            <Route path="la-foto" element={<LaFoto />} />
            <Route path="mystery-of-love" element={<MysteryOfLove />} />
            <Route path="vision-of-gideon" element={<VisionOfGideon />} />
            <Route path="status" element={<SystemStatus />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/speak-or-die" element={<SpeakOrDie />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}