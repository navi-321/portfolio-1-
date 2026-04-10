'use client';
import React, { useEffect, useRef, useState } from 'react';

type FormState = {
  company: string;
  email: string;
  programType: string;
  markets: string;
  timeline: string;
  budget: string;
  message: string;
};

type DeckState = {
  email: string;
  submitted: boolean;
};

export default function ContactForm() {
  const ref = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormState>({
    company: '',
    email: '',
    programType: '',
    markets: '',
    timeline: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [deck, setDeck] = useState<DeckState>({ email: '', submitted: false });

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleDeckSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDeck((prev) => ({ ...prev, submitted: true }));
  };

  return (
    <section id="contact" ref={ref} className="py-28 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(224,108,90,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left: Contact form */}
          <div className="reveal-up">
            <span className="glass-panel rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gf-cream/55 inline-block mb-6">
              Get Started
            </span>
            <h2
              className="font-display font-bold text-gf-cream mb-4"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)', letterSpacing: '-0.02em', lineHeight: 1.05 }}
            >
              Let's Talk About
              <br />
              <span className="gradient-text-coral">Your Program.</span>
            </h2>
            <p className="text-gf-cream/50 text-base font-normal leading-relaxed mb-8 max-w-md">
              Share what you're looking to achieve. We'll respond within 24 hours 
              with a tailored approach, team size, and timeline.
            </p>

            {submitted ? (
              <div
                className="glass-panel-strong p-8 text-center coral-glow-sm rounded-2xl"
              >
                <div className="text-4xl mb-3">✓</div>
                <h3 className="text-lg font-display font-semibold text-gf-cream mb-2">
                  Message sent.
                </h3>
                <p className="text-gf-cream/50 text-sm font-normal">
                  We'll be in touch within 24 hours with next steps.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gf-cream/40 uppercase tracking-wider mb-2">
                      Company *
                    </label>
                    <input
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      required
                      placeholder="Acme Co."
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gf-cream/40 uppercase tracking-wider mb-2">
                      Email *
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="you@company.com"
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gf-cream/40 uppercase tracking-wider mb-2">
                    Program Type *
                  </label>
                  <select
                    name="programType"
                    value={form.programType}
                    onChange={handleChange}
                    required
                    className="form-input"
                  >
                    <option value="">Select program type</option>
                    <option value="sampling">Product Sampling</option>
                    <option value="field-team">Field Team / Street Team</option>
                    <option value="activation">Brand Activation</option>
                    <option value="event">Event Staffing</option>
                    <option value="retail">Retail Support</option>
                    <option value="multi">Multi-Channel Program</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gf-cream/40 uppercase tracking-wider mb-2">
                      Market Coverage
                    </label>
                    <select
                      name="markets"
                      value={form.markets}
                      onChange={handleChange}
                      className="form-input"
                    >
                      <option value="">Select coverage</option>
                      <option value="1-3">1–3 markets</option>
                      <option value="4-10">4–10 markets</option>
                      <option value="11-25">11–25 markets</option>
                      <option value="25+">25+ markets</option>
                      <option value="national">National</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gf-cream/40 uppercase tracking-wider mb-2">
                      Timeline
                    </label>
                    <select
                      name="timeline"
                      value={form.timeline}
                      onChange={handleChange}
                      className="form-input"
                    >
                      <option value="">When do you need to launch?</option>
                      <option value="urgent">ASAP (under 2 weeks)</option>
                      <option value="near">2–4 weeks</option>
                      <option value="planned">1–2 months</option>
                      <option value="future">2+ months out</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gf-cream/40 uppercase tracking-wider mb-2">
                    Tell us more
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Share any details about your product, audience, or specific goals..."
                    className="form-input resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full py-4 text-base font-semibold mt-2 flex items-center justify-center gap-2 rounded-xl"
                >
                  <span>Send Project Inquiry</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </form>
            )}
          </div>

          {/* Right: Deck download + process */}
          <div className="reveal-up delay-200 space-y-5">
            {/* Deck download */}
            <div
              id="capabilities"
              className="dossier-card glass-panel-strong p-7 rounded-2xl"
            >
              <div className="flex items-start gap-4 mb-5">
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 text-xl"
                  style={{ background: 'rgba(224,108,90,0.12)', border: '1px solid rgba(224,108,90,0.2)' }}
                >
                  �
                </div>
                <div>
                  <h3 className="text-base font-display font-semibold text-gf-cream" style={{ letterSpacing: '-0.01em' }}>
                    Download Our Capabilities Overview
                  </h3>
                  <p className="text-sm text-gf-cream/45 font-normal mt-1">
                    Rate cards, coverage maps, and detailed service descriptions.
                  </p>
                </div>
              </div>

              {deck.submitted ? (
                <div className="text-center py-3">
                  <div className="text-2xl mb-2">✓</div>
                  <p className="text-sm font-medium text-gf-cream/60">
                    Check your inbox.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleDeckSubmit} className="flex gap-3">
                  <input
                    type="email"
                    value={deck.email}
                    onChange={(e) => setDeck((p) => ({ ...p, email: e.target.value }))}
                    required
                    placeholder="Work email"
                    className="form-input flex-1"
                  />
                  <button
                    type="submit"
                    className="btn-primary px-5 py-3 text-sm font-medium whitespace-nowrap flex items-center gap-2 rounded-lg"
                  >
                    <span>Get Deck</span>
                  </button>
                </form>
              )}
            </div>

            {/* Process steps */}
            <div className="glass-panel rounded-2xl p-7">
              <div className="text-xs font-medium uppercase tracking-widest text-gf-cream/30 mb-5">
                How we work together
              </div>
              <div className="space-y-4">
                {[
                  { step: '01', text: 'We review your inquiry and respond within one business day.' },
                  { step: '02', text: 'A brief call to understand your goals, constraints, and success metrics.' },
                  { step: '03', text: 'You receive a custom proposal with scope, timeline, and investment.' },
                  { step: '04', text: 'We mobilize teams and execute — with real-time reporting throughout.' },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-3">
                    <div
                      className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 text-xs"
                      style={{
                        background: 'rgba(224,108,90,0.12)',
                        border: '1px solid rgba(224,108,90,0.18)',
                        color: '#E06C5A',
                        fontWeight: 600,
                      }}
                    >
                      {item.step}
                    </div>
                    <p className="text-sm text-gf-cream/55 font-normal leading-relaxed pt-0.5">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { v: '24h', l: 'Avg. response' },
                { v: '72h', l: 'Fastest launch' },
                { v: '96%', l: 'Retention rate' },
              ].map((s) => (
                <div key={s.l} className="glass-panel p-4 text-center rounded-xl">
                  <div
                    className="text-xl font-display font-bold text-gf-cream"
                    style={{ letterSpacing: '-0.02em' }}
                  >
                    {s.v}
                  </div>
                  <div className="text-xs font-medium text-gf-cream/30 uppercase tracking-wide mt-1">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}