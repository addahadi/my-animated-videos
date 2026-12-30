import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { CARS, carZ, instanced, MAQAM, mat4, rand, ride, SPEED, STREET, World } from './shared';

const NOISE = /* glsl */ `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}`;
const FOG = '#2a3050';
const V = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);

const tex = (w: number, h: number, paint: (c: CanvasRenderingContext2D) => void, srgb = true) => {
  const el = document.createElement('canvas'); el.width = w; el.height = h; paint(el.getContext('2d')!);
  const t = new THREE.CanvasTexture(el); t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
};
const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(o);
const glow = (c: string, k: number) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) });

/* ---------- sky ---------- */
const skyMesh = () => new THREE.Mesh(new THREE.SphereGeometry(1200, 48, 32), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { t: { value: 0 } },
  vertexShader: `varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader: `varying vec3 d;uniform float t;${NOISE}
  void main(){vec3 n=normalize(d);float y=max(n.y,0.);float west=smoothstep(.75,-.55,n.x);
   vec3 c=mix(vec3(.075,.105,.24),vec3(.006,.018,.065),smoothstep(.02,.62,y));
   c+=mix(vec3(.16,.07,.12),vec3(1.15,.40,.13),west)*exp(-y*7.5);
   c+=vec3(.17,.06,.10)*exp(-y*3.6)*(.35+west*.5);
   vec2 q=n.xz/(y+.16);float f=fbm(q*1.05+vec2(t*.02,0.));float cl=smoothstep(.40,.78,f);
   float lit=smoothstep(.75,.38,fbm(q*1.05+vec2(-.22,.16)+vec2(t*.02,0.)));
   vec3 cc=mix(vec3(.035,.042,.095),mix(vec3(.09,.075,.15),vec3(.62,.22,.12),west)*exp(-y*2.1),lit);
   c=mix(c,cc,cl*.86*smoothstep(.0,.10,y));gl_FragColor=vec4(c,1.);}`,
}));

/* ---------- vehicles ---------- */
const extrude = (pts: [number, number][], width: number, bevel = 0.04) => {
  const s = new THREE.Shape(); s.moveTo(...pts[0]); s.splineThru(pts.slice(1).concat([pts[0]]).map((p) => new THREE.Vector2(...p)));
  const g = new THREE.ExtrudeGeometry(s, { depth: width - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 40 });
  g.translate(0, 0, -(width - bevel * 2) / 2); g.rotateY(Math.PI / 2); return g; // shape x = forward (-z)
};
const poly = (pts: [number, number][], width: number, bevel = 0.05) => {
  const s = new THREE.Shape(pts.map((p) => new THREE.Vector2(...p)));
  const g = new THREE.ExtrudeGeometry(s, { depth: width - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4 });
  g.translate(0, 0, -(width - bevel * 2) / 2); g.rotateY(Math.PI / 2); return g;
};
const wheel = (r: number, w: number) => {
  const g = new THREE.Group();
  const tyre = new THREE.Mesh(new THREE.TorusGeometry(r - w / 2, w / 2, 14, 36), std({ color: '#0c0d0f', roughness: 0.75 })); tyre.rotation.y = Math.PI / 2;
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(r - w * 0.8, r - w * 0.8, w * 0.5, 28), std({ color: '#aab0b6', metalness: 1, roughness: 0.28 })); rim.rotation.z = Math.PI / 2;
  g.add(tyre, rim);
  for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(w * 0.6, (r - w) * 1.7, 0.025), std({ color: '#2a2d31', metalness: 0.8, roughness: 0.4 })); s.rotation.x = (i * Math.PI) / 5; g.add(s); }
  return g;
};
const limb = (a: THREE.Vector3, b: THREE.Vector3, r: number, m: THREE.Material) => {
  const d = b.clone().sub(a), o = new THREE.Mesh(new THREE.CapsuleGeometry(r, d.length(), 8, 16), m);
  o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V(0, 1), d.normalize()); return o;
};

const makeScooter = () => {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const paint = new THREE.MeshPhysicalMaterial({ color: '#0fa58a', metalness: 0.1, roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.06 });
  const black = std({ color: '#121417', roughness: 0.55 }), chrome = std({ color: '#d5d9dd', metalness: 1, roughness: 0.16 });
  const put = (geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, p: THREE.Object3D = body) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); p.add(o); return o; };
  // tail, floor, leg shield
  put(extrude([[-0.86, 0.72], [-0.6, 0.8], [-0.1, 0.78], [0.12, 0.62], [0.12, 0.36], [-0.2, 0.34], [-0.55, 0.5], [-0.84, 0.62]], 0.36, 0.07), paint);
  put(new RoundedBoxGeometry(0.36, 0.07, 0.56, 4, 0.03), black, 0, 0.36, -0.34);
  put(poly([[0.56, 0.34], [0.66, 0.34], [0.78, 1.0], [0.7, 1.03]], 0.46, 0.03), paint);
  put(new RoundedBoxGeometry(0.31, 0.11, 0.72, 5, 0.05), black, 0, 0.83, 0.24);
  put(new RoundedBoxGeometry(0.26, 0.2, 0.28, 5, 0.08), paint, 0, 1.06, -0.7);
  put(new RoundedBoxGeometry(0.2, 0.12, 0.03, 4, 0.015), glow('#fff1d0', 6), 0, 1.06, -0.845);
  put(new THREE.CylinderGeometry(0.018, 0.018, 0.72, 12).rotateZ(Math.PI / 2), chrome, 0, 1.17, -0.62);
  for (const s of [-1, 1]) {
    put(new THREE.CylinderGeometry(0.024, 0.024, 0.13, 12).rotateZ(Math.PI / 2), black, s * 0.35, 1.17, -0.62);
    body.add(limb(V(s * 0.26, 1.18, -0.62), V(s * 0.37, 1.43, -0.6), 0.008, black));
    const m = put(new RoundedBoxGeometry(0.15, 0.1, 0.025, 4, 0.012), black, s * 0.39, 1.45, -0.59); m.rotation.y = -s * 0.25;
    const mg = put(new THREE.PlaneGeometry(0.125, 0.078), std({ color: '#ffffff', metalness: 1, roughness: 0.05 }), s * 0.39, 1.45, -0.574); mg.rotation.y = -s * 0.25;
    put(new RoundedBoxGeometry(0.07, 0.045, 0.03, 3, 0.012), glow('#ff8a1c', 1.1), s * 0.21, 0.68, 0.9);
  }
  // back end: light, mudguard, plate, exhaust
  put(new RoundedBoxGeometry(0.25, 0.075, 0.04, 4, 0.018), glow('#ff0300', 1.5), 0, 0.7, 0.945);
  put(poly([[-0.82, 0.62], [-0.78, 0.62], [-0.9, 0.3], [-0.95, 0.3]], 0.17, 0.012), black);
  const plate = put(new THREE.PlaneGeometry(0.2, 0.13), std({ roughness: 0.45, map: tex(256, 166, (c) => { c.fillStyle = '#F2C230'; c.fillRect(0, 0, 256, 166); c.strokeStyle = '#111'; c.lineWidth = 8; c.strokeRect(6, 6, 244, 154); c.fillStyle = '#111'; c.font = '900 62px Arial'; c.textAlign = 'center'; c.fillText('RUN 02', 128, 104); }) }), 0, 0.48, 0.985); plate.rotation.x = -0.25;
  const ex = put(new THREE.CapsuleGeometry(0.058, 0.36, 8, 20).rotateX(Math.PI / 2 + 0.16), chrome, 0.24, 0.32, 0.66); put(new THREE.CylinderGeometry(0.03, 0.03, 0.05, 16).rotateX(Math.PI / 2), black, 0.24, 0.36, 0.91); ex.castShadow = true;
  for (const s of [-1, 1]) body.add(limb(V(s * 0.12, 0.27, 0.6), V(s * 0.15, 0.66, 0.46), 0.022, chrome), limb(V(s * 0.08, 0.27, -0.68), V(s * 0.08, 0.95, -0.56), 0.02, chrome));
  // rider
  const jacket = std({ color: '#1b2740', roughness: 0.72 }), jeans = std({ color: '#26334a', roughness: 0.9 }), strip = std({ color: '#dfe6ea', emissive: '#9fb3bd', emissiveIntensity: 0.35, roughness: 0.4 });
  const torso = put(new THREE.CapsuleGeometry(0.185, 0.34, 12, 28), jacket, 0, 1.2, 0.06); torso.scale.set(1.12, 1, 0.78); torso.rotation.x = -0.1;
  put(new THREE.CapsuleGeometry(0.105, 0.27, 10, 20).rotateZ(Math.PI / 2), jacket, 0, 1.43, 0.04);
  const band = put(new THREE.CylinderGeometry(0.2, 0.2, 0.035, 32, 1, true), strip, 0, 1.33, 0.055); band.scale.set(1.14, 1, 0.8);
  put(new THREE.CylinderGeometry(0.075, 0.09, 0.12, 20), jacket, 0, 1.55, 0.03);
  for (const s of [-1, 1]) {
    body.add(limb(V(s * 0.24, 1.42, 0.03), V(s * 0.37, 1.18, -0.2), 0.067, jacket), limb(V(s * 0.37, 1.18, -0.2), V(s * 0.34, 1.19, -0.54), 0.055, jacket));
    put(new THREE.SphereGeometry(0.058, 16, 12), black, s * 0.34, 1.19, -0.6);
    body.add(limb(V(s * 0.13, 0.9, 0.1), V(s * 0.23, 0.86, -0.3), 0.088, jeans), limb(V(s * 0.23, 0.86, -0.3), V(s * 0.17, 0.46, -0.3), 0.066, jeans));
    put(new RoundedBoxGeometry(0.1, 0.09, 0.27, 4, 0.035), std({ color: '#e8e8e2', roughness: 0.6 }), s * 0.17, 0.42, -0.36);
  }
  const helmetMat = new THREE.MeshPhysicalMaterial({ color: '#f0ece0', roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.05 });
  const head = new THREE.Group(); head.position.set(0, 1.71, 0); body.add(head);
  const hm = put(new THREE.SphereGeometry(0.163, 40, 32), helmetMat, 0, 0, 0, head); hm.scale.set(0.95, 1.06, 1.1);
  put(new THREE.TorusGeometry(0.14, 0.018, 10, 40).rotateX(Math.PI / 2), black, 0, -0.115, 0, head);
  const stripe = put(new THREE.TorusGeometry(0.165, 0.016, 8, 48).rotateY(Math.PI / 2), std({ color: '#E65856', roughness: 0.3 }), 0, 0, 0, head); stripe.scale.set(2.2, 1.06, 1.1);
  const visor = put(new THREE.SphereGeometry(0.168, 32, 16, Math.PI, Math.PI, 1.1, 0.75), std({ color: '#0a0d14', metalness: 0.6, roughness: 0.08 }), 0, 0, 0, head); visor.scale.set(0.97, 1.06, 1.12);
  // delivery box
  const bag = new THREE.Group(); bag.position.set(0, 1.16, 0.62); body.add(bag);
  const red = std({ color: '#b3211d', roughness: 0.58 });
  put(new RoundedBoxGeometry(0.54, 0.48, 0.5, 6, 0.045), red, 0, 0, 0, bag); put(new RoundedBoxGeometry(0.565, 0.085, 0.525, 5, 0.035), std({ color: '#8a1512', roughness: 0.5 }), 0, 0.215, 0, bag);
  const art = tex(512, 400, (c) => {
    c.clearRect(0, 0, 512, 400); c.save(); c.translate(256, 158); c.rotate(0.06); c.fillStyle = '#F5EBD2';
    c.beginPath(); c.moveTo(-118, -92); c.quadraticCurveTo(0, -140, 118, -92); c.lineTo(0, 128); c.closePath(); c.fill(); c.fillStyle = '#F3B63C'; c.beginPath(); c.moveTo(-92, -66); c.quadraticCurveTo(0, -104, 92, -66); c.lineTo(0, 100); c.closePath(); c.fill();
    c.fillStyle = '#C42B22'; for (const [x, y, r] of [[-34, -46, 20], [36, -40, 19], [2, 14, 18]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.restore();
    c.fillStyle = '#F5EBD2'; c.font = '900 74px Tajawal, Arial'; c.textAlign = 'center'; c.fillText('بيتزا سخونة', 256, 372);
  });
  const face = put(new THREE.PlaneGeometry(0.43, 0.336), std({ map: art, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }), 0, -0.03, 0.253, bag); face.castShadow = false;
  for (const s of [-1, 1]) put(new THREE.PlaneGeometry(0.03, 0.34), strip, s * 0.235, -0.03, 0.2525, bag);
  put(new THREE.BoxGeometry(0.4, 0.02, 0.44), chrome, 0, 0.905, 0.62);
  const wheels = [0.62, -0.68].map((z) => { const w = wheel(0.27, 0.125); w.position.set(0, 0.27, z); g.add(w); return w; });
  put(new THREE.TorusGeometry(0.3, 0.05, 8, 24, 2.2).rotateY(Math.PI / 2), paint, 0, 0.29, -0.68, g).rotation.x = 0.35;
  g.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = o !== face; o.receiveShadow = true; } });
  return { g, body, bag, head, wheels };
};

const makeCar = (color: string, taxi: boolean) => {
  const g = new THREE.Group();
  const paint = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color).multiplyScalar(0.8), metalness: 0.3, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 });
  const black = std({ color: '#0b0c0e', roughness: 0.6 }), glass = std({ color: '#06080c', metalness: 0.7, roughness: 0.06 });
  const put = (geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  put(poly([[-1.9, 0.34], [-1.92, 0.82], [-1.75, 0.93], [0.75, 0.95], [1.75, 0.76], [1.95, 0.6], [1.95, 0.32]], 1.72, 0.07), paint);
  const cabin = poly([[-1.72, 0.93], [-1.36, 1.42], [0.05, 1.45], [0.82, 0.95]], 1.46, 0.06); put(cabin, glass);
  put(poly([[-1.38, 1.4], [-1.3, 1.46], [0.0, 1.48], [0.12, 1.41]], 1.42, 0.04), paint);
  for (const s of [-1, 1]) for (const [a, b] of [[V(s * 0.69, 0.96, 1.72), V(s * 0.66, 1.42, 1.36)], [V(s * 0.7, 0.96, -0.82), V(s * 0.66, 1.42, -0.06)]]) g.add(limb(a, b, 0.035, paint));
  put(new RoundedBoxGeometry(1.7, 0.2, 0.16, 4, 0.06), black, 0, 0.4, 1.95);
  for (const s of [-1, 1]) {
    put(new RoundedBoxGeometry(0.32, 0.17, 0.06, 4, 0.03), glow('#ff0300', 1.4), s * 0.64, 0.76, 1.965);
    put(new RoundedBoxGeometry(0.36, 0.13, 0.08, 4, 0.03), glow('#ffe9c4', 9), s * 0.62, 0.66, -1.98);
    put(new RoundedBoxGeometry(0.09, 0.12, 0.2, 4, 0.03), paint, s * 0.93, 1.0, -0.62);
    for (const z of [-1.2, 1.2]) { const w = wheel(0.33, 0.21); w.position.set(s * 0.77, 0.33, z); g.add(w); }
  }
  const p = put(new THREE.PlaneGeometry(0.5, 0.11), glow('#F2C230', 0.55), 0, 0.58, 2.02); p.castShadow = false;
  if (taxi) put(new RoundedBoxGeometry(0.42, 0.14, 0.16, 4, 0.03), new THREE.MeshBasicMaterial({ color: '#ffffff', map: tex(256, 86, (c) => { c.fillStyle = '#fff3c4'; c.fillRect(0, 0, 256, 86); c.fillStyle = '#111'; c.font = '900 64px Arial'; c.textAlign = 'center'; c.fillText('TAXI', 128, 66); }) }), 0, 1.57, 0.6);
  return g;
};

/* ---------- street ---------- */
const palmGeometry = () => {
  const R = rand(9), parts: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 26; k++) {
    const ring = k / 26, ang = k * 2.4, droop = 0.55 + ring * 1.7, len = 2.5 + R() * 0.5, pos: number[] = [];
    const at = (u: number) => { const h = 0.75 * (1 - ring) * u * 2.2 + 0.35 * u - droop * u * u * 1.05, r = len * u * (1 - 0.18 * u * ring); return V(Math.cos(ang) * r, h, Math.sin(ang) * r); };
    const side = V(-Math.sin(ang), 0, Math.cos(ang));
    for (let i = 1; i < 26; i++) {
      const u = i / 26, a = at(u), b = at(Math.min(1, u + 0.05)), fwd = b.clone().sub(a).normalize(), l = 0.62 * Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.12));
      for (const s of [-1, 1]) { const tip = a.clone().addScaledVector(side, s * l).addScaledVector(fwd, l * 0.6); tip.y -= l * 0.32; pos.push(...a.toArray(), ...b.toArray(), ...tip.toArray()); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); parts.push(g);
  }
  return mergeGeometries(parts)!;
};

const buildStreet = (scene: THREE.Scene) => {
  const { half, facade, sea, from, bay, bays } = STREET, R = rand(21), len = 420, mid = from - len / 2;
  // asphalt
  const asphalt = tex(1024, 1024, (c) => { const r = rand(3); c.fillStyle = '#26282c'; c.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 60000; i++) { const v = 22 + r() * 46; c.fillStyle = `rgba(${v},${v},${v + 4},.55)`; c.fillRect(r() * 1024, r() * 1024, 1.6, 1.6); } c.strokeStyle = 'rgba(8,8,10,.55)'; c.lineWidth = 2; for (let i = 0; i < 9; i++) { let x = r() * 1024, y = r() * 1024; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 14; k++) { x += (r() - 0.5) * 70; y += r() * 44; c.lineTo(x, y); } c.stroke(); } });
  asphalt.repeat.set(2, len / 4.2);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, len), std({ map: asphalt, bumpMap: asphalt, bumpScale: 1.4, roughness: 0.46, metalness: 0.0 })); road.rotation.x = -Math.PI / 2; road.position.z = mid; road.receiveShadow = true; scene.add(road);
  const paintMat = std({ color: '#b9b7ac', roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -1 }), dash: THREE.Matrix4[] = [];
  for (let i = 0; i < 66; i++) dash.push(mat4(-0.5, 0.004, 10 - i * 6, 0.13, 0.004, 2.4));
  const box = new THREE.BoxGeometry(1, 1, 1);
  for (const x of [-half + 0.25, half - 0.25]) dash.push(mat4(x, 0.004, mid, 0.1, 0.004, len));
  const dm = instanced(box, paintMat, dash); dm.receiveShadow = true; scene.add(dm);
  // wet layer: a real planar reflection, smeared vertically and broken up by puddles
  const wet = new Reflector(new THREE.PlaneGeometry(half * 2, len), { textureWidth: 540, textureHeight: 960, clipBias: 0.001, multisample: 0, shader: {
    name: 'Wet', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, t: { value: 0 } },
    vertexShader: `uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform sampler2D tDiffuse;uniform float t;uniform vec3 color;varying vec4 u;varying vec3 w;${NOISE}
    void main(){vec2 p=w.xz;float pud=smoothstep(.40,.62,fbm(vec2(p.x*.55,p.y*.22)));vec2 uv=u.xy/u.w;
     vec2 n=vec2(vn(p*9.+t*3.)-.5,vn(p*7.-t*2.6+9.)-.5);float d=distance(w,cameraPosition);
     float sp=mix(.052,.012,pud);vec3 c=vec3(0.);float a=0.;
     for(int i=0;i<13;i++){float k=(float(i)-6.)/6.;float g=exp(-k*k*2.);float j=h21(gl_FragCoord.xy+float(i))-.5;c+=g*min(texture2D(tDiffuse,uv+vec2(n.x*mix(.016,.006,pud),k*sp+j*sp*.16+n.y*.012)).rgb,vec3(5.));a+=g;}
     c/=a;vec3 e=normalize(cameraPosition-w);float f=.05+.78*pow(clamp(1.-e.y,0.,1.),4.);
     gl_FragColor=vec4(c*f*mix(.55,1.05,pud),1.);}`,
  } });
  const wm = wet.material as THREE.ShaderMaterial; wm.transparent = true; wm.blending = THREE.AdditiveBlending; wm.depthWrite = false;
  wet.rotation.x = -Math.PI / 2; wet.position.set(0, 0.012, mid); scene.add(wet);
  // pavements
  const tiles = tex(512, 512, (c) => { const r = rand(6); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const v = 92 + r() * 34; c.fillStyle = (i + j) % 2 ? `rgb(${v},${v - 6},${v - 14})` : `rgb(${v - 28},${v - 34},${v - 36})`; c.fillRect(i * 64 + 1.5, j * 64 + 1.5, 61, 61); } });
  tiles.repeat.set(1, len / 2.4);
  const pave = std({ map: tiles, roughness: 0.38 }), kerb = std({ color: '#8d8a82', roughness: 0.5 });
  for (const s of [-1, 1]) {
    const w = s > 0 ? 6 : 2.4, p = new THREE.Mesh(new THREE.PlaneGeometry(w, len), pave); p.rotation.x = -Math.PI / 2; p.position.set(s * (half + w / 2), 0.16, mid); p.receiveShadow = true; scene.add(p);
    const k = new THREE.Mesh(box, kerb); k.scale.set(0.2, 0.17, len); k.position.set(s * (half + 0.1), 0.085, mid); scene.add(k);
  }

  // facades: every window, shutter and balcony is one instanced mesh
  const L: Record<string, THREE.Matrix4[]> = { wall: [], arch: [], glassLit: [], glassDark: [], frame: [], shutter: [], slab: [], rail: [], cornice: [], pil: [], ceil: [], ac: [] };
  const wallC: THREE.Color[] = [], litC: THREE.Color[] = [], archC: THREE.Color[] = [];
  const tones = ['#d9d3c4', '#cfc7b6', '#e0dccf', '#d2cdc2', '#d8c9ae'], G = 4.7, F = 3.35;
  for (let b = 0; b * 6 < bays; b++) {
    const floors = 4 + Math.floor(R() * 3), top = G + floors * F + 0.5, z0 = from - b * 6 * bay, tone = new THREE.Color(tones[b % 5]);
    L.wall.push(mat4(facade + 5.5, (G + top) / 2, z0 - 3 * bay, 11, top - G, 6 * bay - 0.12)); wallC.push(tone);
    L.cornice.push(mat4(facade - 0.05, top, z0 - 3 * bay, 0.9, 0.34, 6 * bay), mat4(facade, G + 0.05, z0 - 3 * bay, 0.5, 0.26, 6 * bay), mat4(facade, top - F - 0.3, z0 - 3 * bay, 0.4, 0.16, 6 * bay));
    for (const e of [0.18, 6 * bay - 0.18]) L.pil.push(mat4(facade, (G + top) / 2, z0 - e, 0.22, top - G, 0.36));
    for (let i = 0; i < 6; i++) {
      const z = z0 - (i + 0.5) * bay; L.arch.push(mat4(facade + 0.55, 0.16, z, 1, 1, 1, -Math.PI / 2)); archC.push(tone); L.ceil.push(mat4(facade + 1.7, G - 0.15, z, 0.34, 0.1, 0.34));
      for (let f = 0; f < floors; f++) {
        const y = G + f * F + 1.72, balcony = (i + f) % 2 === 0 || i === 2 || i === 3, h = balcony ? 2.5 : 1.8, yy = balcony ? y - 0.2 : y, lit = R() < 0.46;
        (lit ? L.glassLit : L.glassDark).push(mat4(facade - 0.01, yy, z, 0.06, h, 1.16));
        if (lit) litC.push(new THREE.Color(R() < 0.8 ? '#ffb45e' : R() < 0.5 ? '#ffe2b0' : '#a9cdf5').multiplyScalar(0.75 + R() * 1.5));
        L.frame.push(mat4(facade - 0.05, yy + h / 2 + 0.07, z, 0.18, 0.14, 1.44), mat4(facade - 0.05, yy - h / 2 - 0.04, z, 0.2, 0.08, 1.44), mat4(facade - 0.03, yy, z, 0.07, h, 0.06));
        for (const s of [-1, 1]) { const a = 0.35 + R() * 0.75; L.shutter.push(mat4(facade - 0.03 - Math.sin(a) * 0.29, yy, z + s * (0.6 + Math.cos(a) * 0.29), 0.05, h, 0.58, s * -a)); }
        if (balcony) { L.slab.push(mat4(facade - 0.42, yy - h / 2 - 0.13, z, 0.95, 0.15, 2.5)); L.rail.push(mat4(facade - 0.86, yy - h / 2 + 0.44, z, 1, 1, 1, -Math.PI / 2)); }
        else if (R() < 0.4) L.ac.push(mat4(facade - 0.2, yy - h / 2 - 0.42, z + 0.9, 0.36, 0.5, 0.75));
      }
    }
  }
  const plaster = tex(512, 512, (c) => { const r = rand(12); c.fillStyle = '#e9e9e9'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 380; i++) { const g = c.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, `rgba(90,80,70,${r() * 0.10})`); g.addColorStop(1, 'rgba(90,80,70,0)'); c.save(); c.translate(r() * 512, r() * 512); c.fillStyle = g; c.fillRect(0, 0, 3 + r() * 16, 200); c.restore(); } });
  const wallM = std({ map: plaster, roughness: 0.85 }), trim = std({ color: '#d8d2c4', roughness: 0.8 });
  const louvre = tex(64, 256, (c) => { c.fillStyle = '#1f5f97'; c.fillRect(0, 0, 64, 256); for (let y = 10; y < 246; y += 11) { c.fillStyle = '#123c63'; c.fillRect(7, y, 50, 5); c.fillStyle = '#3b83bf'; c.fillRect(7, y + 5, 50, 2); } });
  const archShape = new THREE.Shape(); archShape.moveTo(-2, 0); archShape.lineTo(-1.42, 0); archShape.lineTo(-1.42, 2.45); archShape.absarc(0, 2.45, 1.42, Math.PI, 0, true); archShape.lineTo(1.42, 0); archShape.lineTo(2, 0); archShape.lineTo(2, 4.55); archShape.lineTo(-2, 4.55); archShape.closePath();
  const railT = tex(512, 192, (c) => { c.clearRect(0, 0, 512, 192); c.strokeStyle = '#fff'; c.lineWidth = 9; c.strokeRect(5, 5, 502, 182); c.lineWidth = 5; for (let x = 24; x < 505; x += 22) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 192); c.stroke(); } for (let x = 46; x < 500; x += 66) { c.beginPath(); c.arc(x, 96, 20, 0, 7); c.stroke(); } });
  const put = (g: THREE.BufferGeometry, m: THREE.Material, l: THREE.Matrix4[], c?: THREE.Color[]) => { const o = instanced(g, m, l, c); o.receiveShadow = true; scene.add(o); return o; };
  put(box, wallM, L.wall, wallC); put(new THREE.ExtrudeGeometry(archShape, { depth: 0.55, bevelEnabled: false, curveSegments: 20 }), std({ roughness: 0.8 }), L.arch, archC);
  put(box, new THREE.MeshBasicMaterial({ color: '#fff' }), L.glassLit, litC); put(box, std({ color: '#10151f', metalness: 0.7, roughness: 0.12 }), L.glassDark); put(box, trim, [...L.frame, ...L.slab, ...L.cornice, ...L.pil]);
  put(box, std({ map: louvre, roughness: 0.55 }), L.shutter); put(new THREE.PlaneGeometry(2.5, 0.95), std({ color: '#14181d', alphaMap: railT, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.5, metalness: 0.5 }), L.rail); put(box, std({ color: '#c4c6c4', roughness: 0.6 }), L.ac); put(box, glow('#ffc983', 5), L.ceil);
  // shops inside the arcade
  const shops = tex(2048, 512, (c) => {
    const r = rand(8), cols = ['#ffcf8a', '#5b4a3e', '#ffe0ad', '#bfe6d5', '#4a4c50', '#ffb765'];
    c.fillStyle = '#6d5a48'; c.fillRect(0, 0, 2048, 512);
    cols.forEach((k, i) => { const x = i * 341 + 26; c.fillStyle = k; c.fillRect(x, 130, 290, 382); if (i === 1 || i === 4) { c.fillStyle = 'rgba(0,0,0,.3)'; for (let y = 130; y < 512; y += 13) c.fillRect(x, y, 290, 5); } else { for (let n = 0; n < 60; n++) { c.fillStyle = ['#8a3b22', '#3b6b52', '#5a3d22', '#c7862f', '#33506e'][Math.floor(r() * 5)]; c.globalAlpha = 0.6; c.fillRect(x + 12 + r() * 250, 200 + Math.floor(r() * 5) * 58, 10 + r() * 20, 40); } c.globalAlpha = 1; c.fillStyle = 'rgba(40,25,15,.8)'; c.fillRect(x + 142, 130, 7, 382); } c.fillStyle = '#2b201a'; c.fillRect(x, 70, 290, 56); });
  }); shops.repeat.set(len / 24, 1);
  const shop = new THREE.Mesh(new THREE.PlaneGeometry(len, 4.6), new THREE.MeshBasicMaterial({ map: shops, color: new THREE.Color(1.15, 0.95, 0.75) })); shop.rotation.y = -Math.PI / 2; shop.position.set(facade + 3.4, 2.4, mid); scene.add(shop);
  // hanging signs
  const sign = (txt: string, bg: string, fg: string) => tex(256, 256, (c) => { c.fillStyle = bg; c.fillRect(0, 0, 256, 256); c.fillStyle = fg; if (txt === '+') { c.fillRect(96, 30, 64, 196); c.fillRect(30, 96, 196, 64); } else { c.font = '900 92px Tajawal, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 128, 136); } });
  ([['+', '#03180d', '#2dff8d', -13], ['مقهى', '#7a1712', '#fff0cc', -27], ['مخبزة', '#d58a1c', '#241203', -45], ['+', '#03180d', '#2dff8d', -70], ['بيتزا', '#0d3f6b', '#fff0cc', -88]] as const).forEach(([a, b, c, z]) => {
    const s = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.05, 0.16), new THREE.MeshBasicMaterial({ map: sign(a, b, c), color: new THREE.Color(1.9, 1.9, 1.9) })); s.position.set(facade - 0.75, 5.7, z); scene.add(s);
  });

  // sea side: balustrade, lamps, palms
  const bal = new THREE.LatheGeometry([[0.05, 0], [0.09, 0.05], [0.055, 0.14], [0.1, 0.34], [0.06, 0.56], [0.09, 0.64]].map(([x, y]) => new THREE.Vector2(x, y)), 10), bl: THREE.Matrix4[] = [], posts: THREE.Matrix4[] = [], lamps: THREE.Matrix4[] = [], palms: THREE.Matrix4[] = [], trunks: THREE.Matrix4[] = [];
  for (let i = 0; i < 560; i++) if (i % 14) bl.push(mat4(sea + 0.1, 0.36, 12 - i * 0.32, 1, 1.0, 1));
  for (let i = 0; i < 90; i++) posts.push(mat4(sea + 0.1, 0.7, 12 - i * 4.48, 0.34, 1.1, 0.34));
  posts.push(mat4(sea + 0.1, 1.07, mid, 0.34, 0.12, len), mat4(sea + 0.1, 0.27, mid, 0.34, 0.2, len));
  put(bal, trim, bl); put(box, trim, posts);
  const lampParts = [new THREE.CylinderGeometry(0.05, 0.08, 5, 12).translate(0, 2.5, 0), new THREE.CylinderGeometry(0.14, 0.19, 0.7, 12).translate(0, 0.35, 0), new THREE.CylinderGeometry(0.03, 0.03, 1.5, 8).rotateZ(Math.PI / 2).translate(0, 4.75, 0), new THREE.TorusGeometry(0.32, 0.022, 8, 20, Math.PI).translate(0.4, 4.45, 0), new THREE.TorusGeometry(0.32, 0.022, 8, 20, Math.PI).translate(-0.4, 4.45, 0)];
  const lampG = mergeGeometries(lampParts)!, bulbs: THREE.Matrix4[] = [];
  for (let i = 0; i < 20; i++) { const z = 4 - i * 16; lamps.push(mat4(-4.75, 0.16, z)); for (const s of [-1, 1]) bulbs.push(mat4(-4.75 + s * 0.75, 5.08, z)); const q = 0.9 + R() * 0.3; palms.push(mat4(-5.6, 6.2 * q, z - 8, 1, 1, 1, R() * 6)); trunks.push(mat4(-5.6, 0.1, z - 8, 1, q, 1, R() * 6)); }
  put(lampG, std({ color: '#12221f', metalness: 0.6, roughness: 0.4 }), lamps).castShadow = true; put(new THREE.SphereGeometry(0.2, 20, 16), glow('#ffd39a', 7), bulbs);
  const tr = new THREE.CylinderGeometry(0.17, 0.25, 6.2, 12, 40); { const p = tr.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + 3.1, k = 1 + 0.12 * ((y * 3.4) % 1); p.setXYZ(i, p.getX(i) * k, y, p.getZ(i) * k); } tr.computeVertexNormals(); }
  put(tr, std({ color: '#5d4a38', roughness: 0.95 }), trunks); put(palmGeometry(), std({ color: '#3f6b34', roughness: 0.6, side: THREE.DoubleSide }), palms);
  for (let i = 0; i < 7; i++) { const l = new THREE.PointLight('#ffbf7d', 95, 34, 2); l.position.set(-3.9, 5, 4 - i * 16); scene.add(l); }
  for (let i = 0; i < 3; i++) { const l = new THREE.PointLight('#ffb066', 42, 20, 2); l.position.set(facade - 1.2, 3.4, -10 - i * 24); scene.add(l); }
  return wm;
};

/* ---------- distance: bay, hill, Maqam Echahid ---------- */
const buildDistance = (scene: THREE.Scene) => {
  const R = rand(77);
  const seaM = new THREE.ShaderMaterial({ uniforms: { t: { value: 0 } }, vertexShader: `varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader: `varying vec3 w;uniform float t;${NOISE}void main(){vec3 e=normalize(w-cameraPosition);float d=length(w-cameraPosition);float n=fbm(w.xz*vec2(.35,.12)+vec2(0.,t*.5))-.5;float r=fbm(w.xz*vec2(1.6,.5)-t*.6);
    float g=smoothstep(0.,1.,exp(-abs(e.y)*9.));vec3 c=mix(vec3(.014,.03,.075),vec3(.42,.18,.16),g*(.62+n));c+=vec3(1.,.5,.22)*pow(r,7.)*9.*g;gl_FragColor=vec4(mix(c,vec3(.10,.075,.14),smoothstep(250.,900.,d)*.7),1.);}` });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(1100, 1400), seaM); sea.rotation.x = -Math.PI / 2; sea.position.set(-556.5, -7, -500); scene.add(sea);
  const hill = (x: number, z: number) => { const a = 46 * Math.exp(-(((x + 20) / 95) ** 2) - ((z + 420) / 120) ** 2), b = 62 * Math.exp(-(((x - 110) / 90) ** 2) - ((z + 480) / 130) ** 2), c = 20 * Math.exp(-(((x + 190) / 130) ** 2) - ((z + 640) / 90) ** 2); return a + b + c + 1.5 * Math.sin(x * 0.11) * Math.cos(z * 0.09) - 6; };
  const g = new THREE.PlaneGeometry(700, 520, 90, 70).rotateX(-Math.PI / 2).translate(0, 0, -460), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, hill(p.getX(i), p.getZ(i)) - (p.getX(i) < -60 && p.getZ(i) > -380 ? 12 : 0)); g.computeVertexNormals();
  scene.add(new THREE.Mesh(g, std({ color: '#26352b', roughness: 1 })));
  const win = tex(128, 128, (c) => { const r = rand(5); c.fillStyle = '#000'; c.fillRect(0, 0, 128, 128); for (let y = 0; y < 8; y++) for (let x = 0; x < 6; x++) if (r() < 0.42) { c.fillStyle = r() < 0.75 ? '#ffb866' : '#fff0d0'; c.fillRect(x * 21 + 6, y * 16 + 4, 9, 8); } });
  const list: THREE.Matrix4[] = [], col: THREE.Color[] = [];
  while (list.length < 1500) { const x = -170 + R() * 420, z = -235 - R() * 260, y = hill(x, z); if (y < 0 || (Math.hypot(x - MAQAM.x, z - MAQAM.z) < 32)) continue; if (x < STREET.half + 3 && x > -9 && z > -250) continue; const s = 5 + R() * 6; list.push(mat4(x, y + 2, z, s, 6 + R() * 13, s, R() * 0.8)); col.push(new THREE.Color().setHSL(0.09, 0.15, 0.5 + R() * 0.3)); }
  scene.add(instanced(new THREE.BoxGeometry(1, 1, 1), std({ emissive: '#ffffff', emissiveMap: win, emissiveIntensity: 1.05, roughness: 0.9 }), list, col));
  // monument: three concrete palm leaves leaning together
  const m = new THREE.Group(); m.position.copy(MAQAM); m.scale.setScalar(0.8); scene.add(m);
  const s = new THREE.Shape(); s.moveTo(21, 0); s.bezierCurveTo(15, 18, 7.5, 34, 5.4, 56); s.bezierCurveTo(4.8, 68, 4.4, 80, 3.2, 92); s.lineTo(1.2, 92); s.bezierCurveTo(1.0, 76, 0.9, 62, 1.4, 50); s.bezierCurveTo(3.5, 32, 9, 16, 13.5, 0); s.closePath();
  const leaf = new THREE.ExtrudeGeometry(s, { depth: 7, bevelEnabled: true, bevelSize: 0.5, bevelThickness: 0.8, curveSegments: 30 }).translate(0, 0, -3.5), lp = leaf.attributes.position, lc: number[] = [];
  for (let i = 0; i < lp.count; i++) { const k = lp.getY(i) / 92, e = 0.16 + 0.75 * Math.exp(-k * 2.6) + 0.12 * k; lc.push(1.0 * e, (0.68 + 0.14 * k) * e, (0.38 + 0.42 * k) * e); } leaf.setAttribute('color', new THREE.Float32BufferAttribute(lc, 3));
  const shade = [1.05, 0.38, 0.8]; [1.571 - 2.094, 1.571, 1.571 + 2.094].forEach((a, i) => { const o = new THREE.Mesh(leaf, new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color().setScalar(shade[i]), fog: false })); o.rotation.y = a; m.add(o); });
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(5, 5.6, 9, 24), glow('#ffcf90', 0.8)); drum.position.y = 23; m.add(drum); const dome = new THREE.Mesh(new THREE.SphereGeometry(5, 24, 12, 0, 7, 0, 1.57), glow('#c79c68', 0.6)); dome.position.y = 27.5; m.add(dome);
  // ships and far shore lights
  const pts: number[] = [], pc: number[] = [];
  for (let i = 0; i < 420; i++) { pts.push(-95 - R() * 560, -4 + R() * R() * 22, -640 - R() * 60); const k = 0.8 + R() * 2.4; pc.push(k, k * (0.6 + R() * 0.3), k * 0.35); }
  for (const [x, z] of [[-70, -210], [-150, -330], [-46, -150]]) { const hull = new THREE.Mesh(new THREE.BoxGeometry(5, 3.4, 26), std({ color: '#1c2230', roughness: 0.7 })); hull.position.set(x, -5.5, z); const cab = new THREE.Mesh(new THREE.BoxGeometry(4, 5, 5), glow('#d9c6a0', 0.35)); cab.position.set(x, -2, z + 8); scene.add(hull, cab); for (let i = 0; i < 9; i++) { pts.push(x + 2.6, -3.4 + (i % 3) * 1.7, z + 12 - i * 3); pc.push(3, 2.3, 1.3); } }
  const lights = new THREE.BufferGeometry(); lights.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); lights.setAttribute('color', new THREE.Float32BufferAttribute(pc, 3));
  scene.add(new THREE.Points(lights, new THREE.PointsMaterial({ size: 3.2, sizeAttenuation: false, vertexColors: true, fog: false })));
  return seaM;
};

