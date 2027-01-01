import { THREE, U, BREATH, clay, sugar, jelly, crumb, lit, mesh, box, ball, pole, rope, flan, glaze, cream, turned, sky, sea, mist, contact, many, rand } from './look.js';
import { G, at, words, relabel, candyPole, plank, crate, lamp, house, flossTree, knit, bucket, starfish, thimble, barnacle, form9, woodenSpoon } from './props.js';
import { makeGrum, makeGull, makeSock, putSocks } from './puppet.js';
import { doing, runBlock } from './script.js';
import { contest } from './contest.js';
import { puzzles } from './skip.js';

// Chapter 1: the quay, in the morning fog. Left to right: the boat, the cod, the barnacles, the seagull, the porridge, the bell,
// the bench, the desk, Grumbleton, and the gate.

const PALE = 0xf0d4cc;

/** A cod, standing in its crate, startled. */
function cod() {
  const g = G(), b = clay(0xb9c7a8, { to: 0xf3ead6, y0: -0.16, y1: 0.02, rough: 0.35, bump: 0.5, scale: 16, mottle: 0.5 });
  g.add(mesh(ball(0.26, 28, 20), b, 0, 0, 0, { s: [0.82, 1, 1.45] }), mesh(new THREE.ConeGeometry(0.2, 0.3, 4), b, 0, 0.02, -0.46, { rx: -1.57, s: [0.25, 1, 1.2] }), mesh(new THREE.ConeGeometry(0.1, 0.24, 4), b, 0, 0.27, -0.06, { rx: -0.5, s: [0.25, 1, 1.4] }));
  for (const s of [-1, 1]) g.add(mesh(ball(0.1), clay(0xffffff, { rough: 0.15, bump: 0 }), s * 0.13, 0.1, 0.25, { s: [0.7, 1, 1] }), mesh(ball(0.04), clay(0x2b1a33, { rough: 0.1, bump: 0 }), s * 0.18, 0.1, 0.325));
  g.add(mesh(new THREE.TorusGeometry(0.055, 0.022, 10, 24), clay(0xe79a86, { rough: 0.4 }), 0, -0.05, 0.375), mesh(ball(0.05), clay(0x6b1f3d), 0, -0.05, 0.355, { s: [1, 1, 0.4] }));
  return g;
}

function boat() {
  const g = G(), en = sugar(0xfbfaf5, { rough: 0.18 });
  g.add(mesh(turned((v, a) => { const k = v < 0.5 ? v * 2 : 2 - v * 2, q = v < 0.5 ? 0 : 0.045, e = 1 + 0.12 * Math.cos(a); return [(0.3 + 0.36 * Math.sin(k * 1.57)) * e - q, 0.05 + k * 0.62 + (v > 0.45 && v < 0.55 ? 0.03 : 0)]; }, 30, 60), clay(0xfbfaf5, { rough: 0.16, bump: 0.02, side: THREE.DoubleSide }), 0, 0, 0, { s: [1.9, 1, 1], ry: 0 }));
  g.add(mesh(new THREE.TorusGeometry(0.66, 0.045, 10, 60), en, 0, 0.68, 0, { rx: Math.PI / 2, s: [1.92, 1, 1] }));
  for (const [x, z] of [[-0.7, 0.3], [0.7, 0.3]]) g.add(mesh(ball(0.12), sugar(0xffcf52, { metal: 0.5 }), x, 0, z));
  g.add(candyPoleAt(0.1, 1.9), mesh(new THREE.TorusGeometry(0.07, 0.022, 8, 20, 4), sugar(0xdfe4ee, { metal: 0.7 }), -1.18, 0.86, 0, { ry: 0 }));
  const sail = new THREE.PlaneGeometry(1.1, 1.0, 12, 10), p = sail.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / 1.1 + 0.5) * Math.PI) * 0.22);
  sail.computeVertexNormals();
  g.add(mesh(sail, clay(0x2f5fa8, { side: THREE.DoubleSide, rough: 0.95, bump: 0.4, scale: 14 }), 0.1, 1.85, 0.04), at(words(0.8, 0.2, ['sign.seapost'], { bg: '#2f5fa8', ink: '#ffe9a8', size: 0.16, thick: 0.02, frame: 0x2f5fa8 }), 0.1, 1.9, 0.29));
  return g;
}
const candyPoleAt = (x, h) => at(candyPole(h, 0.045, 0xfff3df, 0x2f5fa8), x, 0.6, 0);

