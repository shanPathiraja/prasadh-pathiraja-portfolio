'use client';

import { useEffect } from 'react';

/**
 * Splits headings (.h2, .helix-heading) into word-level clip masks so words
 * sweep in left-to-right out of their baseline mask and exit smoothly when
 * scrolling past — matching the reference video (00:05-00:06, 01:02-01:03).
 */
function splitHeadingWords(heading: HTMLElement) {
  if (heading.dataset.splitDone === '1') return;
  heading.dataset.splitDone = '1';

  let wordIndex = 0;

  const walk = (node: Node): Node => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent ?? '';
      if (!text.trim()) return node;
      const frag = document.createDocumentFragment();
      const parts = text.split(/(\s+)/);
      for (const part of parts) {
        if (!part) continue;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const mask = document.createElement('span');
          mask.className = 'word-mask';
          const inner = document.createElement('span');
          inner.className = 'word-inner';
          inner.style.transitionDelay = `${wordIndex * 42}ms`;
          inner.textContent = part;
          mask.appendChild(inner);
          frag.appendChild(mask);
          wordIndex++;
        }
      }
      return frag;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      if (el.tagName === 'BR') return el;
      const children = Array.from(el.childNodes);
      for (const child of children) {
        const replacement = walk(child);
        if (replacement !== child) {
          el.replaceChild(replacement, child);
        }
      }
    }
    return node;
  };

  walk(heading);
  heading.classList.add('word-reveal-ready');
}

export default function Motion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // 1. Word-by-word masked enter & directional exit for all headings
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>('main .h2, main .helix-heading')
    );
    headings.forEach(splitHeadingWords);

    const headingObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.classList.add('in-view');
            el.classList.remove('is-above', 'is-below');
          } else {
            el.classList.remove('in-view');
            if (entry.boundingClientRect.top < 0) {
              el.classList.add('is-above');
              el.classList.remove('is-below');
            } else {
              el.classList.add('is-below');
              el.classList.remove('is-above');
            }
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -6% 0px' }
    );
    headings.forEach((h) => headingObserver.observe(h));

    // 2. Smooth section & card-group reveals:
    //    - Trigger enter as soon as top clears bottom 6% of viewport
    //    - Only reset when COMPLETELY off-screen (threshold: 0) so tall grids
    //      never vanish prematurely while still visible, yet replay cleanly on re-scroll
    const groups = Array.from(
      document.querySelectorAll<HTMLElement>('.stagger, .reveal')
    );

    const enterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px -5% 0px' }
    );

    const resetObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            entry.target.classList.remove('in-view');
          }
        }
      },
      { threshold: 0, rootMargin: '80px 0px 80px 0px' }
    );

    groups.forEach((g) => {
      enterObserver.observe(g);
      resetObserver.observe(g);
    });

    // 3. Scroll-linked progress (--sp per [data-prog], --pp for document, --hero-leave for sticky hero)
    const tracked = Array.from(document.querySelectorAll<HTMLElement>('[data-prog]'));
    let raf = 0;

    const doc = document.documentElement;
    const hero = document.querySelector<HTMLElement>('.hero-v2, .hero');

    const write = () => {
      raf = 0;
      const vh = window.innerHeight;
      const sy = window.scrollY;

      if (hero) {
        const leave = Math.min(1, Math.max(0, sy / Math.max(1, vh)));
        hero.style.setProperty('--hero-leave', leave.toFixed(4));
      }

      const start = hero ? hero.offsetHeight : 0;
      const span = doc.scrollHeight - vh - start;
      const pp = span > 0 ? (sy - start) / span : 0;
      doc.style.setProperty('--pp', (pp < 0 ? 0 : pp > 1 ? 1 : pp).toFixed(4));

      for (const el of tracked) {
        const r = el.getBoundingClientRect();
        const p = (vh - r.top) / (vh + r.height);
        el.style.setProperty('--sp', (p < 0 ? 0 : p > 1 ? 1 : p).toFixed(4));
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(write);
    };

    write();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('load', onScroll);
    const settle = window.setTimeout(onScroll, 600);

    return () => {
      headingObserver.disconnect();
      enterObserver.disconnect();
      resetObserver.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('load', onScroll);
    };
  }, []);

  return null;
}
