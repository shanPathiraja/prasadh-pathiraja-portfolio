'use client';

import Image from 'next/image';
import { ArrowRight } from './Icons';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';

function ProjectCard({ project }: { project: ProjectItem }) {
  const handleMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotY = (x - 0.5) * 10;
    const rotX = (0.5 - y) * 8;
    el.style.setProperty('--rx', `${rotX.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${rotY.toFixed(2)}deg`);
    el.style.setProperty('--card-mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--card-my', `${e.clientY - rect.top}px`);
  };

  const handleLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <a
      className={`proj-v2 tier-${project.tier}`}
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className="proj-v2-glow" aria-hidden="true" />
      <div className="proj-v2-top">
        <span className="proj-tier-badge">{project.tierLabel}</span>
        <span className="proj-year tabular">{project.year}</span>
      </div>

      <div className="proj-v2-shot">
        <Image
          src={project.shot}
          alt={`${project.name} website preview`}
          width={900}
          height={563}
          sizes="(max-width: 720px) 100vw, (max-width: 1080px) 50vw, 480px"
        />
      </div>

      <div className="proj-v2-body">
        <h3>{project.name}</h3>
        <p>{project.blurb}</p>

        <div className="proj-v2-footer">
          <div className="proj-tags">
            {project.tags.map((t) => (
              <small key={t}>{t}</small>
            ))}
          </div>
          <span className="proj-cta">
            Live <ArrowRight />
          </span>
        </div>
      </div>
    </a>
  );
}

export default function Projects() {
  return (
    <section className="section projects-v2" id="projects" data-prog>
      <div className="shell">
        <div className="proj-head stagger">
          <div>
            <p className="eyebrow">Selected Work</p>
            <h2 className="h2">
              Featured <em>Projects</em>
            </h2>
          </div>
          <a
            className="btn btn-ghost btn-sm"
            href="https://github.com/shanPathiraja"
            target="_blank"
            rel="noreferrer"
          >
            View All on GitHub <ArrowRight />
          </a>
        </div>

        <div className="proj-v2-grid stagger">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
