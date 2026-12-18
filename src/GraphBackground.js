// Full-page neural network background. Scrolling runs a "forward pass" layer by
// layer, and neurons near the cursor fire.
import React, { useEffect, useRef } from 'react';

const ACC = '255,122,89';
const INK = '236,235,232';
const SIZES = [6, 10, 12, 12, 10, 6, 3];

const GraphBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const cv = canvasRef.current;
    const ctx = cv.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    let W = 0, H = 0, L = [], pulses = [], mx = -999, my = -999, next = 0, raf;

    const build = () => {
      const d = Math.min(2, window.devicePixelRatio || 1); // phones at 3x cost too much battery
      W = window.innerWidth; H = window.innerHeight;
      const small = W < 768;
      cv.width = W * d; cv.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      const x0 = W < 900 ? W * 0.08 : W * 0.42, x1 = W * 0.95;
      L = SIZES.map((full) => small ? Math.ceil(full * 0.6) : full).map((n, li) => Array.from({ length: n }, (_, k) => ({
        x: x0 + (x1 - x0) * li / (SIZES.length - 1),
        by: H * 0.12 + H * 0.76 * (k + 0.5) / n,
        y: 0, z: 0.4 + li * 0.1, a: 0, ph: Math.random() * 6.28,
      })));
      pulses = [];
    };

    const frame = (ms) => {
      const t = ms / 1000;
      const max = document.documentElement.scrollHeight - H;
      const prog = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      const front = prog * (L.length - 1) + 0.6; // layers behind the wavefront are "on"
      ctx.clearRect(0, 0, W, H);
      L.forEach((l) => l.forEach((n) => { n.y = n.by - window.scrollY * 0.04 * n.z + Math.sin(t * 0.6 + n.ph) * 4; }));

      ctx.lineWidth = 1;
      L.slice(0, -1).forEach((layer, l) => {
        const nextLayer = L[l + 1];
        ctx.strokeStyle = l < front ? `rgba(${ACC},.07)` : `rgba(${INK},.045)`;
        ctx.beginPath();
        layer.forEach((a) => nextLayer.forEach((b) => { ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }));
        ctx.stroke();
      });

      if (t > next) {
        next = t + 0.22 - prog * 0.12;
        const li = Math.min(L.length - 2, Math.floor(Math.random() * Math.max(1, Math.ceil(front))));
        const a = pick(L[li]);
        a.a = Math.max(a.a, 0.8);
        pulses.push({ l: li, a, b: pick(L[li + 1]), p: 0 });
      }
      pulses = pulses.filter((q) => {
        q.p += 0.02 + prog * 0.015;
        const x = q.a.x + (q.b.x - q.a.x) * q.p, y = q.a.y + (q.b.y - q.a.y) * q.p;
        const k = Math.max(0, q.p - 0.25);
        const tx = q.a.x + (q.b.x - q.a.x) * k, ty = q.a.y + (q.b.y - q.a.y) * k;
        const g = ctx.createLinearGradient(tx, ty, x, y);
        g.addColorStop(0, `rgba(${ACC},0)`); g.addColorStop(1, `rgba(${ACC},.8)`);
        ctx.strokeStyle = g; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
        if (q.p >= 1) {
          q.b.a = 1;
          if (q.l + 2 < L.length && q.l + 1 < front + 0.5 && Math.random() < 0.9) {
            pulses.push({ l: q.l + 1, a: q.b, b: pick(L[q.l + 2]), p: 0 });
          }
          return false;
        }
        return true;
      });

      ctx.lineWidth = 1;
      L.flat().forEach((n) => {
        const d = Math.hypot(n.x - mx, n.y - my);
        if (d < 170) {
          n.a = Math.max(n.a, 1 - d / 170);
          ctx.strokeStyle = `rgba(${ACC},${0.5 * (1 - d / 170)})`;
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(mx, my); ctx.stroke();
        }
      });

      L.forEach((l, li) => l.forEach((n) => {
        n.a *= 0.955;
        const r = 3.5 + li * 0.35;
        ctx.fillStyle = '#1b1e23';
        ctx.strokeStyle = li < front ? `rgba(${ACC},.35)` : `rgba(${INK},.22)`;
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 7); ctx.fill(); ctx.stroke();
        if (n.a > 0.03) {
          ctx.fillStyle = `rgba(${ACC},${n.a})`;
          ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 7); ctx.fill();
          ctx.fillStyle = `rgba(${ACC},${n.a * 0.15})`;
          ctx.beginPath(); ctx.arc(n.x, n.y, r * 3.2, 0, 7); ctx.fill();
        }
      }));

      // Keep text readable: on phones the network sits under all the text, so dim
      // it evenly; on wide screens fade only the left side.
      if (W < 900) {
        ctx.fillStyle = 'rgba(18,20,23,.55)';
      } else {
        const g = ctx.createLinearGradient(0, 0, W * 0.62, 0);
        g.addColorStop(0, 'rgba(18,20,23,.9)'); g.addColorStop(1, 'rgba(18,20,23,0)');
        ctx.fillStyle = g;
      }
      ctx.fillRect(0, 0, W, H);

      if (!still) raf = requestAnimationFrame(frame);
    };

    const move = (e) => { mx = e.clientX; my = e.clientY; };
    const leave = () => { mx = -999; my = -999; };
    const lift = (e) => { if (e.pointerType !== 'mouse') leave(); }; // a finger leaves no hover point
    // Mobile browsers fire resize when the address bar slides; rebuilding then would
    // make the network jump mid-scroll, so only rebuild on real size changes.
    const resize = () => {
      if (window.innerWidth === W && Math.abs(window.innerHeight - H) < 150) return;
      build();
      if (still) raf = requestAnimationFrame(frame);
    };
    build();
    raf = requestAnimationFrame(frame);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    window.addEventListener('pointerup', lift);
    window.addEventListener('pointercancel', lift);
    return () => {
      window.removeEventListener('pointerup', lift);
      window.removeEventListener('pointercancel', lift);
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
    />
  );
};

export default GraphBackground;
