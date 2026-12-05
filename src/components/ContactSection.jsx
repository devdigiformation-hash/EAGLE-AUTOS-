import React, { useState } from 'react';
import { Phone, Clock, CheckCircle2, Car, User } from 'lucide-react';
import { OfficialWhatsAppIcon } from './Icons';
import { SITE_CONFIG } from '../data/config';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    carModel: '',
    service: 'Mechanical & Suspension Repair',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Construct prefilled WhatsApp message with form details
    const text = `*New Service Inquiry via Website*
--------------------------------
*Name:* ${formData.name || 'Not provided'}
*Contact:* ${formData.phone || 'Not provided'}
*Car Model:* ${formData.carModel || 'Not provided'}
*Service:* ${formData.service}
*Details:* ${formData.message || 'I would like to schedule an inspection.'}`;

    const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#0B0B0D] border-t border-[#1E1E24] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details & WhatsApp Direct Access (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141418] border border-[#2A2A36] text-xs font-semibold text-[#E31B23] mb-4">
                <span>Verified Workshop Contact</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                Get In Touch With <br />
                <span className="text-[#E31B23]">EAGLE AUTOS</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base mb-8 leading-relaxed">
                Need quick advice, an accurate repair estimate, or want to schedule your car's service? Message us directly on WhatsApp or call our team.
              </p>

              {/* Verified Contact Cards */}
              <div className="space-y-4 mb-8">
                
                {/* WhatsApp Primary Card */}
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-[#141418] to-[#122B1D]/50 border border-[#25D366]/50 hover:border-[#25D366] transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#25D366]/20 flex items-center justify-center text-[#25D366] group-hover:scale-105 transition-transform">
                    <OfficialWhatsAppIcon className="w-7 h-7 text-[#25D366]" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-emerald-400">
                      Primary WhatsApp Contact
                    </span>
                    <p className="text-lg font-black text-white group-hover:text-emerald-300 transition-colors">
                      {SITE_CONFIG.phone}
                    </p>
                    <span className="text-xs text-slate-400">Instant response & photo/video quotes</span>
                  </div>
                </a>

                {/* Direct Phone Call Card */}
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#141418] border border-[#2A2A36] hover:border-[#E31B23]/50 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#E31B23]/15 flex items-center justify-center text-[#E31B23] group-hover:scale-105 transition-transform">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
                      Phone Call Hotline
                    </span>
                    <p className="text-lg font-black text-white group-hover:text-[#E31B23] transition-colors">
                      {SITE_CONFIG.phoneFormatted}
                    </p>
                    <span className="text-xs text-slate-400">Speak directly with our service advisor</span>
                  </div>
                </a>

                {/* Workshop Hours Card */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-[#141418] border border-[#2A2A36]">
                  <div className="w-12 h-12 rounded-xl bg-[#1E1E24] flex items-center justify-center text-slate-300">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
                      Working Hours
                    </span>
                    <p className="text-sm font-bold text-white">
                      Monday – Saturday: 9:00 AM – 8:00 PM
                    </p>
                    <span className="text-xs text-slate-400">Friday prayer break: 1:00 PM – 2:30 PM</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Tagline reminder */}
            <div className="p-4 rounded-xl bg-[#141418]/50 border border-[#2A2A36] text-xs text-slate-400 italic">
              "{SITE_CONFIG.brandName} {SITE_CONFIG.tagline} — Professional automotive mechanics, electrical scanning, AC care, and body finishing."
            </div>
          </div>

          {/* Interactive WhatsApp Booking Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#141418] border border-[#2A2A36] shadow-2xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Send an Appointment & Quote Request
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm mb-6">
                Fill out the quick details below. Clicking submit will directly launch WhatsApp with your pre-filled inquiry.
              </p>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/50 border border-emerald-600/50 flex items-center gap-3 text-emerald-300 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Your request has been prepared and opened in WhatsApp! Our advisor will reply shortly.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Your Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ahmed Khan"
                        className="w-full bg-[#0B0B0D] border border-[#2A2A36] focus:border-[#E31B23] focus:ring-1 focus:ring-[#E31B23] rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Your Contact / WhatsApp #
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. 0321 4266437"
                        className="w-full bg-[#0B0B0D] border border-[#2A2A36] focus:border-[#E31B23] focus:ring-1 focus:ring-[#E31B23] rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Car make / model */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Car Make, Model & Year
                  </label>
                  <div className="relative">
                    <Car className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      value={formData.carModel}
                      onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                      placeholder="e.g. Toyota Corolla 2018 / Honda Civic 2021"
                      className="w-full bg-[#0B0B0D] border border-[#2A2A36] focus:border-[#E31B23] focus:ring-1 focus:ring-[#E31B23] rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Service required */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Service Required
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-[#0B0B0D] border border-[#2A2A36] focus:border-[#E31B23] focus:ring-1 focus:ring-[#E31B23] rounded-xl px-4 py-3 text-sm text-white outline-none transition-all"
                  >
                    <option value="Mechanical & Suspension Repair">Mechanical & Suspension Repair</option>
                    <option value="Auto Electrical & Computer Diagnostics">Auto Electrical & Computer Diagnostics</option>
                    <option value="Car AC Service & Climate Care">Car AC Service & Climate Care</option>
                    <option value="Precision Painting & Body Finishing">Precision Painting & Body Finishing</option>
                    <option value="Full Multi-Point General Inspection">Full Multi-Point General Inspection</option>
                  </select>
                </div>

                {/* Message / Symptoms */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Describe Issues or Symptoms (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="e.g., suspension knocking noise over bumps, AC cooling is low, check engine light on..."
                    className="w-full bg-[#0B0B0D] border border-[#2A2A36] focus:border-[#E31B23] focus:ring-1 focus:ring-[#E31B23] rounded-xl p-3 text-sm text-white placeholder-slate-600 outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit to WhatsApp */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-bold text-sm text-white bg-[#25D366] hover:bg-[#20ba59] shadow-xl shadow-emerald-950/60 hover:shadow-emerald-900/80 transition-all hover:scale-[1.01] active:scale-[0.99]"
                >
                  <OfficialWhatsAppIcon className="w-5 h-5 text-white" />
                  <span>Send Direct WhatsApp Inquiry ({SITE_CONFIG.phone})</span>
                </button>

                <p className="text-[11px] text-center text-slate-500 pt-2">
                  🔒 We respect your privacy. Inquiries connect directly to Eagle Autos via WhatsApp.
                </p>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
