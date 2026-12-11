'use client';

import { useEffect, useRef, useState } from 'react';

/** Drag-to-rotate 360° viewer. Falls back to a still on mobile / slow connections. */
export default function DroneViewer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<'pending' | '3d' | 'still'>('pending');
  const [hint, setHint] = useState(true);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      const { shouldUse3D } = await import('@/lib/drone');
      if (!shouldUse3D()) { setMode('still'); return; }
      const [{ createStage }, { OrbitControls }] = await Promise.all([
        import('@/lib/scene'),
        import('three/examples/jsm/controls/OrbitControls.js'),
      ]);
      if (disposed || !canvasRef.current) return;
      const stage = createStage(canvasRef.current, { fov: 28 });
      setMode('3d');
      const { renderer, scene, camera, drone } = stage;
      camera.position.set(5.5, 2.2, 7.5);
      const controls = new OrbitControls(camera, canvasRef.current);
      controls.enableDamping = true;
      controls.enablePan = false;
      controls.enableZoom = false;
      controls.minDistance = 6;
      controls.maxDistance = 13;
      controls.minPolarAngle = 0.25;
      controls.maxPolarAngle = Math.PI / 2 + 0.05;
      controls.target.set(0, -0.35, 0);
      controls.autoRotate = true;
      controls.autoRotateSpeed = 1.1;
      const stop = () => { controls.autoRotate = false; setHint(false); };
      controls.addEventListener('start', stop);

      const ro = new ResizeObserver(stage.resize);
      ro.observe(canvasRef.current);
      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(canvasRef.current);

      let last = performance.now();
      let raf = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!visible) return;
        const now = performance.now();
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        controls.update();
        drone.setSpin(0.35);
        drone.update(dt);
        renderer.render(scene, camera);
      };
      loop();
      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        controls.dispose();
        stage.dispose();
      };
    })();
    return () => { disposed = true; cleanup(); };
  }, []);

  return (
    <div className={`viewer ${mode === '3d' ? 'is-3d' : ''}`}>
      {mode !== '3d' && (
        <picture className="viewer-still">
          <source srcSet="/img/drone-still.webp" type="image/webp" />
          <img src="/img/drone-still.jpg" alt="The Hovernest delivery drone, front view" />
        </picture>
      )}
      <canvas ref={canvasRef} className="viewer-canvas" aria-label="Interactive 3D model of the Hovernest drone. Drag to rotate." />
      {mode === '3d' && hint && <div className="viewer-hint">Drag to rotate 360°</div>}
    </div>
  );
}
