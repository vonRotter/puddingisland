import { THREE, U, clay, sugar, jelly, crumb, lit, mesh, box, ball, pole, rope, turned, sea, mist, contact, many, rand } from './look.js';
import { G, at, words, relabel, candyPole } from './props.js';
import { makeMayor, makeGull, makeGranny, makeClawdia, makeDigby, makeSock } from './puppet.js';
import { doing, runBlock } from './script.js';
import { lighthouse, walkPuppet } from './room1.js';
import { puzzles } from './skip.js';

// Chapter 4: the top of the island before sunrise (a face, seen from just above the chin), and Digby's mine (a mouth).

/** A knitted scarf through these points. */
export function scarf(pts, n = 40, w = 0.3) {
  const g = G(), c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), o = new THREE.Object3D();
  for (let i = 0; i < n; i++) { const a = c.getPoint(i / n), b = c.getPoint((i + 1) / n), m = mesh(box(0.045, w, a.distanceTo(b) * 1.1, 0.02), clay([0xff6b8a, 0xfff3df, 0x6fd6c2, 0xffd25a][(i >> 1) % 4], { rough: 1, bump: 1, scale: 26 })); o.position.copy(a); o.lookAt(b); m.position.copy(a).lerp(b, 0.5); m.quaternion.copy(o.quaternion); m.rotateZ(Math.PI / 2); g.add(m); }
  return g;
}

/** An eye as big as a hill, under a lid with grass on it. open(k): 0 shut .. 1 wide awake. */
export function bigEye(R, { skin = 0x6fa06a, iris = 0xc9772e, seed = 1 } = {}) {
  const g = G(), q = rand(seed), lidM = jelly(skin, { rough: 0.9, bump: 0.5, scale: 1.6, mottle: 0.3, glow: 0.2, wob: 0 });
  g.add(mesh(ball(R * 0.965, 48, 32), clay(0xfffdf6, { rough: 0.12, bump: 0, mottle: 0.02 })));
  const p = G(); g.add(p); p.add(mesh(ball(R * 0.5, 40, 24), clay(iris, { rough: 0.15, bump: 0.25, scale: 5 / R, mottle: 0.5 }), 0, 0, R * 0.58, { s: [1, 1, 0.8], cast: false }), mesh(ball(R * 0.27, 30, 20), clay(0x1c0f22, { rough: 0.08, bump: 0 }), 0, 0, R * 0.79, { s: [1, 1, 0.75], cast: false }), mesh(ball(R * 0.09, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }), R * 0.13, R * 0.15, R * 0.96, { cast: false }));
  const up = G(); g.add(up); up.add(mesh(new THREE.SphereGeometry(R * 1.03, 60, 26, 0, 7, 0, Math.PI / 2), lidM), mesh(new THREE.TorusGeometry(R * 1.02, R * 0.055, 10, 70), lidM, 0, 0, 0, { rx: Math.PI / 2 }));
  const hair = clay(0x1d1426, { rough: 0.7, bump: 0 }); for (let i = 0; i < 15; i++) { const a = -1.0 + (i / 14) * 2.0, h = R * (0.34 + q() * 0.13) * (1 - Math.abs(a) * 0.22), b = G(mesh(rope([[0, 0, 0], [0, -h * 0.28, h * 0.5], [0, -h * 0.16, h * 0.95], [0, h * 0.12, h * 1.22]], R * 0.02, 10), hair)); b.position.set(Math.sin(a) * R * 1.04, 0, Math.cos(a) * R * 1.04); b.rotation.y = a; up.add(b); }
  const low = mesh(new THREE.SphereGeometry(R * 1.02, 50, 20, 0, 7, 0, Math.PI / 2), lidM); g.add(low);
  g.open = (k) => { up.rotation.x = 0.26 - k * 1.2; low.rotation.x = Math.PI + 0.26 + k * 0.42; p.visible = k > 0.04; };
  g.look = (x, y) => { p.rotation.set(-y, x, 0); }; g.up = up; g.open(0); return g;
}

