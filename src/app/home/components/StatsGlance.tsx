'use client';
import React, { useEffect, useRef, useState } from 'react';


const BENTO_STATS = [
  {
    value: '9,800+',
    label: 'Brand Reps Deployed',
    sub: 'Fully trained field teams',
    span: 'lg:col-span-4',
    large: true,
  },
  {
    value: '180+',
    label: 'Markets Covered',
    sub: 'National reach, local expertise',
    span: 'lg:col-span-4',
    large: true,
  },
  {
    value: '1.8B',
    label: 'Consumer Touchpoints',
    sub: 'Meaningful brand interactions',
    span: 'lg:col-span-4',
    large: true,
  },
  {
    value: '36h',
    label: 'Average Response Time',
    sub: 'From initial brief to execution plan',
    span: 'lg:col-span-6',
    large: false,
  },
  {
    value: '280+',
    label: 'Programs Delivered',
    sub: 'CPG · Retail · Tech · Food & Bev · B2B',
    span: 'lg:col-span-6',
    large: false,
  },
];

const SERVICES = [
  {
    icon: '🎯',
    title: 'Field Teams',
    desc: 'Trained brand ambassadors deployed to high-traffic locations with conversion tracking and real-time reporting.',
  },
  {
    icon: '📦',
    title: 'Sampling Programs',
    desc: 'End-to-end sampling logistics from 1,000 to 5 million units, with distribution, tracking, and follow-up.',
  },
  {
    icon: '✨',
    title: 'Brand Activations',
    desc: 'Immersive experiences, pop-ups, and interactive moments designed to create shareable brand memories.',
  },
  {
    icon: '�',
    title: 'Event Support',
    desc: 'Scalable staffing for conferences, trade shows, and corporate events — trained, uniformed, and on-brand.',
  },
];

function AnimatedCounter({ target, suffix = '' }: { target: string; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [val, setVal] = useState('0');
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true;
        const num = parseFloat(target.replace(/[^0-9.]/g, ''));
        const suf = target.replace(/[0-9.,]/g, '');
        let step = 0;
        const steps = 36;
        const iv = setInterval(() => {
          step++;
          const p = 1 - Math.pow(1 - step / steps, 3);
          const cur = num * p;
          setVal(
            (cur >= 1000
              ? (cur / 1000).toFixed(1).replace(/\.0$/, '') + 'K'
              : cur >= 10
              ? Math.round(cur).toString()
              : cur.toFixed(1)) + suf
          );
          if (step >= steps) {
            setVal(target);
            clearInterval(iv);
          }
        }, 1200 / steps);
      }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return <div ref={ref}>{val}{suffix}</div>;
}

export default function StatsGlance() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>('.reveal-up');
    if (!els) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) (e.target as HTMLElement).classList.add('is-visible'); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="services" ref={ref} className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-14 reveal-up">
          <span className="glass-panel rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gf-cream/55 inline-block mb-5">
            Our Approach
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <h2
              className="font-display font-bold text-gf-cream"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '-0.02em', lineHeight: 1.05 }}
            >
              Scale with substance,
              <br />
              <span className="gradient-text">not shortcuts.</span>
            </h2>
            <p className="text-gf-cream/50 max-w-md text-base font-normal leading-relaxed lg:text-right">
              We've built the infrastructure to deploy trained teams quickly — but never 
              at the expense of quality. Every program is designed to deliver measurable outcomes.
            </p>
          </div>
        </div>

        {/* Bento stats grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-14">
          {BENTO_STATS.map((s, i) => (
            <div
              key={s.label}
              className={`reveal-up delay-${(i + 1) * 100} glass-panel-strong p-7 ${s.span}`}
              style={{
                background:
                  i === 0
                    ? 'linear-gradient(135deg, rgba(224,108,90,0.12) 0%, rgba(15,20,25,0.9) 100%)'
                    : i === 3
                    ? 'linear-gradient(135deg, rgba(45,212,167,0.1) 0%, rgba(15,20,25,0.9) 100%)'
                    : undefined,
              }}
            >
              <div
                className={`font-display font-bold text-gf-cream metric-counter ${s.large ? 'text-4xl lg:text-5xl' : 'text-3xl'}`}
                style={{ letterSpacing: '-0.02em', lineHeight: 1 }}
              >
                <AnimatedCounter target={s.value} />
              </div>
              <div className="text-sm font-medium text-gf-cream/75 mt-2 uppercase tracking-wide">
                {s.label}
              </div>
              <div className="text-xs text-gf-cream/35 mt-1 font-normal">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SERVICES.map((svc, i) => (
            <div
              key={svc.title}
              className={`reveal-up delay-${(i + 1) * 100} glass-panel p-6 group hover:border-gf-coral/30 transition-all duration-300`}
              style={{ cursor: 'default' }}
            >
              <div
                className="text-2xl mb-4 w-12 h-12 rounded-lg flex items-center justify-center"
                style={{
                  background: 'rgba(224,108,90,0.1)',
                  border: '1px solid rgba(224,108,90,0.15)',
                }}
              >
                {svc.icon}
              </div>
              <h3 className="text-base font-display font-semibold text-gf-cream mb-2" style={{ letterSpacing: '-0.01em' }}>
                {svc.title}
              </h3>
              <p className="text-sm text-gf-cream/50 leading-relaxed font-normal">{svc.desc}</p>
            </div>
          ))}
        </div>

        {/* Client logos strip */}
        <div className="mt-14 reveal-up delay-300">
          <div className="text-xs font-medium uppercase tracking-widest text-gf-cream/20 text-center mb-6">
            Trusted by growth-focused brands
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-35">
            {['Allbirds', 'Casper', 'Glossier', 'Chobani', 'Peloton', 'Warby Parker', 'Sweetgreen'].map((brand) => (
              <span
                key={brand}
                className="text-sm font-semibold uppercase tracking-wider text-gf-cream/70"
                style={{ letterSpacing: '-0.01em' }}
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}