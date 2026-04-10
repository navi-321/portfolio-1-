import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-gf-cream/8 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
          {/* Logo + links */}
          <div className="flex items-center gap-8 flex-wrap justify-center sm:justify-start">
            <a href="#home" className="flex items-center gap-2.5">
              <AppLogo size={20} />
              <span 
                className="text-sm font-medium tracking-tight text-gf-cream/80"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Groundforce
              </span>
            </a>
            {['Work', 'Services', 'Approach', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium text-gf-cream/40 hover:text-gf-coral-light transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-sm font-medium text-gf-cream/25">
            © 2026 Groundforce Studio
          </p>
        </div>
      </div>
    </footer>
  );
}