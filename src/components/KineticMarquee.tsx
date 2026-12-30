'use client';

import { useEffect, useId, useRef } from 'react';
import { TECH_TICKER_ROW_1, TECH_TICKER_ROW_2 } from '@/data/portfolio';

/**
 * Scroll-driven rotary arc sentence matching the reference video (00:09.6-00:12.6):
 * - Enters curved downward along a smooth arc on the right with trailing fade
 * - Unrolls/flattens smoothly into a straight line while gliding horizontally with scroll
 */
export function KineticMarquee({
  text,
  reverse = false,
}: {
  text: string;
  reverse?: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const pathId = `rotary-path-${uid}`;
  const gradId = `rotary-grad-${uid}`;
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const pathEl = pathRef.current;
    const tpEl = textPathRef.current;
    if (!wrap || !pathEl || !tpEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      pathEl.setAttribute('d', 'M -120 135 C 360 135, 920 135, 1600 135');
      tpEl.setAttribute('startOffset', '4%');
      return;
    }

    let raf = 0;
    let target = 0;
    let eased = 0;

    const measure = () => {
      const r = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when entering bottom of viewport, 1 when leaving top
      const raw = (vh - r.top) / (vh + r.height);
      target = Math.min(1, Math.max(0, raw));
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const tick = () => {
      eased += (target - eased) * 0.11;
      const done = Math.abs(target - eased) < 0.0005;
      if (done) eased = target;

      // Bend smoothly flattens from ~235px droop on entry to 0px straight line by mid-viewport
      const bendFactor = Math.pow(Math.max(0, 1 - eased * 1.95), 1.45);
      const bend = bendFactor * 235;

      // Slight upward curve on left when drooping, flattening to straight horizontal line
      const yBase = 128;
      const d = reverse
        ? `M -160 ${yBase + bend} C 480 ${yBase + bend * 0.22}, 1040 ${yBase}, 1600 ${yBase}`
        : `M -160 ${yBase} C 420 ${yBase}, 940 ${yBase + bend * 0.22}, 1600 ${yBase + bend}`;
      pathEl.setAttribute('d', d);

      // Horizontal travel along the path driven directly by scroll progress
      const offset = reverse
        ? -65 + eased * 82
        : 22 - eased * 118;
      tpEl.setAttribute('startOffset', `${offset.toFixed(2)}%`);

      raf = done ? 0 : requestAnimationFrame(tick);
    };

    measure();
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [reverse]);

  return (
    <div ref={wrapRef} className="rotary-wrap" aria-label={text}>
      <svg
        className="rotary-svg"
        viewBox="0 0 1440 340"
        preserveAspectRatio="xMidYMin meet"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4ade80" stopOpacity="1" />
            <stop offset="48%" stopColor="#86efac" stopOpacity="0.96" />
            <stop offset="78%" stopColor="#6c8f7b" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#3c5246" stopOpacity="0.24" />
          </linearGradient>
          <path
            ref={pathRef}
            id={pathId}
            d="M -160 128 C 420 128, 940 180, 1600 350"
            fill="none"
          />
        </defs>
        <text className="rotary-text" fill={`url(#${gradId})`}>
          <textPath ref={textPathRef} href={`#${pathId}`} startOffset="18%">
            {text}
          </textPath>
        </text>
      </svg>
    </div>
  );
}

export function TechTicker() {
  const row1 = [...TECH_TICKER_ROW_1, ...TECH_TICKER_ROW_1];
  const row2 = [...TECH_TICKER_ROW_2, ...TECH_TICKER_ROW_2];

  return (
    <div className="ticker-section" aria-label="Core technologies">
      <div className="ticker-row">
        <div className="ticker-track">
          {row1.map((item, idx) => (
            <div className="ticker-pill" key={`${item.name}-${idx}`}>
              <span className="ticker-dot" aria-hidden="true" />
              <strong>{item.name}</strong>
              <span className="ticker-cat">{item.category}</span>
              <em className="ticker-status">{item.status}</em>
            </div>
          ))}
        </div>
      </div>

      <div className="ticker-row">
        <div className="ticker-track reverse">
          {row2.map((item, idx) => (
            <div className="ticker-pill" key={`${item.name}-${idx}`}>
              <span className="ticker-dot" aria-hidden="true" />
              <strong>{item.name}</strong>
              <span className="ticker-cat">{item.category}</span>
              <em className="ticker-status">{item.status}</em>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
