import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { MainLayout } from './components/layout/MainLayout'
import { HomePage } from './pages/HomePage'
import { TokenomicsPage } from './pages/TokenomicsPage'
import { DigitalWardrobePage } from './pages/DigitalWardrobePage'
import { NFTSocialPage } from './pages/NFTSocialPage'
import { OnchainFashionPage } from './pages/OnchainFashionPage'
import { EcosystemPage } from './pages/EcosystemPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { Toaster } from './components/ui/sonner'

// Placeholder pages
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="p-8 flex items-center justify-center h-[calc(100vh-160px)]">
    <div className="text-center space-y-4">
      <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto primary-glow">
        <span className="text-4xl">🏗️</span>
      </div>
      <h1 className="text-4xl font-display font-bold text-primary">{title}</h1>
      <p className="text-muted-foreground max-w-md mx-auto">
        We are building the most immersive multi-chain Web3 experience. This section will be live soon.
      </p>
    </div>
  </div>
)

export default function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tokenomics" element={<TokenomicsPage />} />
          <Route path="/wardrobe" element={<DigitalWardrobePage />} />
          <Route path="/fashion" element={<OnchainFashionPage />} />
          <Route path="/social" element={<NFTSocialPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/ecosystem" element={<EcosystemPage />} />
        </Routes>
      </MainLayout>
      <Toaster position="bottom-right" richColors />
    </Router>
  )
}