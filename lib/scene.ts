import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildDrone, contactShadow } from './drone';

export function createStage(canvas: HTMLCanvasElement, opts: { fov?: number } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;

  const camera = new THREE.PerspectiveCamera(opts.fov ?? 30, 1, 0.1, 100);
  camera.position.set(0, 0.5, 9);

  // studio key light from above, like the reference render
  const key = new THREE.SpotLight(0xffffff, 60, 30, Math.PI / 5, 0.6, 1.4);
  key.position.set(0, 9, 3);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0004;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xb9a6ff, 1.2);
  rim.position.set(-5, 2, -6);
  scene.add(rim);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x111118, 0.5));

  const drone = buildDrone();
  const holder = new THREE.Group();
  holder.add(drone.root);
  scene.add(holder);

  const shadow = contactShadow(7, 0.7);
  shadow.position.y = -0.79;
  scene.add(shadow);

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();

  const dispose = () => {
    drone.dispose();
    env.dispose();
    pmrem.dispose();
    renderer.dispose();
  };

  return { renderer, scene, camera, drone, holder, shadow, resize, dispose };
}