function buildTop(s, group) {
  const P = {}, R = rand(9), add = (...o) => { group.add(...o); return o[0]; };
  const gr = new THREE.PlaneGeometry(70, 40, 120, 70).rotateX(-Math.PI / 2), gp = gr.attributes.position;
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i) - 10, a = Math.max(0, -z - 7), b = Math.max(0, Math.abs(x) - 9.5); gp.setY(i, -a * a * 0.07 - b * b * 0.05 + (z < -1 ? Math.sin(x * 0.8 + z) * 0.05 : 0) + (z > 2 ? -(z - 2) * 0.16 : 0)); gp.setZ(i, z); }
  gr.computeVertexNormals(); add(mesh(gr, jelly(0x6fa06a, { rough: 0.95, bump: 0.5, scale: 1.8, mottle: 0.35, glow: 0.15, wob: 0 }), 0, 0, 0, { cast: false }));
  add(many(new THREE.ConeGeometry(0.035, 0.2, 5).translate(0, 0.08, 0), clay(0x8fc07c, { rough: 1, bump: 0 }), 420, () => { const x = (R() - 0.5) * 22, z = 2.6 - R() * 8; return { p: [x, 0, z], r: [(R() - 0.5) * 0.5, R() * 6, (R() - 0.5) * 0.5], s: 0.7 + R() * 0.8 }; }));
  add(sea({ deep: 0x1c2f66, pale: 0x4a5fa0, sky: 0xe08fa0, sun: 0xffc890, sx: 9 }, { y: -7, near: 6 }));
  P.light = lighthouse(); add(at(P.light, -12.5, -6.2, -27, 0, 1.75)); P.light.cap.visible = !s.flag('light.done');
  const bg = new THREE.ConeGeometry(3.4, 46, 30, 8, true).translate(0, -23, 0).rotateX(-Math.PI / 2), bc = []; for (let i = 0; i < bg.attributes.position.count; i++) { const v = Math.pow(1 - Math.min(1, Math.abs(bg.attributes.position.getZ(i)) / 46), 1.4); bc.push(v, v, v); } bg.setAttribute('color', new THREE.Float32BufferAttribute(bc, 3));
  P.beam = mesh(bg, new THREE.MeshBasicMaterial({ color: 0xffe2a0, vertexColors: true, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false }), 0, 0, 0, { cast: false, get: false }); P.beam.rotation.order = 'YXZ'; P.beam.position.set(-12.5, 1.15, -27); P.beam.visible = !!s.flag('light.done'); add(P.beam);
  // the face
  P.eyes = [-1, 1].map((k) => { const e = bigEye(1.75, { seed: k + 5 }); add(at(e, k * 2.85, 0.85, -4.6, k * 0.1)); return e; });
  for (const k of [-1, 1]) add(mesh(rope([[k * 1.35, 2.2, -4.9], [k * 2.3, 2.78, -4.9], [k * 3.4, 2.78, -4.9], [k * 4.4, 2.15, -4.9]], 0.24, 30), clay(0x2f4a35, { rough: 1, bump: 1.2, scale: 5 })));
  P.nose = add(at(G(), 0.05, 0, -1.75)); const sk = jelly(0x7fae74, { rough: 0.85, bump: 0.35, scale: 2, mottle: 0.25, glow: 0.2, wob: 0 }); P.nose.add(mesh(ball(1.05, 44, 30), sk, 0, 0.35, 0, { s: [1.12, 0.86, 1] }), mesh(turned((v) => [0.95 - v * 0.55, v * 1.2], 10, 40), sk, 0, 0.4, -1.1, { rx: -1.0 })); for (const k of [-1, 1]) P.nose.add(mesh(ball(0.5, 26, 18), sk, k * 0.78, 0.22, 0.25), mesh(ball(0.25, 24, 16), new THREE.MeshBasicMaterial({ color: 0x1a0f1c }), k * 0.42, 0.34, 0.86, { s: [1.1, 0.85, 0.45], cast: false }), mesh(new THREE.TorusGeometry(0.26, 0.055, 10, 30), sk, k * 0.42, 0.34, 0.9, { s: [1.1, 0.85, 1] }));
  // the weather station, on top of it
  add(at(G(at(candyPole(1.5, 0.05), 0, 0, 0), ...[0, 1, 2].map((i) => { const a = i * 2.09, cup = mesh(turned((v) => [0.14 - v * 0.05, v * 0.13], 6, 20), clay(SW[i], { side: THREE.DoubleSide }), Math.cos(a) * 0.34, 1.5, Math.sin(a) * 0.34, { rz: Math.PI / 2, ry: a }); return G(cup, mesh(pole(0.012, 0.34), sugar(0xdfe4ee, { metal: 0.6 }), 0, 1.5, 0, { rz: -Math.PI / 2, ry: -a })); })), -0.62, 0.95, -1.75)); P.vane = group.children.at(-1);
  add(at(words(0.86, 0.5, [{ key: 'sign.weather1', size: 0.17, color: '#2f5fa8' }, { key: 'sign.weather2', size: 0.095 }], { thick: 0.04 }), -1.75, 1.05, -1.25, 0.25), at(pole1(0.9), -1.75, 0, -1.3));
  add(at(candyPole(1.25, 0.05), 1.35, 0, -0.75)); P.sock = at(G(), 1.35, 1.22, -0.72); const k = makeSock(0x6fd6c2, 2.6); k.rotation.set(Math.PI / 2, 0, 0); k.position.set(0, 0, 0.42); P.sock.add(k, mesh(new THREE.TorusGeometry(0.17, 0.02, 8, 24), sugar(0xdfe4ee, { metal: 0.6 }), 0, 0, 0)); add(P.sock);
  P.claw = makeClawdia(); add(P.claw.group); if (s.flag('sock.stuck')) P.claw.group.position.set(4.7, 0, -0.5); else P.claw.group.position.set(0.1, 1.2, -1.3); P.claw.turn(0);
  // Granny, her chair, and the scarf that goes down a hole
  P.granny = makeGranny(); P.granny.group.position.set(-5.2, 0.16, -1.0); P.granny.turn(0.7); P.granny.mood('calm'); add(P.granny.group); add(at(G(mesh(box(1.1, 0.07, 0.8, 0.03), clay(0xe8607e, { rough: 1, bump: 0.5, scale: 16 }), 0, 0.14, 0), mesh(box(1.1, 1.0, 0.07, 0.03), clay(0xe8607e, { rough: 1, bump: 0.5, scale: 16 }), 0, 0.75, -0.5, { rx: -0.2 }), ...[-0.55, 0.55].map((x) => mesh(box(0.06, 1.3, 0.06, 0.02), crumb(0xe3aa66), x, 0.55, -0.45, { rx: -0.2 }))), -5.2, 0, -1.0, 0.25)); add(contact([0.9, 0.7], -5.2, -0.9));
  P.scarf = add(scarf([[-5.0, 0.72, -0.42], [-5.25, 0.35, 0.0], [-5.8, 0.06, 0.25], [-6.6, 0.05, 0.1], [-7.2, 0.06, -0.35], [-7.35, -0.3, -0.6]], 26)); add(mesh(new THREE.CircleGeometry(0.34, 30).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1a0f1c }), -7.35, 0.02, -0.55, { cast: false }), mesh(new THREE.TorusGeometry(0.36, 0.07, 8, 30), sk, -7.35, 0.02, -0.55, { rx: Math.PI / 2 }));
  // the path, with a rope across
  for (const z of [-1.2, 0.9]) add(at(candyPole(1.0, 0.07), -8.5, 0, z)); add(mesh(rope([[-8.5, 0.85, -1.2], [-8.5, 0.6, -0.5], [-8.5, 0.58, 0.2], [-8.5, 0.85, 0.9]], 0.035), clay(0xd6473c, { rough: 1 })), at(words(1.05, 0.36, [{ key: 'sign.rope', size: 0.1 }, { key: 'sign.rope2', size: 0.065 }], { thick: 0.02 }), -8.35, 1.35, -1.1, 0.55));
  // a signpost for Mine, and the lift
  add(at(G(candyPole(1.6, 0.08, 0xfff3df, 0xd98a4a), mesh(box(0.9, 0.24, 0.06, 0.03), crumb(0xe3aa66), 0.25, 1.3, 0.05, { rz: 0.06 })), -3.35, 0, -1.0)); P.gull = makeGull(); if (s.flag('swapped')) P.gull.socks[0].visible = P.gull.socks[1].visible = false; P.gull.group.position.set(-3.35, 1.62, -1.0); P.gull.turn(0.4); add(P.gull.group); P.cap = nightcap(0.34); P.cap.position.set(0, 0.84, 0.12); P.cap.visible = !!s.flag('light.done'); P.gull.body.add(P.cap);
  P.liftB = add(at(G(at(candyPole(2.9, 0.09), -0.75, 0, 0), at(candyPole(2.9, 0.09), 0.75, 0, 0), mesh(box(1.9, 0.14, 0.2, 0.05), sugar(0x7a3d22), 0, 2.95, 0), mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.12, 24), sugar(0xd9a84a, { metal: 0.5 }), 0, 2.72, 0, { rx: Math.PI / 2 }), mesh(pole(0.02, 1.9), clay(0xfff3df), 0, 0.85, 0), mesh(turned((v, a) => [(0.42 + v * 0.1) * (1 + 0.03 * Math.cos(a * 18)), v * 0.6], 12, 108), clay(0xc98a4e, { rough: 1, bump: 0.8, scale: 16, side: THREE.DoubleSide }), 0, 0.12, 0), mesh(new THREE.CircleGeometry(0.72, 34).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1a0f1c }), 0, 0.02, 0, { cast: false }), at(words(1.5, 0.46, [{ key: 'sign.mine', size: 0.11 }, { key: 'sign.mine2', size: 0.075 }], { thick: 0.04 }), 0, 2.35, 0.12)), 7.3, 0, -0.9, -0.15));
  P.mayor = null; if (!s.flag('mayor.home')) { P.mayor = makeMayor(); P.mayor.key.visible = false; P.mayor.group.position.set(-6.6, 0, 0.75); P.mayor.turn(1); add(P.mayor.group); }
  P.mist = [add(mist(0xb9a8dc, { y: 0.4, z: -7.5, h: 2.2, w: 46, a: 0.5, speed: 0.03 })), add(mist(0xd9b8d8, { y: -1.5, z: -11, h: 4, w: 70, a: 0.7, speed: 0.02 }))];
  P.hot = new THREE.PointLight(0xffc27a, 5, 6, 1.6); P.hot.position.set(-4.6, 1.9, 0.5); add(P.hot);
  P.k = 0; return P;
}
const SW = [0xff6b8a, 0xffd25a, 0x6fd6c2];
const pole1 = (h) => candyPole(h, 0.05);
const nightcap = (r) => { const w = clay(0x8f8bf0, { rough: 1, bump: 1, scale: 10 / r }), c = clay(0xfff3df, { rough: 1, bump: 1, scale: 10 / r }); return G(mesh(turned((v) => [r * Math.cos(v * 1.5), v * r * 1.5], 12, 30), w), mesh(new THREE.TorusGeometry(r, r * 0.25, 10, 30), c, 0, 0, 0, { rx: 1.57 }), mesh(rope([[0, r * 1.4, 0], [r * 0.7, r * 1.7, 0], [r * 1.5, r * 0.8, 0], [r * 1.6, 0, 0]], r * 0.2), w), mesh(ball(r * 0.34), c, r * 1.6, -r * 0.2, 0)); };

