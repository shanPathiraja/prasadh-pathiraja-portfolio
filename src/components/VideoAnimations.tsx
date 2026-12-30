'use client';

import { useEffect, useRef } from 'react';

/**
 * Shared helper that runs a high-DPI Canvas2D animation loop ONLY while the
 * canvas is intersecting the viewport, and renders a single clean static frame
 * when `prefers-reduced-motion: reduce` is active.
 */
function useCanvasLoop(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  draw: (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    t: number,
    mouse: { x: number; y: number }
  ) => void
) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let visible = true;
    let w = 0;
    let h = 0;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(ctx, w, h, 2.4, mouse);
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        mouse.tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        mouse.ty = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      }
    };

    const loop = (now: number) => {
      if (!visible) {
        raf = 0;
        return;
      }
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      draw(ctx, w, h, now * 0.001, mouse);
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (reduced) {
      return () => ro.disconnect();
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(loop);
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(canvas);
    window.addEventListener('pointermove', onPointer, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
    };
  }, [canvasRef, draw]);
}

/**
 * 1. Hero ambient emerald particles + subtle shooting stars (video 00:01-00:05 & 00:44-00:48)
 */
export function HeroParticlesCanvas({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useCanvasLoop(ref, (ctx, w, h, t, mouse) => {
    ctx.clearRect(0, 0, w, h);

    // Subtle cursor-following emerald aurora glow
    const gx = w * (0.25 + mouse.x * 0.5);
    const gy = h * (0.2 + mouse.y * 0.45);
    const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(w, h) * 0.42);
    grad.addColorStop(0, 'rgba(34, 197, 94, 0.14)');
    grad.addColorStop(0.5, 'rgba(16, 185, 129, 0.04)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Floating emerald dust motes with deterministic pseudo-random distribution
    const count = 42;
    for (let i = 0; i < count; i++) {
      const seed = i * 137.508;
      const baseX = ((Math.sin(seed) * 43758.5453) % 1 + 1) % 1;
      const baseY = ((Math.cos(seed * 1.3) * 23421.631) % 1 + 1) % 1;
      const depth = 0.35 + (i % 5) * 0.16;
      const px = ((baseX * w + t * 10 * depth + (mouse.x - 0.5) * 34 * depth) % w + w) % w;
      const py = ((baseY * h - t * 14 * depth + (mouse.y - 0.5) * 26 * depth) % h + h) % h;
      const alpha = 0.16 + 0.34 * (0.5 + 0.5 * Math.sin(t * 1.8 + i));
      const r = 0.8 + depth * 1.4;

      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? `rgba(74, 222, 128, ${alpha})` : `rgba(214, 250, 228, ${alpha * 0.8})`;
      ctx.fill();
    }
  });

  return <canvas ref={ref} className={`anim-canvas ${className}`.trim()} aria-hidden="true" />;
}

/**
 * 2. 3D Rotating DNA Double Helix with glowing cyan/emerald nodes (video 00:15-00:18)
 */
export function DnaHelixCanvas({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useCanvasLoop(ref, (ctx, w, h, t, mouse) => {
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.5;
    const amp = Math.min(w * 0.28, 128);
    const pairs = 22;
    const spin = t * 1.15 + (mouse.x - 0.5) * 1.6;
    const items: {
      x: number;
      y: number;
      z: number;
      r: number;
      kind: 'a' | 'b' | 'rung';
      x2?: number;
      z2?: number;
    }[] = [];

    for (let i = 0; i < pairs; i++) {
      const frac = i / (pairs - 1);
      const y = h * (0.06 + frac * 0.88);
      const angle = frac * Math.PI * 3.4 + spin;
      const x1 = cx + Math.sin(angle) * amp;
      const z1 = Math.cos(angle);
      const x2 = cx + Math.sin(angle + Math.PI) * amp;
      const z2 = Math.cos(angle + Math.PI);

      items.push({ x: x1, y, z: (z1 + z2) * 0.5 - 0.05, r: 0, kind: 'rung', x2, z2 });
      items.push({ x: x1, y, z: z1, r: 10 + (z1 + 1) * 7, kind: 'a' });
      items.push({ x: x2, y, z: z2, r: 10 + (z2 + 1) * 7, kind: 'b' });
    }

    // Painter's algorithm depth sort
    items.sort((a, b) => a.z - b.z);

    // Draw smooth glowing translucent ribbons first
    for (let strand = 0; strand < 2; strand++) {
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const frac = i / 60;
        const y = h * (0.06 + frac * 0.88);
        const angle = frac * Math.PI * 3.4 + spin + strand * Math.PI;
        const x = cx + Math.sin(angle) * amp;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle =
        strand === 0 ? 'rgba(220, 252, 231, 0.28)' : 'rgba(74, 222, 128, 0.24)';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.strokeStyle =
        strand === 0 ? 'rgba(255, 255, 255, 0.55)' : 'rgba(74, 222, 128, 0.52)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    for (const item of items) {
      if (item.kind === 'rung' && item.x2 !== undefined) {
        const grad = ctx.createLinearGradient(item.x, item.y, item.x2, item.y);
        grad.addColorStop(0, 'rgba(74, 222, 128, 0.35)');
        grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.14)');
        grad.addColorStop(1, 'rgba(52, 211, 153, 0.35)');
        ctx.beginPath();
        ctx.moveTo(item.x, item.y);
        ctx.lineTo(item.x2, item.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        const alpha = 0.28 + ((item.z + 1) / 2) * 0.72;
        const g = ctx.createRadialGradient(
          item.x - item.r * 0.28,
          item.y - item.r * 0.28,
          item.r * 0.1,
          item.x,
          item.y,
          item.r
        );
        if (item.kind === 'a') {
          g.addColorStop(0, `rgba(220, 255, 240, ${alpha})`);
          g.addColorStop(0.45, `rgba(52, 211, 153, ${alpha * 0.9})`);
          g.addColorStop(1, `rgba(6, 78, 59, ${alpha * 0.15})`);
        } else {
          g.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.95})`);
          g.addColorStop(0.45, `rgba(148, 163, 184, ${alpha * 0.65})`);
          g.addColorStop(1, `rgba(15, 23, 20, ${alpha * 0.1})`);
        }
        ctx.beginPath();
        ctx.arc(item.x, item.y, item.r, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      }
    }
  });

  return <canvas ref={ref} className={`anim-canvas ${className}`.trim()} aria-hidden="true" />;
}

/**
 * 3. Flowing Emerald Silk Wave Ribbons for the 3-step Process stage (video 00:18-00:25)
 */
export function EmeraldWaveCanvas({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useCanvasLoop(ref, (ctx, w, h, t, mouse) => {
    ctx.clearRect(0, 0, w, h);

    const ribbons = 14;
    for (let r = 0; r < ribbons; r++) {
      const ratio = r / (ribbons - 1);
      ctx.beginPath();
      const yBase = h * (0.28 + ratio * 0.44);
      for (let x = 0; x <= w; x += 12) {
        const nx = x / w;
        const wave1 = Math.sin(nx * 4.2 + t * 0.9 + ratio * 2.2) * (h * 0.12);
        const wave2 = Math.cos(nx * 2.4 - t * 0.6 + ratio * 3.1) * (h * 0.08);
        const mousePull = (mouse.y - 0.5) * 32 * Math.sin(nx * Math.PI);
        const y = yBase + wave1 + wave2 + mousePull;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, 'rgba(34, 197, 94, 0)');
      grad.addColorStop(0.25, `rgba(34, 197, 94, ${0.14 + ratio * 0.12})`);
      grad.addColorStop(0.55, `rgba(74, 222, 128, ${0.28 - Math.abs(ratio - 0.5) * 0.25})`);
      grad.addColorStop(0.85, `rgba(16, 185, 129, ${0.12 + ratio * 0.08})`);
      grad.addColorStop(1, 'rgba(34, 197, 94, 0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = r % 3 === 0 ? 2.2 : 1.1;
      ctx.stroke();
    }
  });

  return <canvas ref={ref} className={`anim-canvas ${className}`.trim()} aria-hidden="true" />;
}

/**
 * 4. 3D Illuminated Curved Track + Traveling Pulses & Floating Data Values (video 00:57-01:02)
 */
const TRACK_LABELS = ['+99.9%', '2021', '4+ yrs', '10+ apps', '2022', '60fps', 'AWS', 'AI/RAG'];

export function CurvedTrackCanvas({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useCanvasLoop(ref, (ctx, w, h, t) => {
    ctx.clearRect(0, 0, w, h);

    // Subtle dark perspective grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.lineWidth = 1;
    const step = 48;
    for (let x = 0; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Main snaking S-curve glowing track
    const curveY = (nx: number, offset: number) =>
      h * (0.86 - nx * 0.72) +
      Math.sin(nx * Math.PI * 2.4 - t * 0.45 + offset) * (h * 0.14);

    // Secondary thinner emerald energy streams
    for (let s = 0; s < 3; s++) {
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const nx = i / 80;
        const x = nx * w;
        const y = curveY(nx, s * 1.1) + (s - 1) * 34;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = s === 1 ? 'rgba(74, 222, 128, 0.35)' : 'rgba(34, 197, 94, 0.16)';
      ctx.lineWidth = s === 1 ? 3 : 1.4;
      ctx.stroke();
    }

    // Thick metallic/emerald ribbon track
    ctx.beginPath();
    for (let i = 0; i <= 90; i++) {
      const nx = i / 90;
      const x = nx * w;
      const y = curveY(nx, 0);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(20, 42, 30, 0.85)';
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.strokeStyle = 'rgba(187, 247, 208, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Traveling glowing light pulses along the track
    for (let p = 0; p < 3; p++) {
      const head = ((t * 0.22 + p * 0.33) % 1 + 1) % 1;
      const tail = Math.max(0, head - 0.14);
      ctx.beginPath();
      for (let i = 0; i <= 20; i++) {
        const nx = tail + (head - tail) * (i / 20);
        const x = nx * w;
        const y = curveY(nx, 0);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      const gx1 = tail * w;
      const gx2 = head * w;
      const g = ctx.createLinearGradient(gx1, curveY(tail, 0), gx2, curveY(head, 0));
      g.addColorStop(0, 'rgba(74, 222, 128, 0)');
      g.addColorStop(1, 'rgba(74, 222, 128, 0.95)');
      ctx.strokeStyle = g;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Bright pulse head
      const hx = head * w;
      const hy = curveY(head, 0);
      const glow = ctx.createRadialGradient(hx, hy, 0, hx, hy, 22);
      glow.addColorStop(0, 'rgba(220, 252, 231, 0.95)');
      glow.addColorStop(0.4, 'rgba(74, 222, 128, 0.45)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(hx, hy, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    // Floating numeric/milestone labels
    ctx.font = '600 12px system-ui, -apple-system, sans-serif';
    for (let i = 0; i < TRACK_LABELS.length; i++) {
      const nx = (i + 0.5) / TRACK_LABELS.length;
      const x = nx * w;
      const y = curveY(nx, 0) + (i % 2 === 0 ? -34 : 38) + Math.sin(t * 1.4 + i) * 6;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(220, 252, 231, 0.7)' : 'rgba(134, 239, 172, 0.55)';
      ctx.fillText(TRACK_LABELS[i], x - 18, y);
    }
  });

  return <canvas ref={ref} className={`anim-canvas ${className}`.trim()} aria-hidden="true" />;
}

/**
 * 5. 3D Rotating Iridescent Glass Discs behind "Let's Talk" (video 01:33-01:37)
 */
export function IridescentDiscsCanvas({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useCanvasLoop(ref, (ctx, w, h, t, mouse) => {
    ctx.clearRect(0, 0, w, h);

    const count = 5;
    const baseR = Math.min(w * 0.14, h * 0.38, 126);
    const spread = Math.min(w * 0.68, 720);

    for (let i = 0; i < count; i++) {
      const frac = i / (count - 1) - 0.5;
      const cx = w * 0.5 + frac * spread + Math.sin(t * 0.7 + i) * 14 + (mouse.x - 0.5) * 26 * frac;
      const cy = h * 0.5 + Math.cos(t * 0.9 + i * 1.2) * 18 + (mouse.y - 0.5) * 18;
      const rx = baseR * (0.48 + 0.34 * Math.abs(Math.sin(t * 0.65 + i * 0.9)));
      const ry = baseR * (0.92 + 0.08 * Math.cos(t * 0.8 + i));
      const tilt = frac * 0.55 + Math.sin(t * 0.5 + i) * 0.18;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilt);

      // Glass disc refractive body
      const bodyGrad = ctx.createLinearGradient(-rx, -ry, rx, ry);
      bodyGrad.addColorStop(0, 'rgba(74, 222, 128, 0.36)');
      bodyGrad.addColorStop(0.32, 'rgba(45, 212, 191, 0.22)');
      bodyGrad.addColorStop(0.62, 'rgba(99, 102, 241, 0.18)');
      bodyGrad.addColorStop(0.85, 'rgba(251, 146, 60, 0.18)');
      bodyGrad.addColorStop(1, 'rgba(255, 255, 255, 0.06)');

      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      // Specular iridescent rim
      const rimGrad = ctx.createLinearGradient(-rx, -ry, rx, ry);
      rimGrad.addColorStop(0, 'rgba(220, 252, 231, 0.92)');
      rimGrad.addColorStop(0.4, 'rgba(74, 222, 128, 0.7)');
      rimGrad.addColorStop(0.7, 'rgba(56, 189, 248, 0.55)');
      rimGrad.addColorStop(1, 'rgba(251, 191, 36, 0.5)');

      ctx.lineWidth = 2.2;
      ctx.strokeStyle = rimGrad;
      ctx.stroke();

      // Subtle inner specular highlight arc
      ctx.beginPath();
      ctx.ellipse(-rx * 0.18, -ry * 0.15, rx * 0.55, ry * 0.55, 0, Math.PI * 1.1, Math.PI * 1.75);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.restore();
    }
  });

  return <canvas ref={ref} className={`anim-canvas ${className}`.trim()} aria-hidden="true" />;
}
