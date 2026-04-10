'use client';
import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Metric {
  value: string;
  label: string;
  prefix?: string;
  suffix?: string;
}

interface CaseStudy {
  id: string;
  brand: string;
  category: string;
  color: string;
  brief: string;
  deployment: {
    reps: string;
    cities: string;
    type: string;
    duration: string;
  };
  metrics: Metric[];
  image: string;
  imageAlt: string;
  bgImage: string;
  bgImageAlt: string;
}

const CASES: CaseStudy[] = [
{
  id: 'cs-1',
  brand: 'Blume Beverages',
  category: 'Product Launch',
  color: '#E06C5A',
  brief:
  'Blume needed to introduce their craft soda line to 12 key metros ahead of a national retail rollout. With zero existing presence and a crowded category, they needed to cut through the noise fast.',
  deployment: {
    reps: '280 brand representatives',
    cities: '12 markets',
    type: 'Sampling + Field Team',
    duration: '48-hour sprint'
  },
  metrics: [
  { value: '620K', label: 'Samples Handed Out', suffix: '' },
  { value: '14.5M', label: 'Earned Media Impressions', suffix: '' },
  { value: '78K', label: 'Social Posts Generated', suffix: '' },
  { value: '285%', label: 'Week-1 Sell-Through vs Goal', suffix: '' }],

  image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800&q=80",
  imageAlt: 'Brand team distributing samples at a busy urban location',
  bgImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
  bgImageAlt: 'Crowded outdoor festival with brand activation visible'
},
{
  id: 'cs-2',
  brand: 'Stride Athletics',
  category: 'Retail Activation',
  color: '#2DD4A7',
  brief:
  'Stride wanted to drive foot traffic to 85 retail partners for a new shoe release. They needed reps who knew the product inside-out and could close sales, not just hand out flyers.',
  deployment: {
    reps: '175 product specialists',
    cities: '22 markets',
    type: 'Retail Support + Demo',
    duration: '5-day program'
  },
  metrics: [
  { value: '3.2M', label: 'Consumer Reach', suffix: '' },
  { value: '18K', label: 'In-Store Trials', suffix: '' },
  { value: '94%', label: 'Partner Stores Activated', suffix: '' },
  { value: '520', label: 'Pieces of Earned Coverage', suffix: '' }],

  image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
  imageAlt: 'Product specialist team demonstrating athletic shoes in a retail environment',
  bgImage: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80",
  bgImageAlt: 'Store interior with product demonstration setup'
},
{
  id: 'cs-3',
  brand: 'Summit Conferences',
  category: 'Event Staffing',
  color: '#E06C5A',
  brief:
  'Summit needed to staff a 4-day industry conference across 3 concurrent venues with 400+ trained personnel. Two weeks to recruit, train, and deploy a team that could represent Fortune 500 brands.',
  deployment: {
    reps: '420 event staff',
    cities: '3 venues',
    type: 'Event Support + Brand Rep',
    duration: '4-day conference'
  },
  metrics: [
  { value: '22K', label: 'Attendees Served', suffix: '' },
  { value: '98.5%', label: 'Shift Fulfillment Rate', suffix: '' },
  { value: '4.8/5', label: 'Attendee Satisfaction', suffix: '' },
  { value: '0', label: 'No-Shows Across 4 Days', suffix: '' }],

  image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80",
  imageAlt: 'Professional event staff in branded attire at a large conference',
  bgImage: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800&q=80",
  bgImageAlt: 'Conference hall filled with attendees and brand activations'
}];


