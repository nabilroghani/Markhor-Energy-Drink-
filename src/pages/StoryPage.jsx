import { motion } from 'framer-motion'
import { BRAND_CONFIG } from '../config'
import { sound } from '../utils/sound'
import { ShieldCheck, Award, Flame, CheckCircle, Globe, Mountain, Sparkles, ArrowRight } from 'lucide-react'

export default function StoryPage({ onNavigate }) {
  return (
    <div className="pt-28 pb-24 bg-[#06080B] min-h-screen">
      
      {/* Header */}
      <div className="container-custom mb-20 text-center">
        <div className="badge-tag badge-amber mb-4">
          <Mountain size={14} />
          <span>The Homegrown Legacy</span>
        </div>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl text-white tracking-wide leading-none mb-4">
          THE <span className="text-cyan-400 neon-electric">MARKHOR ERA</span>
        </h1>
        <p className="text-neutral-300 max-w-3xl mx-auto text-base sm:text-lg font-body leading-relaxed">
          How a homegrown vision from Peshawar, Pakistan transformed into an award-winning international energy brand 
          challenging global monopolies.
        </p>
      </div>

      {/* Hero Banner with Mountain Mood */}
      <div className="container-custom mb-24">
        <div className="relative rounded-3xl overflow-hidden glass-panel border border-cyan-400/20 p-8 sm:p-14 lg:p-20 shadow-2xl">
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#06080B] via-[#06080B]/90 to-cyan-950/40" />
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <div className="badge-tag badge-electric mb-4">
              <Award size={14} />
              <span>Emerging Brand of the Year</span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl text-white tracking-wide leading-none mb-6">
              BORN IN THE MOUNTAINS, <br />
              <span className="text-[#FFB800] neon-amber">BUILT FOR THE WORLD</span>
            </h2>

            <p className="text-neutral-300 text-sm sm:text-base font-body leading-relaxed mb-6">
              The Markhor — Pakistan's national animal — is renowned across the globe for its spiraling horns, 
              fearless climbing agility, and sheer resilience to survive on vertical Himalayan cliffs where no other animal dares tread.
            </p>

            <p className="text-neutral-300 text-sm sm:text-base font-body leading-relaxed mb-8">
              We took that exact untamed energy and bottled it into Pakistan's premier energy drink. 
              Not an import. Not an imitation. An authentic homegrown powerhouse designed to fuel our nation's champions.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-xs font-alt uppercase tracking-widest text-cyan-400 font-bold">
                <CheckCircle size={16} />
                <span>100% Homegrown</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-alt uppercase tracking-widest text-amber-400 font-bold">
                <CheckCircle size={16} />
                <span>100% Halal Verified</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-alt uppercase tracking-widest text-emerald-400 font-bold">
                <CheckCircle size={16} />
                <span>Exporting Globally</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chairman Nabil Afridi's Message */}
      <div className="container-custom mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6">
            <div className="badge-tag badge-amber mb-4">
              <Flame size={14} />
              <span>Leadership Vision</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wide mb-6">
              CHAIRMAN'S <span className="text-cyan-400">MANIFESTO</span>
            </h2>

            <div className="space-y-4 text-neutral-300 font-body text-sm sm:text-base leading-relaxed">
              <p>
                "When we founded Markhor Energy Drink in Peshawar in 2022, critics asked if a homegrown brand 
                could compete with multi-billion dollar foreign beverage conglomerates. Our answer was simple: 
                <strong> Pakistan's talent, resilience, and energy are second to none in the world.</strong>"
              </p>
              <p>
                "We invested in state-of-the-art canning lines, pharmaceutical-grade taurine sourcing, 
                and rigorous international food safety standards (ISO 22000 & HACCP). Today, Markhor is proud to sponsor 
                the PSL Karachi Kings, partner with icons like Shahid Afridi, and represent Pakistan on global shelves in the UAE and beyond."
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFB800] to-amber-700 flex items-center justify-center font-display text-2xl text-black font-bold">
                NA
              </div>
              <div>
                <div className="font-display text-2xl text-white tracking-wider">
                  NABIL AFRIDI
                </div>
                <div className="font-alt text-xs uppercase tracking-widest text-[#FFB800] font-bold">
                  Chairman & Founder, Markhor Energy Drink
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                icon: ShieldCheck,
                title: 'ISO 22000 Certified',
                desc: 'Manufactured under international food safety management systems.',
              },
              {
                icon: Award,
                title: 'HACCP Standard',
                desc: 'Strict hazard analysis and critical control points at every manufacturing stage.',
              },
              {
                icon: Globe,
                title: 'Global Export Grade',
                desc: 'Approved for international distribution across the UAE, GCC, and United Kingdom.',
              },
              {
                icon: Sparkles,
                title: 'Halal Certified',
                desc: '100% Halal authenticated ingredients with zero pork or animal cross-contaminants.',
              },
            ].map((card, i) => (
              <div key={i} className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-cyan-400/30 transition-all">
                <card.icon size={28} className="text-cyan-400 mb-4" />
                <h3 className="font-display text-xl text-white mb-2">{card.title}</h3>
                <p className="text-neutral-400 text-xs leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Brand Milestones Timeline */}
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="badge-tag badge-electric mb-4">
            <span>Historical Milestones</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl text-white tracking-wide">
            THE JOURNEY <span className="text-[#FFB800]">SO FAR</span>
          </h2>
        </div>

        <div className="relative border-l border-white/15 max-w-3xl mx-auto pl-8 sm:pl-12 space-y-12">
          {BRAND_CONFIG.milestones.map((m, i) => (
            <div key={i} className="relative group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[41px] sm:-left-[57px] top-1.5 w-6 h-6 rounded-full bg-[#06080B] border-2 border-cyan-400 flex items-center justify-center group-hover:scale-125 group-hover:bg-cyan-400 transition-all shadow-[0_0_15px_rgba(0,195,255,0.5)]">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>

              <div className="font-display text-3xl sm:text-4xl text-[#FFB800] leading-none mb-1">
                {m.year}
              </div>

              <h3 className="font-display text-2xl text-white mb-2 group-hover:text-cyan-400 transition-colors">
                {m.title}
              </h3>

              <p className="text-neutral-300 text-sm sm:text-base font-body leading-relaxed max-w-xl">
                {m.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <button
            onClick={() => {
              sound.playClick()
              onNavigate('products')
            }}
            className="btn-primary btn-electric text-xs py-3.5 px-8"
          >
            <span>Explore Our Products</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

    </div>
  )
}
