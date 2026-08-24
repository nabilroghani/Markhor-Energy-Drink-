import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND_CONFIG } from '../config'
import { sound } from '../utils/sound'
import { MapPin, Building2, Store, Truck, Search, CheckCircle, Send, Briefcase, Phone, Mail } from 'lucide-react'

export default function DistributionPage() {
  const [selectedCity, setSelectedCity] = useState('All')
  const [dealerFormSubmitted, setDealerFormSubmitted] = useState(false)
  const [dealerForm, setDealerForm] = useState({
    businessName: '',
    contactPerson: '',
    phone: '',
    email: '',
    city: '',
    businessType: 'Retailer / Mart',
    monthlyVolume: '50 - 200 Cases',
    notes: '',
  })

  const cities = ['All', 'Karachi', 'Lahore', 'Islamabad & Rawalpindi', 'Peshawar', 'Faisalabad & Multan', 'Dubai & Sharjah']

  const filteredCities = selectedCity === 'All'
    ? BRAND_CONFIG.distributionCities
    : BRAND_CONFIG.distributionCities.filter(c => c.city.toLowerCase().includes(selectedCity.toLowerCase().split(' ')[0]))

  const handleDealerSubmit = (e) => {
    e.preventDefault()
    sound.playPowerUp()
    setDealerFormSubmitted(true)
  }

  return (
    <div className="pt-28 pb-24 bg-[#06080B] min-h-screen">
      
      {/* Header */}
      <div className="container-custom mb-16 text-center">
        <div className="badge-tag badge-electric mb-4">
          <MapPin size={14} />
          <span>Distribution Network</span>
        </div>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl text-white tracking-wide leading-none mb-4">
          WHERE TO <span className="text-[#FFB800] neon-amber">BUY MARKHOR</span>
        </h1>
        <p className="text-neutral-300 max-w-3xl mx-auto text-base sm:text-lg font-body leading-relaxed">
          Available in over 8,500 retail outlets, modern trade supermarkets, fuel marts, and wholesale networks across Pakistan & the UAE.
        </p>

        {/* City Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {cities.map((city) => {
            const isActive = selectedCity === city
            return (
              <button
                key={city}
                onClick={() => {
                  sound.playClick()
                  setSelectedCity(city)
                }}
                className={`px-4 py-2 rounded-full font-alt text-xs uppercase font-bold tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FFB800] text-black shadow-[0_0_15px_rgba(255,184,0,0.4)]'
                    : 'glass-panel text-neutral-300 hover:text-white hover:border-[#FFB800]/40'
                }`}
              >
                {city}
              </button>
            )
          })}
        </div>
      </div>

      {/* Distribution Outlets Grid */}
      <div className="container-custom mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCities.map((city) => (
            <div
              key={city.city}
              className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-cyan-400/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="badge-tag badge-amber text-[11px]">
                    {city.province}
                  </span>
                  <span className="font-alt text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                    {city.outlets}
                  </span>
                </div>

                <h3 className="font-display text-3xl text-white tracking-wide mb-3">
                  {city.city}
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="text-[11px] font-alt uppercase tracking-widest text-neutral-400 font-bold">
                    Partner Supermarkets & Chains:
                  </div>
                  <div className="space-y-2">
                    {city.retailers.map((ret, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-neutral-300">
                        <Store size={14} className="text-cyan-400 shrink-0" />
                        <span>{ret}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-alt">
                <span className="text-neutral-400">{city.status}</span>
                <span className="text-[#FFB800] font-bold">Stock Confirmed</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Wholesale Dealership & Distribution Form ───────────── */}
      <div className="container-custom">
        <div className="glass-panel-electric p-8 sm:p-14 lg:p-16 rounded-3xl border border-cyan-400/30 shadow-2xl max-w-4xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="badge-tag badge-electric mb-3">
              <Briefcase size={14} />
              <span>Dealership & Export Portal</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wide mb-3">
              BECOME A <span className="text-cyan-400">DISTRIBUTOR</span>
            </h2>
            <p className="text-neutral-300 text-sm sm:text-base font-body leading-relaxed">
              Expand your wholesale beverage business with Pakistan's fastest-growing energy brand. 
              We offer high operating margins, marketing support, and reliable cold-chain delivery.
            </p>
          </div>

          {dealerFormSubmitted ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-400/30">
                <CheckCircle size={32} />
              </div>
              <h3 className="font-display text-3xl text-white mb-2">INQUIRY LOGGED SUCCESSFULLY</h3>
              <p className="text-neutral-300 text-sm leading-relaxed max-w-md mx-auto mb-6">
                Thank you, <strong>{dealerForm.contactPerson}</strong>! Our Peshawar Corporate Sales Division will contact you within 24 business hours with our official distributor price catalog.
              </p>
              <button
                onClick={() => setDealerFormSubmitted(false)}
                className="btn-primary btn-electric text-xs py-3 px-6"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleDealerSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Business / Store Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Al-Madina Cash & Carry"
                    value={dealerForm.businessName}
                    onChange={(e) => setDealerForm({ ...dealerForm, businessName: e.target.value })}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Contact Person Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Tariq Mehmood"
                    value={dealerForm.contactPerson}
                    onChange={(e) => setDealerForm({ ...dealerForm, contactPerson: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="03001234567"
                    value={dealerForm.phone}
                    onChange={(e) => setDealerForm({ ...dealerForm, phone: e.target.value })}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="tariq@business.com"
                    value={dealerForm.email}
                    onChange={(e) => setDealerForm({ ...dealerForm, email: e.target.value })}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    City / Region *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Faisalabad"
                    value={dealerForm.city}
                    onChange={(e) => setDealerForm({ ...dealerForm, city: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Business Model
                  </label>
                  <select
                    value={dealerForm.businessType}
                    onChange={(e) => setDealerForm({ ...dealerForm, businessType: e.target.value })}
                    className="input-field bg-[#131822]"
                  >
                    <option value="Retailer / Mart">Retailer / Supermarket / Mart</option>
                    <option value="Regional Wholesaler">Regional Beverage Wholesaler</option>
                    <option value="International Exporter">International Exporter (UAE / GCC / UK)</option>
                    <option value="Gym & Fitness Center">Gym / Sports Complex / Esports Arena</option>
                  </select>
                </div>

                <div>
                  <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Estimated Monthly Requirement
                  </label>
                  <select
                    value={dealerForm.monthlyVolume}
                    onChange={(e) => setDealerForm({ ...dealerForm, monthlyVolume: e.target.value })}
                    className="input-field bg-[#131822]"
                  >
                    <option value="20 - 50 Cases">20 - 50 Cases (Trial Order)</option>
                    <option value="50 - 200 Cases">50 - 200 Cases / Month</option>
                    <option value="200 - 1000 Cases">200 - 1000 Cases / Month (Bulk Wholesaler)</option>
                    <option value="Container Export">Full Container Load (Export)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-alt text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                  Additional Notes or Specific Variant Requests
                </label>
                <textarea
                  rows={3}
                  placeholder="Mention any specific variant requirements (Classic, Gold, Zero, 90 Extreme) or existing distribution territory..."
                  value={dealerForm.notes}
                  onChange={(e) => setDealerForm({ ...dealerForm, notes: e.target.value })}
                  className="input-field resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-primary btn-electric w-full justify-center text-xs py-4"
                >
                  <Send size={15} />
                  <span>Submit Dealership Application</span>
                </button>
              </div>

            </form>
          )}

        </div>
      </div>

    </div>
  )
}
