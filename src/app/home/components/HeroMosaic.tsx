'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const TILES = [
{
  src: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800&q=80",
  alt: 'Brand team engaging consumers at a retail activation',
  cls: 'tile-flip-1 col-span-2 row-span-2',
  style: { gridColumn: '1 / 3', gridRow: '1 / 3' }
},
{
  src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
  alt: 'Event staff at an outdoor brand festival',
  cls: 'tile-flip-3',
  style: { gridColumn: '3 / 4', gridRow: '1 / 2' }
},
{
  src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
  alt: 'Product demonstration team at trade show',
  cls: 'tile-flip-2',
  style: { gridColumn: '4 / 5', gridRow: '1 / 2' }
},
{
  src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80",
  alt: 'Brand ambassadors at a community event',
  cls: 'tile-flip-4',
  style: { gridColumn: '5 / 6', gridRow: '1 / 2' }
},
{
  src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80",
  alt: 'Field marketing team in action at city center',
  cls: 'tile-flip-1',
  style: { gridColumn: '6 / 7', gridRow: '1 / 2' }
},
{
  src: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800&q=80",
  alt: 'Sampling program at a crowded venue',
  cls: 'tile-flip-5',
  style: { gridColumn: '3 / 4', gridRow: '2 / 3' }
},
{
  src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=80",
  alt: 'Experiential marketing setup at outdoor festival',
  cls: 'tile-flip-2',
  style: { gridColumn: '4 / 5', gridRow: '2 / 3' }
},
{
  src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80",
  alt: 'Brand experience team engaging attendees',
  cls: 'tile-flip-3',
  style: { gridColumn: '5 / 7', gridRow: '2 / 3' }
},
{
  src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&q=80",
  alt: 'Large scale activation with brand ambassadors',
  cls: 'tile-flip-4 col-span-2',
  style: { gridColumn: '1 / 3', gridRow: '3 / 4' }
},
{
  src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80",
  alt: 'Evening brand event with engaged crowd',
  cls: 'tile-flip-5',
  style: { gridColumn: '3 / 4', gridRow: '3 / 4' }
},
{
  src: "https://images.unsplash.com/photo-1559223607-a43c990c692c?w=800&q=80",
  alt: 'Product sampling at food festival',
  cls: 'tile-flip-1',
  style: { gridColumn: '4 / 5', gridRow: '3 / 4' }
},
{
  src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",
  alt: 'Street team at pop-up brand experience',
  cls: 'tile-flip-2',
  style: { gridColumn: '5 / 6', gridRow: '3 / 4' }
},
{
  src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  alt: 'Brand team celebrating successful campaign',
  cls: 'tile-flip-3',
  style: { gridColumn: '6 / 7', gridRow: '3 / 4' }
}];