function CounterMetric({ value, label }: {value: string;label: string;}) {
  const ref = useRef<HTMLDivElement>(null);
  const [displayed, setDisplayed] = useState('0');
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered) {
          setTriggered(true);
          // Animate number
          const numeric = parseFloat(value.replace(/[^0-9.]/g, ''));
          const suffix = value.replace(/[0-9.]/g, '');
          const duration = 1400;
          const steps = 40;
          let step = 0;
          const interval = setInterval(() => {
            step++;
            const progress = step / steps;
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = numeric * eased;
            const formatted =
            numeric >= 1000 ?
            (current / 1000).toFixed(1) + 'K' :
            current >= 100 ?
            Math.round(current).toString() :
            current.toFixed(1);
            setDisplayed(formatted.replace(/\.0$/, '') + suffix);
            if (step >= steps) {
              setDisplayed(value);
              clearInterval(interval);
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, triggered]);

  return (
    <div ref={ref} className="reveal-up">
      <div
        className="metric-counter text-3xl font-display font-bold text-gf-cream"
        style={{ letterSpacing: '-0.03em' }}>
        {displayed}
      </div>
      <div className="text-xs font-medium text-gf-cream/40 uppercase tracking-wider mt-1.5">
        {label}
      </div>
    </div>);

}

export default function CaseStudies() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll<HTMLElement>('.reveal-up, .reveal-dossier');
    if (!els) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 reveal-up">
          <span className="glass-panel rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gf-cream/55 inline-block mb-6">
            Selected Work
          </span>
          <h2
            className="font-display font-bold text-gf-cream"
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 4.5rem)',
              letterSpacing: '-0.02em',
              lineHeight: 1.05
            }}>
            Results in
            <br />
            <span className="gradient-text">the Real World.</span>
          </h2>
        </div>

        {/* Dossier cards */}
        <div className="space-y-6">
          {CASES.map((cs, idx) =>
          <div
            key={cs.id}
            className={`reveal-dossier dossier-card delay-${(idx + 1) * 100}`}
            style={{
              marginLeft: idx === 1 ? '1.5rem' : idx === 2 ? '0' : '0',
              marginRight: idx === 1 ? '0' : idx === 0 ? '1.5rem' : '0'
            }}>
            
              {/* Card inner */}
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[440px]">
                {/* Left: Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-between">
                  {/* Header */}
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <span
                      className="text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full"
                      style={{
                        background: `${cs.color}15`,
                        color: cs.color,
                        border: `1px solid ${cs.color}30`
                      }}>
                        {cs.category}
                      </span>
                      <span className="text-xs font-medium text-gf-cream/30 uppercase tracking-wider">
                        Project 0{idx + 1}
                      </span>
                    </div>

                    <h3
                    className="font-display font-bold text-gf-cream mb-4"
                    style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                      {cs.brand}
                    </h3>

                    {/* Brief */}
                    <div className="mb-6">
                      <div className="text-xs font-semibold uppercase tracking-wider text-gf-cream/30 mb-2">
                        Challenge
                      </div>
                      <p className="text-gf-cream/65 leading-relaxed text-base font-normal">
                        {cs.brief}
                      </p>
                    </div>

                    {/* Deployment specs */}
                    <div
                    className="rounded-xl p-4 mb-6"
                    style={{
                      background: `${cs.color}08`,
                      border: `1px solid ${cs.color}15`
                    }}>
                      <div className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: cs.color }}>
                        Execution
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {Object.entries(cs.deployment).map(([key, val]) =>
                      <div key={key}>
                            <div className="text-sm font-medium text-gf-cream">{val}</div>
                            <div className="text-xs text-gf-cream/30 capitalize">{key}</div>
                          </div>
                      )}
                      </div>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-gf-cream/30 mb-4">
                      Outcomes
                    </div>
                    <div className="grid grid-cols-2 gap-5">
                      {cs.metrics.map((m) =>
                    <CounterMetric key={m.label} value={m.value} label={m.label} />
                    )}
                    </div>
                  </div>
                </div>

                {/* Right: Photo */}
                <div className="relative overflow-hidden rounded-r-2xl min-h-[280px] lg:min-h-[440px]">
                  <AppImage
                  src={cs.image}
                  alt={cs.imageAlt}
                  fill
                  className="object-cover w-full h-full" />
                
                  {/* Color overlay */}
                  <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${cs.color}40 0%, rgba(15,20,25,0.4) 100%)`
                  }} />
                
                  {/* Dossier number */}
                  <div
                  className="absolute top-6 right-6 font-display font-bold opacity-15"
                  style={{
                    fontSize: '7rem',
                    color: cs.color,
                    lineHeight: 1,
                    letterSpacing: '-0.04em'
                  }}>
                    0{idx + 1}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}