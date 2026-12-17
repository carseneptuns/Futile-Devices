
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import AuthorSection from '../sections/AuthorSection.jsx'
import CastPreview from '../sections/CastPreview.jsx'
import Hero from '../sections/Hero.jsx'
import Introduction from '../sections/Introduction.jsx'
import IntroductionMusicPlayer from '../sections/IntroductionMusicPlayer.jsx'

export default function Home() {
  useDocumentTitle()

  return (
    <>
      <Hero />
      <Introduction />
      <IntroductionMusicPlayer />
      <CastPreview />
      <AuthorSection />
    </>
  )
}