export default function HeroMosaic() {
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headlineRef?.current;
    if (!el) return;
    // Stagger headline words in
    const words = el?.querySelectorAll<HTMLSpanElement>('.hero-word');
    words?.forEach((w, i) => {
      setTimeout(() => {
        w.style.opacity = '1';
        w.style.transform = 'translateY(0)';
        w.style.filter = 'blur(0)';
      }, 200 + i * 100);
    });
  }, []);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* ── MOSAIC GRID ── */}
      <div
        className="absolute inset-0"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gridTemplateRows: 'repeat(3, 1fr)',
          gap: '4px'
        }}>
        
        {TILES?.map((tile, i) =>
        <div
          key={i}
          className={`relative overflow-hidden tile-default ${tile?.cls}`}
          style={tile?.style}>
          
            <AppImage
            src={tile?.src}
            alt={tile?.alt}
            fill
            className="object-cover w-full h-full"
            priority={i < 4} />
          
            {/* Coral tint overlay */}
            <div
            className="absolute inset-0"
            style={{
              background:
              'linear-gradient(135deg, rgba(224,108,90,0.25) 0%, rgba(45,212,167,0.15) 100%)'
            }} />
          
          </div>
        )}
      </div>
      {/* ── GRADIENT VIGNETTE ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
          'linear-gradient(180deg, rgba(15,20,25,0.2) 0%, rgba(15,20,25,0.6) 50%, rgba(15,20,25,0.98) 100%)'
        }} />
      
      <div
        className="absolute inset-0"
        style={{
          background:
          'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(224,108,90,0.12) 0%, transparent 60%)'
        }} />
      
      {/* ── HEADLINE + CTA ── */}
      <div
        className="relative z-10 flex flex-col items-center justify-end min-h-screen pb-28 px-6 text-center"
        ref={headlineRef}>
        
        {/* Eyebrow */}
        <div
          className="hero-word mb-6 opacity-0"
          style={{
            transform: 'translateY(20px)',
            filter: 'blur(3px)',
            transition: 'all 0.6s cubic-bezier(0.22,1,0.36,1)'
          }}>
          
          <span className="glass-panel rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gf-cream/75">
            <span
              className="inline-block w-2 h-2 rounded-full mr-2 align-middle animate-pulse-coral"
              style={{ background: '#E06C5A' }} />
            
            Field Marketing · Brand Experiences · Event Staffing · Sampling
          </span>
        </div>

        {/* Main headline */}
        <h1 className="font-display font-bold text-gf-cream leading-none mb-8" style={{ letterSpacing: '-0.03em' }}>
          {['Brand', 'Experiences', 'That'].map((word, i) =>
          <span
            key={word + i}
            className="hero-word inline-block mr-[0.16em] opacity-0"
            style={{
              fontSize: 'clamp(3rem, 8vw, 8rem)',
              transform: 'translateY(36px)',
              filter: 'blur(5px)',
              transition: 'all 0.7s cubic-bezier(0.22,1,0.36,1)'
            }}>
              {word}
            </span>
          )}
          <br />
          {['Drive', 'Results.'].map((word, i) =>
          <span
            key={word + i}
            className={`hero-word inline-block mr-[0.16em] opacity-0 ${
            word === 'Results.' ? 'gradient-text-coral' : ''}`
            }
            style={{
              fontSize: 'clamp(3rem, 8vw, 8rem)',
              transform: 'translateY(36px)',
              filter: 'blur(5px)',
              transition: 'all 0.7s cubic-bezier(0.22,1,0.36,1)'
            }}>
              {word}
            </span>
          )}
        </h1>

        {/* Sub-copy */}
        <p
          className="hero-word max-w-xl text-gf-cream/60 text-lg font-normal leading-relaxed mb-10 opacity-0"
          style={{
            transform: 'translateY(28px)',
            filter: 'blur(3px)',
            transition: 'all 0.7s cubic-bezier(0.22,1,0.36,1)'
          }}>
          
          We deploy trained brand teams across 180+ markets. From product launches 
          to nationwide sampling, we create human connections that convert.
        </p>

        {/* CTA row */}
        <div
          className="hero-word flex flex-col sm:flex-row items-center gap-4 opacity-0"
          style={{
            transform: 'translateY(20px)',
            transition: 'all 0.7s cubic-bezier(0.22,1,0.36,1)'
          }}>
          
          <a
            href="#contact"
            className="btn-primary px-8 py-4 text-base font-semibold inline-flex items-center gap-3 rounded-full">
            <span>Start Your Project</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href="#work"
            className="btn-secondary px-8 py-4 text-base font-medium inline-flex items-center gap-3 rounded-full">
            <span>View Case Studies</span>
          </a>
        </div>

        {/* Scroll hint */}
        <div
          className="hero-word absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0"
          style={{ transition: 'all 0.7s cubic-bezier(0.22,1,0.36,1)' }}>
          
          <span className="text-xs font-medium text-gf-cream/30 tracking-widest uppercase">
            Explore
          </span>
          <div
            className="w-px h-8"
            style={{
              background:
              'linear-gradient(180deg, rgba(224,108,90,0.5) 0%, transparent 100%)'
            }} />
          
        </div>
      </div>
      {/* ── FLOATING STATS BADGE ── */}
      <div className="absolute top-24 right-8 z-20 float-badge hidden lg:block">
        <div className="glass-panel-strong px-5 py-4 coral-glow-sm">
          <div className="text-3xl font-display font-bold text-gf-cream" style={{ letterSpacing: '-0.03em' }}>
            1.8B+
          </div>
          <div className="text-xs font-medium text-gf-cream/45 uppercase tracking-widest mt-1">
            Consumer Touchpoints
          </div>
        </div>
      </div>
    </section>);

}