/** The lighthouse, far out: a wafer roll in a nightcap. */
export function lighthouse() {
  const g = G(mesh(turned((v) => [0.62 - v * 0.2, v * 4], 10, 40), crumb(0xf3dcae)), mesh(ball(0.5), lit(0xffe9b8, 0.5), 0, 4.2, 0), mesh(turned((v) => [1.9 * Math.cos(v * 1.5) + 0.1, v * 0.8], 10, 30), clay(0x9a8a92), 0, -0.6, 0));
  for (let i = 0; i < 4; i++) g.add(mesh(new THREE.TorusGeometry(0.6 - i * 0.045, 0.07, 8, 36), sugar(0xe86a7c), 0, 0.5 + i, 0, { rx: 1.57 }));
  const wool = clay(0x8f8bf0, { rough: 1, bump: 1, scale: 10 });
  g.glow = g.children[1]; g.cap = G(); g.add(g.cap);
  g.cap.add(mesh(new THREE.TorusGeometry(0.52, 0.13, 10, 36), clay(0xfff3df, { rough: 1, bump: 1, scale: 10 }), 0, 4.3, 0, { rx: 1.57 }), mesh(turned((v) => [0.52 * Math.cos(v * 1.5), v * 0.9], 12, 30), wool, 0, 4.3, 0), mesh(rope([[0, 5.1, 0], [0.4, 5.3, 0], [0.8, 4.9, 0], [0.85, 4.5, 0]], 0.13), wool), mesh(ball(0.18), clay(0xfff3df, { rough: 1, bump: 1, scale: 14 }), 0.85, 4.35, 0));
  return g;
}

function bell() {
  const g = G(), b = sugar(0xe7ae3c, { metal: 0.75, rough: 0.22 });
  g.add(at(candyPole(2.05, 0.07), -0.62, 0, 0), at(candyPole(2.05, 0.07), 0.62, 0, 0), mesh(box(1.5, 0.13, 0.16, 0.05), crumb(0xb97a42), 0, 2.08, 0));
  const sw = G(); sw.position.y = 2.0; g.add(sw);
  sw.add(mesh(turned((v) => [v > 0.97 ? 0 : 0.34 - 0.16 * Math.sin(v * 1.57) - (v > 0.8 ? (v - 0.8) * 0.6 : 0) + 0.06 * Math.exp(-v * 14), -0.72 + v * 0.56], 26, 44), clay(0xe7ae3c, { metal: 0.75, rough: 0.22, side: THREE.DoubleSide, bump: 0.03 })), mesh(pole(0.03, 0.2), b, 0, -0.2, 0));
  const cl = G(mesh(pole(0.018, 0.36), b, 0, -0.66, 0), mesh(ball(0.075), b, 0, -0.74, 0)); sw.add(cl);
  const goo = mesh(ball(0.19, 20, 14), clay(0xe8dcc0, { rough: 0.3, bump: 0.9, scale: 12 }), 0, -0.72, 0, { s: [1.5, 0.7, 1.5] }); goo.visible = false; sw.add(goo);
  const cosy = knit(0.37, 0.5); cosy.position.y = -0.6; cosy.scale.set(1, 1, 1); cosy.add(mesh(turned((v) => [0.38 * Math.cos(v * 1.5), v * 0.2], 8, 30), clay(0xff6b8a, { rough: 1, bump: 1, scale: 34 }), 0, 0.46, 0), mesh(ball(0.09), clay(0xfff3df, { rough: 1, bump: 1, scale: 30 }), 0, 0.72, 0)); sw.add(cosy);
  return { g, sw, cosy, goo };
}

