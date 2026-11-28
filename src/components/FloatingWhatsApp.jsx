import React, { useState } from 'react';
import { X } from 'lucide-react';
import { OfficialWhatsAppIcon } from './Icons';
import { SITE_CONFIG } from '../data/config';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 group">
      
      {/* Tooltip / Prompt bubble */}
      {isOpen && (
        <div className="relative bg-[#141418] border border-[#25D366]/50 text-white px-4 py-2.5 rounded-2xl shadow-2xl shadow-black/80 max-w-xs flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse shrink-0" />
          <div className="text-xs">
            <p className="font-bold text-slate-100">Need quick advice?</p>
            <p className="text-slate-400">Chat with us: <span className="text-emerald-400 font-semibold">{SITE_CONFIG.phone}</span></p>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(false);
            }}
            className="text-slate-500 hover:text-slate-300 p-1"
            aria-label="Dismiss chat prompt"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button with Official WhatsApp Icon */}
      <a
        href={SITE_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Eagle Autos"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-2xl shadow-emerald-950/80 hover:shadow-emerald-900 transition-all duration-300 hover:scale-110 active:scale-95"
      >
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 animate-ping -z-10" />
        <OfficialWhatsAppIcon className="w-7 h-7 text-white" />
      </a>
    </div>
  );
}
