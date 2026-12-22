import React, { useEffect, useRef } from 'react';

const COLORS = [
  '#FF2A2A',
  '#FFB020',
  '#2DD4BF',
  '#3B82F6',
  '#A855F7',
  '#22C55E',
  '#EC4899',
  '#F97316',
  '#38BDF8'
];

export default function CursorSphere3D({ paused }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = null;
    let w = 0;
    let h = 0;
    let tiltX = 0.25;
    let tiltY = 0;

    // Generate 44 Fibonacci sphere points
    const count = 44;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const points = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return {
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        color: COLORS[i % COLORS.length]
      };
    });

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 0.7;
      const ny = (e.clientY / window.innerHeight - 0.5) * 0.5;
      tiltY = nx;
      tiltX = 0.25 + ny;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let angle = 0;
    function render() {
      if (!paused) angle += 0.008;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const radius = Math.min(w, h) * 0.36;

      // Subtle back crimson glow behind sphere
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.45);
      glow.addColorStop(0, 'rgba(255, 42, 42, 0.22)');
      glow.addColorStop(1, 'rgba(255, 42, 42, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const projected = points.map((p) => {
        // Rotate Y
        const rotY = angle + tiltY;
        const x1 = p.x * Math.cos(rotY) - p.z * Math.sin(rotY);
        const z1 = p.x * Math.sin(rotY) + p.z * Math.cos(rotY);
        // Rotate X
        const y2 = p.y * Math.cos(tiltX) - z1 * Math.sin(tiltX);
        const z2 = p.y * Math.sin(tiltX) + z1 * Math.cos(tiltX);

        const depth = (z2 + 1.8) / 2.8;
        return {
          sx: cx + x1 * radius,
          sy: cy + y2 * radius,
          z: z2,
          scale: 0.55 + depth * 0.8,
          alpha: 0.28 + depth * 0.72,
          rot: Math.atan2(y2, x1) + 0.8,
          color: p.color
        };
      });

      projected.sort((a, b) => a.z - b.z);

      for (const pt of projected) {
        ctx.save();
        ctx.translate(pt.sx, pt.sy);
        ctx.rotate(pt.rot);
        ctx.scale(pt.scale, pt.scale);
        ctx.globalAlpha = pt.alpha;

        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.lineTo(7, 6);
        ctx.lineTo(1.5, 4);
        ctx.lineTo(-4, 7.5);
        ctx.closePath();

        ctx.fillStyle = pt.color;
        ctx.fill();
        ctx.lineWidth = 0.9;
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.stroke();
        ctx.restore();
      }

      if (!paused) {
        rafId = window.requestAnimationFrame(render);
      }
    }

    render();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [paused]);

  return (
    <div className="relative h-[280px] w-full sm:h-[340px]" aria-label="Interactive 3D orbiting cursor sphere">
      <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />
      <p className="pointer-events-none absolute bottom-2 left-0 right-0 text-center font-mono text-[10px] tracking-widest text-slate-400">
        INTERACTIVE 3D SWARM // MOVE CURSOR TO TILT
      </p>
    </div>
  );
}