export const top = {
  pre: 'top', breath: 1,
  camera: { viewW: 13.2, viewH: 6.6, lookY: 1.95, pitch: 0.13, fov: 32, range: [-3.2, 3.0] },
  light: { sky: { top: 0x1d2358, mid: 0x7a5aa0, low: 0xffa98a, sun: 0xffc890, at: [0.75, -0.02], cloud: 0xe08fb0, clouds: 0.6, stars: 1, size: 1 }, sun: [0xffb98c, 1.7, [0.75, 0.62, 0.55]], hemi: [0x98a4f0, 0x6a5a78, 0.95], env: 0.3, fog: [0x8a6aa0, 22, 80], lens: { y: 0.42, band: 0.27, blur: 0.7, dark: 0.45, glow: 0.65 } },
  entries: { start: { x: -4.0, z: 0.9, face: 1 }, lift: { x: 6.9, z: 0.4, face: -1 } },
  walk: [[-8.0, 0.0, 8.0, 1.5]],
  build: buildTop, relabel: (s) => relabel(s),
  actors: (s, P) => ({ claw: { puppet: P.claw }, granny: { puppet: P.granny }, gull: { puppet: P.gull, name: 'who.mine' }, ...(P.mayor ? { mayor: { puppet: P.mayor } } : {}), flan: { name: 'who.flan', head: (v) => v.set(0, 3.5, -2) } }),
  hotspots: [
    { id: 'path', kind: 'exit', box: [-8.5, 0.8, -0.1, 0.9, 1.7, 2.4], walk: [-7.7, 0.4], face: -1 },
    { id: 'granny', kind: 'person', box: [-5.2, 0.95, -0.9, 1.2, 1.7, 1], walk: [-4.1, 0.3], face: -1, priority: 2 },
    { id: 'gull', kind: 'person', box: [-3.35, 2.1, -1.0, 0.8, 1.2, 0.7], walk: [-2.9, 0.15], face: -0.3, priority: 2 },
    { id: 'eye1', box: [-2.85, 1.3, -4, 3.4, 2.1, 1.4], verb: 'look', walk: [-2.3, 0.0], face: 0 },
    { id: 'eye2', box: [2.85, 1.3, -4, 3.4, 2.1, 1.4], verb: 'look', walk: [2.6, 0.0], face: 0 },
    { id: 'grass', box: [2.85, 0.35, -2.7, 2.6, 0.5, 0.3], verb: 'look', walk: [2.6, 0.0], face: 0 },
    { id: 'claw', kind: 'person', anchor: (s) => s.room.props.claw.group, box: [0, 0.55, 0, 1.35, 1.1, 0.9], walk: (s) => (s.flag('sock.stuck') ? [3.5, 0.4] : [-0.6, 0.2]), priority: 3 },
    { id: 'station', box: [-1.2, 1.9, -1.6, 1.4, 1.5, 0.6], verb: 'look', walk: [-1.3, 0.1], face: 0 },
    { id: 'sock', box: [1.35, 1.2, -0.6, 0.7, 0.6, 1.1], verb: 'look', walk: [1.9, 0.2], face: -0.6, priority: 2 },
    { id: 'nose', box: [0.05, 0.45, -0.9, 1.7, 0.9, 0.9], verb: 'look', walk: [0.1, 0.35], face: 0, priority: 1 },
    { id: 'lift', kind: 'exit', box: [7.3, 1.4, -0.8, 1.9, 2.9, 0.9], walk: [6.9, 0.2], face: 0.6 },
    { id: 'light', box: [-12.5, 0.2, -27, 4, 9, 3], verb: 'look', walk: [-3.6, 0.1], face: -0.4, priority: -1 },
    { id: 'stars', box: [0, 14, -45, 90, 16, 1], verb: 'look', walk: null, priority: -3 },
  ],
  update(s, dt, P) {
    const t = U.time.value, b = Math.cos((t / 6) * Math.PI * 2);
    const ss = s.flag('sock.stuck'); if (!ss) { P.sock.rotation.y = b > 0 ? Math.PI + 0.9 : 0.9; P.sock.rotation.x = (1 - Math.min(1, Math.abs(b) * 2)) * 1.1 + Math.sin(t * 11) * 0.05; } P.vane.children.slice(1).forEach((c) => { c.rotation.y += dt * (ss ? 0 : b * 5); });
    P.beam.rotation.set(-0.045, t * 0.9, 0); const hit = s.flag('light.done') ? Math.pow(Math.max(0, Math.cos(t * 0.9 + 0.42)), 24) : 0; if (!P.awake) P.eyes.forEach((e, i) => { e.open(P.k + hit * -0.05 + Math.max(0, U.breath.value) * 0.012); e.up.rotation.z = Math.sin(t * 30 + i) * hit * 0.02; });
    P.beam.material.opacity = 0.42 * (1 - 0.75 * Math.pow(Math.max(0, Math.cos(t * 0.9 + 0.3)), 2)); P.nose.scale.setScalar(1 + b * 0.012);
  },
};

