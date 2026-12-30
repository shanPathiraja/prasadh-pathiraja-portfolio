'use client';

import { useRef } from 'react';
import { ArrowRight, Github, Linkedin, Mail } from './Icons';
import { HeroParticlesCanvas } from './VideoAnimations';
import { HERO_GLYPHS, HERO_HIGHLIGHTS } from '@/data/portfolio';
import { SOCIALS } from '@/lib/socials';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--hx', `${(nx * 28).toFixed(1)}px`);
    el.style.setProperty('--hy', `${(ny * 20).toFixed(1)}px`);
  };

  return (
    <section
      className="hero-v2"
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
    >
      {/* Emerald radial aurora & grid backdrop */}
      <div className="hero-aurora-layer" aria-hidden="true">
        <div className="hero-aurora-orb orb-1" />
        <div className="hero-aurora-orb orb-2" />
        <div className="hero-grid-fade" />
        <HeroParticlesCanvas className="hero-particles" />
      </div>

      {/* Floating programming languages emerging organically from center */}
      <div className="hero-glyphs" aria-hidden="true">
        {HERO_GLYPHS.map((g) => (
          <div
            key={g.text}
            className="hero-glyph-wrap"
            style={{
              animationDelay: g.enterDelay,
              ['--tx' as string]: g.tx,
              ['--ty' as string]: g.ty,
              ['--depth' as string]: g.depth.toString(),
            }}
          >
            <span
              className={`hero-glyph${g.boxed ? ' is-boxed' : ''}${g.sub ? ' is-stack' : ''}`}
              style={{
                fontSize: g.size,
                animationDuration: g.floatDuration,
                animationDelay: g.enterDelay,
                ['--rot' as string]: g.rotate,
              }}
            >
              {g.sub ? (
                <>
                  <span className="glyph-top">{g.text}</span>
                  <span className="glyph-rule" />
                  <span className="glyph-bottom">{g.sub}</span>
                </>
              ) : (
                g.text
              )}
            </span>
          </div>
        ))}
      </div>

      <div className="shell hero-v2-inner">
        <div className="hero-v2-center">
          <div className="pill-badge hero-anim-1">
            <span>Buddhika Prasadh Pathiraja</span>
            <b>✓ Open to Opportunities</b>
          </div>

          <h1 className="hero-v2-title">
            <span className="hero-mask">
              <span className="hero-mask-line line-1">Full-Stack Software Engineer</span>
            </span>
            <span className="hero-mask">
              <span className="hero-mask-line line-2 hero-gradient-line">
                Building Modern Products
              </span>
            </span>
          </h1>

          <p className="hero-v2-sub hero-anim-3">
            Designing and shipping scalable web applications, native mobile apps,
            and AI-powered SaaS platforms from architecture to cloud production.
          </p>

          <ul className="hero-ticks hero-anim-3" aria-label="Key capabilities">
            {HERO_HIGHLIGHTS.map((item) => (
              <li key={item}>
                <span className="tick-dot" aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>

          <div className="hero-v2-actions hero-anim-4">
            <a className="btn btn-primary" href="#projects">
              View My Projects
              <span className="btn-orb" aria-hidden="true">
                <ArrowRight />
              </span>
            </a>
            <a className="btn btn-ghost" href="#contact">
              <Mail /> Contact Me
            </a>
          </div>
        </div>
      </div>

      <div className="shell hero-v2-footer hero-anim-4">
        <div className="hero-socials">
          <span>Follow me</span>
          <div className="hero-social-links">
            <a href={SOCIALS.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github />
            </a>
            <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin />
            </a>
            <a href={`mailto:${SOCIALS.email}`} aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>

        <a className="hero-scroll-hint" href="#about">
          <span>Scroll to explore</span>
          <span className="scroll-arrow" aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
