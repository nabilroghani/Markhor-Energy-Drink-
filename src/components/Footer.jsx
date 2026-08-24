import { useState } from 'react'
import { motion } from 'framer-motion'
import { BRAND_CONFIG } from '../config'
import { sound } from '../utils/sound'
import { ShieldCheck, Award, Send, CheckCircle, MapPin, Phone, Mail, Sparkles } from 'lucide-react'

// Inline SVGs for social platforms
const TikTokIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.89a8.2 8.2 0 004.79 1.52V7.01a4.85 4.85 0 01-1.02-.32z"/>
  </svg>
)

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
)

const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const YouTubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const SOCIAL_LINKS = [
  { name: 'TikTok', href: BRAND_CONFIG.social.tiktok, Icon: TikTokIcon },
  { name: 'Instagram', href: BRAND_CONFIG.social.instagram, Icon: InstagramIcon },
  { name: 'Facebook', href: BRAND_CONFIG.social.facebook, Icon: FacebookIcon },
  { name: 'YouTube', href: BRAND_CONFIG.social.youtube, Icon: YouTubeIcon },
  { name: 'LinkedIn', href: BRAND_CONFIG.social.linkedin, Icon: LinkedInIcon },
]

export default function Footer({ onNavigate }) {
  const [emailSub, setEmailSub] = useState('')
  const [subDone, setSubDone] = useState(false)

  const handleSub = (e) => {
    e.preventDefault()
    if (!emailSub) return
    sound.playPowerUp()
    setSubDone(true)
  }

  return (
    <footer className="bg-[#040608] text-white border-t border-white/10 relative overflow-hidden">
      
      {/* Top Accent Gradient Line */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-cyan-400 via-amber-400 to-transparent opacity-75" />

      <div className="container-custom pt-16 pb-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-14">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-sky-700 flex items-center justify-center font-display text-2xl text-black font-bold shadow-[0_0_20px_rgba(0,195,255,0.4)]">
                M
              </div>
              <div>
                <div className="font-display text-2xl tracking-[0.2em] text-white">
                  MARKHOR
                </div>
                <div className="font-alt text-[10px] tracking-[0.3em] uppercase text-[#FFB800] font-bold">
                  The Wild Power
                </div>
              </div>
            </div>

            <p className="text-neutral-400 text-xs sm:text-sm font-body leading-relaxed mb-6">
              Pakistan's premier homegrown stimulant energy beverage. 
              Engineered with 1000mg Taurine and B-Vitamin complex to fuel the nation's athletes, gamers, and leaders.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-neutral-400 hover:text-cyan-400 hover:border-cyan-400/40 hover:scale-110 transition-all"
                  aria-label={name}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2">
            <h4 className="font-alt text-xs uppercase tracking-[0.2em] text-[#FFB800] font-bold mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 font-alt text-xs uppercase tracking-wider text-neutral-400">
              {[
                { id: 'home', label: 'Home' },
                { id: 'products', label: 'Products Lineup' },
                { id: 'story', label: 'The Markhor Era' },
                { id: 'ambassadors', label: 'Ambassadors' },
                { id: 'distribution', label: 'Where to Buy' },
                { id: 'contact', label: 'Contact & HQ' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      sound.playClick()
                      onNavigate(link.id)
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="hover:text-cyan-400 transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Products Quick Access */}
          <div className="lg:col-span-3">
            <h4 className="font-alt text-xs uppercase tracking-[0.2em] text-cyan-400 font-bold mb-4">
              Flavour Portfolio
            </h4>
            <ul className="space-y-2.5 font-alt text-xs uppercase tracking-wider text-neutral-400">
              {BRAND_CONFIG.products.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => {
                      sound.playClick()
                      onNavigate('products')
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="hover:text-white transition-colors cursor-pointer flex items-center gap-2 text-left"
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.themeColor }} />
                    <span>{p.name} ({p.volume})</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-4 border-t border-white/10 text-xs text-neutral-500 font-alt">
              100% Halal · ISO 22000 Certified · 0% Alcohol
            </div>
          </div>

          {/* Col 4: Newsletter & Dealership */}
          <div className="lg:col-span-3">
            <h4 className="font-alt text-xs uppercase tracking-[0.2em] text-neutral-300 font-bold mb-4">
              Markhor Insider
            </h4>
            <p className="text-neutral-400 text-xs leading-relaxed mb-4">
              Subscribe for exclusive athlete drops, PSL activations, and new product releases.
            </p>

            {subDone ? (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-alt flex items-center gap-2">
                <CheckCircle size={15} />
                <span>Welcome to the Markhor Pack!</span>
              </div>
            ) : (
              <form onSubmit={handleSub} className="space-y-2">
                <div className="flex items-center gap-1 bg-black/60 rounded-xl p-1 border border-white/10 focus-within:border-cyan-400/40">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={emailSub}
                    onChange={(e) => setEmailSub(e.target.value)}
                    className="w-full bg-transparent px-3 py-2 text-xs text-white outline-none"
                  />
                  <button
                    type="submit"
                    className="p-2 rounded-lg bg-cyan-400 text-black hover:bg-cyan-300 transition-colors cursor-pointer"
                  >
                    <Send size={13} />
                  </button>
                </div>
              </form>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="badge-tag badge-amber text-[10px]">
                <ShieldCheck size={11} />
                <span>Halal Pakistan</span>
              </span>
              <span className="badge-tag badge-electric text-[10px]">
                <Award size={11} />
                <span>ISO 22000</span>
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-alt text-neutral-500">
          <div>
            © {new Date().getFullYear()} Markhor Energy Drink. All Rights Reserved. Peshawar, Pakistan.
          </div>

          <div className="flex items-center gap-6">
            <span>One Nation · One Drink</span>
            <span>Born in Pakistan, Made for the World</span>
          </div>
        </div>

      </div>
    </footer>
  )
}
