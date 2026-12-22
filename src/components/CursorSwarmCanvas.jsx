import React, { useEffect, useRef } from 'react';

const CURSOR_AGENTS = [
  { label: 'Docker', color: '#FF3B30' },
  { label: 'Kubernetes', color: '#2DD4BF' },
  { label: 'Python', color: '#FFB020' },
  { label: 'Spring Boot', color: '#3B82F6' },
  { label: 'Jenkins', color: '#A855F7' },
  { label: 'PostgreSQL', color: '#22C55E' },
  { label: 'CI/CD', color: '#EC4899' },
  { label: 'React', color: '#06B6D4' },
  { label: 'AWS S3', color: '#F97316' },
  { label: 'Redis', color: '#EF4444' },
  { label: 'JUnit', color: '#10B981' },
  { label: 'RBAC', color: '#6366F1' }
];

function drawCursorArrow(ctx, x, y, angle, color, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(14, 7);
  ctx.lineTo(8, 9.5);
  ctx.lineTo(5.5, 15.5);
  ctx.closePath();

  ctx.fillStyle = color;
  ctx.fill();
  ctx.lineWidth = 1.1;
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.stroke();
  ctx.restore();
}

export default function CursorSwarmCanvas({ paused }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = null;
    let w = 0;
    let h = 0;
    let mouse = { x: -999, y: -999 };

    const agents = CURSOR_AGENTS.map((cfg, idx) => ({
      ...cfg,
      angleOffset: (idx / CURSOR_AGENTS.length) * Math.PI * 2,
      radiusX: 0.14 + (idx % 4) * 0.085,
      radiusY: 0.16 + ((idx + 1) % 3) * 0.1,
      speed: 0.004 + (idx % 5) * 0.0014,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0
    }));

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
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });

    let t = 0;
    function render() {
      if (!paused) t += 1;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;

      agents.forEach((a, i) => {
        const targetX = cx + Math.cos(t * a.speed + a.angleOffset) * (w * a.radiusX);
        const targetY = cy + Math.sin(t * a.speed * 1.25 + a.angleOffset * 1.4) * (h * a.radiusY);

        if (a.x === 0 && a.y === 0) {
          a.x = targetX;
          a.y = targetY;
        }

        // Gentle cursor repulsion so swarm reacts to mouse
        const dx = a.x - mouse.x;
        const dy = a.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        let pushX = 0;
        let pushY = 0;
        if (dist < 120 && dist > 1) {
          const force = (120 - dist) / 120;
          pushX = (dx / dist) * force * 42;
          pushY = (dy / dist) * force * 42;
        }

        const prevX = a.x;
        const prevY = a.y;
        a.x += (targetX + pushX - a.x) * 0.08;
        a.y += (targetY + pushY - a.y) * 0.08;

        const heading = Math.atan2(a.y - prevY, a.x - prevX) || -0.6;
        drawCursorArrow(ctx, a.x, a.y, heading - 0.35, a.color, 0.95);

        // Micro pill tag next to select cursors
        if (i % 2 === 0) {
          ctx.font = '600 10px "JetBrains Mono", monospace';
          const padX = 6;
          const tw = ctx.measureText(a.label).width;
          ctx.fillStyle = a.color;
          ctx.beginPath();
          ctx.roundRect(a.x + 12, a.y + 10, tw + padX * 2, 17, 4);
          ctx.fill();
          ctx.fillStyle = '#050507';
          ctx.fillText(a.label, a.x + 12 + padX, a.y + 22);
        }
      });

      if (!paused) {
        rafId = window.requestAnimationFrame(render);
      }
    }

    render();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [paused]);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
}
