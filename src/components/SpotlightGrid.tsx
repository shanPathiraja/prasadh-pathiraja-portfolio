'use client';

import { useRef, type ReactNode } from 'react';

interface SpotlightGridProps {
  className?: string;
  children: ReactNode;
}

/**
 * Tracks pointer position across the grid and its child `.spotlight-card` items,
 * illuminating both the outer crosshair lines and individual card radial glows.
 */
export default function SpotlightGrid({ className = '', children }: SpotlightGridProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const container = ref.current;
    if (!container) return;
    const gridRect = container.getBoundingClientRect();
    container.style.setProperty('--mx', `${e.clientX - gridRect.left}px`);
    container.style.setProperty('--my', `${e.clientY - gridRect.top}px`);
    container.dataset.hover = 'on';

    const cards = container.querySelectorAll<HTMLElement>('.spotlight-card');
    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--card-mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--card-my', `${e.clientY - rect.top}px`);
    }
  };

  const handlePointerLeave = () => {
    if (ref.current) delete ref.current.dataset.hover;
  };

  return (
    <div
      ref={ref}
      className={`spotlight-grid ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </div>
  );
}
