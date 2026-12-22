import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import DynamicBackground from './components/DynamicBackground'
import Header from './components/Header'
import Hero from './components/Hero'
import ExploreWorld from './components/ExploreWorld'
import Episodes from './components/Episodes'
import About from './components/About'
import Footer from './components/Footer'
import GamePage from './pages/GamePage'
import VacationGamePage from './pages/VacationGamePage'
import FarmDaysPage from './pages/FarmDaysPage'
import NugsPondPage from './pages/NugsPondPage'
import GamesPage from './pages/GamesPage'
import StoriesPage from './pages/StoriesPage'
import StoryPage from './pages/StoryPage'
import SongsPage from './pages/SongsPage'
import SongstoneQuestPage from './pages/SongstoneQuestPage'

function HomePage() {
  return (
    <>
      <Hero />
      <ExploreWorld />
      <Episodes />
      <About />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <div className="app">
          <DynamicBackground />
          <a href="#main-content" className="skip-to-content">
            Skip to content
          </a>
          <Header />
          <main id="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/games" element={<GamesPage />} />
              <Route path="/game" element={<GamePage />} />
              <Route path="/vacation" element={<VacationGamePage />} />
              <Route path="/nugs-pond" element={<NugsPondPage />} />
              <Route path="/stories" element={<StoriesPage />} />
              <Route path="/stories/:slug" element={<StoryPage />} />
              <Route path="/farm-days" element={<FarmDaysPage />} />
              <Route path="/songstone-quest" element={<SongstoneQuestPage />} />
              <Route path="/songs" element={<SongsPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App
