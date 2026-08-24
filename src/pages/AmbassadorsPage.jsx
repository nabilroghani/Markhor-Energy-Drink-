import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND_CONFIG } from '../config'
import { sound } from '../utils/sound'
import { Flame, Trophy, CheckCircle, ExternalLink, Send, Sparkles, UserPlus } from 'lucide-react'

export default function AmbassadorsPage() {
  const [showApplyModal, setShowApplyModal] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [athleteForm, setAthleteForm] = useState({
    name: '',
    sport: '',
    city: '',
    instagram: '',
    phone: '',
    bio: '',
  })

  const handleSubmitAthlete = (e) => {
    e.preventDefault()
    sound.playPowerUp()
    setSubmitted(true)
  }

  return (
    <div className="pt-28 pb-24 bg-[#06080B] min-h-screen">
      
      {/* Page Header */}
      <div className="container-custom mb-20 text-center">
        <div className="badge-tag badge-amber mb-4">
          <Flame size={14} />
          <span>Team Markhor Champions</span>
        </div>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl text-white tracking-wide leading-none mb-4">
          THE <span className="text-cyan-400 neon-electric">AMBASSADORS</span>
        </h1>
        <p className="text-neutral-300 max-w-3xl mx-auto text-base sm:text-lg font-body leading-relaxed">
          From legendary international cricket icons to world-record holding athletes and esports champions. 
          Meet the champions who fuel their unstoppable drive with Markhor.
        </p>

        <div className="mt-8">
          <button
            onClick={() => {
              sound.playClick()
              setShowApplyModal(true)
            }}
            className="btn-primary btn-amber text-xs py-3 px-6 inline-flex items-center gap-2"
          >
            <UserPlus size={16} />
            <span>Apply for Athlete Sponsorship</span>
          </button>
        </div>
      </div>

      {/* Ambassadors Roster Grid */}
      <div className="container-custom mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BRAND_CONFIG.ambassadors.map((amb, idx) => (
            <div
              key={amb.name}
              className="glass-panel rounded-3xl p-8 border border-white/10 flex flex-col justify-between hover:border-cyan-400/40 transition-all group"
            >
              <div>
                {/* Top Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className="badge-tag badge-electric text-[11px]">
                    {amb.badge}
                  </span>
                  <span className="font-alt text-xs text-neutral-400 font-bold">
                    {amb.location}
                  </span>
                </div>

                <h3 className="font-display text-3xl text-white tracking-wide mb-1 group-hover:text-cyan-400 transition-colors">
                  {amb.name}
                </h3>
                
                <p className="font-alt text-xs uppercase tracking-wider text-[#FFB800] font-bold mb-4">
                  {amb.title}
                </p>

                {/* Quote Box */}
                <blockquote className="p-4 rounded-xl bg-black/40 border border-white/5 font-alt text-sm italic text-neutral-200 leading-relaxed mb-6">
                  "{amb.quote}"
                </blockquote>

                {/* Career Achievements */}
                <div className="space-y-2 mb-6">
                  <div className="text-[11px] font-alt uppercase tracking-widest text-neutral-400 font-bold flex items-center gap-1.5">
                    <Trophy size={13} className="text-[#FFB800]" />
                    <span>Career Highlights</span>
                  </div>
                  {amb.achievements.map((ach, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                      <CheckCircle size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Drink Tag */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-alt">
                <div>
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Weapon of Choice:</span>
                  <span className="text-white font-bold">{amb.favoriteDrink}</span>
                </div>
                <span className="text-cyan-400 font-bold tracking-wider">
                  {amb.social}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sponsorship Call to Action */}
      <div className="container-custom">
        <div className="glass-panel-electric p-8 sm:p-14 rounded-3xl text-center max-w-3xl mx-auto border border-cyan-400/30">
          <div className="badge-tag badge-amber mb-4">
            <Sparkles size={14} />
            <span>Join The Pack</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wide mb-4">
            ARE YOU THE NEXT <span className="text-cyan-400">MARKHOR ATHLETE?</span>
          </h2>

          <p className="text-neutral-300 text-sm sm:text-base font-body max-w-xl mx-auto mb-8 leading-relaxed">
            We sponsor competitive athletes, martial artists, cricketers, fitness champions, and esports pros across Pakistan. 
            Show us your wild power.
          </p>

          <button
            onClick={() => {
              sound.playClick()
              setShowApplyModal(true)
            }}
            className="btn-primary btn-electric text-xs py-3.5 px-8"
          >
            <span>Submit Sponsorship Application</span>
          </button>
        </div>
      </div>

      {/* ── Sponsorship Application Modal ────────────────────── */}
      <AnimatePresence>
        {showApplyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-panel p-8 sm:p-10 rounded-3xl max-w-xl w-full border border-cyan-400/30 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => {
                  setShowApplyModal(false)
                  setSubmitted(false)
                }}
                className="absolute top-4 right-4 text-neutral-400 hover:text-white font-alt text-lg cursor-pointer"
              >
                ✕
              </button>

              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-400/30">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="font-display text-3xl text-white mb-2">APPLICATION RECEIVED!</h3>
                  <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                    Our Markhor Sports Marketing Team will review your athletic profile and reach out via phone/Instagram within 5 business days.
                  </p>
                  <button
                    onClick={() => {
                      setShowApplyModal(false)
                      setSubmitted(false)
                    }}
                    className="btn-primary btn-electric text-xs py-3 px-6"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitAthlete} className="space-y-4">
                  <div className="badge-tag badge-electric mb-2">
                    <span>Athlete & Creator Roster Application</span>
                  </div>

                  <h3 className="font-display text-3xl text-white">
                    JOIN TEAM <span className="text-cyan-400">MARKHOR</span>
                  </h3>

                  <p className="text-neutral-400 text-xs leading-relaxed mb-4">
                    Provide your sports discipline and profile link. Open to all Pakistani athletes & creators.
                  </p>

                  <div className="space-y-3">
                    <div>
                      <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Hamza Khan"
                        value={athleteForm.name}
                        onChange={(e) => setAthleteForm({ ...athleteForm, name: e.target.value })}
                        className="input-field"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                          Sport / Discipline *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="e.g. Cricket / MMA / Esports"
                          value={athleteForm.sport}
                          onChange={(e) => setAthleteForm({ ...athleteForm, sport: e.target.value })}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                          City *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="e.g. Peshawar / Karachi"
                          value={athleteForm.city}
                          onChange={(e) => setAthleteForm({ ...athleteForm, city: e.target.value })}
                          className="input-field"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                          Phone Number (WhatsApp) *
                        </label>
                        <input
                          required
                          type="tel"
                          placeholder="03001234567"
                          value={athleteForm.phone}
                          onChange={(e) => setAthleteForm({ ...athleteForm, phone: e.target.value })}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                          Instagram / TikTok Handle
                        </label>
                        <input
                          type="text"
                          placeholder="@yourhandle"
                          value={athleteForm.instagram}
                          onChange={(e) => setAthleteForm({ ...athleteForm, instagram: e.target.value })}
                          className="input-field"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                        Career Achievements & Why Markhor?
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Tell us about your tournaments, records, training intensity..."
                        value={athleteForm.bio}
                        onChange={(e) => setAthleteForm({ ...athleteForm, bio: e.target.value })}
                        className="input-field resize-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary btn-electric w-full justify-center text-xs py-3.5 mt-2"
                  >
                    <Send size={15} />
                    <span>Submit Official Application</span>
                  </button>
                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  )
}
