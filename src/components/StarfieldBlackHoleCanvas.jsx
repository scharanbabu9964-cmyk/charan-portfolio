import React, { useEffect, useRef } from 'react';

export default function StarfieldBlackHoleCanvas({ paused }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = null;
    let w = 0;
    let h = 0;

    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.5 + Math.random() * 1.4,
      speed: 0.00018 + Math.random() * 0.00045,
      twinkle: Math.random() * Math.PI * 2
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

      // Drifting Cosmic Starfield
      for (const s of stars) {
        if (!paused) {
          s.y -= s.speed;
          if (s.y < 0) {
            s.y = 1;
            s.x = Math.random();
          }
        }
        const alpha = 0.25 + 0.55 * Math.abs(Math.sin(t * 0.8 + s.twinkle));
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(216, 232, 255, ${alpha})`;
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
  }, [paused]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
