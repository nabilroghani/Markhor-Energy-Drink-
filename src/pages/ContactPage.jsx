import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND_CONFIG } from '../config'
import { sound } from '../utils/sound'
import { MapPin, Phone, Mail, Building2, Send, CheckCircle, ChevronDown, MessageSquare, HelpCircle } from 'lucide-react'

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState(null)
  const [contactSubmitted, setContactSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'General Inquiries',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    sound.playPowerUp()
    setContactSubmitted(true)
  }

  return (
    <div className="pt-28 pb-24 bg-[#06080B] min-h-screen">
      
      {/* Header */}
      <div className="container-custom mb-16 text-center">
        <div className="badge-tag badge-electric mb-4">
          <MessageSquare size={14} />
          <span>Connect With Markhor</span>
        </div>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl text-white tracking-wide leading-none mb-4">
          CONTACT & <span className="text-cyan-400 neon-electric">HEADQUARTERS</span>
        </h1>
        <p className="text-neutral-300 max-w-2xl mx-auto text-base sm:text-lg font-body leading-relaxed">
          Have an inquiry, partnership proposal, or wholesale question? 
          Get in touch with our corporate team in Peshawar.
        </p>
      </div>

      <div className="container-custom mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: HQ Info & Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Corporate HQ Card */}
            <div className="glass-panel-electric p-8 rounded-3xl border border-cyan-400/30">
              <div className="badge-tag badge-amber mb-3">
                <Building2 size={13} />
                <span>Headquarters</span>
              </div>
              <h3 className="font-display text-3xl text-white mb-2">
                PESHAWAR CORPORATE HQ
              </h3>
              <p className="text-neutral-300 text-sm font-body leading-relaxed mb-6">
                {BRAND_CONFIG.hq}
              </p>

              <div className="space-y-3.5 pt-4 border-t border-white/10 text-sm font-alt">
                <div className="flex items-center gap-3 text-neutral-200">
                  <Phone size={17} className="text-cyan-400" />
                  <span>{BRAND_CONFIG.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-neutral-200">
                  <Mail size={17} className="text-[#FFB800]" />
                  <span>{BRAND_CONFIG.email}</span>
                </div>
                <div className="flex items-center gap-3 text-neutral-200">
                  <Mail size={17} className="text-emerald-400" />
                  <span>{BRAND_CONFIG.dealershipEmail} (Wholesale)</span>
                </div>
              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="glass-panel p-6 rounded-2xl border border-white/10">
              <h4 className="font-display text-xl text-white mb-2">
                OPERATING HOURS
              </h4>
              <div className="text-xs text-neutral-300 font-alt space-y-1">
                <div className="flex justify-between">
                  <span>Monday - Saturday:</span>
                  <span className="font-bold text-white">9:00 AM - 6:00 PM PKT</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Sunday:</span>
                  <span>Corporate Closed (Emergency Logistics On-Duty)</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 shadow-2xl">
              
              <h3 className="font-display text-3xl text-white mb-2">
                SEND US A <span className="text-cyan-400">MESSAGE</span>
              </h3>
              <p className="text-neutral-400 text-xs sm:text-sm font-body mb-6">
                Fill out the form below and we will route your inquiry to the appropriate division.
              </p>

              {contactSubmitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-400/30">
                    <CheckCircle size={32} />
                  </div>
                  <h4 className="font-display text-3xl text-white mb-2">MESSAGE DISPATCHED</h4>
                  <p className="text-neutral-300 text-sm leading-relaxed max-w-sm mx-auto mb-6">
                    Thank you, <strong>{formData.name}</strong>. Our team has received your message and will reply via email shortly.
                  </p>
                  <button
                    onClick={() => setContactSubmitted(false)}
                    className="btn-primary btn-electric text-xs py-3 px-6"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  <div>
                    <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Asad Qureshi"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="input-field"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="asad@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                        Phone Number *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="03001234567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                      Department
                    </label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="input-field bg-[#131822]"
                    >
                      <option value="General Inquiries">General Customer Support</option>
                      <option value="Wholesale Dealership">Wholesale & Distributorship</option>
                      <option value="Athlete Sponsorship">Athlete & Creator Sponsorship</option>
                      <option value="Media & Press">Media, PR & Events</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                      Your Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="How can Markhor power your journey today?..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="input-field resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary btn-electric w-full justify-center text-xs py-3.5 mt-2"
                  >
                    <Send size={15} />
                    <span>Send Message to HQ</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>

      {/* ── Brand FAQs Accordion ──────────────────────────────── */}
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="badge-tag badge-electric mb-3">
            <HelpCircle size={14} />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wide">
            FREQUENTLY ASKED <span className="text-[#FFB800]">QUESTIONS</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {BRAND_CONFIG.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx
            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all border ${
                  isOpen ? 'glass-panel-electric border-cyan-400/40' : 'glass-panel border-white/5'
                }`}
              >
                <button
                  onClick={() => {
                    sound.playClick()
                    setOpenFaq(isOpen ? null : idx)
                  }}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-alt font-bold text-sm sm:text-base text-white">
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    className="w-7 h-7 rounded-full glass-panel flex items-center justify-center text-cyan-400 shrink-0"
                  >
                    <ChevronDown size={16} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-neutral-300 font-body text-xs sm:text-sm leading-relaxed border-t border-white/5 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>

    </div>
  )
}
