import React from 'react';
import { Phone, Clock, ChevronUp } from 'lucide-react';
import { OfficialWhatsAppIcon } from './Icons';
import { SITE_CONFIG } from '../data/config';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070709] border-t border-[#1E1E24] text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Logo & Tagline */}
          <div className="space-y-4">
            <img 
              src="/logo.png" 
              alt="EAGLE AUTOS - trust us with your car" 
              className="h-12 sm:h-14 w-auto object-contain"
            />
            <p className="text-xs text-slate-400 leading-relaxed">
              Professional automotive repair, computer diagnostics, AC climate service, and precision paint finishing workshop in Pakistan.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 bg-[#141418] px-3 py-1.5 rounded-lg border border-[#2A2A36]">
              <span className="w-2 h-2 rounded-full bg-[#E31B23]" />
              <span>{SITE_CONFIG.tagline.replace(/^\.+/, '')}</span>
            </div>
          </div>

          {/* Service Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#hero" className="hover:text-[#E31B23] transition-colors">Mechanical & Suspension Repair</a>
              </li>
              <li>
                <a href="#diagnostics" className="hover:text-[#E31B23] transition-colors">Auto Electrical & ECU Diagnostics</a>
              </li>
              <li>
                <a href="#ac" className="hover:text-[#E31B23] transition-colors">Car AC & Refrigerant Service</a>
              </li>
              <li>
                <a href="#painting" className="hover:text-[#E31B23] transition-colors">Precision Body Painting & Finishing</a>
              </li>
              <li>
                <a href="#workflow" className="hover:text-[#E31B23] transition-colors">Transparent Repair Workflow</a>
              </li>
            </ul>
          </div>

          {/* Contact Details & Official WhatsApp */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Verified Contact
            </h4>
            <div className="space-y-3.5 text-xs">
              <a 
                href={SITE_CONFIG.whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#25D366]/15 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all font-semibold"
              >
                <OfficialWhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
                <span>WhatsApp: {SITE_CONFIG.phone}</span>
              </a>
              <a 
                href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E31B23] shrink-0" />
                <span>Direct Hotline: {SITE_CONFIG.phoneFormatted}</span>
              </a>
              <div className="flex items-start gap-2 text-slate-400">
                <Clock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span>Mon – Sat: 9:00 AM – 8:00 PM (Friday break 1:00 PM – 2:30 PM)</span>
              </div>
            </div>
          </div>

          {/* Back to top & Quick Action */}
          <div className="flex flex-col justify-between">
            <div>
              <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
                Service Guarantee
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Authentic workshop standards, verified procedures, digital diagnostics, and comprehensive road testing.
              </p>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#141418] border border-[#2A2A36] text-xs font-semibold text-slate-300 hover:text-white hover:border-[#E31B23] transition-all"
            >
              <ChevronUp className="w-4 h-4 text-[#E31B23]" />
              <span>Back to Top</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1E1E24] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} EAGLE AUTOS. All rights reserved. | Contact: {SITE_CONFIG.phone}</p>
          <p className="text-[11px] text-slate-600">
            Automotive workshop presentation with scroll-scrubbed cinematic visualization.
          </p>
        </div>

      </div>
    </footer>
  );
}
