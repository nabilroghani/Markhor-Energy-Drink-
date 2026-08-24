import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND_CONFIG } from '../config'
import { sound } from '../utils/sound'
import { Menu, X, MapPin, Volume2, VolumeX, Sparkles, ChevronRight } from 'lucide-react'

export default function Navbar({ activePage, setActivePage }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isMuted, setIsMuted] = useState(sound.isMuted())

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'story', label: 'The Markhor Era' },
    { id: 'ambassadors', label: 'Ambassadors' },
    { id: 'distribution', label: 'Where to Buy' },
    { id: 'contact', label: 'Contact' },
  ]

  const handleNavClick = (pageId) => {
    sound.playClick()
    setActivePage(pageId)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleToggleSound = () => {
    const unmuted = sound.toggleMute()
    setIsMuted(!unmuted)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled || activePage !== 'home'
            ? 'glass-panel border-b border-white/10 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'bg-gradient-to-b from-[#06080B]/90 via-[#06080B]/40 to-transparent py-5'
        }`}
      >
        <div className="container-custom flex items-center justify-between">
          
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group text-left cursor-pointer border-none bg-transparent"
            onMouseEnter={() => sound.playHover()}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-sky-700 flex items-center justify-center font-display text-2xl text-black font-bold shadow-[0_0_20px_rgba(0,195,255,0.4)] group-hover:scale-105 transition-transform">
              M
            </div>
            <div>
              <div className="font-display text-2xl tracking-[0.2em] text-white group-hover:text-cyan-400 transition-colors leading-none">
                MARKHOR
              </div>
              <div className="font-alt text-[10px] tracking-[0.3em] uppercase text-[#FFB800] font-bold">
                The Wild Power
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/[0.04] p-1.5 rounded-full border border-white/10 backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = activePage === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  onMouseEnter={() => sound.playHover()}
                  className={`relative px-4 py-2 rounded-full font-alt text-xs font-bold tracking-[0.14em] uppercase transition-all cursor-pointer ${
                    isActive
                      ? 'text-[#06080B]'
                      : 'text-neutral-300 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-sky-400 rounded-full shadow-[0_0_15px_rgba(0,195,255,0.5)]"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Right Action Items */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Sound Toggle */}
            <button
              onClick={handleToggleSound}
              className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-neutral-300 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors cursor-pointer"
              title={isMuted ? 'Turn Sound FX On' : 'Turn Sound FX Off'}
            >
              {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} className="text-cyan-400" />}
            </button>

            {/* Where to Buy Quick Button */}
            <button
              onClick={() => handleNavClick('distribution')}
              onMouseEnter={() => sound.playHover()}
              className="btn-primary btn-electric text-xs py-2.5 px-5 flex items-center gap-2"
            >
              <MapPin size={15} />
              <span>Where to Buy</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={handleToggleSound}
              className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-neutral-300"
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} className="text-cyan-400" />}
            </button>

            <button
              onClick={() => {
                sound.playClick()
                setMobileMenuOpen(!mobileMenuOpen)
              }}
              className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-white cursor-pointer border border-white/10"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </header>

      {/* ── Mobile Slide-Out Drawer ────────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 pt-24 pb-8 px-6 bg-[#06080B]/98 backdrop-blur-2xl flex flex-col justify-between lg:hidden"
          >
            <div className="flex flex-col gap-2">
              <div className="font-alt text-xs uppercase tracking-[0.25em] text-[#FFB800] font-bold mb-2">
                Navigation
              </div>

              {navItems.map((item) => {
                const isActive = activePage === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between p-4 rounded-xl text-left font-alt text-base tracking-[0.12em] uppercase font-bold transition-all ${
                      isActive
                        ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-400/30'
                        : 'text-neutral-200 hover:bg-white/[0.05]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight size={18} className={isActive ? 'text-cyan-400' : 'text-neutral-500'} />
                  </button>
                )
              })}
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
              <button
                onClick={() => handleNavClick('distribution')}
                className="btn-primary btn-electric w-full justify-center text-sm py-3.5"
              >
                <MapPin size={16} />
                <span>Find Retailers & Outlets</span>
              </button>

              <p className="text-center font-alt text-xs text-neutral-500 tracking-wider">
                Markhor Energy Drink · Peshawar, Pakistan
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
