import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, ChevronRight } from 'lucide-react';
import { OfficialWhatsAppIcon } from './Icons';
import { SITE_CONFIG } from '../data/config';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0B0B0D]/95 backdrop-blur-md border-b border-[#2A2A36]/80 py-2.5 shadow-2xl shadow-black/60' 
          : 'bg-gradient-to-b from-[#0B0B0D]/95 via-[#0B0B0D]/75 to-transparent py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Exact Approved EAGLE AUTOS Logo */}
        <a 
          href="#hero" 
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#E31B23] rounded-lg p-1"
          aria-label="EAGLE AUTOS Home"
        >
          <img 
            src="/logo.png" 
            alt="EAGLE AUTOS - trust us with your car" 
            className="h-11 sm:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-8">
          <a 
            href="#hero" 
            className="text-sm font-medium text-slate-200 hover:text-[#E31B23] transition-colors"
          >
            Mechanical
          </a>
          <a 
            href="#diagnostics" 
            className="text-sm font-medium text-slate-200 hover:text-[#E31B23] transition-colors"
          >
            Diagnostics
          </a>
          <a 
            href="#ac" 
            className="text-sm font-medium text-slate-200 hover:text-[#E31B23] transition-colors"
          >
            Car AC
          </a>
          <a 
            href="#painting" 
            className="text-sm font-medium text-slate-200 hover:text-[#E31B23] transition-colors"
          >
            Paint & Body
          </a>
          <a 
            href="#workflow" 
            className="text-sm font-medium text-slate-200 hover:text-[#E31B23] transition-colors"
          >
            Process
          </a>
          <a 
            href="#contact" 
            className="text-sm font-medium text-slate-200 hover:text-[#E31B23] transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* Phone & Official WhatsApp Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-white bg-[#141418] hover:bg-[#1E1E24] border border-[#2A2A36] transition-all"
            title="Call Workshop"
          >
            <Phone className="w-3.5 h-3.5 text-[#E31B23]" />
            <span>{SITE_CONFIG.phone}</span>
          </a>

          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-white bg-[#25D366] hover:bg-[#20ba59] shadow-lg shadow-emerald-950/50 hover:shadow-emerald-900/70 transition-all hover:scale-[1.03] active:scale-[0.98]"
            title="Chat on WhatsApp"
          >
            <OfficialWhatsAppIcon className="w-4 h-4 text-white" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-[#25D366] text-white"
            aria-label="WhatsApp"
          >
            <OfficialWhatsAppIcon className="w-4 h-4 text-white" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-[#141418] border border-[#2A2A36] text-slate-300 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B0B0D]/98 border-b border-[#2A2A36] px-6 py-5 backdrop-blur-xl animate-fadeIn">
          <nav className="flex flex-col gap-4">
            <a 
              href="#hero" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-200 hover:text-[#E31B23] flex items-center justify-between"
            >
              <span>Mechanical & Suspension</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </a>
            <a 
              href="#diagnostics" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-200 hover:text-[#E31B23] flex items-center justify-between"
            >
              <span>Electrical & Diagnostics</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </a>
            <a 
              href="#ac" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-200 hover:text-[#E31B23] flex items-center justify-between"
            >
              <span>Car AC & Climate Care</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </a>
            <a 
              href="#painting" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-200 hover:text-[#E31B23] flex items-center justify-between"
            >
              <span>Painting & Body Finishing</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </a>
            <a 
              href="#workflow" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-200 hover:text-[#E31B23] flex items-center justify-between"
            >
              <span>Genuine Workshop Process</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-200 hover:text-[#E31B23] flex items-center justify-between"
            >
              <span>Contact & Booking</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </a>

            <div className="pt-4 border-t border-[#2A2A36] flex flex-col gap-3">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg text-sm font-bold text-white bg-[#25D366] hover:bg-[#20ba59]"
              >
                <OfficialWhatsAppIcon className="w-4 h-4 text-white" />
                <span>Chat on WhatsApp ({SITE_CONFIG.phone})</span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg text-sm font-semibold text-slate-200 bg-[#141418] border border-[#2A2A36]"
              >
                <Phone className="w-4 h-4 text-[#E31B23]" />
                <span>Call {SITE_CONFIG.phone}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
