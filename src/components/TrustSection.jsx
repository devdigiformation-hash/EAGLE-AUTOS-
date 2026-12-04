import React from 'react';
import { ClipboardCheck, Search, MessageSquare, Wrench, ShieldCheck, CheckCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';

export default function TrustSection() {
  const steps = [
    {
      number: "01",
      title: "Digital Multi-Point Inspection",
      desc: "Our senior mechanics perform a thorough physical and diagnostic assessment of your car's mechanical, electrical, and AC systems.",
      icon: Search
    },
    {
      number: "02",
      title: "Direct WhatsApp Video & Estimate",
      desc: "We send real photos, video explanations, and an itemized transparent estimate via WhatsApp (0321 4266437) before touching any bolt.",
      icon: MessageSquare
    },
    {
      number: "03",
      title: "Precision Automotive Work",
      desc: "Specialized technicians carry out authorized repairs using proper diagnostic scanners, torque specifications, and genuine parts.",
      icon: Wrench
    },
    {
      number: "04",
      title: "Final Road Test & Quality Sign-Off",
      desc: "Every repaired car undergoes an extensive road test and post-repair scanner re-verification to guarantee safety and performance.",
      icon: ShieldCheck
    }
  ];

  return (
    <section id="workflow" className="py-20 sm:py-28 bg-[#0E0E12] border-t border-[#1E1E24] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest uppercase text-[#E31B23]">
            Authentic Workshop Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 mb-4">
            How We Care For Your Vehicle
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            No guesswork, no unexpected surprises. We believe in 100% transparent diagnostics and communication at every stage of repair.
          </p>
        </div>

        {/* 4 Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div 
                key={idx}
                className="relative p-6 rounded-2xl bg-[#141418] border border-[#2A2A36] hover:border-[#E31B23]/50 transition-all duration-300 flex flex-col justify-between group shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-[#E31B23]/80 group-hover:text-[#E31B23] transition-colors">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#1E1E24] flex items-center justify-center text-slate-300 group-hover:text-[#E31B23] group-hover:bg-[#E31B23]/10 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2.5">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1E1E24] flex items-center gap-1.5 text-xs text-slate-400">
                  <CheckCircle className="w-3.5 h-3.5 text-[#E31B23]" />
                  <span>Verified Procedure</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Pillars Bar */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-2xl bg-[#141418]/60 border border-[#2A2A36]">
          {SITE_CONFIG.trustPillars.map((pillar, idx) => (
            <div key={idx} className="p-3">
              <h4 className="text-sm font-bold text-white mb-1.5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E31B23]" />
                {pillar.title}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
