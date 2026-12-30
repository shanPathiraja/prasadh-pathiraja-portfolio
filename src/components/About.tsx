'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from './Icons';
import { KineticMarquee, TechTicker } from './KineticMarquee';
import { DnaHelixCanvas } from './VideoAnimations';
import { MARQUEE_PRIMARY, METRICS } from '@/data/portfolio';
import { SOCIALS } from '@/lib/socials';

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let started = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        const start = performance.now();
        const duration = 1100;
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setVal(Math.max(1, Math.round(eased * target)));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.disconnect();
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="metric-value tabular">
      {val}
      {suffix && <em className="metric-suffix">{suffix}</em>}
    </span>
  );
}

export default function About() {
  const gridRef = useRef<HTMLDivElement>(null);

  const handleGridMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const grid = gridRef.current;
    if (!grid) return;
    const rect = grid.getBoundingClientRect();
    grid.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    grid.style.setProperty('--my', `${e.clientY - rect.top}px`);
    grid.dataset.hover = 'on';

    const cells = grid.querySelectorAll<HTMLElement>('.metric-tile');
    for (const cell of cells) {
      const cr = cell.getBoundingClientRect();
      cell.style.setProperty('--cmx', `${e.clientX - cr.left}px`);
      cell.style.setProperty('--cmy', `${e.clientY - cr.top}px`);
    }
  };

  const handleGridLeave = () => {
    if (gridRef.current) delete gridRef.current.dataset.hover;
  };

  return (
    <section className="section about-v2" id="about" data-prog>
      <div className="shell">
        <div className="about-header stagger">
          <h2 className="h2 about-center-h2">
            Engineering reliable software for
            <br />
            <em>global teams and modern products</em>
          </h2>
          <p className="lead about-center-lead">
            4+ years shipping scalable full-stack web, mobile, and AI-enabled
            applications with clean architecture and zero unnecessary complexity.
          </p>
        </div>

        {/* Staggered 2-column architectural grid with cursor-illuminated 1px emerald borders */}
        <div
          ref={gridRef}
          className="metrics-arch-grid stagger"
          onPointerMove={handleGridMove}
          onPointerLeave={handleGridLeave}
        >
          {METRICS.map((m, idx) => (
            <div
              className={`metric-tile${idx % 2 === 1 ? ' is-offset' : ''}${idx >= 2 ? ' is-row-2' : ''}`}
              key={m.label}
            >
              <div className="metric-tile-inner">
                <CountUp target={m.value} suffix={m.suffix || '+'} />
                <h3>{m.label}</h3>
                <p>{m.sublabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <KineticMarquee text={MARQUEE_PRIMARY} />

      <div className="shell">
        <div className="value-prop stagger">
          <div className="constellation-box">
            <div className="constellation-glow" aria-hidden="true" />
            <svg
              className="constellation-svg"
              viewBox="0 0 320 260"
              fill="none"
              aria-hidden="true"
            >
              <polygon
                points="160,24 270,86 270,174 160,236 50,174 50,86"
                stroke="rgba(74,222,128,0.22)"
                strokeWidth="1"
              />
              <polygon
                points="160,58 238,102 238,158 160,202 82,158 82,102"
                stroke="rgba(74,222,128,0.34)"
                strokeWidth="1"
              />
              <line x1="160" y1="24" x2="160" y2="236" stroke="rgba(74,222,128,0.16)" />
              <line x1="50" y1="86" x2="270" y2="174" stroke="rgba(74,222,128,0.16)" />
              <line x1="270" y1="86" x2="50" y2="174" stroke="rgba(74,222,128,0.16)" />
              <circle cx="160" cy="24" r="3" fill="#4ade80" />
              <circle cx="270" cy="86" r="2.5" fill="#4ade80" />
              <circle cx="270" cy="174" r="2.5" fill="#86efac" />
              <circle cx="160" cy="236" r="3" fill="#4ade80" />
              <circle cx="50" cy="174" r="2.5" fill="#86efac" />
              <circle cx="50" cy="86" r="2.5" fill="#4ade80" />
              <circle cx="160" cy="130" r="4" fill="#4ade80" />
            </svg>
            <div className="constellation-copy">
              <span>Clean Architecture</span>
              <strong>Real Product Impact</strong>
            </div>
          </div>

          <div className="value-prop-copy">
            <span className="pill-badge">About Buddhika</span>
            <h3 className="value-prop-h3">
              End-to-end engineering from UI craft to cloud infrastructure
            </h3>
            <p className="lead">
              I&apos;m a Full-Stack Software Engineer based in Colombo, Sri Lanka,
              focused on turning ambitious product concepts into resilient,
              high-performance software.
            </p>
            <p className="lead">
              Whether building interactive Next.js frontends, Flutter mobile
              apps, or multi-tenant NestJS &amp; FastAPI backends on AWS, I
              prioritize maintainability, speed, and measurable user value.
            </p>
            <div className="value-meta">
              <span>
                <b>Location:</b> Colombo, Sri Lanka
              </span>
              <span>
                <b>Direct:</b>{' '}
                <a href={`mailto:${SOCIALS.email}`}>{SOCIALS.email}</a>
              </span>
            </div>
          </div>
        </div>
      </div>

      <TechTicker />

      {/* Stacked kinetic typography + 3D Rotating DNA Helix (video 00:15-00:18) */}
      <div className="shell">
        <div className="helix-band stagger">
          <div className="helix-copy">
            <div className="helix-copy-glow" aria-hidden="true" />
            <h3 className="helix-heading">
              Stop settling for brittle code.
              <br />
              <span>Let&apos;s ship software that scales.</span>
            </h3>
            <p className="lead">
              From pixel-accurate interfaces to fault-tolerant backend pipelines,
              every layer is engineered to stay fast as your product grows.
            </p>
            <div className="helix-actions">
              <a className="btn btn-primary" href="#contact">
                Start a Project
                <span className="btn-orb" aria-hidden="true">
                  <ArrowRight />
                </span>
              </a>
              <a className="btn btn-ghost" href="#projects">
                Explore Work
              </a>
            </div>
          </div>

          <div className="helix-visual">
            <div className="helix-stack-text" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i}>
                  <em>Start</em> building
                </span>
              ))}
            </div>
            <DnaHelixCanvas className="helix-canvas" />
          </div>
        </div>
      </div>
    </section>
  );
}
