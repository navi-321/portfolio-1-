'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function FullBleedBreak() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>('.reveal-up');
    if (!els) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {if (e.isIntersecting) (e.target as HTMLElement).classList.add('is-visible');}),
      { threshold: 0.15 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative h-[65vh] overflow-hidden flex items-center justify-center">
      {/* Background photo */}
      <AppImage
        src="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1200&q=80"
        alt="Brand team preparing for activation at a city festival"
        fill
        className="object-cover"
        priority={false} />

      {/* Dual overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
          'linear-gradient(135deg, rgba(15,20,25,0.8) 0%, rgba(224,108,90,0.2) 50%, rgba(15,20,25,0.85) 100%)'
        }} />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-2xl">
        <div className="reveal-up mb-5">
          <span className="glass-panel rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gf-cream/60">
            How We Work
          </span>
        </div>
        <p
          className="reveal-up delay-200 font-display font-bold text-gf-cream px-4"
          style={{
            fontSize: 'clamp(1.5rem, 3.5vw, 2.8rem)',
            letterSpacing: '-0.02em',
            lineHeight: 1.2
          }}>
          Great brand experiences start with
          <br />
          <span className="gradient-text-coral">trained people who care,</span>
          <br />
          not just warm bodies.
        </p>
        <p className="reveal-up delay-400 mt-5 text-gf-cream/55 text-base font-normal max-w-lg mx-auto leading-relaxed">
          We recruit, train, and deploy brand representatives who understand your product 
          and can genuinely connect with your audience. No scripts, no guesswork.
        </p>
      </div>
    </section>);

}