function build(s, group) {
  const P = { }, R = rand(5), add = (...o) => { group.add(...o); return o[0]; };
  add(sea({ deep: 0x3f8f9c, pale: 0x8fd0c8, sky: PALE, sun: 0xffe2b8, sx: -7 }, { y: -0.95, foam: [[-7.5, 2.6, 0.35], [-4.5, 2.6, 0.35], [-1.5, 2.6, 0.35], [1.5, 2.6, 0.35], [4.5, 2.6, 0.35], [7.5, 2.6, 0.35], [-11, 1.4, 1.4], [-17, -22, 2.3]] }));
  // the quay: wafers on sticks of rock
  for (let i = 0; i < 33; i++) { const x = -9.4 + i * 0.62; add(at(plank(0.57, 0.16, 4.7 + R() * 0.25, [0xe8b574, 0xdda35f, 0xf0c48a][i % 3]), x, -0.08, 0.05 + (R() - 0.5) * 0.12)); }
  for (let i = 0; i < 7; i++) { const x = -9 + i * 3; add(at(candyPole(2.1, 0.14), x, -1.9, 2.15)); add(mesh(box(0.2, 0.2, 4.6, 0.06), crumb(0xa9703c), x, -0.27, 0)); add(mesh(ball(0.17), sugar(0xff6b8a), x, 0.24, 2.15)); }
  add(mesh(box(20.2, 0.16, 0.12, 0.05), sugar(0x7a3d22), 0.2, -0.1, 2.42));
  // fog, the island, the lighthouse
  add(at(lighthouse(), -17, -0.7, -24, 0, 1.3));
  add(mist(0xffe6dc, { y: 0.3, z: -3.2, h: 2.6, w: 46, a: 0.55 }), mist(0xfff0e6, { y: 1.2, z: -9, h: 5, w: 70, a: 0.75, speed: 0.03 }), mist(0xffeade, { y: -0.3, z: 2.9, h: 1.5, w: 40, a: 0.35, speed: 0.08 }));
  const hill = (x, y, z, r, sy, c) => add(mesh(ball(r, 40, 24), jelly(c, { to: 0xe9b46a, y0: -r * 0.1, y1: r * 0.55, glow: 0.3 }), x, y, z, { s: [1.3, sy, 1], cast: false }));
  hill(13, -2, -13, 7, 0.62, 0xa8d08a); hill(4, -2.5, -19, 8, 0.66, 0x9cc98c); hill(20, -2, -22, 10, 0.85, 0xa4cf94);
  const hs = [[6.2, 1.1, -10.5, 0xff9fb0, 1.0, 2.0], [8.6, 1.7, -11.5, 0xffd98a, 1.1, 2.5], [11.3, 2.2, -11.8, 0xa9dfc8, 1.1, 2.2], [13.6, 2.2, -12.2, 0xc5b3f2, 1.0, 2.8], [3.2, 1.5, -17, 0xffc09a, 1.2, 2.3], [0.2, 1.1, -17.5, 0xf7a6c8, 1.1, 2.0], [16, 3, -16, 0xffb37a, 1.3, 2.6], [10, 3.6, -18, 0xff9fb0, 1.3, 3.2]];
  hs.forEach(([x, y, z, c, r, h], i) => add(at(house({ r, h, c, seed: i + 1, top: [0x8a4526, 0xc9772e, 0xfff3df, 0x9b2f4f][i % 4], detail: false, lights: i % 3 === 0 }), x, y, z, -0.15)));
  // the boat
  P.boat = add(at(boat(), -11, -0.75, 1.3, 0.25)); add(mesh(rope([[-9.9, -0.1, 1.5], [-9.6, -0.2, 1.7], [-9.2, 0.2, 1.9], [-9, 0.3, 2.1]], 0.03), crumb(0xc99660)));
  // cod, poster, foghorn
  const c = add(at(crate(1.15, 0.75, 0.85), -7.1, 0, -1.25, 0.06)); add(at(crate(1, 0.7, 0.8, 0xe3aa66), -8.3, 0, -1.5, -0.1), at(crate(0.8, 0.6, 0.7), -8.2, 0.7, -1.5, 0.12));
  P.cod = add(at(cod(), -7.05, 1.02, -1.12, 0.12)); add(at(words(1.1, 0.5, ['sign.cod1', { key: 'sign.cod2', size: 0.085 }, { key: 'sign.cod3', size: 0.065 }], { size: 0.16 }), -7.1, 0.36, -0.78, 0.06));
  add(at(G(mesh(box(1.5, 2.4, 0.14, 0.05), crumb(0xd99a5a), 0, 1.2, 0), mesh(box(1.7, 0.16, 0.3, 0.05), sugar(0x7a3d22), 0, 2.45, 0.02)), -5.4, 0, -2.0), at(words(0.95, 1.2, [{ key: 'sign.poster1', size: 0.2, color: '#d9416a' }, { key: 'sign.poster2', size: 0.1 }], { bg: '#fff3df', thick: 0.03 }), -5.4, 1.45, -1.9, 0));
  const cone = add(at(G(mesh(ball(0.14), sugar(0xff6b8a), 0, 0, 0), mesh(new THREE.ConeGeometry(0.16, 0.42, 20), crumb(0xe0a860), 0, -0.24, 0, { rx: Math.PI })), -5.4, 1.2, -1.84, 0)); cone.rotation.z = 0.2; cone.scale.setScalar(0.8);
  P.horn = add(at(G(candyPole(1.25, 0.06, 0xfff3df, 0x8a4526), mesh(turned((v) => [0.06 + 0.3 * Math.pow(v, 2.4), v * 0.75], 16, 36), clay(0xe7ae3c, { metal: 0.7, rough: 0.25, side: THREE.DoubleSide }), 0, 1.3, -0.2, { rx: 1.45 })), 0.6, 0, -1.75));
  for (const [x, col, r] of [[-0.07, 0xff6b8a, 0.3], [0.1, 0x8f8bf0, -0.4]]) { const k = makeSock(col, 1.5); k.position.set(x, 1.34, 0.62); k.rotation.set(-0.7, r, r); P.horn.add(k); }
  // barnacles, bollard, star, bucket
  P.barn = add(G()); [[0, 0, 0.1], [0.19, 0.06, 0.08], [-0.17, 0.09, 0.075], [0.08, 0.19, 0.06], [-0.1, -0.13, 0.07], [0.27, -0.1, 0.06]].forEach(([x, z, r]) => P.barn.add(at(barnacle(r), x, 0, z))); P.barn.position.set(-5.2, 0.0, 1.55);
  P.star = add(at(starfish(), -6.4, 0.01, 1.7, 0.5, 1.2)); P.star.visible = !(s.save.acts.hat.includes('starfish'));
  P.bucket = add(at(bucket(), -1.75, 0, -1.55, 0.4, 1.15)); P.bucket.add(mesh(ball(0.24), crumb(0xf1d9a0), 0, 0.3, 0, { s: [1, 0.35, 1] }));
  // Mine on her post
  const post = add(at(candyPole(0.9, 0.17, 0xfff3df, 0xd98a4a), -3.55, 0, -0.35)); post.add(mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.1, 30), sugar(0x7a3d22), 0, 0.92, 0)); add(contact(0.4, -3.55, -0.35));
  P.gull = makeGull(); P.gull.group.position.set(-3.55, 0.97, -0.35); P.gull.turn(0.6); add(P.gull.group);
  P.won = at(barnacle(0.1), -3.4, 0.97, -0.17); P.won.visible = !!s.flag('swapped'); add(P.won);
  // porridge
  const st = add(at(G(mesh(box(0.85, 0.55, 0.75, 0.12), clay(0x4a4456, { rough: 0.6 }), 0, 0.28, 0), mesh(box(0.42, 0.22, 0.05, 0.05), lit(0xff8a3c, 1.5), 0, 0.26, 0.37), mesh(turned((v) => (v < 0.6 ? [0.26 + 0.2 * Math.sin(v / 0.6 * 1.9), v * 0.8] : [0.455 - (v - 0.6) * 0.18, 0.48 - (v - 0.6) * 0.3]), 20, 44), clay(0x3a3a4a, { rough: 0.35, metal: 0.3, side: THREE.DoubleSide }), 0, 0.55, 0), mesh(pole(0.1, 1.1), clay(0x4a4456), -0.25, 0.5, -0.3)), -0.6, 0, -1.3));
  P.por = mesh(ball(0.41, 30, 16), clay(0xe8dcc0, { rough: 0.3, bump: 0.8, scale: 9 }), 0, 0.95, 0, { s: [1, 0.24, 1] }); st.add(P.por); const ladle = woodenSpoon(); ladle.scale.setScalar(0.9); ladle.rotation.set(-0.35, 0, -0.4 + Math.PI); ladle.position.set(0.44, 1.6, 0.1); st.add(ladle);
  P.bub = mesh(ball(0.1), clay(0xf3e9d2, { rough: 0.2 }), -0.06, 1.0, 0.12); st.add(P.bub);
  // the bell
  Object.assign(P, { bell: bell() }); add(at(P.bell.g, 1.7, 0, -1.3)); P.bell.cosy.visible = !s.flag('cosyGone'); P.bell.goo.visible = !!s.flag('clapper');
  // bench, desk, Grumbleton
  add(at(G(mesh(box(1.9, 0.12, 0.62, 0.05), crumb(0xc98a4e), 0, 0.5, 0), mesh(box(1.9, 0.4, 0.1, 0.05), crumb(0xc98a4e), 0, 0.92, -0.28, { rx: -0.12 }), ...[-0.75, 0.75].map((x) => mesh(box(0.14, 0.5, 0.5, 0.05), sugar(0x7a3d22), x, 0.25, 0))), 4.0, 0, -1.35)); add(contact([1.2, 0.55], 4, -1.25));
  P.form = add(at(form9(), 4.02, 0.575, -1.15)); P.form.rotation.x = -Math.PI / 2; P.form.visible = !!s.flag('formDown');
  add(at(G(mesh(box(1.25, 0.1, 0.7, 0.04), crumb(0xe0a860), 0, 0.82, 0), ...[[-0.5, 0], [0.5, 0]].map(([x]) => mesh(box(0.16, 0.8, 0.6, 0.05), crumb(0xb97a42), x, 0.4, 0))), 7.1, 0, -1.3)); add(contact([0.85, 0.5], 7.1, -1.25));
  for (let i = 0; i < 9; i++) add(mesh(box(0.4, 0.025, 0.52, 0.008), clay(i % 3 ? 0xfff8e8 : 0xffe3ea), 6.83 + (i % 2) * 0.01, 0.885 + i * 0.026, -1.3, { ry: R() * 0.12 - 0.06 }));
  P.thimble = add(at(thimble(), 7.45, 0.88, -1.08, 0, 1.15)); P.thimble.visible = !s.save.acts.hat.includes('tiny');
  P.grum = makeGrum(); P.grum.group.position.set(5.4, 0, 0.0); P.grum.turn(-1); add(P.grum.group); P.grum.mood('stern');
  // APPROVED, everywhere at the height of a sitting-down
  const ok = (x, y, z, ry, rz = 0) => { const w = words(0.44, 0.13, ['sign.approved'], { bg: '#00000000', ink: '#d8324a', size: 0.1, thick: 0.001 }); w.children[0].visible = false; w.children[1].material.transparent = true; w.position.set(x, y, z); w.rotation.set(ry ? 0 : 0, ry, rz); add(w); return w; };
  add(at(crate(0.95, 0.52, 0.7), 2.95, 0, 1.15, 0.2)); ok(2.88, 0.3, 1.53, 0.2, 0.15); ok(3.55, 0.54, -1.02, 0, 0.1); ok(4.5, 0.54, -1.02, 0, -0.18); add(mesh(pole(0.2, 0.5, 0.24), sugar(0x8a4526), 7.6, 0, 1.7)); ok(7.6, 0.36, 1.925, 0, 0.06);
  // the gate, with felt
  const gate = add(at(G(), 8.9, 0, -0.5)); P.gate = G(); gate.add(at(candyPole(2.9, 0.16), 0, 0, 1.6), at(candyPole(2.9, 0.16), 0, 0, -1.2), mesh(box(0.3, 0.3, 3.3, 0.1), sugar(0x7a3d22), 0, 3.0, 0.2), P.gate);
  P.gate.position.set(0, 0, -1.1); P.gate.add(mesh(box(0.14, 2.3, 2.5, 0.06), crumb(0xf0c48a), 0, 1.25, 1.3)); for (const y of [0.5, 2.0]) P.gate.add(mesh(box(0.2, 0.18, 2.5, 0.06), clay(0x6fd6c2, { rough: 1, bump: 1, scale: 30 }), 0, y, 1.3));
  const q = add(at(words(1.25, 0.72, [{ key: 'sign.quiet1', size: 0.26, color: '#d9416a' }, { key: 'sign.quiet2', size: 0.1 }], {}), 8.55, 2.05, 1.5, -0.75)); q.rotation.z = 0.04;
  add(at(lamp(2.5), -2.45, 0, -1.9), at(lamp(2.5), 8.05, 0, -1.95));
  add(at(flossTree(1.1, 0xffb3cf, 2), 10.4, -0.1, -2.6), at(flossTree(0.9, 0xbfe6d2, 4), 11.5, -0.1, -0.9));
  add(mesh(box(9, 0.5, 8, 0.2), crumb(0xf1d9a0), 14.2, -0.3, -1.6));
  P.t = 0;
  return P;
}

