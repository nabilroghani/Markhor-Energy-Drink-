import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { BrandManifesto, InteractiveCanExperience, AmbassadorBanner, QuickStoreLocator } from './components/HomeSections'
import ProductsPage from './pages/ProductsPage'
import StoryPage from './pages/StoryPage'
import AmbassadorsPage from './pages/AmbassadorsPage'
import DistributionPage from './pages/DistributionPage'
import ContactPage from './pages/ContactPage'
import Footer from './components/Footer'

export default function App() {
  const [activePage, setActivePage] = useState('home')

  // Hash-based routing sync for back/forward browser buttons
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      if (['home', 'products', 'story', 'ambassadors', 'distribution', 'contact'].includes(hash)) {
        setActivePage(hash)
      }
    }

    if (window.location.hash) {
      handleHashChange()
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navigateTo = (pageId) => {
    setActivePage(pageId)
    window.location.hash = pageId
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="bg-[#06080B] text-[#F2F5F9] min-h-screen flex flex-col selection:bg-cyan-400 selection:text-black">
      
      {/* Global Navigation Header */}
      <Navbar activePage={activePage} setActivePage={navigateTo} />

      {/* Main Content Router */}
      <main className="flex-1">
        {activePage === 'home' && (
          <>
            {/* Scroll-Scrubbing Cinematic Canvas Video Hero */}
            <Hero
              onExploreProducts={() => navigateTo('products')}
              onFindStores={() => navigateTo('distribution')}
            />

            {/* Brand Manifesto & "One Nation, One Drink" */}
            <BrandManifesto onNavigate={navigateTo} />

            {/* Interactive 3D Can Experience & Flavour Matrix */}
            <InteractiveCanExperience onSelectProduct={() => navigateTo('products')} />

            {/* Ambassadors & Athletes High-Impact Showcase */}
            <AmbassadorBanner onNavigate={navigateTo} />

            {/* Quick Store Locator & Retail Network Preview */}
            <QuickStoreLocator onNavigate={navigateTo} />
          </>
        )}

        {activePage === 'products' && (
          <ProductsPage
            onOrderInquiry={() => navigateTo('distribution')}
          />
        )}

        {activePage === 'story' && (
          <StoryPage onNavigate={navigateTo} />
        )}

        {activePage === 'ambassadors' && (
          <AmbassadorsPage />
        )}

        {activePage === 'distribution' && (
          <DistributionPage />
        )}

        {activePage === 'contact' && (
          <ContactPage />
        )}
      </main>

      {/* Global Brand Footer */}
      <Footer onNavigate={navigateTo} />

    </div>
  )
}