export const buildFinal = (renderer: THREE.WebGLRenderer): World => {
  const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(FOG, 0.0021);
  const sky = skyMesh();
  { // the sky plus a few lamps becomes the reflection on paint and chrome
    const e = new THREE.Scene(); e.add(skyMesh()); for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), glow('#ffc98c', 26)); b.position.set(i % 2 ? 7 : -7, 6, 12 - i * 5); e.add(b); } const f = new THREE.Mesh(new THREE.CircleGeometry(400, 24), new THREE.MeshBasicMaterial({ color: '#0a0a10' })); f.rotation.x = -Math.PI / 2; f.position.y = -2; e.add(f);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(e, 0.02, 0.1, 2000).texture; scene.environmentIntensity = 0.75;
  }
  scene.add(sky, new THREE.HemisphereLight('#6d78b8', '#3a2a2a', 0.75));
  const key = new THREE.DirectionalLight('#ff9c6b', 1.15); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -14, right: 14, top: 22, bottom: -14, near: 1, far: 80 }); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.03; scene.add(key, key.target);
  const wetM = buildStreet(scene), seaM = buildDistance(scene);

  const bike = makeScooter(); scene.add(bike.g);
  const head = new THREE.SpotLight('#ffedcc', 520, 60, 0.42, 0.75, 2); head.castShadow = true; head.shadow.mapSize.set(1024, 1024); head.shadow.camera.near = 0.3; head.shadow.bias = -0.002; scene.add(head, head.target);
  const tail = new THREE.PointLight('#ff2a14', 0.9, 4, 2); scene.add(tail);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(2.3, 11, 40, 1, true).translate(0, -5.5, 0).rotateX(Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: `varying float k;varying vec3 n,e;void main(){k=-position.z/11.;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-m.xyz;gl_Position=projectionMatrix*m;}`, fragmentShader: `varying float k;varying vec3 n,e;void main(){float f=pow(abs(dot(n,e))/max(length(n)*length(e),1e-4),2.);gl_FragColor=vec4(vec3(1.,.86,.62)*.085*pow(clamp(1.-k,0.,1.),1.6)*f,1.);}` })); scene.add(beam);
  const blobT = tex(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,.85)'); g.addColorStop(0.55, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
  const blob = (w: number, l: number) => { const b = new THREE.Mesh(new THREE.PlaneGeometry(w, l), new THREE.MeshBasicMaterial({ map: blobT, transparent: true, depthWrite: false })); b.rotation.x = -Math.PI / 2; b.position.y = 0.02; b.renderOrder = 2; return b; };
  const bikeBlob = blob(0.95, 2.3); scene.add(bikeBlob);
  const cars = CARS.map((c) => { const g = makeCar(c.color, c.taxi); g.add(blob(2.5, 5)); if (c.dir > 0) g.rotation.y = Math.PI; scene.add(g); return { c, g }; });

  // rain: streaks fall through a box that travels with the camera
  const N = 1500, R = rand(31), seeds = Array.from({ length: N }, () => [R() * 16 - 8, R() * 9, R() * 26, 0.8 + R() * 0.5]);
  const rainG = new THREE.BufferGeometry(); rainG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 6), 3)); rainG.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N * 6), 3));
  const rain = new THREE.LineSegments(rainG, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); rain.frustumCulled = false; scene.add(rain);
  // spray thrown up by the rear wheel
  const M = 260, sp = Array.from({ length: M }, () => [R(), R() * 2 - 1, R(), R()]), sprayG = new THREE.BufferGeometry(); sprayG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(M * 3), 3)); sprayG.setAttribute('a', new THREE.BufferAttribute(new Float32Array(M), 1));
  const spray = new THREE.Points(sprayG, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `attribute float a;varying float k;void main(){k=a;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=(18.+70.*(1.-a))/-m.z;gl_Position=projectionMatrix*m;}`, fragmentShader: `varying float k;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.85,.55,.45)*.16*k*smoothstep(1.,.1,d),1.);}` })); spray.frustumCulled = false; scene.add(spray);

  return { scene, update: (t, cam) => {
    const r = ride(t), bump = 0.012 * Math.sin(t * 17) + 0.008 * Math.sin(t * 29);
    bike.g.position.set(r.x, 0, r.z); bike.g.rotation.set(0, r.lean * 0.25, r.lean * 1.15); bike.body.position.y = bump; bike.body.rotation.x = bump * 0.5;
    bike.bag.position.y = 1.16 + 0.006 * Math.sin(t * 17 - 0.9); bike.head.rotation.set(0.02 * Math.sin(t * 3), 0.16 * Math.sin(t * 1.5 + 1), -r.lean * 0.7);
    bike.wheels.forEach((w) => (w.rotation.x = (-SPEED * t) / 0.27)); bikeBlob.position.set(r.x, 0.02, r.z);
    head.position.set(r.x, 1.06, r.z - 0.9); head.target.position.set(r.x - r.lean, 0.1, r.z - 13); beam.position.copy(head.position); beam.rotation.x = -0.06; tail.position.set(r.x, 0.5, r.z + 1.35);
    key.target.position.set(r.x, 0, r.z - 4); key.position.set(r.x - 22, 13, r.z - 26);
    cars.forEach(({ c, g }) => { g.position.set(c.x, 0, carZ(c, t)); });
    sky.position.copy(cam.position); (sky.material as THREE.ShaderMaterial).uniforms.t.value = t; wetM.uniforms.t.value = t; seaM.uniforms.t.value = t;
    const p = rainG.attributes.position.array as Float32Array, q = rainG.attributes.color.array as Float32Array;
    seeds.forEach(([x, y, z, k], i) => {
      const yy = (((y - t * 11 * k) % 9) + 9) % 9, wz = -((((z + cam.position.z) % 26) + 26) % 26), zz = cam.position.z + wz - 0.6, xx = cam.position.x + x * (0.35 + -wz / 18), l = 0.3 * k, v = 0.05 + 0.13 * k * Math.exp(wz * 0.07);
      p.set([xx, yy, zz, xx + 0.03, yy + l, zz - 0.1], i * 6); q.set([v * 0.6, v * 0.7, v, 0, 0, 0], i * 6);
    }); rainG.attributes.position.needsUpdate = rainG.attributes.color.needsUpdate = true;
    const s = sprayG.attributes.position.array as Float32Array, al = sprayG.attributes.a.array as Float32Array;
    sp.forEach(([o, x, u, w], i) => { const life = 0.55, age = ((t + o * life) % life) / life, tt = age * life, vz = 2 + u * 3.5; s.set([r.x + x * (0.07 + age * 0.34), Math.max(0.02, 0.08 + (1.3 + w * 1.5) * tt - 4.9 * tt * tt), r.z + 0.85 + vz * tt], i * 3); al[i] = 1 - age; }); sprayG.attributes.position.needsUpdate = sprayG.attributes.a.needsUpdate = true;
  } };
};
