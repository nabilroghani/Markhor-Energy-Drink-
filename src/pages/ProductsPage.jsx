import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND_CONFIG } from '../config'
import { sound } from '../utils/sound'
import { Zap, Sparkles, CheckCircle2, ShieldCheck, ChevronRight, Activity, ShoppingBag, Calculator } from 'lucide-react'

export default function ProductsPage({ onOrderInquiry }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(BRAND_CONFIG.products[0])
  const [packQuantity, setPackQuantity] = useState(24) // 1 case = 24 cans

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'classic', label: 'Classic Stimulant' },
    { id: 'gold', label: 'Gold Reserve' },
    { id: 'zero', label: 'Zero Sugar' },
    { id: 'extreme90', label: '90 Extreme' },
  ]

  const filteredProducts = activeCategory === 'all'
    ? BRAND_CONFIG.products
    : BRAND_CONFIG.products.filter(p => p.id === activeCategory)

  // Estimated price calculator (PKR standard retail approx 150-180 PKR/can)
  const pricePerCan = selectedProduct.id === 'gold' ? 180 : 150
  const totalPrice = packQuantity * pricePerCan

  return (
    <div className="pt-28 pb-24 bg-[#06080B] min-h-screen">
      
      {/* Page Header */}
      <div className="container-custom mb-16 text-center">
        <div className="badge-tag badge-electric mb-4">
          <Zap size={14} />
          <span>The Official Portfolio</span>
        </div>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl text-white tracking-wide leading-none mb-4">
          MARKHOR <span className="text-cyan-400 neon-electric">PRODUCT LINEUP</span>
        </h1>
        <p className="text-neutral-300 max-w-2xl mx-auto text-base sm:text-lg font-body">
          Engineered for high-intensity athletic performance, late-night focus, and sustained energy. 
          100% Halal certified and crafted in Pakistan.
        </p>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => {
                  sound.playClick()
                  setActiveCategory(cat.id)
                }}
                className={`px-4 py-2 rounded-full font-alt text-xs uppercase font-bold tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-400 text-black shadow-[0_0_15px_rgba(0,195,255,0.4)]'
                    : 'glass-panel text-neutral-300 hover:text-white hover:border-cyan-400/40'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Products Grid */}
      <div className="container-custom mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((p) => {
            const isSelected = selectedProduct.id === p.id
            return (
              <div
                key={p.id}
                onClick={() => {
                  sound.playClick()
                  setSelectedProduct(p)
                }}
                className={`group glass-panel rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 cursor-pointer border ${
                  isSelected ? 'border-2 shadow-2xl scale-[1.02]' : 'border-white/10 hover:border-cyan-400/40 hover:-translate-y-1'
                }`}
                style={{
                  borderColor: isSelected ? p.themeColor : undefined,
                  boxShadow: isSelected ? `0 10px 30px ${p.bgGlow}` : undefined,
                }}
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-alt text-xs uppercase font-bold px-2.5 py-1 rounded-md bg-white/10 text-neutral-300">
                      {p.volume}
                    </span>
                    <span
                      className="font-alt text-xs font-bold px-2.5 py-1 rounded-md uppercase"
                      style={{ backgroundColor: `${p.themeColor}20`, color: p.themeColor }}
                    >
                      {p.badge}
                    </span>
                  </div>

                  {/* Can Image Preview */}
                  <div className="relative w-full aspect-square flex items-center justify-center mb-6">
                    <div
                      className="absolute inset-4 rounded-full blur-2xl opacity-30 group-hover:opacity-60 transition-opacity"
                      style={{ backgroundColor: p.themeColor }}
                    />
                    <img
                      src={p.image}
                      alt={p.name}
                      className="relative z-10 w-4/5 h-4/5 object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <h3 className="font-display text-2xl text-white tracking-wide mb-1 group-hover:text-cyan-400 transition-colors">
                    {p.name}
                  </h3>
                  <p className="font-alt text-xs uppercase tracking-wider text-neutral-400 font-bold mb-3">
                    {p.category}
                  </p>
                  <p className="text-neutral-400 text-xs line-clamp-3 leading-relaxed mb-6">
                    {p.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="font-alt text-xs font-bold" style={{ color: p.themeColor }}>
                    1000mg Taurine
                  </span>
                  <span className="text-xs font-alt uppercase font-bold text-white flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Inspect <ChevronRight size={14} />
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Selected Product Master Details Banner */}
      <div className="container-custom">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-4 flex flex-col items-center">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-64 h-64 object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
              />
              <div className="badge-tag mt-4" style={{ backgroundColor: `${selectedProduct.themeColor}20`, color: selectedProduct.themeColor }}>
                <span>{selectedProduct.badge}</span>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="font-alt text-xs uppercase tracking-widest text-neutral-400 font-bold mb-1">
                {selectedProduct.category} · {selectedProduct.volume} Slim Can
              </div>

              <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wide mb-2">
                {selectedProduct.name}
              </h2>

              <p className="font-alt font-semibold text-base mb-4" style={{ color: selectedProduct.themeColor }}>
                {selectedProduct.tagline}
              </p>

              <p className="text-neutral-300 text-sm leading-relaxed mb-8">
                {selectedProduct.description}
              </p>

              {/* Nutrition & Spec Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5">
                  <div className="text-[11px] font-alt uppercase text-neutral-400">Serving</div>
                  <div className="font-bold text-white text-sm mt-0.5">{selectedProduct.nutrition.servingSize}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5">
                  <div className="text-[11px] font-alt uppercase text-neutral-400">Energy</div>
                  <div className="font-bold text-cyan-400 text-sm mt-0.5">{selectedProduct.nutrition.energy}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5">
                  <div className="text-[11px] font-alt uppercase text-neutral-400">Taurine</div>
                  <div className="font-bold text-[#FFB800] text-sm mt-0.5">{selectedProduct.nutrition.taurine}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5">
                  <div className="text-[11px] font-alt uppercase text-neutral-400">Caffeine</div>
                  <div className="font-bold text-white text-sm mt-0.5">{selectedProduct.nutrition.caffeine}</div>
                </div>
              </div>

              {/* Wholesale / Case Order Simulator */}
              <div className="p-6 rounded-2xl bg-black/50 border border-white/10 mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 font-alt text-xs font-bold uppercase tracking-wider text-white">
                    <Calculator size={16} className="text-cyan-400" />
                    <span>Retail & Wholesale Case Calculator</span>
                  </div>
                  <span className="font-alt text-xs text-[#FFB800] font-bold">
                    Est. PKR {pricePerCan} / Can
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 mb-4">
                  {[24, 48, 120, 240, 1200].map((qty) => (
                    <button
                      key={qty}
                      onClick={() => {
                        sound.playClick()
                        setPackQuantity(qty)
                      }}
                      className={`px-3.5 py-1.5 rounded-lg font-alt text-xs uppercase font-bold transition-all cursor-pointer ${
                        packQuantity === qty
                          ? 'bg-cyan-400 text-black'
                          : 'bg-white/10 text-neutral-300 hover:text-white'
                      }`}
                    >
                      {qty} Cans {qty >= 240 ? '(Wholesale)' : ''}
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-sm">
                  <span className="text-neutral-400">Total Estimated Cost ({packQuantity} cans):</span>
                  <span className="font-display text-2xl text-cyan-400 tracking-wider">
                    PKR {totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => {
                    sound.playClick()
                    onOrderInquiry?.(selectedProduct.name, packQuantity)
                  }}
                  className="btn-primary btn-electric text-xs py-3.5 px-6"
                >
                  <ShoppingBag size={16} />
                  <span>Request Wholesale Quotation</span>
                </button>
                <div className="flex items-center gap-2 text-xs font-alt text-neutral-400">
                  <ShieldCheck size={16} className="text-emerald-400" />
                  <span>ISO 22000 & 100% Halal Verified</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>

    </div>
  )
}
