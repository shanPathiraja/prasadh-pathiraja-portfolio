'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight } from './Icons';
import { PROJECTS } from '@/data/portfolio';

/**
 * "All in one place" sleek dark tablet/desktop product preview frame
 * matching the reference video's platform showcase (01:20-01:24).
 */
export default function PlatformPreview() {
  const [selected, setSelected] = useState(0);
  const project = PROJECTS[selected];

  return (
    <section className="section platform-section" data-prog>
      <div className="shell">
        <div className="section-head-center stagger">
          <span className="pill-badge">Live Production Showcase</span>
          <h2 className="h2" style={{ marginTop: '1rem' }}>
            All in <em>one place</em>
          </h2>
          <p className="lead">
            Explore live deployed web experiences — engineered for crisp typography,
            responsive layouts, and 60fps interaction across desktop and mobile.
          </p>
        </div>

        <div className="platform-frame stagger">
          <div className="platform-glow" aria-hidden="true" />
          <div className="platform-bezel">
            <div className="platform-topbar">
              <div className="platform-brand">
                <span className="brand-mark">BP</span>
                <span className="platform-url">{project.href.replace('https://', '')}</span>
              </div>
              <div className="platform-pills" role="tablist" aria-label="Select live preview">
                {PROJECTS.map((p, idx) => (
                  <button
                    key={p.name}
                    type="button"
                    role="tab"
                    aria-selected={selected === idx}
                    className={`platform-pill${selected === idx ? ' active' : ''}`}
                    onClick={() => setSelected(idx)}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="platform-body">
              <div className="platform-screen" key={project.name}>
                <Image
                  src={project.shot}
                  alt={`${project.name} live preview`}
                  width={1100}
                  height={688}
                  sizes="(max-width: 900px) 100vw, 760px"
                />
              </div>

              <aside className="platform-sidebar">
                <div className="platform-stat-card">
                  <span>Category</span>
                  <strong>{project.tierLabel}</strong>
                </div>
                <div className="platform-stat-card">
                  <span>Release</span>
                  <strong className="tabular">{project.year} · Live</strong>
                </div>
                <div className="platform-stat-card">
                  <span>Stack</span>
                  <div className="platform-tags">
                    {project.tags.map((t) => (
                      <small key={t}>{t}</small>
                    ))}
                  </div>
                </div>
                <p className="platform-desc">{project.blurb}</p>
                <a
                  className="btn btn-primary btn-sm"
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Live Site
                  <span className="btn-orb" aria-hidden="true">
                    <ArrowRight />
                  </span>
                </a>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
