'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Download } from './Icons';

const CV_HREF = '/buddhika-prasadh-pathiraja-cv.pdf';

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'process', label: 'Process' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-42% 0px -50% 0px' }
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      spy.disconnect();
    };
  }, []);

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`}>
      <div className="shell">
        <div className="nav-in">
          <a className="brand" href="#home" aria-label="Buddhika Prasadh Pathiraja, home">
            <span className="brand-mark">BP</span>
            <span className="brand-text">
              <strong>Prasadh Pathiraja</strong>
              <span>Full-Stack Engineer</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''}>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="btn btn-primary btn-sm" href="#contact">
              Let&apos;s Talk
              <span className="btn-orb" aria-hidden="true">
                <ArrowRight />
              </span>
            </a>
            <a className="btn btn-ghost btn-sm" href={CV_HREF} download>
              <Download /> CV
            </a>
          </div>

          <button
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {open && (
          <nav className="nav-mobile" aria-label="Mobile navigation">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={active === n.id ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </a>
            ))}
            <a className="nav-mobile-cv" href={CV_HREF} download onClick={() => setOpen(false)}>
              <Download /> Download CV
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
