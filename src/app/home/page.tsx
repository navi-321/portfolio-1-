import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroMosaic from './components/HeroMosaic';
import MarqueeBar from './components/MarqueeBar';
import CaseStudies from './components/CaseStudies';
import FullBleedBreak from './components/FullBleedBreak';
import StatsGlance from './components/StatsGlance';
import ContactForm from './components/ContactForm';
import StickyCtaBar from './components/StickyCtaBar';

export default function HomePage() {
  return (
    <main className="bg-gf-base min-h-screen">
      {/* Sticky CTA bar (appears after first case study) */}
      <StickyCtaBar />

      {/* Navigation */}
      <Header />

      {/* Hero — Photo Grid Mosaic */}
      <HeroMosaic />

      {/* Marquee ticker */}
      <MarqueeBar />

      {/* Case Studies — Stacking dossier cards */}
      {/* Trigger element for sticky bar */}
      <div id="cs-trigger" style={{ height: '1px', marginTop: '-1px' }} />
      <CaseStudies />

      {/* Full-bleed behind-the-scenes break */}
      <FullBleedBreak />

      {/* Services + Stats — Bento grid */}
      <StatsGlance />

      {/* Contact — Project inquiry form */}
      <ContactForm />

      {/* Footer */}
      <Footer />
    </main>
  );
}