export const quay = {
  pre: 'quay', breath: 1,
  camera: { viewW: 11.6, viewH: 6, lookY: 1.55, pitch: 0.16, fov: 30, range: [-6.2, 5.9] },
  light: { sky: { top: 0x8fb7cf, mid: 0xf2c9bf, low: 0xffe3c9, sun: 0xffdfae, at: [-0.42, 0.13], cloud: 0xffeee4, clouds: 0.8, size: 1.5 }, sun: [0xffe0b8, 2.5, [-0.55, 0.85, 0.75]], hemi: [0xdfe9f5, 0xe0a890, 0.95], env: 0.5, fog: [PALE, 14, 46], lens: { y: 0.4, band: 0.21, dark: 0.3, glow: 0.5 } },
  entries: { start: { x: -8.3, z: 0.7, face: 1 } },
  walk: [[-9, -0.45, 8.1, 1.45]],
  build,
  actors: (s, P) => ({ grum: { puppet: P.grum }, gull: { puppet: P.gull, name: s.flag('named') ? 'who.mine' : 'who.gull', get kind() { return 'say'; } }, crowd: { head: (v) => v.set(-2, 2.6, 0), voice: 'grum' } }),
  relabel,
  hotspots: [
    { id: 'grum', kind: 'person', anchor: (s) => s.room.props.grum.group, box: [0, 0.95, 0, 1.8, 1.9, 1.2], walk: (s) => [s.pip.position.x > 5.4 ? 6.95 : 3.85, 0.45], priority: 2 },
    { id: 'gull', kind: 'person', box: [-3.55, 1.45, -0.35, 0.8, 1.1, 0.8], walk: [-4.4, 0.3], priority: 2 },
    { id: 'cod', box: [-7.1, 0.75, -1.1, 1.2, 1.6, 0.9], verb: 'look', walk: [-7.1, -0.1], face: 0 },
    { id: 'poster', box: [-5.4, 1.45, -1.9, 1.2, 1.4, 0.2], verb: 'look', walk: [-5.4, -0.45], face: 0 },
    { id: 'horn', box: [0.6, 1.3, -1.7, 0.7, 0.9, 1], walk: [0.6, -0.45], face: 0, priority: 1 },
    { id: 'barnacles', kind: 'item', box: [-5.2, 0.1, 1.55, 0.8, 0.3, 0.6], walk: [-5.2, 1.2], face: 0 },
    { id: 'star', kind: 'item', when: (s) => !s.save.acts.hat.includes('starfish'), box: [-6.4, 0.1, 1.7, 0.6, 0.25, 0.6], walk: [-6.4, 1.3], face: 0 },
    { id: 'bucket', kind: 'item', when: (s) => !s.save.acts.hat.includes('bucket'), box: [-1.75, 0.28, -1.55, 0.7, 0.6, 0.6], walk: [-1.75, -0.45], face: 0 },
    { id: 'pot', box: [-0.6, 0.75, -1.25, 1.1, 1.4, 0.8], walk: [-0.6, -0.35], face: 0 },
    { id: 'bell', box: [1.7, 1.45, -1.3, 1.3, 1.5, 0.6], walk: [1.7, -0.35], face: 0, verb: (s) => (s.flag('cosyGone') ? 'use' : 'take') },
    { id: 'prints', when: (s) => !s.flag('stampd'), box: [2.9, 0.35, 1.4, 0.9, 0.5, 0.6], verb: 'look', walk: [2.2, 1.1] },
    { id: 'bench', box: [4.0, 0.7, -1.3, 1.9, 0.9, 0.6], walk: [3.5, -0.4], face: 0 },
    { id: 'desk', box: [7.1, 0.75, -1.3, 1.3, 1.1, 0.7], verb: 'look', walk: [7.0, -0.45], face: 0 },
    { id: 'thimble', kind: 'item', when: (s) => !s.save.acts.hat.includes('tiny'), box: [7.45, 0.98, -1.08, 0.36, 0.36, 0.4], walk: [7.45, -0.45], face: 0, priority: 3 },
    { id: 'gate', kind: 'exit', box: [8.9, 1.4, 0, 0.7, 2.9, 3], walk: [8.1, 0.5], face: 1 },
    { id: 'boat', box: [-11, 0.4, 1.3, 2.8, 2.6, 1.6], verb: 'look', walk: [-9, 1.1], face: -1 },
    { id: 'light', box: [-17, 3, -24, 3.5, 8, 2], verb: 'look', walk: null, face: -1 },
    { id: 'sea', box: [-4, -0.5, -40, 90, 4, 2], verb: 'look', walk: null, priority: -2 },
  ],
  loud(s) { const P = s.room.props; P.gull.flap = 0.8; P.bell.sw.userData.v = 2; },
  update(s, dt, P) {
    P.t += dt;
    P.boat.position.y = -0.75 + U.breath.value * 0.07; P.boat.rotation.z = Math.sin(P.t * 0.9) * 0.03;
    const sw = P.bell.sw; sw.userData.v = (sw.userData.v || 0) * Math.exp(-dt * 0.9); sw.rotation.z = Math.sin(P.t * 3.2) * (0.03 + 0.13 * sw.userData.v);
    const k = (P.t * 0.35) % 1; P.bub.scale.setScalar(0.01 + Math.sin(Math.min(1, k * 1.25) * Math.PI) ** 0.7 * (k < 0.8 ? 1 : 0.02));
  },
};

