import React from 'react';
import { ArrowDown, ChevronRight, CheckCircle2 } from 'lucide-react';
import { OfficialWhatsAppIcon } from './Icons';
import ScrollSequence from './ScrollSequence';
import { SITE_CONFIG } from '../data/config';

export default function HeroSection() {
  const mechanicalService = SITE_CONFIG.services[0];

  return (
    <section id="hero" className="relative w-full bg-[#0B0B0D]">
      {/* Scroll Sequence Layer */}
      <ScrollSequence
        sequenceKey={mechanicalService.sequenceKey}
        frameCount={mechanicalService.frameCount}
        overlayGradient={true}
        isHero={true}
      />

      {/* Floating Content Overlay */}
      <div className="absolute top-0 left-0 right-0 h-screen pointer-events-none flex flex-col justify-between pt-24 pb-8 sm:pt-28 sm:pb-12 px-4 sm:px-8 lg:px-16 z-20">
        
        {/* Top/Center Left Hero Copy */}
        <div className="max-w-2xl my-auto pointer-events-auto">
          
          {/* Tagline pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141418]/90 border border-[#E31B23]/40 backdrop-blur-md mb-4 shadow-lg shadow-black/60">
            <span className="w-2 h-2 rounded-full bg-[#E31B23] animate-pulse" />
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-slate-200">
              {SITE_CONFIG.tagline.replace(/^\.+/, '')}
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-4 drop-shadow-md">
            Expert Care <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#E31B23]">
              For Every Drive
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6 max-w-xl font-normal drop-shadow">
            Full-service automotive workshop in Pakistan. Specialized in precision mechanical & suspension rebuilds, advanced computer scanning, AC diagnostics, and factory-standard paint refinishing.
          </p>

          {/* Key Checklist Badges */}
          <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-8 max-w-lg">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 bg-[#0B0B0D]/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-[#2A2A36]">
              <CheckCircle2 className="w-4 h-4 text-[#E31B23] shrink-0" />
              <span>Full Suspension Overhaul</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 bg-[#0B0B0D]/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-[#2A2A36]">
              <CheckCircle2 className="w-4 h-4 text-[#E31B23] shrink-0" />
              <span>Engine Diagnostics & Tuning</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 bg-[#0B0B0D]/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-[#2A2A36]">
              <CheckCircle2 className="w-4 h-4 text-[#E31B23] shrink-0" />
              <span>Brake Skimming & Overhaul</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 bg-[#0B0B0D]/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-[#2A2A36]">
              <CheckCircle2 className="w-4 h-4 text-[#E31B23] shrink-0" />
              <span>Direct WhatsApp Updates</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <a
              href={SITE_CONFIG.getWhatsAppQuoteUrl("Mechanical & Suspension Service")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base text-white bg-[#25D366] hover:bg-[#20ba59] shadow-xl shadow-emerald-950/60 hover:shadow-emerald-900/80 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <OfficialWhatsAppIcon className="w-5 h-5 text-white" />
              <span>Book Service ({SITE_CONFIG.phone})</span>
            </a>

            <a
              href="#diagnostics"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-200 bg-[#141418]/90 hover:bg-[#1E1E24] border border-[#2A2A36] hover:border-[#E31B23]/50 transition-all backdrop-blur-sm"
            >
              <span>Explore Services</span>
              <ChevronRight className="w-4 h-4 text-[#E31B23]" />
            </a>
          </div>

        </div>

        {/* Scroll indicator prompt at bottom */}
        <div className="pointer-events-auto flex items-center justify-between border-t border-[#2A2A36]/40 pt-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>Interactive Workshop Tour • Scroll down to inspect workshop workflow</span>
          </div>
          <a href="#diagnostics" className="hidden sm:flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors">
            <span>Next: Diagnostics</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#E31B23] animate-bounce" />
          </a>
        </div>

      </div>
    </section>
  );
}
