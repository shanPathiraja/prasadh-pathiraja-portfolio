'use client';

import { useState } from 'react';
import { CurvedTrackCanvas } from './VideoAnimations';
import { TIMELINE_MILESTONES } from '@/data/portfolio';

export default function Experience() {
  const [activeIdx, setActiveIdx] = useState(1);
  const active = TIMELINE_MILESTONES[activeIdx];

  return (
    <section className="section timeline-v2" id="experience" data-prog>
      {/* 3D Illuminated Curved Track sticky stage (video 00:57-01:02) */}
      <div className="track-intro-sticky">
        <div className="track-intro stagger">
          <CurvedTrackCanvas className="track-canvas" />
          <div className="track-intro-copy">
            <p className="eyebrow">Career Story</p>
            <h2 className="h2">
              How it all <em>started</em>
            </h2>
            <p className="lead">
              From enterprise platforms to AI-powered SaaS products — a progression of shipping real systems.
            </p>
          </div>
        </div>
      </div>

      {/* Solid dark curtain panel sliding up over the sticky 3D track (video 01:02-01:03) */}
      <div className="timeline-curtain">
        <div className="shell">

        <div className="timeline-grid stagger">
          <div className="timeline-copy">
            <div className="timeline-list" role="tablist" aria-label="Career milestones">
              {TIMELINE_MILESTONES.map((m, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={m.year}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`timeline-item${isActive ? ' active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <div className="timeline-item-head">
                      <span className="timeline-year tabular">{m.period}</span>
                      <strong>{m.role}</strong>
                    </div>
                    <span className="timeline-company">@ {m.company}</span>
                    <p>{m.summary}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="timeline-visual-col">
            {/* Rising glowing emerald pillars inspired by reference video 01:03-01:11 */}
            <div className="pillar-stage" aria-label="Interactive career timeline graph">
              <div className="pillar-grid-bg" aria-hidden="true" />
              <div className="pillar-reticle r-a" aria-hidden="true" />
              <div className="pillar-reticle r-b" aria-hidden="true" />
              <div className="pillar-row">
                {TIMELINE_MILESTONES.map((m, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={m.year}
                      type="button"
                      className={`pillar-col${isActive ? ' active' : ''}`}
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Select ${m.year} — ${m.company}`}
                    >
                      <div className="pillar-track">
                        <div
                          className="pillar-beam"
                          style={{ height: `${m.heightPct}%` }}
                        >
                          <span className="pillar-orb" />
                        </div>
                      </div>
                      <span className="pillar-label tabular">{m.year}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Shipped products panel for the active milestone */}
            <div className="timeline-projects" key={active.year}>
              <div className="timeline-projects-head">
                <span>Shipped at {active.company}</span>
                <small className="tabular">{active.projects.length} highlights</small>
              </div>
              <div className="timeline-project-list">
                {active.projects.map((p) => (
                  <div className="timeline-project-row" key={p.name}>
                    <div>
                      <strong>{p.name}</strong>
                      <p>{p.desc}</p>
                    </div>
                    <small>{p.stack}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