const props = (s) => s.room.props;
doing({
  squat: (s) => { s.pipChar.squash(0.7); return s.wait(0.4); },
  /** The parcel gets the cosy. */
  *wrap(s) { s.sfx('squelch'); s.drop('cosy'); s.setFlag('quiet'); yield* runBlock(s, 'quay.wrap'); },
  *sit(s) { yield s.walk(4, -0.45, true); s.pipChar.turn(0); s.pipChar.squash(0.7); yield s.wait(0.5); },
  formdown: (s) => { s.sfx('paper'); s.drop('form'); s.setFlag('formDown'); props(s).form.visible = true; },
  thimble: (s) => { props(s).thimble.visible = false; s.wear(thimble()); return s.wait(0.9); },
  *ring(s) { const sw = props(s).bell.sw; props(s).bell.cosy.visible = false; sw.userData.v = 3; s.sfx('bell'); s.loud(1); yield s.wait(0.9); props(s).bell.cosy.visible = true; },
  cosy: (s) => { s.sfx('pop'); props(s).bell.cosy.visible = false; s.setFlag('cosyGone'); props(s).bell.sw.userData.v = 1; return s.wait(0.4); },
  gum: (s) => { s.sfx('squelch'); props(s).bell.goo.visible = true; props(s).bell.sw.userData.v = 1; return s.wait(0.6); },
  /** A barnacle for two socks. */
  *swap(s) {
    const P = props(s), g = P.gull;
    s.drop('barnacle'); s.noise('mine'); g.flap = 1; g.hop(1); yield s.wait(0.5);
    P.won.visible = true; g.socks[0].visible = g.socks[1].visible = false; s.setFlag('swapped'); s.sfx('pop');
    yield* runBlock(s, 'quay.swapped');
    putSocks(s.pipChar); s.setFlag('socks'); s.sfx('star');
    yield* runBlock(s, 'quay.socks');
  },
  /** He sits down, and the form is stamped. */
  *stampit(s) {
    const P = props(s), g = P.grum;
    yield* runBlock(s, 'quay.sit1');
    g.turn(-1); s.shot(4.4, 1.5);
    yield* walkPuppet(s, g, 4.05, -0.55, 1.6);
    g.turn(0); yield s.wait(0.4); g.hop(1); yield s.wait(0.42); s.sfx('stamp'); g.squash(0.62); s.loud(0.25);
    yield s.wait(0.5); yield* runBlock(s, 'quay.sit2');
    yield* walkPuppet(s, g, 5.4, 0, 1.6); g.turn(-1);
    s.shot(null);
    P.form.visible = false; s.setFlag('formDown', false); s.setFlag('stampd'); s.give('form');
    yield* runBlock(s, 'quay.sit3');
  },
  *test(s) {
    yield s.walk(3.7, 0.4); s.pipChar.turn(1); props(s).grum.turn(-1);
    yield* runBlock(s, 'contest.grum.start');
    const won = yield* contest(s, 'grum');
    if (won) yield* runBlock(s, 'quay.after');
  },
  biglaugh: (s) => { const g = Object.values(s.actors).find((a) => a.puppet && a.puppet !== s.pipChar && a === s.actors[s.contestOn])?.puppet || props(s).grum; g.mood('laugh'); g.pose = 'up'; g.hop(1.2); s.sfx('roar'); s.loud(2); s.actors[s.contestOn || 'grum'].puppet.mood('laugh'); g.calmIn = 0; return s.wait(1.2); },
  hush: (s) => { s.room.def.breath = 0; props(s).grum.pose = 'rest'; return s.wait(0.2); },
  breathe: (s) => { s.room.def.breath = 1; s.sfx('snore'); return s.wait(1.2); },
  *gate(s) { const P = props(s); yield s.walk(8.0, 0.5); s.sfx('creak'); s.tween(P.gate, { ry: 1.35 }, 1.2); yield s.wait(1); yield s.walk(9.8, 0.3, true); },
});

