'use client';

import { useEffect } from 'react';

/**
 * Splits headings (.h2, .helix-heading) into word-level clip masks so words
 * sweep in left-to-right out of their baseline mask — matching the reference
 * video's section transitions (00:05-00:06, 01:02-01:03).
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
          inner.style.transitionDelay = `${wordIndex * 48}ms`;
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

    // 1. Prepare word-by-word masked reveals for all section headings
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>('main .h2, main .helix-heading')
    );
    headings.forEach(splitHeadingWords);

    const pending = new Set<HTMLElement>([
      ...document.querySelectorAll<HTMLElement>('.stagger, .reveal'),
      ...headings,
    ]);

    const show = (el: Element) => {
      el.classList.add('in-view');
      pending.delete(el as HTMLElement);
      io.unobserve(el);
    };

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && show(e.target)),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    pending.forEach((el) => io.observe(el));

    // 2. Scroll-linked progress (--sp per [data-prog], --pp for document, --hero-leave for sticky hero)
    const tracked = Array.from(document.querySelectorAll<HTMLElement>('[data-prog]'));
    let raf = 0;

    const doc = document.documentElement;
    const hero = document.querySelector<HTMLElement>('.hero-v2, .hero');

    const write = () => {
      raf = 0;
      const vh = window.innerHeight;
      const sy = window.scrollY;

      // Sticky hero curtain recess progress (0 at top -> 1 once next section covers it)
      if (hero) {
        const leave = Math.min(1, Math.max(0, sy / Math.max(1, vh)));
        hero.style.setProperty('--hero-leave', leave.toFixed(4));
      }

      const start = hero ? hero.offsetHeight : 0;
      const span = doc.scrollHeight - vh - start;
      const pp = span > 0 ? (sy - start) / span : 0;
      doc.style.setProperty('--pp', (pp < 0 ? 0 : pp > 1 ? 1 : pp).toFixed(4));

      for (const el of pending) {
        if (el.getBoundingClientRect().bottom < 0) show(el);
      }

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
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('load', onScroll);
    };
  }, []);

  return null;
}
