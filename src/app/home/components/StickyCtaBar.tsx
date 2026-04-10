'use client';
import React, { useEffect, useState } from 'react';

export default function StickyCtaBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const trigger = document.getElementById('cs-trigger');
    if (!trigger) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting && window.scrollY > 200);
      },
      { threshold: 0 }
    );
    obs?.observe(trigger);
    const onScroll = () => {
      if (window.scrollY < 200) setVisible(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      obs?.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className={`sticky-cta-bar ${visible ? 'is-visible' : ''}`}>
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
        <span className="text-sm font-medium text-gf-cream/70 hidden sm:block">
          Ready to launch your brand program?
        </span>
        <div className="flex items-center gap-3 ml-auto">
          <a
            href="#capabilities"
            className="btn-ghost px-4 py-2 text-sm font-medium hidden md:inline-flex rounded-full"
          >
            Get Capabilities Deck
          </a>
          <a
            href="#contact"
            className="btn-primary px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2 rounded-full"
          >
            <span>Start a Project</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}