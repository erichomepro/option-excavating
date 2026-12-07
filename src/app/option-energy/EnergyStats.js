'use client';
import { useEffect, useRef, useState } from 'react';

// Same count-up as StatsStrip.js: easeOutCubic over 1400 ms when 40% visible,
// final value shown immediately under prefers-reduced-motion.
function CountUp({ target, plain }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setDisplay(target);
      return;
    }

    let raf;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const duration = 1400;
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(eased * target));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [target]);

  return <span ref={ref}>{plain ? String(display) : display}</span>;
}

export default function EnergyStats() {
  return (
    <section className="stats-strip oe-stats" aria-label="Option Energy at a glance">
      <div className="container stats-grid">
        <div className="stat-item">
          <div className="stat-value"><CountUp target={2011} plain /></div>
          <div className="stat-label">Established</div>
        </div>
        <div className="stat-item">
          <div className="stat-value"><CountUp target={20} />+</div>
          <div className="stat-label">Years of Progressive Industry Experience</div>
        </div>
        <div className="stat-item">
          <div className="stat-value oe-stat-text">Spruce Grove, AB</div>
          <div className="stat-label">Established In</div>
        </div>
        <div className="stat-item">
          <div className="stat-value oe-stat-text">Canada-wide</div>
          <div className="stat-label">Capability</div>
        </div>
      </div>
    </section>
  );
}
