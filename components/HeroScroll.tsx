'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { SITE } from '@/lib/site';

const PANELS = [
  { kicker: '', title: '', body: '' }, // headline panel is rendered separately
  {
    kicker: 'Healthcare first',
    title: 'Blood, vaccines and medicines. In minutes, not hours.',
    body: 'Roads are slow. Emergencies are not. We fly what matters straight over traffic, hills and rivers.',
  },
  {
    kicker: 'Cold chain in the sky',
    title: 'Temperature-controlled from takeoff to drop.',
    body: 'A sealed medical box keeps payloads safe, while every flight is tracked live from the ground.',
  },
  {
    kicker: 'The 2030 goal',
    title: "India's largest drone delivery partner.",
    body: 'Built in India, with the next generation of Indian engineers.',
  },
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Keyframes for the drone across the scroll: [progress, rotY, rotX, x, y, z(camera dist), tilt]
const KEYS: [number, number, number, number, number, number, number][] = [
  [0.0, -0.32, 0.1, 1.55, -0.75, 10.2, 0],
  [0.22, -0.32, 0.1, 1.55, -0.75, 10.2, 0],
  [0.42, -0.9, 0.22, 1.6, 0.25, 8.6, -0.1],
  [0.62, -2.35, 0.32, -1.6, 0.35, 8.2, 0.12],
  [0.82, -3.6, 0.12, 1.5, 0.9, 10.0, -0.08],
  [1.0, -4.4, 0.1, 2.4, 2.6, 13.0, -0.15],
];

function sample(p: number) {
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const t = smooth(clamp((p - a[0]) / (b[0] - a[0])));
  return a.map((v, k) => lerp(v, b[k], t)) as typeof a;
}

export default function HeroScroll() {
  const wrapRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stillRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'pending' | '3d' | 'still'>('pending');
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);

  // scroll progress through the tall pinned section
  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = clamp(-r.top / Math.max(1, total));
      progressRef.current = p;
      setProgress(p);
      if (stillRef.current) {
        const s = 1 + p * 0.25;
        stillRef.current.style.transform = `translate3d(${p * 8}%, ${-p * 22}%, 0) scale(${s})`;
        stillRef.current.style.opacity = String(1 - clamp((p - 0.8) / 0.2) * 0.6);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // 3D stage (lazy-loaded)
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      const { shouldUse3D } = await import('@/lib/drone');
      if (!shouldUse3D()) { setMode('still'); return; }
      const { createStage } = await import('@/lib/scene');
      if (disposed || !canvasRef.current) return;
      const stage = createStage(canvasRef.current);
      setMode('3d');
      const { renderer, scene, camera, drone, holder, shadow } = stage;
      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
      io.observe(canvasRef.current);
      const ro = new ResizeObserver(stage.resize);
      ro.observe(canvasRef.current);

      const mouse = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('pointermove', onMove);

      const clock = new THREE_Clock();
      const cur = sample(0).slice();
      let raf = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!visible) return;
        const dt = Math.min(clock.delta(), 0.05);
        const t = clock.elapsed;
        const target = sample(progressRef.current);
        for (let k = 1; k < cur.length; k++) cur[k] = lerp(cur[k], target[k], 1 - Math.pow(0.0015, dt));
        const [, ry, rx, x, y, dist, tilt] = cur;
        holder.rotation.set(rx + mouse.y * 0.04, ry + mouse.x * 0.08, tilt + Math.sin(t * 0.9) * 0.015);
        holder.position.set(x, y + Math.sin(t * 1.4) * 0.06, 0);
        camera.position.set(0, 0.55, dist);
        camera.lookAt(0, 0.05, 0);
        const lift = clamp(y + 0.1);
        (shadow.material as { opacity: number }).opacity = clamp(1 - lift * 0.9);
        shadow.position.x = x;
        shadow.scale.setScalar(1 + lift * 0.5);
        drone.setSpin(0.55 + clamp(progressRef.current * 3) * 0.45);
        drone.update(dt);
        renderer.render(scene, camera);
      };
      loop();

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener('pointermove', onMove);
        stage.dispose();
      };
    })();
    return () => { disposed = true; cleanup(); };
  }, []);

  const panelOpacity = (i: number) => {
    // each panel owns a slice of the scroll
    const centers = [0.06, 0.38, 0.6, 0.86];
    const d = Math.abs(progress - centers[i]);
    const width = i === 0 ? 0.2 : 0.12;
    return clamp(1 - Math.max(0, d - width * 0.4) / (width * 0.6));
  };

  return (
    <section ref={wrapRef} className="hero-scroll" data-nav-dark aria-label="Hovernest drone delivery">
      <div className="hero-sticky">
        <div className="hero-bg" />
        {mode !== '3d' && (
          <div ref={stillRef} className={`hero-still ${mode === 'pending' ? 'is-pending' : ''}`}>
            <picture>
              <source srcSet="/img/drone-still.webp" type="image/webp" />
              <img src="/img/drone-still.jpg" alt="The Hovernest delivery drone" />
            </picture>
          </div>
        )}
        <canvas ref={canvasRef} className={`hero-canvas ${mode === '3d' ? 'is-on' : ''}`} aria-hidden />

        <div className="hero-copy" style={{ opacity: panelOpacity(0), transform: `translateY(${-progress * 60}px)` }}>
          <p className="eyebrow eyebrow--light">Hovernest · Drone delivery</p>
          <h1 className="display">Drone delivery,<br />built for India.</h1>
          <p className="hero-sub">{SITE.goal}</p>
          <div className="btn-row">
            <Link href="/partner" className="btn btn--light">Partner with Us</Link>
            <Link href="/internship" className="btn btn--ghost-light">Explore Internships</Link>
          </div>
        </div>

        {PANELS.slice(1).map((p, idx) => {
          const i = idx + 1;
          const o = panelOpacity(i);
          return (
            <div
              key={p.title}
              className={`hero-panel hero-panel--${i % 2 ? 'left' : 'right'}`}
              style={{ opacity: o, transform: `translateY(${(1 - o) * 24}px)`, pointerEvents: o > 0.5 ? 'auto' : 'none' }}
              aria-hidden={o < 0.5}
            >
              <p className="eyebrow eyebrow--light">{p.kicker}</p>
              <h2 className="h2 h2--light">{p.title}</h2>
              <p className="lead lead--light">{p.body}</p>
            </div>
          );
        })}

        <div className="hero-progress" aria-hidden>
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <div className="scroll-cue" style={{ opacity: 1 - progress * 8 }} aria-hidden>Scroll</div>
      </div>
    </section>
  );
}

// tiny clock to avoid importing three in this module's static graph
class THREE_Clock {
  private last = performance.now();
  private start = this.last;
  elapsed = 0;
  delta() {
    const now = performance.now();
    const d = (now - this.last) / 1000;
    this.last = now;
    this.elapsed = (now - this.start) / 1000;
    return d;
  }
}
