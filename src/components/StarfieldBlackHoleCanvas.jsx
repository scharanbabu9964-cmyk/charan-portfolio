import React, { useEffect, useRef } from 'react';

export default function StarfieldBlackHoleCanvas({ paused, theme = 'berserk' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = null;
    let w = 0;
    let h = 0;

    const particles = Array.from({ length: 120 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.6,
      speed: 0.00022 + Math.random() * 0.0005,
      twinkle: Math.random() * Math.PI * 2,
      ember: i % 3 !== 0
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize);

    let t = 0;
    function render() {
      if (!paused) t += 0.02;
      ctx.clearRect(0, 0, w, h);

      // Subtle atmospheric crimson Eclipse glow in Berserk mode
      if (theme === 'berserk') {
        const grad = ctx.createRadialGradient(w * 0.5, 90, 10, w * 0.5, 130, Math.max(w * 0.55, 420));
        grad.addColorStop(0, 'rgba(185, 28, 28, 0.22)');
        grad.addColorStop(0.45, 'rgba(127, 29, 29, 0.08)');
        grad.addColorStop(1, 'rgba(5, 2, 3, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      for (const p of particles) {
        if (!paused) {
          p.y -= p.speed;
          if (p.y < 0) {
            p.y = 1;
            p.x = Math.random();
          }
        }
        const alpha = 0.25 + 0.6 * Math.abs(Math.sin(t * 0.8 + p.twinkle));
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        if (theme === 'berserk') {
          ctx.fillStyle = p.ember
            ? `rgba(239, 68, 68, ${alpha * 0.82})`
            : `rgba(226, 232, 240, ${alpha * 0.58})`;
        } else {
          ctx.fillStyle = `rgba(216, 232, 255, ${alpha})`;
        }
        ctx.fill();
      }

      if (!paused) {
        rafId = window.requestAnimationFrame(render);
      }
    }

    render();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [paused, theme]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
