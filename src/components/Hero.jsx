import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND_CONFIG } from '../config'
import { sound } from '../utils/sound'
import { Volume2, VolumeX, Sparkles, ChevronDown, Flame } from 'lucide-react'

const TOTAL_FRAMES = BRAND_CONFIG.totalFrames

function getFrameUrl(i) {
  const num = String(i).padStart(3, '0')
  return `/frames/frame_${num}.webp`
}

export default function Hero({ onExploreProducts, onFindStores }) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const imagesRef = useRef([])
  const currentFrameRef = useRef(0)
  const targetFrameRef = useRef(0)
  const isVisibleRef = useRef(true)
  const animFrameIdRef = useRef(null)

  const [loaded, setLoaded] = useState(false)
  const [loadPct, setLoadPct] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isMuted, setIsMuted] = useState(sound.isMuted())

  // ── 1. Preload 80 Frames (Memory-safe) ───────────────────────
  useEffect(() => {
    let mounted = true
    let loadedCount = 0
    const imgs = new Array(TOTAL_FRAMES)

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image()
      img.src = getFrameUrl(i)
      
      const onDone = () => {
        if (!mounted) return
        loadedCount++
        setLoadPct(Math.round((loadedCount / TOTAL_FRAMES) * 100))
        if (loadedCount === TOTAL_FRAMES) {
          setLoaded(true)
        }
      }

      img.onload = onDone
      img.onerror = onDone // Safety fallback
      imgs[i - 1] = img
    }

    imagesRef.current = imgs

    return () => {
      mounted = false
    }
  }, [])

  // ── 2. High-Performance Canvas Renderer with Cover-Fit ──────
  const renderFrame = useCallback((frameIdx) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const img = imagesRef.current[frameIdx]
    if (!img || !img.complete || img.naturalWidth === 0) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const displayWidth = canvas.clientWidth
    const displayHeight = canvas.clientHeight

    if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
      canvas.width = displayWidth * dpr
      canvas.height = displayHeight * dpr
    }

    ctx.save()
    ctx.scale(dpr, dpr)

    // Math for cover fit
    const imgRatio = img.naturalWidth / img.naturalHeight
    const canvasRatio = displayWidth / displayHeight
    let renderW, renderH, renderX, renderY

    if (canvasRatio > imgRatio) {
      renderW = displayWidth
      renderH = displayWidth / imgRatio
      renderX = 0
      renderY = (displayHeight - renderH) / 2
    } else {
      renderH = displayHeight
      renderW = displayHeight * imgRatio
      renderX = (displayWidth - renderW) / 2
      renderY = 0
    }

    ctx.clearRect(0, 0, displayWidth, displayHeight)
    ctx.drawImage(img, renderX, renderY, renderW, renderH)
    ctx.restore()
  }, [])

  // ── 3. Smooth Lerp Animation Loop (60fps No-Jitter) ─────────
  useEffect(() => {
    if (!loaded) return

    let lastRendered = -1

    const loop = () => {
      if (isVisibleRef.current) {
        // Linear interpolation towards target frame
        const diff = targetFrameRef.current - currentFrameRef.current
        if (Math.abs(diff) > 0.01) {
          currentFrameRef.current += diff * 0.18
        } else {
          currentFrameRef.current = targetFrameRef.current
        }

        const frameToDraw = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(0, Math.round(currentFrameRef.current))
        )

        if (frameToDraw !== lastRendered) {
          renderFrame(frameToDraw)
          lastRendered = frameToDraw
        }
      }

      animFrameIdRef.current = requestAnimationFrame(loop)
    }

    animFrameIdRef.current = requestAnimationFrame(loop)

    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current)
      }
    }
  }, [loaded, renderFrame])

  // ── 4. Scroll Listener to Target Frame ───────────────────────
  useEffect(() => {
    if (!loaded) return

    const handleScroll = () => {
      const container = containerRef.current
      if (!container) return

      const rect = container.getBoundingClientRect()
      const scrollableDist = container.offsetHeight - window.innerHeight

      if (scrollableDist <= 0) return

      const scrolled = -rect.top
      const progress = Math.min(1, Math.max(0, scrolled / scrollableDist))
      
      setScrollProgress(progress)
      targetFrameRef.current = progress * (TOTAL_FRAMES - 1)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // initial calculation

    return () => window.removeEventListener('scroll', handleScroll)
  }, [loaded])

  // ── 5. IntersectionObserver to Halt Render When Scrolled Past
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting
      },
      { threshold: 0 }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  const handleToggleSound = () => {
    const unmuted = sound.toggleMute()
    setIsMuted(!unmuted)
  }

  return (
    <>
      {/* ── Brand Preloader Screen ─────────────────────────────── */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#06080B]"
          >
            <div className="relative mb-8 flex items-center justify-center">
              {/* Outer Pulse Glow */}
              <div className="absolute w-40 h-40 rounded-full bg-cyan-500/20 blur-2xl animate-pulse" />
              
              {/* Markhor Spiral Horn Emblem */}
              <div className="relative z-10 w-24 h-24 rounded-2xl glass-panel-electric flex items-center justify-center border border-cyan-400/40">
                <span className="font-display text-5xl text-cyan-400 tracking-wider">M</span>
              </div>
            </div>

            <h1 className="font-display text-4xl md:text-5xl tracking-[0.25em] text-white mb-2">
              MARKHOR
            </h1>
            <p className="font-alt text-xs uppercase tracking-[0.35em] text-[#FFB800] mb-8 font-bold">
              THE WILD POWER · PAKISTAN
            </p>

            {/* Futuristic Progress Bar */}
            <div className="w-64 max-w-[80vw] h-1.5 bg-white/10 rounded-full overflow-hidden mb-4 p-0.5 border border-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-amber-400"
                style={{ width: `${loadPct}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>

            <div className="flex items-center gap-2 font-alt text-xs text-neutral-400 tracking-widest uppercase">
              <span>Igniting Wild Energy</span>
              <span className="text-cyan-400 font-bold">{loadPct}%</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 400vh Scroll-Scrubbing Zone ──────────────────────── */}
      <section
        ref={containerRef}
        className="relative w-full"
        style={{ height: '380vh' }}
      >
        {/* Sticky Canvas Viewport */}
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[#06080B]">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover"
          />

          {/* Cinematic Vignette Gradients */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#06080B] via-transparent to-[#06080B]/50" />
          <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-transparent via-[#06080B]/30 to-[#06080B]/90" />

          {/* Sound & Audio Control */}
          <button
            onClick={handleToggleSound}
            className="absolute top-24 right-6 z-30 flex items-center gap-2 px-3.5 py-2 rounded-full glass-panel border border-white/10 text-xs font-alt tracking-wider text-neutral-300 hover:text-cyan-400 hover:border-cyan-400/40 transition-all cursor-pointer"
            title={isMuted ? 'Enable Sound FX' : 'Mute Sound FX'}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} className="text-cyan-400 animate-pulse" />}
            <span className="hidden sm:inline uppercase">{isMuted ? 'Sound Off' : 'Audio On'}</span>
          </button>

          {/* ── Milestone Dynamic Narrative Overlays ────────────── */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center px-6">
            
            {/* MILESTONE 1: 0% - 25% (Initial Grand Intro) */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-all duration-700 ${
                scrollProgress < 0.28 ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
              }`}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="badge-tag badge-electric mb-4"
              >
                <Flame size={14} />
                <span>One Nation · One Energy</span>
              </motion.div>

              <h1 className="font-display text-6xl sm:text-8xl md:text-9xl text-white tracking-[0.08em] leading-none mb-3 drop-shadow-[0_0_50px_rgba(0,195,255,0.4)]">
                MARKHOR
              </h1>

              <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mb-4" />

              <p className="font-alt font-bold text-xl sm:text-2xl md:text-3xl text-cyan-300 tracking-[0.25em] uppercase mb-2">
                THE WILD POWER
              </p>

              <p className="max-w-xl text-neutral-300 text-sm sm:text-base font-body tracking-wide drop-shadow-md">
                Born in Pakistan. Engineered with alpine taurine & relentless raw spirit to fuel the bold.
              </p>

              {/* Scroll Down Indicator */}
              <div className="absolute bottom-10 flex flex-col items-center gap-2">
                <span className="font-alt text-xs uppercase tracking-[0.25em] text-neutral-400">
                  Scroll to Experience
                </span>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                  className="w-8 h-8 rounded-full glass-panel flex items-center justify-center text-cyan-400"
                >
                  <ChevronDown size={18} />
                </motion.div>
              </div>
            </div>

            {/* MILESTONE 2: 30% - 55% (Born in Karakoram / Raw Ingredients) */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-all duration-700 ${
                scrollProgress >= 0.28 && scrollProgress < 0.62
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-95 pointer-events-none'
              }`}
            >
              <div className="badge-tag badge-amber mb-4">
                <Sparkles size={14} />
                <span>Alpine Formula</span>
              </div>

              <h2 className="font-display text-5xl sm:text-7xl md:text-8xl text-white tracking-[0.06em] leading-none mb-4">
                BORN IN THE <span className="text-[#FFB800] neon-amber">KARAKORAM</span>
              </h2>

              <p className="max-w-2xl text-neutral-200 text-base sm:text-lg font-body leading-relaxed mb-6">
                1000mg Pharmaceutical-Grade Taurine, Vitamin B-Complex, and clean alpine energy matrix.
                Zero crash. Maximum velocity.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-alt tracking-widest text-neutral-300 uppercase">
                <span className="px-3.5 py-1.5 rounded-md glass-panel border border-amber-400/30">1000mg Taurine</span>
                <span className="px-3.5 py-1.5 rounded-md glass-panel border border-cyan-400/30">B-Vitamin Fuel</span>
                <span className="px-3.5 py-1.5 rounded-md glass-panel border border-emerald-400/30">100% Halal Certified</span>
              </div>
            </div>

            {/* MILESTONE 3: 65% - 100% (Fueling Pakistan's Champions & Action CTA) */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-all duration-700 pointer-events-auto ${
                scrollProgress >= 0.62 ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
              }`}
            >
              <div className="badge-tag badge-electric mb-4">
                <Flame size={14} />
                <span>Official Beverage Partner</span>
              </div>

              <h2 className="font-display text-5xl sm:text-7xl md:text-8xl text-white tracking-[0.05em] leading-none mb-4">
                UNLEASH THE <span className="text-cyan-400 neon-electric">BEAST WITHIN</span>
              </h2>

              <p className="max-w-xl text-neutral-300 text-base sm:text-lg font-body mb-8">
                From street crickets to global world records. Join Shahid Afridi and Pakistan's top athletes fueling their ambitions.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <button
                  onClick={() => {
                    sound.playClick()
                    onExploreProducts?.()
                  }}
                  className="btn-primary btn-electric w-full sm:w-auto"
                >
                  Explore Flavour Lineup
                </button>
                <button
                  onClick={() => {
                    sound.playClick()
                    onFindStores?.()
                  }}
                  className="btn-primary btn-outline-white w-full sm:w-auto"
                >
                  Find Stores Near You
                </button>
              </div>
            </div>

          </div>

          {/* ── Scroll Progress Scrubbing Bar (Bottom) ──────────── */}
          <div className="absolute bottom-4 left-8 right-8 z-30 flex items-center gap-4">
            <span className="font-alt text-[11px] uppercase tracking-widest text-neutral-400">
              Scrub {Math.round(scrollProgress * 100)}%
            </span>
            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-sky-500 to-amber-400"
                style={{ width: `${scrollProgress * 100}%` }}
              />
            </div>
            <span className="font-alt text-[11px] uppercase tracking-widest text-cyan-400">
              Markhor Reel
            </span>
          </div>

        </div>
      </section>
    </>
  )
}
