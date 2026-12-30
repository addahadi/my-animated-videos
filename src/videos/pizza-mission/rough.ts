import * as THREE from 'three';
import { CARS, carZ, instanced, MAQAM, mat4, rand, ride, SPEED, STREET, World } from './shared';

/** The deliberately bad version: grey boxes, square wheels, a pizza that nobody tied down. */
export const buildRough = (): World => {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#B9C0C4');
  scene.fog = new THREE.Fog('#B9C0C4', 60, 420);
  scene.add(new THREE.HemisphereLight('#ffffff', '#8d9296', 2.1));
  const sun = new THREE.DirectionalLight('#ffffff', 1.7); sun.position.set(-6, 9, 7); scene.add(sun);
  const flat = (c: string) => new THREE.MeshLambertMaterial({ color: c, flatShading: true });
  const box = new THREE.BoxGeometry(1, 1, 1);
  const add = (p: THREE.Object3D, m: THREE.Material, x: number, y: number, z: number, sx: number, sy: number, sz: number) => {
    const o = new THREE.Mesh(box, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); p.add(o); return o;
  };
  add(scene, flat('#8E9498'), 0, -0.5, -200, STREET.half * 2, 1, 480);
  add(scene, flat('#A9AFB2'), 5.4, -0.4, -200, 2.4, 1.1, 480);
  add(scene, flat('#A9AFB2'), -5.4, -0.4, -200, 2.4, 1.1, 480);
  add(scene, flat('#5E9BD6'), -150, -4, -200, 286, 1, 700); // the "sea"
  const R = rand(4), blocks: THREE.Matrix4[] = [], stumps: THREE.Matrix4[] = [], tops: THREE.Matrix4[] = [], dashes: THREE.Matrix4[] = [];
  for (let i = 0; i < 10; i++) { const h = 15 + R() * 8; blocks.push(mat4(STREET.facade + 5, h / 2, STREET.from - 10 - i * 20, 10, h, 18)); }
  for (let i = 0; i < 12; i++) { stumps.push(mat4(-5.6, 2.5, 4 - i * 16, 0.4, 5, 0.4)); tops.push(mat4(-5.6, 5.4, 4 - i * 16, 1.6, 1.4, 1.6)); }
  for (let i = 0; i < 50; i++) dashes.push(mat4(-0.5, 0.01, 10 - i * 6, 0.16, 0.02, 2.4));
  scene.add(instanced(box, flat('#C6CACC'), blocks), instanced(box, flat('#8B7B6B'), stumps), instanced(new THREE.ConeGeometry(1, 1.4, 5), flat('#69B34C'), tops), instanced(box, flat('#E8EAEA'), dashes));
  add(scene, flat('#A3ABA6'), 20, 10, -440, 420, 60, 60);
  for (const x of [-9, 0, 9]) { const p = add(scene, flat('#D5D8D8'), MAQAM.x + x, MAQAM.y + 40, MAQAM.z, 6, 84, 6); p.rotation.z = x * 0.018; }

  const cars = CARS.map((c) => {
    const g = new THREE.Group();
    add(g, flat(c.color), 0, 0.62, 0, 1.7, 0.7, 3.9); add(g, flat('#59656E'), 0, 1.2, 0.1, 1.45, 0.55, 2);
    for (const x of [-0.8, 0.8]) for (const z of [-1.2, 1.2]) add(g, flat('#33383C'), x, 0.3, z, 0.24, 0.6, 0.6);
    scene.add(g); return { c, g };
  });

  const bike = new THREE.Group(), body = new THREE.Group(); scene.add(bike); bike.add(body);
  const teal = flat('#17B394'), dark = flat('#3A4046');
  add(body, teal, 0, 0.62, 0.35, 0.42, 0.42, 0.85); add(body, teal, 0, 0.36, -0.2, 0.4, 0.12, 0.7);
  add(body, teal, 0, 0.75, -0.62, 0.5, 0.75, 0.1); add(body, dark, 0, 1.16, -0.62, 0.9, 0.08, 0.08);
  add(body, flat('#FF4B3E'), 0, 0.62, 0.79, 0.24, 0.1, 0.04);
  const rider = new THREE.Group(); body.add(rider);
  add(rider, flat('#4D6FE0'), 0, 1.15, 0.12, 0.5, 0.66, 0.3); add(rider, flat('#FFC98B'), 0, 1.7, 0.1, 0.4, 0.4, 0.4); add(rider, flat('#4A3427'), 0, 1.87, 0.12, 0.44, 0.14, 0.44);
  for (const s of [-1, 1]) add(rider, flat('#FFC98B'), s * 0.34, 1.25, -0.25, 0.13, 0.13, 0.8);
  const wheels = [0.62, -0.68].map((z) => { const w = add(bike, dark, 0, 0.3, z, 0.2, 0.48, 0.48); return w; });
  const pizza = new THREE.Group(); body.add(pizza);
  const crust = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.07, 9), flat('#D98C3A')), cheese = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.09, 9), flat('#FFD23F'));
  pizza.add(crust, cheese);
  for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.12, 6), flat('#E2382D')); p.position.set(Math.cos(i * 1.26) * 0.2, 0, Math.sin(i * 1.26) * 0.2); pizza.add(p); }

  return { scene, update: (t) => {
    const r = ride(t), a = (SPEED * t) / 0.9; // slowed so the corners read at 30 fps
    const hop = (k: number) => 0.24 * (Math.abs(Math.cos(k)) + Math.abs(Math.sin(k)));
    bike.position.set(r.x, 0, r.z); bike.rotation.z = r.lean * 0.4;
    wheels[0].rotation.x = -a; wheels[1].rotation.x = -a - 0.5; wheels[0].position.y = hop(a); wheels[1].position.y = hop(a + 0.5);
    body.position.y = (hop(a) + hop(a + 0.5)) - 0.5; body.rotation.x = (hop(a + 0.5) - hop(a)) * 1.6;
    rider.position.y = Math.abs(Math.sin(a * 2)) * 0.07;
    pizza.position.set(Math.sin(t * 5.2) * 0.13, 0.98 + Math.abs(Math.sin(a * 2 + 0.6)) * 0.2, 0.58); pizza.rotation.set(0.35 + Math.sin(a * 2) * 0.16, t * 2, Math.sin(t * 7) * 0.22);
    cars.forEach(({ c, g }) => g.position.set(c.x, 0, carZ(c, t)));
  } };
};
