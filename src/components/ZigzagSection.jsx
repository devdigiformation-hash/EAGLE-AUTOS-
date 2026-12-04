import React from 'react';
import { CheckCircle2, ChevronRight, Sparkles, Wrench, Cpu, Snowflake, Paintbrush } from 'lucide-react';
import { OfficialWhatsAppIcon } from './Icons';
import AutoPlayVideo from './AutoPlayVideo';
import { SITE_CONFIG } from '../data/config';

const ICONS = {
  mechanical: Wrench,
  diagnostics: Cpu,
  ac: Snowflake,
  painting: Paintbrush
};

export default function ZigzagSection({ 
  service, 
  index, 
  isReversed = false 
}) {
  const IconComponent = ICONS[service.id] || Wrench;

  return (
    <section 
      id={service.id} 
      className="relative w-full py-16 sm:py-24 border-t border-[#1E1E24] bg-[#0B0B0D] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Tag */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#141418] border border-[#2A2A36] flex items-center justify-center text-[#E31B23] shrink-0">
              <IconComponent className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-[#E31B23]">
                Service Section 0{index + 1}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {service.title}
              </h2>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 self-start sm:self-auto bg-[#141418] px-3.5 py-1.5 rounded-lg border border-[#2A2A36] text-xs font-medium text-slate-300">
            <span className="w-2 h-2 rounded-full bg-[#E31B23]" />
            <span>Featured: {service.featuredVehicles}</span>
          </div>
        </div>

        {/* Zigzag Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Visual Video Panel (Takes 7 cols on desktop — unobstructed rounded container) */}
          <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
            <div className="aspect-video w-full rounded-2xl overflow-hidden border border-[#2A2A36] bg-[#141418] shadow-2xl shadow-black/80">
              <AutoPlayVideo
                src={service.videoSrc}
                poster={service.posterSrc}
                ariaLabel={`${service.title} — ${service.featuredVehicles}`}
              />
            </div>
          </div>

          {/* Copy Panel (Takes 5 cols on desktop) */}
          <div className={`lg:col-span-5 flex flex-col justify-center ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
            
            <p className="text-xs sm:text-sm font-semibold text-[#E31B23] mb-2 flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{service.subtitle}</span>
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 leading-snug">
              Professional Workmanship & Genuine Diagnostics
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
              {service.description}
            </p>

            {/* Service checklist */}
            <div className="space-y-2.5 mb-8">
              {service.highlights.map((item, idx) => (
                <div 
                  key={idx} 
                  className="flex items-start gap-3 p-3 rounded-xl bg-[#141418] border border-[#1E1E24] hover:border-[#2A2A36] transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#E31B23] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-200 leading-normal">{item}</span>
                </div>
              ))}
            </div>

            {/* Direct WhatsApp Action */}
            <div className="flex flex-col sm:flex-row items-stretch gap-3">
              <a
                href={SITE_CONFIG.getWhatsAppQuoteUrl(service.whatsappServiceTag)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#25D366] hover:bg-[#20ba59] shadow-lg shadow-emerald-950/50 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <OfficialWhatsAppIcon className="w-4 h-4 text-white" />
                <span>Book on WhatsApp ({SITE_CONFIG.phone})</span>
              </a>

              <a
                href="#contact"
                className="flex items-center justify-center gap-1 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-300 bg-[#141418] hover:bg-[#1E1E24] border border-[#2A2A36] transition-colors"
              >
                <span>Inquire Online</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