// ---------- the mine ----------

const tooth = (w = 0.82, h = 1.0, d = 0.72, c = 0xfff6e6) => mesh(box(w, h, d, 0.26), sugar(c, { rough: 0.14, bump: 0.05, mottle: 0.1, glow: 0.4 }));
function buildMine(s, group) {
  const P = {}, R = rand(4), add = (...o) => { group.add(...o); return o[0]; };
  const gum = jelly(0xe0616f, { rough: 0.35, bump: 0.14, scale: 2.2, mottle: 0.16, glow: 0.4, wob: 0.2 }), dark = jelly(0xb23d55, { rough: 0.5, bump: 0.2, scale: 1.8, mottle: 0.2, glow: 0.3, wob: 0.1 });
  // the carpet: a tongue
  const fl = new THREE.PlaneGeometry(26, 12, 110, 50).rotateX(-Math.PI / 2), p = fl.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 2; p.setZ(i, z); p.setY(i, -Math.exp(-((x / 0.3) ** 2)) * 0.07 * (z < 0.5 ? 1 : 0.5) - Math.max(0, Math.abs(x) - 6.3) * 0.6 - (z > 2 ? (z - 2) * 0.35 : 0) + (z < -3 ? (-3 - z) * 0.16 : 0)); } fl.computeVertexNormals();
  add(mesh(fl, jelly(0xe8707c, { rough: 0.4, bump: 0.7, scale: 7, mottle: 0.15, glow: 0.35, wob: 0.15 }), 0, 0, 0, { cast: false }));
  // the throat, and what hangs in front of it
  add(mesh(new THREE.PlaneGeometry(60, 30), clay(0x5a1a34, { rough: 1, bump: 0 }), 0, 4, -10, { cast: false }), mesh(ball(2.1, 40, 26), new THREE.MeshBasicMaterial({ color: 0x1c0816 }), -0.4, 2.1, -9, { s: [1.2, 1.1, 0.3], cast: false }));
  for (let i = 0; i < 4; i++) add(mesh(new THREE.TorusGeometry(6.4 - i * 1.15, 1.0 - i * 0.07, 18, 80), jelly([0xd65a6c, 0xc44c62, 0xad3e57, 0x8f2f4b][i], { rough: 0.45, bump: 0.2, scale: 1.6, mottle: 0.2, glow: 0.35, wob: 0.1 }), -0.2, 2.3, -3.6 - i * 1.55, { s: [1.3, 0.78, 1], cast: false }));
  P.bell = at(G(mesh(rope([[0, 0, 0], [0.02, -0.5, 0], [0, -0.9, 0]], 0.22), gum), mesh(ball(0.36), gum, 0, -1.15, 0, { s: [1, 1.2, 1] })), -0.3, 4.1, -6.4); add(P.bell);
  // two very neat rows of marble
  const row = (n, f) => { for (let i = 0; i < n; i++) f((i / (n - 1)) * 2 - 1, i); };
  add(mesh(rope([[-8.2, 0.05, 1.8], [-7.2, 0.15, -1.2], [-4.2, 0.25, -3.0], [0, 0.25, -3.5], [4.2, 0.25, -3.0], [7.2, 0.15, -1.2], [8.2, 0.05, 1.8]], 0.55, 90), gum), mesh(rope([[-8.2, 5.05, 1.8], [-7.2, 5.0, -1.0], [-4.2, 4.95, -2.6], [0, 4.95, -3.1], [4.2, 4.95, -2.6], [7.2, 5.0, -1.0], [8.2, 5.05, 1.8]], 0.7, 90), gum));
  row(12, (k, i) => { if (i === 8) return; const a = k * 1.32, t = add(tooth(0.86, 1.1 + (i % 3) * 0.05, 0.75, i === 3 ? 0xf6e2b8 : 0xfff6e6)); t.position.set(Math.sin(a) * 7.0, 0.95, -3.55 + (1 - Math.cos(a)) * 4.6); t.rotation.y = a * -0.8; t.rotation.z = (R() - 0.5) * 0.08; if (i === 3) add(mesh(ball(0.15), clay(0x5a3426, { rough: 1, bump: 0.6, scale: 12 }), t.position.x + 0.1, 1.15, t.position.z + 0.34, { s: [1, 0.8, 0.5] })); });
  row(13, (k, i) => { const a = k * 1.32, t = add(tooth(0.86, 1.15, 0.75)); t.position.set(Math.sin(a) * 7.0, 4.15 + (i % 2) * 0.06, -3.15 + (1 - Math.cos(a)) * 4.4); t.rotation.y = a * -0.8; });
  // the lift
  P.lift = add(at(G(mesh(pole(0.025, 6), clay(0xfff3df), 0, 0.85, 0), mesh(turned((v, a) => [(0.44 + v * 0.1) * (1 + 0.03 * Math.cos(a * 18)), v * 0.62], 12, 108), clay(0xc98a4e, { rough: 1, bump: 0.8, scale: 16, side: THREE.DoubleSide }), 0, 0.05, 0)), -5.6, 0, -1.0)); add(contact(0.7, -5.6, -0.95)); { const ray = mesh(new THREE.ConeGeometry(1.3, 6, 30, 1, true), new THREE.MeshBasicMaterial({ color: 0xcfd6ff, transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }), -5.6, 3, -1, { cast: false, get: false }); add(ray); }
  // the door with nothing round it
  P.door = add(at(G(mesh(box(0.14, 2.2, 0.16, 0.04), crumb(0xe3aa66), -0.62, 1.1, 0), mesh(box(0.14, 2.2, 0.16, 0.04), crumb(0xe3aa66), 0.62, 1.1, 0), mesh(box(1.4, 0.16, 0.2, 0.04), crumb(0xe3aa66), 0, 2.24, 0)), -2.45, 0, -0.9, 0.5)); P.leaf = G(mesh(box(1.1, 2.1, 0.09, 0.05), sugar(0x4a8a6a, { rough: 0.35 }), 0.55, 1.07, 0), mesh(ball(0.055), sugar(0xffcf52, { metal: 0.6 }), 0.98, 1.05, 0.08), at(words(0.66, 0.24, ['sign.knock'], { size: 0.1, thick: 0.02 }), 0.55, 1.6, 0.05)); P.leaf.position.x = -0.55; P.door.add(P.leaf); add(contact([0.9, 0.35], -2.45, -0.85));
  // Digby, his good table, and his coffee
  P.digby = makeDigby(); P.digby.group.position.set(...(s.flag('digby.out') ? [-3.55, 0, -1.55] : [3.35, 0, -0.9])); P.digby.turn(-1); add(P.digby.group);
  P.table = add(at(G(mesh(box(1.15, 0.95, 0.9, 0.28), sugar(0xfff6e6, { rough: 0.14, glow: 0.4 }), 0, 0.45, 0), mesh(ball(0.78), gum, 0, -0.33, 0, { s: [1.15, 0.6, 0.95] })), 2.1, 0, -1.15)); P.toothM = P.table.children[0]; P.cup = at(G(mesh(turned((v) => [0.1 + v * 0.03, v * 0.18], 8, 24), clay(0x6fd6c2, { side: THREE.DoubleSide })), mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.02, 24), clay(0x4a2a1a), 0, 0.14, 0), mesh(new THREE.TorusGeometry(0.06, 0.018, 8, 18), clay(0x6fd6c2), 0.15, 0.09, 0)), 0.2, 0.92, 0.1); P.table.add(P.cup); const gone = !!s.flag('tooth.done'); P.toothM.visible = P.cup.visible = !gone;
  // the other end of Granny's scarf
  add(mesh(new THREE.CircleGeometry(0.36, 30), new THREE.MeshBasicMaterial({ color: 0x1c0816 }), 0.75, 4.55, -0.9, { rx: Math.PI / 2, cast: false })); P.s1 = add(scarf([[0.75, 5.6, -0.9], [0.75, 4.2, -0.9], [0.85, 2.8, -0.85], [0.75, 1.55, -0.8]], 24)); P.s2 = add(scarf([[0.75, 5.6, -0.9], [0.8, 4.0, -0.9], [1.25, 2.3, -0.9], [1.85, 1.15, -0.85], [2.1, 0.75, -0.66]], 30)); P.loop = add(mesh(new THREE.TorusGeometry(0.6, 0.09, 8, 40), clay(0xff6b8a, { rough: 1, bump: 1, scale: 24 }), 2.1, 0.6, -1.15, { rx: Math.PI / 2, s: [1.03, 0.82, 1] })); P.s1.visible = !s.flag('scarf.tied'); P.s2.visible = P.loop.visible = !!s.flag('scarf.tied') && !gone;
  // pickaxe and cart
  P.pick = add(at(G(mesh(pole(0.04, 1.15), crumb(0xb97a42)), mesh(turned((v) => [0.05 * Math.sin(v * Math.PI), v * 0.95 - 0.475], 10, 12), sugar(0xaab2c4, { metal: 0.7 }), 0, 1.08, 0, { rz: Math.PI / 2 })), 4.35, 0, -1.4)); P.pick.rotation.z = -0.35;
  add(at(G(mesh(turned((v, a) => { const c = Math.cos(a), n = Math.sin(a), q = Math.pow(Math.abs(c) ** 6 + Math.abs(n) ** 6, -1 / 6); return [(0.42 + v * 0.14) * q, 0.3 + v * 0.6]; }, 8, 60), clay(0x6a6478, { rough: 0.5, metal: 0.4, side: THREE.DoubleSide }), 0, 0, 0, { s: [1.3, 1, 0.9] }), mesh(ball(0.5), crumb(0xfff3df, { bump: 0.8 }), 0, 0.78, 0, { s: [1.25, 0.5, 0.85] }), ...[[-0.35, 0.42], [0.35, 0.42]].map(([x, z]) => mesh(new THREE.TorusGeometry(0.16, 0.055, 10, 26), sugar(0x3a3448), x, 0.18, z))), 5.55, 0, -0.55, -0.2)); add(contact([1.0, 0.6], 5.55, -0.5));
  add(at(words(1.5, 0.46, [{ key: 'sign.mine', size: 0.11 }, { key: 'sign.mine2', size: 0.075 }], { thick: 0.04 }), 4.9, 2.3, -2.3, -0.3), at(candyPole(2.1, 0.06), 4.9, 0, -2.4));
  for (const [x, z] of [[-0.9, -2.2], [4.0, -1.9]]) { add(at(G(candyPole(1.7, 0.05, 0xfff3df, 0xd98a4a), mesh(ball(0.15), lit(0xffe2a0, 2.6), 0, 1.82, 0, { cast: false }), mesh(new THREE.TorusGeometry(0.17, 0.02, 8, 24), sugar(0x3a3448), 0, 1.82, 0)), x, 0, z)); const l = new THREE.PointLight(0xffcf8a, 10, 8, 1.5); l.position.set(x, 2.0, z + 0.7); add(l); }
  return P;
}

