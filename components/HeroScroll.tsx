'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { SITE } from '@/lib/site';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Drone keyframes across the hero scroll: [progress, rotY, rotX, x, y, cameraDist, roll]
const KEYS: [number, number, number, number, number, number, number][] = [
  [0.0, -0.5, 0.16, 1.45, 1.0, 12.5, 0],
  [0.5, -1.3, 0.26, 0.6, 0.55, 9.2, 0.12],
  [1.0, -2.45, 0.2, -0.9, 1.15, 10.5, -0.12],
];

function sample(p: number) {
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const t = smooth(clamp((p - a[0]) / (b[0] - a[0])));
  return a.map((v, k) => lerp(v, b[k], t)) as typeof a;
}

class Clock {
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

export default function HeroScroll() {
  const wrapRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stillRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'pending' | '3d' | 'still'>('pending');
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = clamp(-r.top / Math.max(1, total));
      progressRef.current = p;
      setProgress(p);
      if (stillRef.current) {
        stillRef.current.style.transform = `translate3d(${-p * 18}%, ${-p * 30}%, 0) scale(${1 + p * 0.15})`;
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);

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
      shadow.visible = false; // flying in open sky
      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(canvasRef.current);
      const ro = new ResizeObserver(stage.resize);
      ro.observe(canvasRef.current);
      const mouse = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('pointermove', onMove);
      const clock = new Clock();
      const cur = sample(0).slice();
      let raf = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!visible) return;
        const dt = Math.min(clock.delta(), 0.05);
        const t = clock.elapsed;
        const target = sample(progressRef.current);
        for (let k = 1; k < cur.length; k++) cur[k] = lerp(cur[k], target[k], 1 - Math.pow(0.002, dt));
        const [, ry, rx, x, y, dist, roll] = cur;
        holder.rotation.set(rx + mouse.y * 0.04, ry + mouse.x * 0.1, roll + Math.sin(t * 0.8) * 0.02);
        holder.position.set(x, y + Math.sin(t * 1.3) * 0.07, 0);
        camera.position.set(0, 0.4, dist);
        camera.lookAt(0, 0.3, 0);
        drone.setSpin(1);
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

  const second = clamp((progress - 0.35) / 0.2) * (1 - clamp((progress - 0.85) / 0.15));

  return (
    <section ref={wrapRef} className="hero" data-nav-dark aria-label="Hovernest drone delivery">
      <div className="hero-sticky">
        <div className="hero-sky" aria-hidden />
        {mode !== '3d' && (
          <div ref={stillRef} className={`hero-still ${mode === 'pending' ? 'is-pending' : ''}`} aria-hidden>
            <picture>
              <source srcSet="/img/drone-still.webp" type="image/webp" />
              <img src="/img/drone-still.jpg" alt="" />
            </picture>
          </div>
        )}
        <canvas ref={canvasRef} className={`hero-canvas ${mode === '3d' ? 'is-on' : ''}`} aria-hidden />

        <div className="hero-side" style={{ opacity: second, transform: `translateY(${(1 - second) * 30}px)` }} aria-hidden={second < 0.5}>
          <p className="body-l body--light">Blood, vaccines and medicines, flown over traffic, hills and rivers. In minutes, not hours.</p>
        </div>

        <div className="wrap hero-copy" style={{ transform: `translateY(${-progress * 80}px)`, opacity: 1 - clamp((progress - 0.7) / 0.3) }}>
          <h1 className="hero-title">Drone delivery,<br />built for India.</h1>
          <div className="hero-foot">
            <p className="hero-sub">{SITE.goal}</p>
            <div className="btn-row">
              <Link href="/partner" className="btn btn--light">Partner with Us</Link>
              <Link href="/internship" className="btn btn--ghost-light">Explore Internships</Link>
            </div>
          </div>
        </div>
        <div className="hero-scrollcue" style={{ opacity: 1 - progress * 6 }} aria-hidden>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10.5" /><path d="M12 7v10M8 13l4 4 4-4" /></svg>
        </div>
      </div>
    </section>
  );
}
