import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

import Home from './pages/Home'
import HerJourney from './pages/HerJourney'
import Philosophy from './pages/Philosophy'
import ArtistStatement from './pages/ArtistStatement'
import PaperPipeMethod from './pages/PaperPipeMethod'
import WeavingProcess from './pages/WeavingProcess'
import LoomSeries from './pages/LoomSeries'
import LoomIWhite from './pages/LoomIWhite'
import LoomIRed from './pages/LoomIRed'
import Bespoke from './pages/Bespoke'
import Inquiry from './pages/Inquiry'
import Sustainability from './pages/Sustainability'
// import RelicDiaries from './pages/RelicDiaries'
// import TimeAndMemory from './pages/TimeAndMemory'
// import Licensing from './pages/Licensing'
// import SectorPage from './pages/SectorPage'
import PlaceholderPage from './pages/PlaceholderPage'
import NotFound from './pages/NotFound'

// Loaded only when the page is opened, so the 3D code does not slow down the rest of the site
const Car3D = lazy(() => import('./pages/Car3D'))

function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/her-journey" element={<HerJourney />} />
          <Route path="/philosophy" element={<Philosophy />} />
          <Route path="/artist-statement" element={<ArtistStatement />} />
          <Route path="/the-paper-pipe-method" element={<PaperPipeMethod />} />
          <Route path="/weaving-process" element={<WeavingProcess />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/the-loom-series" element={<LoomSeries />} />
          <Route path="/loom-i-white" element={<LoomIWhite />} />
          <Route path="/loom-i-red" element={<LoomIRed />} />
          <Route
            path="/3d-car"
            element={
              <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
                <Car3D />
              </Suspense>
            }
          />
          <Route path="/bespoke" element={<Bespoke />} />
          <Route path="/inquiry" element={<Inquiry />} />
          {/* Linked from the menu and the footer: shown as coming soon until their pages are ready */}
          <Route path="/relic-diaries" element={<PlaceholderPage title="Relic Diaries" />} />
          <Route path="/licensing" element={<PlaceholderPage title="Licensing" />} />
          {/* <Route path="/relic-diaries" element={<RelicDiaries />} /> */}
          {/* <Route path="/time-and-memory" element={<TimeAndMemory />} /> */}
          {/* <Route path="/paper-and-craft" element={<PlaceholderPage title="Paper & Craft" />} /> */}
          {/* <Route path="/vintage-aesthetics" element={<PlaceholderPage title="Vintage Aesthetics" />} /> */}
          {/* <Route path="/emotion-and-nostalgia" element={<PlaceholderPage title="Emotion & Nostalgia" />} /> */}
          {/* <Route path="/car-and-architecture" element={<PlaceholderPage title="Car & Architecture" />} /> */}
          {/* <Route path="/licensing" element={<Licensing />} /> */}
          {/* <Route path="/travel-and-lifestyle" element={<SectorPage sectorKey="travel-and-lifestyle" />} /> */}
          {/* <Route path="/advertising-and-branding" element={<SectorPage sectorKey="advertising-and-branding" />} /> */}
          {/* <Route path="/home-decore" element={<SectorPage sectorKey="home-decore" />} /> */}
          {/* <Route path="/art-and-craft-supplies" element={<SectorPage sectorKey="art-and-craft-supplies" />} /> */}
          {/* <Route path="/stationery-supplies" element={<SectorPage sectorKey="stationery-supplies" />} /> */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
