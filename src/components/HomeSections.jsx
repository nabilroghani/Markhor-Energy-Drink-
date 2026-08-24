import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND_CONFIG } from '../config'
import { sound } from '../utils/sound'
import { 
  Zap, Award, ShieldCheck, MapPin, ChevronRight, Sparkles, 
  Flame, CheckCircle2, ArrowRight, Play, ExternalLink, Activity
} from 'lucide-react'

// ── 1. Brand Manifesto & Slogan Banner ─────────────────────────
export function BrandManifesto({ onNavigate }) {
  return (
    <section className="relative py-24 bg-[#06080B] overflow-hidden border-t border-b border-white/[0.06]">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7">
            <div className="badge-tag badge-amber mb-4">
              <Award size={14} />
              <span>Emerging Brand of the Year</span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl text-white tracking-wide leading-none mb-6">
              ONE NATION. <br />
              <span className="text-cyan-400 neon-electric">ONE ENERGY DRINK.</span>
            </h2>

            <p className="text-neutral-300 text-base sm:text-lg font-body leading-relaxed mb-6 max-w-2xl">
              From the rugged vertical cliffs of the northern peaks to the pulsating streets of Karachi and Lahore, 
              <strong> Markhor Energy Drink</strong> embodies the untamed spirit of Pakistan. 
              Founded by Chairman Nabil Afridi, we set out with a singular purpose: craft a homegrown stimulant beverage 
              that exceeds global standards in potency, purity, and bold character.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10">
              {BRAND_CONFIG.impactStats.map((stat, i) => (
                <div key={i} className="p-3 rounded-xl glass-panel">
                  <div className="font-display text-3xl sm:text-4xl text-[#FFB800] leading-none mb-1">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="font-alt text-xs font-bold uppercase tracking-wider text-neutral-300">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-neutral-500 mt-0.5">
                    {stat.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden glass-panel-electric p-8 border border-cyan-400/30">
              <div className="absolute top-0 right-0 p-4 opacity-10 font-display text-8xl text-cyan-400 pointer-events-none">
                MARKHOR
              </div>

              <div className="badge-tag badge-electric mb-4">
                <ShieldCheck size={14} />
                <span>Chairman's Vision</span>
              </div>

              <blockquote className="font-alt text-lg sm:text-xl text-neutral-200 leading-snug mb-6 font-semibold italic">
                "We didn't just create an energy drink — we created a symbol of Pakistani ambition. 
                Every drop fuels the dreamers, the athletes, and the champions who refuse to stay in second place."
              </blockquote>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div>
                  <div className="font-display text-xl text-white tracking-wider">
                    NABIL AFRIDI
                  </div>
                  <div className="font-alt text-xs uppercase tracking-widest text-[#FFB800]">
                    Chairman, Markhor Energy Drink
                  </div>
                </div>

                <button
                  onClick={() => {
                    sound.playClick()
                    onNavigate('story')
                  }}
                  className="btn-primary btn-outline-electric text-xs py-2 px-4"
                >
                  <span>Our Story</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

// ── 2. Interactive Product Flavour Switcher & Radar ────────────
export function InteractiveCanExperience({ onSelectProduct }) {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [showNutritionModal, setShowNutritionModal] = useState(false)
  const product = BRAND_CONFIG.products[selectedIdx]

  return (
    <section className="py-28 bg-[#090C12] relative overflow-hidden">
      {/* Dynamic Background Radial based on active product color */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none transition-all duration-700 opacity-25"
        style={{ backgroundColor: product.themeColor }}
      />

      <div className="container-custom relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="badge-tag badge-electric mb-4">
            <Zap size={14} />
            <span>The Product Lineup</span>
          </div>
          <h2 className="font-display text-5xl sm:text-7xl text-white tracking-wide leading-none mb-4">
            CHOOSE YOUR <span style={{ color: product.themeColor }}>VOLTAGE</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg">
            Four specialized formulations engineered for relentless energy, razor focus, and superior endurance.
          </p>
        </div>

        {/* Product Selection Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {BRAND_CONFIG.products.map((p, idx) => {
            const isSelected = selectedIdx === idx
            return (
              <button
                key={p.id}
                onClick={() => {
                  sound.playClick()
                  setSelectedIdx(idx)
                }}
                onMouseEnter={() => sound.playHover()}
                className={`px-5 py-3 rounded-xl font-alt text-xs font-bold tracking-[0.14em] uppercase transition-all cursor-pointer flex items-center gap-2.5 ${
                  isSelected
                    ? 'glass-panel border-2 text-white shadow-lg'
                    : 'bg-white/[0.04] text-neutral-400 hover:text-white hover:bg-white/[0.08] border border-transparent'
                }`}
                style={{
                  borderColor: isSelected ? p.themeColor : 'transparent',
                  boxShadow: isSelected ? `0 0 25px ${p.bgGlow}` : 'none',
                }}
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: p.themeColor }}
                />
                <span>{p.name}</span>
                <span className="text-[10px] opacity-60">({p.volume})</span>
              </button>
            )
          })}
        </div>

        {/* Main Product Showcase Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 shadow-2xl">
          
          {/* Can 3D Artwork Render */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-sm aspect-square flex items-center justify-center">
              {/* Pulsing Aura */}
              <div
                className="absolute inset-4 rounded-full blur-3xl opacity-40 transition-colors duration-700"
                style={{ backgroundColor: product.themeColor }}
              />

              <AnimatePresence mode="wait">
                <motion.img
                  key={product.id}
                  src={product.image}
                  alt={product.name}
                  initial={{ opacity: 0, scale: 0.85, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: -20 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="relative z-10 w-full h-full object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.9)]"
                />
              </AnimatePresence>
            </div>

            {/* Quick Badge */}
            <div className="mt-4 badge-tag" style={{ backgroundColor: `${product.themeColor}20`, color: product.themeColor, borderColor: `${product.themeColor}50` }}>
              <Sparkles size={13} />
              <span>{product.badge}</span>
            </div>
          </div>

          {/* Product Deep Dive & Flavor Profile */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="text-xs font-alt uppercase tracking-[0.25em] text-neutral-400 font-bold mb-1">
              {product.category} · {product.volume}
            </div>

            <h3 className="font-display text-4xl sm:text-5xl text-white tracking-wide mb-2">
              {product.name}
            </h3>

            <p className="font-alt font-semibold text-base mb-6" style={{ color: product.themeColor }}>
              {product.tagline}
            </p>

            <p className="text-neutral-300 font-body text-sm sm:text-base leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Live Flavor Profile Meters */}
            <div className="space-y-3.5 mb-8 p-6 rounded-2xl bg-black/40 border border-white/5">
              <div className="font-alt text-xs uppercase tracking-widest text-neutral-400 font-bold flex items-center gap-2 mb-2">
                <Activity size={14} className="text-cyan-400" />
                <span>Active Sensory Matrix</span>
              </div>

              {[
                { label: 'Energy Potency', value: product.flavorProfile.energy },
                { label: 'Taurine Concentration', value: product.flavorProfile.taurine },
                { label: 'Caffeine Surge', value: product.flavorProfile.caffeine },
                { label: 'Refreshment Finish', value: product.flavorProfile.refreshment },
              ].map((meter, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs font-alt uppercase tracking-wider mb-1">
                    <span className="text-neutral-300">{meter.label}</span>
                    <span className="font-bold" style={{ color: product.themeColor }}>{meter.value}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${meter.value}%` }}
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                      style={{ backgroundColor: product.themeColor }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Key Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {product.keyFeatures.slice(0, 4).map((feat, i) => (
                <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-300">
                  <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => {
                  sound.playClick()
                  setShowNutritionModal(true)
                }}
                className="btn-primary btn-outline-white text-xs py-3 px-5"
              >
                <span>View Nutrition Facts</span>
              </button>

              <button
                onClick={() => {
                  sound.playClick()
                  onSelectProduct?.(product.id)
                }}
                className="btn-primary text-xs py-3 px-6"
                style={{
                  background: `linear-gradient(135deg, ${product.themeColor}, ${product.accentColor})`,
                  color: '#06080B',
                }}
              >
                <span>Full Product Specs</span>
                <ChevronRight size={16} />
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* ── Nutrition Facts Modal ──────────────────────────────── */}
      <AnimatePresence>
        {showNutritionModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-panel p-8 rounded-2xl max-w-lg w-full border border-white/20 shadow-2xl relative"
            >
              <button
                onClick={() => setShowNutritionModal(false)}
                className="absolute top-4 right-4 text-neutral-400 hover:text-white font-alt text-lg cursor-pointer"
              >
                ✕
              </button>

              <div className="badge-tag badge-electric mb-3">
                <span>Official Nutritional Panel</span>
              </div>

              <h4 className="font-display text-3xl text-white mb-1">
                {product.name}
              </h4>
              <p className="font-alt text-xs text-neutral-400 uppercase tracking-widest mb-6">
                Serving Size: {product.nutrition.servingSize}
              </p>

              <div className="space-y-3 font-alt text-sm border-t border-b border-white/10 py-4 mb-6">
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-neutral-300">Energy (Calories)</span>
                  <span className="font-bold text-white">{product.nutrition.energy}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-neutral-300">Taurine</span>
                  <span className="font-bold text-cyan-400">{product.nutrition.taurine}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-neutral-300">Caffeine</span>
                  <span className="font-bold text-[#FFB800]">{product.nutrition.caffeine}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-neutral-300">Sugars</span>
                  <span className="font-bold text-white">{product.nutrition.sugars}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-neutral-300">Niacin (Vitamin B3)</span>
                  <span className="font-bold text-white">{product.nutrition.vitaminB3}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-neutral-300">Vitamin B6</span>
                  <span className="font-bold text-white">{product.nutrition.vitaminB6}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-neutral-300">Vitamin B12</span>
                  <span className="font-bold text-white">{product.nutrition.vitaminB12}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-neutral-300">Pantothenic Acid (B5)</span>
                  <span className="font-bold text-white">{product.nutrition.vitaminB5}</span>
                </div>
              </div>

              <div className="text-xs text-neutral-400 leading-relaxed mb-6">
                100% Halal certified. Sourced and manufactured according to ISO 22000 & HACCP standards. 
                Not recommended for children, pregnant women, or persons sensitive to caffeine.
              </div>

              <button
                onClick={() => setShowNutritionModal(false)}
                className="btn-primary btn-electric w-full justify-center text-xs py-3"
              >
                Close Nutritional Details
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  )
}

// ── 3. Brand Ambassadors High-Impact Banner ────────────────────
export function AmbassadorBanner({ onNavigate }) {
  return (
    <section className="py-24 bg-[#06080B] relative overflow-hidden">
      <div className="container-custom">
        
        {/* Banner Card */}
        <div className="relative rounded-3xl overflow-hidden glass-panel border border-cyan-400/20 shadow-2xl">
          
          {/* Background Athletes Graphic */}
          <div className="absolute inset-0 z-0">
            <img
              src="/images/athletes_banner.jpg"
              alt="Markhor Team Athletes"
              className="w-full h-full object-cover object-center opacity-40 scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#06080B] via-[#06080B]/85 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06080B] via-transparent to-transparent" />
          </div>

          <div className="relative z-10 p-8 sm:p-14 lg:p-20 max-w-2xl">
            <div className="badge-tag badge-amber mb-4">
              <Flame size={14} />
              <span>Team Markhor Champions</span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl text-white tracking-wide leading-none mb-4">
              FUELED BY <span className="text-cyan-400 neon-electric">LEGENDS</span>
            </h2>

            <p className="text-neutral-300 text-sm sm:text-base font-body leading-relaxed mb-6">
              From cricket legend <strong>Shahid "Boom Boom" Afridi</strong> and tape-ball sensation <strong>Taimour Mirza</strong> 
              to 60+ Guinness World Record holder <strong>Irfan Mehsood</strong> and Mr. Asia champion <strong>Ijaz Ahmad</strong>. 
              Pakistan's highest achievers trust Markhor for clean, explosive, uninterrupted power.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => {
                  sound.playClick()
                  onNavigate('ambassadors')
                }}
                className="btn-primary btn-amber text-xs py-3.5 px-6"
              >
                <span>Meet The Ambassadors</span>
                <ChevronRight size={16} />
              </button>

              <div className="flex items-center gap-2 font-alt text-xs text-neutral-400 tracking-wider">
                <span>Cricket · MMA · Fitness · Esports</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

// ── 4. Where to Buy Quick City Locator ─────────────────────────
export function QuickStoreLocator({ onNavigate }) {
  return (
    <section className="py-24 bg-[#090C12] border-t border-white/[0.06]">
      <div className="container-custom">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="badge-tag badge-electric mb-3">
              <MapPin size={14} />
              <span>Nationwide Availability</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl text-white tracking-wide leading-none">
              WHERE TO <span className="text-[#FFB800]">BUY MARKHOR</span>
            </h2>
          </div>

          <button
            onClick={() => {
              sound.playClick()
              onNavigate('distribution')
            }}
            className="btn-primary btn-outline-electric text-xs py-3 px-6 self-start md:self-auto"
          >
            <span>Open Interactive Store Finder</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRAND_CONFIG.distributionCities.slice(0, 6).map((city, idx) => (
            <div
              key={city.city}
              className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-cyan-400/40 transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-2xl text-white group-hover:text-cyan-400 transition-colors">
                  {city.city}
                </h3>
                <span className="font-alt text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                  {city.outlets}
                </span>
              </div>

              <div className="font-alt text-xs uppercase tracking-widest text-[#FFB800] mb-3">
                {city.province}
              </div>

              <div className="text-xs text-neutral-400 mb-4 space-y-1">
                <div className="text-neutral-500 text-[11px] uppercase font-bold tracking-wider">Key Retailers:</div>
                <div className="line-clamp-2">{city.retailers.join(' · ')}</div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-alt">
                <span className="text-neutral-400">{city.status}</span>
                <span className="text-cyan-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Locate <ChevronRight size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
