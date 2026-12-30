'use client';

import { useState } from 'react';
import { SHOWCASE_CARDS } from '@/data/portfolio';

/**
 * 3D Interactive Glowing Card Showcase over giant background typography
 * matching the reference video's Payouts / Certificates section (00:26-00:29).
 */
export default function SpotlightCardShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SHOWCASE_CARDS[activeIdx];

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--cert-rx', `${(-ny * 14).toFixed(2)}deg`);
    el.style.setProperty('--cert-ry', `${(nx * 16).toFixed(2)}deg`);
  };

  const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--cert-rx', '4deg');
    e.currentTarget.style.setProperty('--cert-ry', '-8deg');
  };

  return (
    <section className="section cert-section" data-prog>
      <div className="shell cert-stage stagger">
        {/* Giant background word switching between Delivery / Craft */}
        <div className="cert-bg-words" aria-hidden="true">
          <button
            type="button"
            className={activeIdx === 0 ? 'active' : ''}
            onClick={() => setActiveIdx(0)}
            tabIndex={-1}
          >
            {SHOWCASE_CARDS[0].bgWord}
          </button>
          <button
            type="button"
            className={activeIdx === 1 ? 'active' : ''}
            onClick={() => setActiveIdx(1)}
            tabIndex={-1}
          >
            {SHOWCASE_CARDS[1].bgWord}
          </button>
        </div>

        {/* Centerpiece 3D tilting glowing card */}
        <div
          className="cert-card-wrap"
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
        >
          <div className="cert-card" key={current.id}>
            <div className="cert-card-head">
              <span className="cert-brand">
                <b>BP</b> {current.badge}
              </span>
              <span className="cert-eyebrow">{current.eyebrow}</span>
            </div>

            <div className="cert-card-body">
              <small>{current.holder}</small>
              <h3>{current.headline}</h3>
              <div className="cert-seal" aria-hidden="true">
                <span>{current.seal}</span>
              </div>
            </div>

            <div className="cert-card-foot">
              <span>{current.date}</span>
              <span>{current.meta}</span>
            </div>
          </div>
        </div>

        <p className="cert-caption">{current.caption}</p>

        <div className="cert-switcher" role="tablist" aria-label="Highlight views">
          {SHOWCASE_CARDS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              className={`cert-pill${activeIdx === idx ? ' active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              {c.bgWord}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
