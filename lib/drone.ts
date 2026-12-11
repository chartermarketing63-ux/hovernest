import * as THREE from 'three';

/**
 * Procedural, web-ready model of the Hovernest delivery drone, built to match
 * the reference render: white blended fuselage, long swept gull wings, two
 * tandem rotor pods per side, nose camera, under-slung gimbal dome and
 * curved black landing legs. Front of the aircraft faces +Z.
 *
 * Swap for a GLB from the real CAD files later via loadDroneGLB() if available.
 */

export type DroneRig = {
  root: THREE.Group;
  rotors: THREE.Object3D[];
  blurDiscs: THREE.Mesh[];
  leds: THREE.Mesh[];
  setSpin: (speed: number) => void; // 0..1
  update: (dt: number) => void;
  dispose: () => void;
};

function taperedTube(
  curve: THREE.Curve<THREE.Vector3>,
  segs: number,
  radius: number,
  taper: (t: number) => number,
  flatten = 1,
) {
  const geo = new THREE.TubeGeometry(curve, segs, radius, 20, false);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const radial = 21; // radialSegments + 1
  const v = new THREE.Vector3();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const c = curve.getPointAt(t);
    const s = taper(t);
    for (let j = 0; j < radial; j++) {
      const idx = i * radial + j;
      v.fromBufferAttribute(pos, idx).sub(c);
      v.x *= s;
      v.z *= s;
      v.y *= s * flatten;
      v.add(c);
      pos.setXYZ(idx, v.x, v.y, v.z);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

export function buildDrone(): DroneRig {
  const root = new THREE.Group();
  root.name = 'HovernestDrone';
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

  // ---------- materials
  const shell = track(new THREE.MeshPhysicalMaterial({
    color: 0xe9e9ea, roughness: 0.32, metalness: 0.0, clearcoat: 0.8, clearcoatRoughness: 0.25,
  }));
  const shellMid = track(new THREE.MeshPhysicalMaterial({
    color: 0xcfd0d3, roughness: 0.4, clearcoat: 0.5,
  }));
  const dark = track(new THREE.MeshStandardMaterial({ color: 0x1b1c20, roughness: 0.55, metalness: 0.35 }));
  const black = track(new THREE.MeshStandardMaterial({ color: 0x0b0b0d, roughness: 0.35, metalness: 0.2 }));
  const glass = track(new THREE.MeshPhysicalMaterial({
    color: 0x05060a, roughness: 0.05, metalness: 0.4, clearcoat: 1,
  }));
  const purple = track(new THREE.MeshStandardMaterial({
    color: 0x6836ed, emissive: 0x6836ed, emissiveIntensity: 0.55, roughness: 0.35,
  }));
  const red = track(new THREE.MeshStandardMaterial({ color: 0xff2a2a, emissive: 0xff1a1a, emissiveIntensity: 2.2 }));
  const blade = track(new THREE.MeshStandardMaterial({ color: 0x2a2b30, roughness: 0.5, metalness: 0.2 }));
  const blurMat = track(new THREE.MeshBasicMaterial({
    color: 0x9a9aa3, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide,
  }));

  const add = (g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D = root) => {
    track(g);
    const mesh = new THREE.Mesh(g, m);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  // ---------- fuselage: smooth blended body, slightly pointed top
  const body = add(new THREE.SphereGeometry(1, 64, 48), shell);
  body.scale.set(0.42, 0.24, 0.78);
  const crest = add(new THREE.SphereGeometry(1, 48, 32), shell);
  crest.scale.set(0.2, 0.13, 0.55);
  crest.position.set(0, 0.15, -0.05);
  // purple accent spine + nose stripe
  const spine = add(new THREE.CapsuleGeometry(0.018, 0.62, 6, 12), purple);
  spine.rotation.x = Math.PI / 2;
  spine.position.set(0, 0.275, -0.05);
  // under-body fairing
  const belly = add(new THREE.SphereGeometry(1, 48, 32), shellMid);
  belly.scale.set(0.3, 0.14, 0.6);
  belly.position.set(0, -0.12, -0.02);

  // nose camera (front face)
  const camRing = add(new THREE.TorusGeometry(0.085, 0.02, 16, 40), dark);
  camRing.position.set(0, 0.0, 0.765);
  const camHousing = add(new THREE.CylinderGeometry(0.085, 0.095, 0.06, 40), black);
  camHousing.rotation.x = Math.PI / 2;
  camHousing.position.set(0, 0.0, 0.75);
  const lens = add(new THREE.SphereGeometry(0.055, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), glass);
  lens.rotation.x = Math.PI / 2;
  lens.position.set(0, 0.0, 0.775);
  const noseLed = add(new THREE.SphereGeometry(0.014, 12, 8), purple);
  noseLed.position.set(0, 0.12, 0.7);

  // ---------- wings: long, swept, drooping tips (gull wing)
  const leds: THREE.Mesh[] = [];
  const rotors: THREE.Object3D[] = [];
  const blurDiscs: THREE.Mesh[] = [];

  for (const s of [-1, 1]) {
    const wingCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.25, 0.04, -0.05),
      new THREE.Vector3(s * 0.8, 0.13, -0.12),
      new THREE.Vector3(s * 1.5, 0.12, -0.2),
      new THREE.Vector3(s * 2.25, -0.02, -0.3),
      new THREE.Vector3(s * 2.85, -0.3, -0.38),
      new THREE.Vector3(s * 3.12, -0.52, -0.42),
    ], false, 'catmullrom', 0.5);
    add(
      taperedTube(wingCurve, 96, 0.11, (t) => (t < 0.08 ? 1.25 - t * 3 : Math.max(0.08, 1.05 - t * 0.98)), 0.42),
      shell,
    );

    // small canard fin under each wing root (as in the reference)
    const fin = add(
      taperedTube(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(s * 0.3, -0.12, 0.12),
          new THREE.Vector3(s * 0.8, -0.16, 0.05),
          new THREE.Vector3(s * 1.25, -0.14, -0.02),
        ]),
        24, 0.05, (t) => 1 - t * 0.8, 0.35,
      ),
      shellMid,
    );
    fin.position.y = -0.02;

    // tandem rotor pod on the wing
    const podX = s * 1.32;
    const pod = new THREE.Group();
    pod.position.set(podX, 0.12, -0.17);
    root.add(pod);
    const boom = add(new THREE.CapsuleGeometry(0.045, 1.0, 8, 20), shell, pod);
    boom.rotation.x = Math.PI / 2;

    for (const fz of [0.55, -0.55]) {
      const motor = new THREE.Group();
      motor.position.set(0, 0, fz);
      pod.add(motor);
      const can = add(new THREE.CylinderGeometry(0.075, 0.085, 0.2, 32), dark, motor);
      can.position.y = 0.05;
      const cap = add(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 32), shellMid, motor);
      cap.position.y = -0.06;
      const band = add(new THREE.TorusGeometry(0.083, 0.008, 8, 32), purple, motor);
      band.rotation.x = Math.PI / 2;
      band.position.y = 0.0;
      // red nav LED on the outward/front side
      const led = add(new THREE.SphereGeometry(0.018, 12, 8), red, motor);
      led.position.set(0, -0.02, fz > 0 ? 0.09 : -0.09);
      leds.push(led);

      // rotor
      const rotor = new THREE.Group();
      rotor.position.y = 0.17;
      motor.add(rotor);
      add(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 16), dark, rotor);
      for (const b of [0, Math.PI]) {
        const bladeGeo = new THREE.BoxGeometry(0.62, 0.008, 0.06);
        bladeGeo.translate(0.31, 0, 0);
        // slight taper towards tip
        const p = bladeGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i);
          p.setZ(i, p.getZ(i) * (1 - (x / 0.62) * 0.55));
          p.setY(i, p.getY(i) + (x / 0.62) * 0.02);
        }
        bladeGeo.computeVertexNormals();
        const bl = add(bladeGeo, blade, rotor);
        bl.rotation.y = b;
        bl.rotation.x = 0.08 * (b === 0 ? 1 : -1);
      }
      rotor.rotation.y = Math.random() * Math.PI;
      rotor.userData.dir = (s * (fz > 0 ? 1 : -1)) as number;
      rotors.push(rotor);

      const disc = add(new THREE.CircleGeometry(0.64, 48), blurMat, motor);
      disc.rotation.x = -Math.PI / 2;
      disc.position.y = 0.18;
      disc.castShadow = false;
      blurDiscs.push(disc);
    }
  }

  // ---------- gimbal dome under the nose
  const mount = add(new THREE.CylinderGeometry(0.06, 0.08, 0.12, 24), dark);
  mount.position.set(0, -0.28, 0.28);
  const dome = add(new THREE.SphereGeometry(0.16, 40, 28), shellMid);
  dome.position.set(0, -0.42, 0.3);
  const domeLens = add(new THREE.CircleGeometry(0.06, 32), glass);
  domeLens.position.set(0, -0.42, 0.461);
  // payload cassette (where the medical box clips in)
  const cassette = add(new THREE.BoxGeometry(0.28, 0.14, 0.42, 4, 2, 4), dark);
  cassette.position.set(0, -0.27, -0.2);

  // ---------- landing legs: curved arches, black
  for (const s of [-1, 1]) {
    const legCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.14, -0.16, 0),
      new THREE.Vector3(s * 0.34, -0.36, 0),
      new THREE.Vector3(s * 0.5, -0.62, 0),
      new THREE.Vector3(s * 0.56, -0.86, 0),
    ]);
    add(new THREE.TubeGeometry(legCurve, 40, 0.026, 12, false), black);
    const skid = add(new THREE.CapsuleGeometry(0.022, 0.5, 6, 12), black);
    skid.rotation.x = Math.PI / 2;
    skid.position.set(s * 0.56, -0.87, 0);
  }

  // centre the model around its visual middle
  root.position.y = 0.12;

  let spin = 1;
  const setSpin = (v: number) => { spin = THREE.MathUtils.clamp(v, 0, 1); };
  let tAcc = 0;
  const update = (dt: number) => {
    tAcc += dt;
    for (const r of rotors) r.rotation.y += dt * (6 + 60 * spin) * (r.userData.dir as number);
    blurMat.opacity = 0.12 * spin;
    const blink = (Math.sin(tAcc * 5) + 1) / 2;
    red.emissiveIntensity = 0.8 + blink * 2.4;
  };

  const dispose = () => disposables.forEach((d) => d.dispose());
  return { root, rotors, blurDiscs, leds, setSpin, update, dispose };
}

/** A soft contact shadow as a radial-gradient texture on a ground plane. */
export function contactShadow(size = 6, opacity = 0.55) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, `rgba(0,0,0,${opacity})`);
  grd.addColorStop(0.45, `rgba(0,0,0,${opacity * 0.35})`);
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size * 0.42),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

/** Decide whether to render WebGL or the still image. */
export function shouldUse3D(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (window.innerWidth < 768) return false;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const conn = (navigator as any).connection;
  if (conn && (conn.saveData || /(^|-)2g|3g/.test(conn.effectiveType || ''))) return false;
  try {
    const c = document.createElement('canvas');
    if (!(c.getContext('webgl2') || c.getContext('webgl'))) return false;
  } catch {
    return false;
  }
  return true;
}