/** Move somebody who is not Pip. */
export function* walkPuppet(s, p, x, z, speed = 1.8) {
  const o = p.group.position, dx = x - o.x, dz = z - o.z, d = Math.hypot(dx, dz), t = d / speed;
  p.turn(Math.sign(dx)); p.walking = true;
  const up = p.update.bind(p); p.update = (dt) => up(dt, { moving: 1 });
  s.tween(p.group, { x, z }, t, { ease: 'linear' }); yield s.wait(t);
  delete p.update; p.walking = false;
}
puzzles(
  { id: 'start', ch: 1, ready: '!form.seen', do: [['quay', 'grum', 'talk', 'parcel', 'in', 'bye']] },
  { id: 'socks', ch: 1, ready: 'form.seen !socks', do: [['quay', 'gull', 'barnacle', 'my']] },
  { id: 'quiet', ch: 1, ready: 'form.seen !quiet !clapper', do: [['quay', 'bell', 'porridge'], ['quay', 'bell', 'take'], ['bag', 'bag', 'cosy+parcel']] },
  { id: 'quiet', ch: 1, ready: 'form.seen !quiet clapper !cosyGone', do: [['quay', 'bell', 'take'], ['bag', 'bag', 'cosy+parcel']] },
  { id: 'quiet', ch: 1, ready: 'form.seen !quiet cosyGone', do: [['bag', 'bag', 'cosy+parcel']] },
  { id: 'stamp', ch: 1, ready: 'form.seen !stampd !formDown', flags: ['prints'], do: [['quay', 'bench', 'form'], ['quay', 'grum', 'talk', 'sit', 'bye']] },
  { id: 'stamp', ch: 1, ready: 'form.seen formDown', do: [['quay', 'grum', 'talk', 'sit', 'bye']] },
  { id: 'form', ch: 1, ready: 'socks quiet stampd !formok', do: [['quay', 'grum', 'talk', 'done']], acts: [['face', 'cod'], ['hat', 'tiny']], contest: 'grum' },
  { id: 'test', ch: 1, ready: 'formok', do: [['quay', 'grum', 'talk', 'test']], acts: [['face', 'cod'], ['hat', 'tiny']], contest: 'grum' },
);
