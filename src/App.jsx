import React, { useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ZigzagSection from './components/ZigzagSection';
import TrustSection from './components/TrustSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { SITE_CONFIG } from './data/config';

export default function App() {
  const [_, ...zigzagServices] = SITE_CONFIG.services;

  // Support deep-link hash URLs (e.g. /#diagnostics, /#contact) after React mounts
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-slate-100 flex flex-col font-sans selection:bg-[#E31B23] selection:text-white">
      {/* Global Header */}
      <Header />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Section 01: Hero Scroll Sequence (Mechanical & Suspension) */}
        <HeroSection />

        {/* Section 02, 03, 04: Zigzag Cinematic Sequences */}
        {zigzagServices.map((service, index) => (
          <ZigzagSection
            key={service.id}
            service={service}
            index={index + 1}
            isReversed={index % 2 === 1} // Alternate layout: false, true, false
          />
        ))}

        {/* Workflow & Process Integrity */}
        <TrustSection />

        {/* Contact & Direct WhatsApp Booking */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Persistent Floating WhatsApp CTA */}
      <FloatingWhatsApp />
    </div>
  );
}
