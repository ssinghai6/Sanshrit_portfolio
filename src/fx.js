// Small animation pieces for the portfolio: name decode, count-up stats,
// the DocBot flow diagram, and page-wide scroll effects.
import React, { useEffect, useRef, useState } from 'react';

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ACC = '255,122,89';
const INK = '236,235,232';
const GLYPHS = '01<>/\\[]{}#*+=';

export const DecodeText = ({ text }) => {
  const [shown, setShown] = useState(text);
  useEffect(() => {
    if (still()) return undefined;
    let f = 0, raf;
    const tick = () => {
      f++;
      setShown([...text].map((c, i) => (c === ' ' || i < f / 2 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(''));
      if (f / 2 < text.length) raf = requestAnimationFrame(tick);
      else setShown(text);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text]);
  // Screen readers get the real name, never the scramble.
  return <span aria-label={text}><span aria-hidden="true">{shown}</span></span>;
};

export const CountUp = ({ to, suffix = '' }) => {
  const ref = useRef(null);
  const [v, setV] = useState(still() ? to : 0);
  useEffect(() => {
    if (still()) return undefined;
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const up = (t) => {
        const k = Math.min(1, (t - t0) / 1200);
        setV(Math.round(to * (1 - (1 - k) ** 3)));
        if (k < 1) raf = requestAnimationFrame(up);
      };
      raf = requestAnimationFrame(up);
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref} className="tabular-nums">{v}{suffix}</span>;
};

// Question fans out to PDFs and SQL, then merges into a cited answer.
export const RagViz = ({ className }) => {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, x = cv.getContext('2d');
    let w = 0, h = 0, raf;
    const size = () => {
      const d = Math.min(2, window.devicePixelRatio || 1), b = cv.getBoundingClientRect();
      w = b.width; h = b.height; cv.width = w * d; cv.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
    };
    const ro = new ResizeObserver(size);
    ro.observe(cv); size();
    const draw = (ms) => {
      const t = ms / 1000;
      x.clearRect(0, 0, w, h);
      // Keep end labels inside the canvas on narrow phones.
      const Q = { x: Math.max(w * 0.12, 36), y: h * 0.5 }, A = { x: Math.min(w * 0.88, w - 46), y: h * 0.5 };
      const S = [{ x: w * 0.5, y: h * 0.26, l: 'PDFs' }, { x: w * 0.5, y: h * 0.74, l: 'SQL' }];
      x.font = '13px Inter, sans-serif'; x.textAlign = 'center';
      S.forEach((s, i) => {
        [[Q, s], [s, A]].forEach(([a, b], j) => {
          x.strokeStyle = `rgba(${INK},.14)`; x.lineWidth = 1;
          x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
          const p = (t * 0.45 + i * 0.5) % 1;
          if ((j === 0 && p < 0.5) || (j === 1 && p >= 0.5)) {
            const k = j === 0 ? p * 2 : p * 2 - 1;
            x.fillStyle = `rgb(${ACC})`;
            x.beginPath(); x.arc(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, 3, 0, 7); x.fill();
          }
        });
        x.fillStyle = '#1b1e23'; x.strokeStyle = `rgba(${INK},.3)`;
        x.beginPath(); x.roundRect(s.x - 32, s.y - 15, 64, 30, 8); x.fill(); x.stroke();
        x.fillStyle = `rgb(${INK})`; x.fillText(s.l, s.x, s.y + 4);
      });
      [[Q, 'Question'], [A, 'Cited answer']].forEach(([n, l], i) => {
        const pulse = i ? 0.5 + 0.5 * Math.sin(t * 3) : 1;
        x.fillStyle = i ? `rgba(${ACC},${0.25 + 0.35 * pulse})` : '#1b1e23';
        x.strokeStyle = `rgba(${ACC},.7)`;
        x.beginPath(); x.arc(n.x, n.y, 11, 0, 7); x.fill(); x.stroke();
        x.fillStyle = `rgb(${INK})`; x.fillText(l, n.x, n.y + 30);
      });
      if (!still()) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className={className} />;
};

// Page-wide effects: reveal on scroll, card spotlight, timeline fill,
// and nav/rail highlighting of the current section.
export const useScrollFx = (sectionIds) => {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('fx');
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));

    const spot = (e) => {
      const c = e.target.closest?.('.glass-panel');
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', `${e.clientX - r.left}px`);
      c.style.setProperty('--my', `${e.clientY - r.top}px`);
    };

    const secs = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    const onScroll = () => {
      const mid = window.innerHeight * 0.6;
      const tl = document.getElementById('tl');
      if (tl) {
        const r = tl.getBoundingClientRect();
        const k = Math.max(0, Math.min(1, (mid - r.top) / r.height));
        tl.querySelector('.tl-fill').style.height = `${k * 100}%`;
        tl.querySelectorAll('.tl-node').forEach((n) => n.classList.toggle('lit', n.getBoundingClientRect().top < mid));
      }
      let cur = secs[0]?.id;
      secs.forEach((s) => { if (s.getBoundingClientRect().top < window.innerHeight * 0.45) cur = s.id; });
      document.querySelectorAll('a[data-spy]').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === `#${cur}`));
      const idx = sectionIds.indexOf(cur);
      document.querySelectorAll('.rail a').forEach((a, i) => a.classList.toggle('past', i <= idx));
      const rf = document.querySelector('.rail-fill');
      if (rf) rf.style.height = `${(idx / Math.max(1, sectionIds.length - 1)) * 100}%`;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    document.addEventListener('pointermove', spot, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('pointermove', spot);
    };
  }, [sectionIds]);
};