export const mine = {
  pre: 'mine', breath: 1.6,
  camera: { viewW: 12, viewH: 6.2, lookY: 1.95, pitch: 0.14, fov: 32, range: [-2.0, 2.0] },
  light: { back: 0x2a0a1a, sun: [0xffd6c0, 1.25, [-0.4, 1, 0.9]], hemi: [0xffb8b8, 0x8a3048, 0.75], env: 0.4, fog: [0x6a2440, 14, 34], lens: { y: 0.42, band: 0.27, blur: 0.7, dark: 0.55, glow: 0.65, tint: 0xfff0ea } },
  entries: { start: { x: -4.7, z: 0.5, face: 1 } },
  walk: [[-5.9, 0.0, 5.6, 1.5]],
  build: buildMine, relabel,
  actors: (s, P) => ({ digby: { puppet: P.digby }, granny: { name: 'who.granny', head: (v) => v.set(0.75, 4.3, -0.6) }, flan: { name: 'who.flan', head: (v) => v.set(-0.3, 3.6, -3) } }),
  hotspots: [
    { id: 'lift', kind: 'exit', box: [-5.6, 1.1, -0.95, 1.3, 2.4, 1], walk: [-5.3, 0.1], face: -1 },
    { id: 'door', box: [-2.45, 1.15, -0.85, 1.4, 2.4, 0.6], walk: [-1.75, 0.1], face: -1, priority: 1 },
    { id: 'scarf', when: (s) => !s.flag('tooth.done'), box: [0.8, 2.3, -0.85, 0.6, 2.2, 0.5], walk: [0.6, 0.1], face: 0, priority: 2 },
    { id: 'table', box: [2.1, 0.55, -1.1, 1.3, 1.1, 1], walk: [1.5, 0.2], face: 1, priority: 1 },
    { id: 'digby', kind: 'person', anchor: (s) => s.room.props.digby.group, box: [0, 0.75, 0, 1, 1.5, 0.8], walk: (s) => (s.flag('digby.out') ? [-1.8, 0.1] : [2.4, 0.4]), priority: 2 },
    { id: 'pick', box: [4.45, 0.6, -1.35, 0.8, 1.2, 0.4], verb: 'look', walk: [4.2, 0.0], face: 0 },
    { id: 'cart', box: [5.55, 0.6, -0.5, 1.4, 1.1, 1], verb: 'look', walk: [4.7, 0.3], face: 1 },
    { id: 'bell', box: [-0.3, 3.3, -6.4, 1, 1.9, 0.6], walk: [-0.3, 0.2], face: 0 },
    { id: 'teeth', box: [0, 1.0, -3.2, 12, 1.3, 1.4], verb: 'look', walk: [-0.3, 0.0], face: 0 },
    { id: 'teeth2', box: [0, 4.3, -3, 13, 1.2, 1.4], verb: 'look', walk: [-0.3, 0.2], face: 0 },
    { id: 'floor', box: [0, 0.02, 1.2, 9, 0.05, 1.2], verb: 'look', walk: null, priority: -1 },
  ],
  update(s, dt, P) { const t = U.time.value; P.bell.rotation.z = Math.sin(t * 2.1) * 0.06 + Math.sin(t * 15) * U.shake.value * 0.3; if (!s.flag('tooth.done')) P.table.rotation.z = Math.sin(t * 2.6) * 0.035 * (1 + U.shake.value * 2); P.lift.position.y = U.breath.value * 0.03; },
};

