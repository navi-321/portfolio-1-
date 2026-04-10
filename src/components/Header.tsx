'use client';
import React, { useEffect, useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? 'bg-gf-base/85 backdrop-blur-md border-b border-gf-cream/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <AppLogo size={26} />
          <span
            className="text-lg font-semibold tracking-tight text-gf-cream"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Groundforce
          </span>
        </a>

        {/* Nav links — desktop */}
        <div className="hidden md:flex items-center gap-1 bg-gf-cream/8 backdrop-blur-sm rounded-xl px-2 py-1.5 border border-gf-cream/10">
          {['Work', 'Services', 'Approach', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-4 py-2 rounded-lg text-sm font-medium text-gf-cream/60 hover:text-gf-cream hover:bg-gf-cream/8 transition-all duration-200"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="btn-primary px-5 py-2.5 text-sm hidden sm:inline-flex items-center gap-2 rounded-full"
        >
          <span>Start a Project</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </nav>
  );
}