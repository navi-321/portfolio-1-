'use client';
import React from 'react';

const ITEMS = [
  'Brand Activations',
  '·',
  'Product Sampling',
  '·',
  'Retail Experiences',
  '·',
  'Event Staffing',
  '·',
  'Street Teams',
  '·',
  'Trade Shows',
  '·',
  'Festival Programs',
  '·',
  'Field Marketing',
  '·',
];

export default function MarqueeBar() {
  return (
    <div
      className="py-4 overflow-hidden border-y"
      style={{
        borderColor: 'rgba(224,108,90,0.2)',
        background: 'linear-gradient(90deg, rgba(224,108,90,0.06) 0%, rgba(45,212,167,0.06) 100%)',
      }}
    >
      <div className="marquee-track">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span
            key={i}
            className={`whitespace-nowrap mx-6 text-sm font-semibold uppercase tracking-widest ${
              item === '·' ? 'text-gf-coral' : 'text-gf-cream/45'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}