/** One of the three things that wake a child is done. */
function* stir(s) {
  const n = ['light.done', 'smell.done', 'tooth.done'].filter((f) => s.flag(f)).length;
  yield s.wait(0.5);
  if (n < 3) { yield* runBlock(s, `top.stir.${n}`); return; }
  if (s.room.id !== 'top') yield s.goRoom('top', 'start');
  yield* runBlock(s, 'top.wake');
}

const P = (s) => s.room.props;
doing({
  *mayorleaves(s) { const m = P(s).mayor; if (!m) return; m.mood('proud'); yield* walkPuppet(s, m, -9.6, 0.9, 2.4); m.group.visible = false; s.setFlag('mayor.home'); },
  /** Mine takes the nightcap, and the biggest lamp on the island shines. */
  *capoff(s) {
    const p = P(s), g = p.gull; g.flap = 2.4; s.sfx('flap'); s.shot(-3.4, 1.05); s.tween(g.group, { x: -8.5, y: 3.6, z: -14, s: 0.8 }, 1.2); yield s.wait(1.2); s.sfx('pop'); p.light.cap.visible = false; p.cap.visible = true; g.flap = 2; s.tween(g.group, { x: -3.35, y: 1.62, z: -1, s: 1 }, 1.1); yield s.wait(0.5);
    p.beam.visible = true; s.setFlag('light.done'); s.sfx('star'); yield s.wait(0.8); g.mood('proud'); s.shot(0, 1.05); s.loud(0.8); yield s.wait(0.6); yield* runBlock(s, 'top.capoff'); s.shot(null); yield* stir(s);
  },
  *stiffsock(s) { const k = P(s).sock; s.sfx('squelch'); s.setFlag('sock.stuck'); s.tween(k, { rx: 0, ry: Math.PI + 0.9 }, 0.3); yield s.wait(0.9); s.sfx('tick'); },
  *clawleaves(s) { const c = P(s).claw; c.hop(1); s.tween(c.group, { x: 1.6, y: 0, z: -0.1 }, 0.5); yield s.wait(0.5); s.sfx('tick'); yield* walkPuppet(s, c, 4.7, -0.5, 4.2); c.turn(0); c.pose = 'up'; c.mood('worry'); },
  warmwob: (s) => { s.sfx('blip'); const w = s.inBag; if (w) { w.hop(0.8); w.mood('happy'); } return s.wait(0.5); },
  *smell(s) { const w = s.inBag; yield* runBlock(s, 'top.smell'); if (w) w.group.visible = true; s.setFlag('smell.done'); yield* stir(s); },
  *sniff(s) {
    const w = s.inBag; if (w) w.group.visible = false; const o = P(s).standin = at(w.group.clone(), 0.55, 0.05, -0.45, 0, 0.72); o.visible = true; s.room.group.add(o); s.pipChar.turn(0.4); yield s.wait(0.5); s.sfx('wind'); s.loud(0.3); s.tween(P(s).nose, { sz: 1.06 }, 0.8); yield s.wait(0.9);
  },
  *pullwob(s) { const o = P(s).standin; s.tween(o, { z: -0.95, y: 0.25, sx: 0.5, sy: 0.6 }, 0.5, { ease: 'in' }); yield s.wait(0.55); s.pipChar.hop(0.8); s.sfx('pop'); s.tween(o, { z: 0.5, y: 0.1, x: 0.4, sx: 0.72, sy: 0.72 }, 0.35, { ease: 'back' }); yield s.wait(0.5); s.room.group.remove(o); if (s.inBag) s.inBag.group.visible = true; },
  *digbyout(s) { const p = P(s), d = p.digby; d.mood('glad'); yield* walkPuppet(s, d, -1.5, -0.35, 3.4); s.sfx('creak'); s.tween(p.leaf, { ry: -1.5 }, 0.35); yield s.wait(0.35); yield* walkPuppet(s, d, -3.55, -1.55, 2.6); s.tween(p.leaf, { ry: 0 }, 0.3); yield s.wait(0.3); s.sfx('knock'); d.turn(-1); d.mood('think'); },
  *tie(s) { const p = P(s); s.sfx('paper'); yield s.walk(1.5, 0.2); p.s1.visible = false; p.s2.visible = p.loop.visible = true; s.pipChar.squash(0.7); s.sfx('pop'); yield s.wait(0.5); },
  *tug(s) { const p = P(s); s.tween(p.s2, { y: -0.12 }, 0.3); s.sfx('creak'); yield s.wait(0.6); s.tween(p.s2, { y: 0 }, 0.2); yield* runBlock(s, 'mine.tug'); s.setFlag('tooth.done'); yield* stir(s); },
  *pop(s) { const p = P(s); yield s.wait(0.3); s.sfx('pop'); s.quake = 1.2; const up = [[p.toothM, 6.5], [p.loop, 6.5]]; for (const [o, y] of up) s.tween(o, { y }, 0.4, { ease: 'in' }); s.tween(p.s2, { y: 6 }, 0.4, { ease: 'in' }); s.tween(p.cup, { x: 0.9, y: -0.2, rz: -2 }, 0.5, { ease: 'in' }); yield s.wait(0.45); p.toothM.visible = p.loop.visible = p.s2.visible = false; s.sfx('clonk'); },
  /** Two hills open. */
  *openeyes(s) {
    const p = P(s); p.awake = true; s.pipChar.turn(0); yield s.walk(0.1, 1.2); s.pipChar.turn(0); s.room.def.breath = 0; s.shot(0, 0.95); yield s.wait(1.2); s.sfx('creak');
    for (let i = 0; i < 2; i++) { const e = p.eyes[i]; for (let j = 0; j <= 14; j++) { e.open((j / 14) * 0.5); yield s.wait(0.04); } s.sfx('pop'); yield s.wait(0.5); } for (let j = 0; j <= 10; j++) { p.eyes.forEach((e, i) => { e.open(0.5 + j * 0.05); e.look((i ? -1 : 1) * j * 0.028, -j * 0.008); }); yield s.wait(0.03); } s.loud(0.5); yield s.wait(0.8);
  },
  *inhale(s) { const p = P(s); s.sfx('wind'); s.tween(p.nose, { s: 1.16 }, 1); p.eyes.forEach((e) => e.open(0.25)); yield s.wait(0.9); },
  *sneeze(s) {
    const p = P(s); s.sfx('sneeze'); s.tween(p.nose, { s: 1.3 }, 0.9); yield s.wait(1); p.eyes.forEach((e) => e.open(-0.05)); s.loud(2.6); s.quake = 2.2; s.room.def.breath = 1; s.pipChar.mood('shock'); s.pipChar.pose = 'up';
    for (const a of Object.values(s.actors)) if (a.puppet?.group && a.puppet !== s.inBag) s.tween(a.puppet.group, { x: a.puppet.group.position.x * 1.7, y: 9 + Math.random() * 3, z: 5, rz: (Math.random() - 0.5) * 9 }, 1.3, { ease: 'out' });
    yield s.wait(1.35); s.pip.rotation.z = 0;
  },
});
puzzles(
  { id: 'light', ch: 4, ready: '!light.done', do: [['top', 'gull', 'talk', 'his']] },
  { id: 'sock', ch: 4, ready: '!sock.stuck', do: [['top', 'sock', 'wax']] },
  { id: 'warm', ch: 4, ready: 'sock.stuck !wob.warm', do: [['bag', 'bag', 'candle+wob']] },
  { id: 'smell', ch: 4, ready: 'sock.stuck wob.warm !smell.done', do: [['top', 'nose', 'wob']] },
  { id: 'digby', ch: 4, ready: '!digby.out', do: [['mine', 'door', 'use', 'nobody']] },
  { id: 'tooth', ch: 4, ready: 'digby.out !tooth.done !scarf.tied', do: [['mine', 'scarf', 'use'], ['mine', 'scarf', 'use']] },
  { id: 'tooth', ch: 4, ready: 'digby.out !tooth.done scarf.tied', do: [['mine', 'scarf', 'use']] },
);
