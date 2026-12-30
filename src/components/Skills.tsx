'use client';

import { useState } from 'react';
import { Code, Server, Phone, Cloud } from './Icons';
import SpotlightGrid from './SpotlightGrid';
import { KineticMarquee } from './KineticMarquee';
import { CAPABILITIES, MARQUEE_SECONDARY, STACK_MATRIX } from '@/data/portfolio';

const ICONS: Record<string, React.ReactNode> = {
  frontend: <Code />,
  backend: <Server />,
  mobile: <Phone />,
  cloud: <Cloud />,
};

export default function Skills() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="section skills-v2" id="skills" data-prog>
      <div className="shell">
        <div className="section-head-center stagger">
          <p className="eyebrow">Capabilities &amp; Stack</p>
          <h2 className="h2">
            Built for speed, scale, and <em>craft</em>
          </h2>
          <p className="lead">
            End-to-end engineering across modern web, native mobile, cloud infrastructure, and AI pipelines.
          </p>
        </div>

        <SpotlightGrid className="bento-grid stagger">
          {CAPABILITIES.map((cap) => (
            <article className="spotlight-card bento-card" key={cap.id}>
              <div className="bento-icon-wrap" aria-hidden="true">
                <span className="bento-icon-orb">{ICONS[cap.id]}</span>
              </div>
              <h3>{cap.title}</h3>
              <p>{cap.description}</p>
              <div className="bento-tags">
                {cap.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </SpotlightGrid>

        <div className={`matrix-box reveal${expanded ? ' open' : ''}`}>
          <div className="matrix-head">
            <span>Domain</span>
            <span>Technologies &amp; Patterns</span>
          </div>
          <div className="matrix-rows">
            {(expanded ? STACK_MATRIX : STACK_MATRIX.slice(0, 3)).map((row) => (
              <div className="matrix-row" key={row.domain}>
                <strong>{row.domain}</strong>
                <span>{row.tools}</span>
              </div>
            ))}
          </div>
          <div className="matrix-toggle-wrap">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? 'Show less ↑' : 'See full stack matrix ↓'}
            </button>
          </div>
        </div>
      </div>

      <KineticMarquee text={MARQUEE_SECONDARY} reverse />
    </section>
  );
}
