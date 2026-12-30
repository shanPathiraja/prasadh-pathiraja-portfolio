'use client';

import { useEffect, useState } from 'react';
import { EmeraldWaveCanvas } from './VideoAnimations';
import { PROCESS_STEPS } from '@/data/portfolio';

const STEP_DURATION_MS = 5500;

export default function Process() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = PROCESS_STEPS[activeIdx];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section
      className="section process-section"
      id="process"
      data-prog
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="shell">
        <div className="section-head-center stagger">
          <p className="eyebrow">How I Work</p>
          <h2 className="h2">
            How does it <em>work?</em>
          </h2>
          <p className="lead">
            A structured pathway from architectural blueprint to scalable cloud production.
          </p>
        </div>

        <div className="process-stage stagger">
          <EmeraldWaveCanvas className="process-wave-canvas" />

          <div className="process-visual" key={current.step}>
            <div className="process-card-top">
              <span className="pill-badge">
                <b>{current.step}</b>
                <span>{current.badge}</span>
              </span>
              <span className="process-status">● Active Stage</span>
            </div>

            <h3 className="process-card-title">{current.title}</h3>

            <div className="process-metrics">
              {current.metrics.map((m) => (
                <div className="process-metric" key={m.label}>
                  <span>{m.label}</span>
                  <strong>{m.value}</strong>
                </div>
              ))}
            </div>

            <ul className="process-highlights">
              {current.highlights.map((h) => (
                <li key={h}>
                  <span className="tick-dot" aria-hidden="true">✓</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="process-tabs" role="tablist" aria-label="Engineering process steps">
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`process-tab${isActive ? ' active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="process-tab-bar" aria-hidden="true">
                  {isActive && (
                    <span
                      key={`${activeIdx}-${paused ? 'p' : 'r'}`}
                      className={`process-tab-fill${paused ? ' paused' : ''}`}
                    />
                  )}
                </span>
                <small>{item.step}</small>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
