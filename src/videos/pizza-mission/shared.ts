import * as THREE from 'three';
/** Everything both versions of the world must agree on: route, camera, street layout. */
export const FPS = 30, FRAMES = 150, W = 1080, H = 1920;
export const SPEED = 11; // m/s, about 40 km/h
export const WIPE = [60, 80] as const; // frames
export const STREET = { half: 4.2, facade: 6.6, sea: -6.6, from: 14, bay: 4, bays: 48 };
export const MAQAM = new THREE.Vector3(-36, 34, -400);

export const rand = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const ride = (t: number) => ({
  x: 0.2 + 0.32 * Math.sin(t * 1.5 + 0.4),
  z: -SPEED * t,
  lean: -0.13 * Math.cos(t * 1.5 + 0.4),
});

/** Traffic, same in both versions. dir -1 drives away from us, +1 comes towards us. */
export const CARS = [
  { x: 2.75, z: -15, v: 6.2, dir: -1, color: '#F2B91D', taxi: true },
  { x: 2.75, z: -31, v: 7.5, dir: -1, color: '#D9DDE2', taxi: false },
  { x: 2.7, z: -58, v: 8, dir: -1, color: '#8A2430', taxi: false },
  { x: -2.6, z: -52, v: 9, dir: 1, color: '#2F4E86', taxi: false },
  { x: -2.6, z: -104, v: 9, dir: 1, color: '#C9CDD2', taxi: false },
];
export const carZ = (c: (typeof CARS)[number], t: number) => c.z + c.dir * c.v * t;

export const placeCamera = (cam: THREE.PerspectiveCamera, t: number) => {
  const r = ride(t);
  cam.position.set(r.x * 0.85 + 0.03, 2.35 + 0.03 * Math.sin(t * 5), r.z + 4.9);
  cam.lookAt(r.x * 0.85 - 0.1, 1.75, r.z - 8);
  cam.rotateZ(r.lean * 0.12);
  cam.updateMatrixWorld();
};

export type World = { scene: THREE.Scene; update: (t: number, cam: THREE.PerspectiveCamera) => void };

export const instanced = (geo: THREE.BufferGeometry, mat: THREE.Material, list: THREE.Matrix4[], colors?: THREE.Color[]) => {
  const m = new THREE.InstancedMesh(geo, mat, list.length);
  list.forEach((x, i) => { m.setMatrixAt(i, x); if (colors) m.setColorAt(i, colors[i]); });
  m.frustumCulled = false;
  return m;
};
export const mat4 = (x: number, y: number, z: number, sx = 1, sy = 1, sz = 1, ry = 0) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(sx, sy, sz));
