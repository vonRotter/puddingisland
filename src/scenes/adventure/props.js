import { t } from '../../core/i18n.js';
import { THREE, clay, sugar, jelly, crumb, lit, mesh, box, ball, pole, pill, turned, flan, glaze, cream, rope, many, sprinkles, rand, contact, sign, SWEETS } from './look.js';
import { makeSock, makeKey } from './puppet.js';

// Things made of dessert that more than one place uses. A group stands on y = 0.

export const G = (...kids) => { const g = new THREE.Group(); if (kids.length) g.add(...kids); return g; };
/** Put an object somewhere and hand it back. */
export const at = (o, x = 0, y = 0, z = 0, ry = 0, s = 1) => { o.position.set(x, y, z); o.rotation.y = ry; if (s !== 1) o.scale.setScalar(s); return o; };

// ---------- hats and small things ----------
const silver = () => sugar(0xdfe4ee, { metal: 0.75, rough: 0.28 });
export const thimble = () => G(mesh(turned((v) => [v < 0.94 ? 0.085 - v * 0.02 : 0.066 * (1 - (v - 0.94) / 0.06), v < 0.94 ? v * 0.15 : 0.15 + (v - 0.94) * 0.2], 16, 28), clay(0xdfe4ee, { metal: 0.7, rough: 0.3, bump: 0.5, scale: 60 })), mesh(new THREE.TorusGeometry(0.088, 0.01, 8, 26), silver(), 0, 0.006, 0, { rx: Math.PI / 2 }));
export const bucket = (c = 0xd6473c) => { const g = G(mesh(turned((v) => (v < 0.5 ? [0.2 + v * 0.14, v * 0.84] : [0.26 - (v - 0.5) * 0.1, 0.42 - (v - 0.5) * 0.7]), 16, 32), clay(c, { rough: 0.35, side: THREE.DoubleSide }))); g.add(mesh(new THREE.TorusGeometry(0.272, 0.014, 8, 36), silver(), 0, 0.42, 0, { rx: Math.PI / 2 }), mesh(new THREE.TorusGeometry(0.26, 0.012, 8, 24, Math.PI), silver(), 0, 0.42, 0, { rz: 0, rx: 0.5 })); return g; };
export const bucketHat = () => { const g = bucket(); g.rotation.x = Math.PI; g.position.y = 0.4; g.scale.setScalar(1.15); return G(g); };
export const starfish = (c = 0xff7f50) => { const g = G(mesh(turned((v, a) => { const r = 0.24 * (0.55 + 0.45 * Math.pow(0.5 + 0.5 * Math.cos(a * 5), 1.3)); return [r * Math.cos(v * Math.PI / 2), 0.075 * Math.sin(v * Math.PI / 2) * (1.3 - r * 2)]; }, 10, 100), clay(c, { bump: 0.9, scale: 30, mottle: 0.3 }))); g.add(...[-1, 1].map((s) => mesh(ball(0.018), clay(0x2b1a33, { rough: 0.2 }), s * 0.035, 0.085, 0.05))); return g; };
export const sockHat = () => { const k = makeSock(0xffd25a, 2.1); k.rotation.z = 0.4; k.position.set(0.1, -0.02, -0.05); return G(k); };
export const doily = () => G(mesh(turned((v, a) => [0.36 * v * (1 + 0.06 * Math.cos(a * 14) * v), 0.03 - v * v * 0.06 + 0.012 * Math.cos(a * 14) * v], 10, 168), clay(0xffffff, { side: THREE.DoubleSide, rough: 0.9, bump: 0.5, scale: 40 }), 0, 0.02, 0));
export const glassLid = (r = 0.3) => G(mesh(new THREE.SphereGeometry(r, 32, 18, 0, 7, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xeaf6ff, roughness: 0.04, transparent: true, opacity: 0.28, side: THREE.DoubleSide, envMapIntensity: 1.6, depthWrite: false }), 0, 0, 0, { cast: false }), mesh(ball(r * 0.14), sugar(0xffffff), 0, r * 1.08, 0), mesh(new THREE.TorusGeometry(r, r * 0.035, 8, 40), sugar(0xffffff), 0, 0, 0, { rx: Math.PI / 2 }));
export const creamHat = () => G(mesh(cream(0.25, 0.42), clay(0xfffaf0, { rough: 0.6 })), mesh(ball(0.07), sugar(0xe0213f), 0, 0.42, 0));
export const barnacle = (r = 0.08) => G(mesh(turned((v, a) => [r * (1 - v * 0.55) * (1 + 0.09 * Math.cos(a * 9)), v * r * 1.1], 8, 54), clay(0xe9dfd0, { bump: 0.7, scale: 30, side: THREE.DoubleSide })), mesh(ball(r * 0.4), clay(0x6b5a70), 0, r * 0.8, 0));
export const woodenSpoon = () => { const w = clay(0xc98a4e, { bump: 0.3, scale: 12, mottle: 0.25 }); return G(mesh(turned((v) => [0.028 + 0.008 * Math.cos(v * 6), v * 0.8], 10, 12), w), mesh(ball(0.12, 22, 16), w, 0, 0.9, 0, { s: [0.85, 1.25, 0.36] }), mesh(ball(0.085, 18, 12), clay(0xa56b36), 0, 0.91, 0.028, { s: [0.85, 1.25, 0.25] })); };
export const postPen = () => { const b = sugar(0x2f5fa8), g = G(mesh(pole(0.045, 0.62), b, 0, 0.16, 0), mesh(new THREE.ConeGeometry(0.045, 0.16, 18), sugar(0xffcf52, { metal: 0.5 }), 0, 0.08, 0, { rx: Math.PI }), mesh(pole(0.05, 0.05), sugar(0xffcf52, { metal: 0.5 }), 0, 0.5, 0), mesh(ball(0.046), b, 0, 0.78, 0)); g.add(mesh(box(0.018, 0.3, 0.02, 0.008), sugar(0xffcf52, { metal: 0.5 }), 0, 0.66, 0.056)); return g; };
export const ruleBook = () => { const c = clay(0x24406e, { rough: 0.8, bump: 0.3, scale: 18 }); return G(mesh(box(0.58, 0.78, 0.07, 0.03), c, 0, 0.39, 0.11), mesh(box(0.58, 0.78, 0.07, 0.03), c, 0, 0.39, -0.11), mesh(box(0.07, 0.78, 0.28, 0.03), c, -0.27, 0.39, 0), mesh(box(0.52, 0.72, 0.18, 0.01), clay(0xfff3dc, { bump: 0.5, scale: 40 }), 0.02, 0.39, 0), mesh(box(0.34, 0.2, 0.02, 0.02), sugar(0xffcf52, { metal: 0.4 }), 0.02, 0.5, 0.15)); };
/** The parcel: brown paper, string, a label, and one corner that has had a hard time. cosy: the bell's cosy round it. */
export function parcel(cosy = false) {
  const g = G(), p = clay(0xc99660, { bump: 0.45, scale: 7, mottle: 0.2, rough: 0.9 }), st = clay(0xfff0d0, { bump: 0.6, scale: 40 });
  g.add(mesh(box(0.56, 0.42, 0.44, 0.045), p, 0, 0.21, 0), mesh(box(0.575, 0.03, 0.03, 0.01), st, 0, 0.42, 0), mesh(box(0.03, 0.03, 0.455, 0.01), st, 0.02, 0.422, 0), mesh(box(0.03, 0.42, 0.02, 0.01), st, 0.02, 0.21, 0.224), mesh(box(0.575, 0.03, 0.02, 0.01), st, 0, 0.2, 0.224));
  for (const s of [-1, 1]) g.add(mesh(new THREE.TorusGeometry(0.06, 0.014, 8, 20), st, 0.02 + s * 0.065, 0.45, 0, { rz: s * 0.5, ry: 0.3 }));
  g.add(mesh(box(0.2, 0.13, 0.012, 0.005), clay(0xfffaf0), -0.14, 0.3, 0.226, { rz: 0.05 }), mesh(box(0.07, 0.08, 0.012, 0.004), clay(0xff6b8a), 0.19, 0.33, 0.226), mesh(ball(0.09), clay(0x9c6a3a, { rough: 0.3 }), 0.24, 0.05, 0.19, { s: [1, 0.8, 0.6] }));
  if (cosy) { const k = knit(0.36, 0.3); k.scale.set(1.02, 1, 0.84); k.position.y = -0.01; g.add(k); }
  return g;
}
/** Knitting: a striped tube with a bobble. */
export function knit(r = 0.36, h = 0.4, cols = [0xff6b8a, 0xfff3df, 0x6fd6c2]) {
  const g = G(), n = 6;
  for (let i = 0; i < n; i++) g.add(mesh(new THREE.TorusGeometry(r, h / n * 0.62, 8, 44), clay(cols[i % cols.length], { rough: 1, bump: 1, scale: 34 }), 0, (i + 0.5) * h / n, 0, { rx: Math.PI / 2 }));
  return g;
}
export const form9 = (ok = false) => G(mesh(box(0.5, 0.68, 0.02, 0.008), clay(0xfff8e8, { bump: 0.1 }), 0, 0.34, 0), ...[0, 1, 2, 3, 4].map((i) => mesh(box(0.34 - (i % 2) * 0.1, 0.022, 0.008, 0.003), clay(0x6b6480), -0.02, 0.58 - i * 0.07, 0.013)), ...[0, 1, 2].map((i) => mesh(box(0.06, 0.06, 0.008, 0.003), clay(0x9a90b8), -0.15, 0.2 - i * 0.07 + 0.02, 0.013)), ...(ok ? [mesh(box(0.34, 0.11, 0.01, 0.01), clay(0xd8324a), 0.04, 0.16, 0.018, { rz: 0.16 })] : []));
export const goo = () => { const s = woodenSpoon(); s.add(mesh(ball(0.12, 20, 14), clay(0xe8dcc0, { rough: 0.3, bump: 0.8, scale: 14 }), 0, 0.93, 0.07, { s: [0.9, 1.1, 0.7] })); return s; };
export const coin = () => G(mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.06, 40), sugar(0xffc93c, { metal: 0.7, rough: 0.22 }), 0, 0.28, 0, { rx: Math.PI / 2 }), mesh(new THREE.TorusGeometry(0.2, 0.02, 8, 32), sugar(0xe0a020, { metal: 0.7 }), 0, 0.28, 0.03));
export const stick = (c) => mesh(pill(0.08, 0.5), clay(c, { rough: 1, bump: 0.3, scale: 20 }), 0, 0.3, 0);
export const candle = () => G(mesh(pole(0.13, 0.42, 0.12), sugar(0xffe2a0, { glow: 0.8 })), mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.06, 30), sugar(0xe7ae3c, { metal: 0.6 }), 0, 0, 0), mesh(ball(0.07), lit(0xffd27a, 2.4), 0, 0.53, 0, { s: [0.8, 1.7, 0.8], cast: false }));
export const wax = () => { const m = jelly(0xffb22e, { rough: 0.2, glow: 0.55 }); return G(mesh(ball(0.26), m, 0, 0.2, 0, { s: [1.1, 0.8, 1] }), mesh(ball(0.17), m, 0.16, 0.32, 0.05), mesh(ball(0.13), m, -0.18, 0.3, 0.08)); };
/** An envelope with a stamp. */
export const letter = (c, stamp) => { const m = clay(c, { rough: 0.9, bump: 0.15, scale: 14 }), d = clay(new THREE.Color(c).multiplyScalar(0.72).getHex(), { rough: 0.9, bump: 0 }); return G(mesh(box(0.72, 0.48, 0.035, 0.012), m, 0, 0.24, 0), mesh(rope([[-0.35, 0.47, 0.02], [-0.02, 0.2, 0.024], [0.02, 0.2, 0.024], [0.35, 0.47, 0.02]], 0.01), d), mesh(ball(0.06), clay(stamp, { rough: 0.35 }), 0, 0.2, 0.025, { s: [1, 1, 0.3] })); };
/** Number 66. Or 99. */
export const ticket = () => { const g = sign(0.5, 0.5, [{ text: '66', size: 0.36, color: '#d8324a' }], { bg: '#fff8e8', frame: 0xffe3ea, thick: 0.02 }); g.add(mesh(box(0.3, 0.016, 0.006, 0.002), clay(0xd8324a), 0, -0.19, 0.02)); return G(at(g, 0, 0.3, 0)); };
export { makeKey };

// ---------- bigger things ----------

/** A striped pole of boiled sugar. */
export function candyPole(h, r = 0.07, a = 0xffffff, b = 0xff6b8a) {
  const g = G(mesh(pole(r, h), sugar(a, { rough: 0.25 })));
  const n = 42, pts = []; for (let i = 0; i <= n; i++) { const k = (i / n) * h / (r * 9) * Math.PI * 2; pts.push([Math.cos(k) * r * 0.86, (i / n) * h, Math.sin(k) * r * 0.86]); }
  g.add(mesh(rope(pts, r * 0.36, Math.round(40 + h * 40)), sugar(b, { rough: 0.25 }), 0, 0, 0, { cast: false }));
  return g;
}
/** A wafer plank. */
export const plank = (w, h, d, c = 0xe3aa66) => mesh(box(w, h, d, 0.035), crumb(c, { scale: 6, bump: 0.35 }));
export function crate(w = 0.9, h = 0.7, d = 0.7, c = 0xd99a5a) {
  const g = G(mesh(box(w * 0.94, h * 0.96, d * 0.94, 0.03), crumb(0xa9703c), 0, h / 2, 0));
  for (let i = 0; i < 3; i++) { g.add(mesh(box(w, h / 3 - 0.03, 0.05, 0.02), crumb(c), 0, h / 6 + (i * h) / 3, d / 2 - 0.02), mesh(box(0.05, h / 3 - 0.03, d, 0.02), crumb(c), w / 2 - 0.02, h / 6 + (i * h) / 3, 0), mesh(box(0.05, h / 3 - 0.03, d, 0.02), crumb(c), -w / 2 + 0.02, h / 6 + (i * h) / 3, 0)); }
  for (const s of [-1, 1]) g.add(mesh(box(0.1, h, 0.07, 0.02), crumb(0xc07f42), s * (w / 2 - 0.05), h / 2, d / 2));
  return g;
}
/** A lamp with a shade like a jelly mould. */
export function lamp(h = 2.4, on = true) {
  const g = G(candyPole(h, 0.06, 0xfff3df, 0xc46a3a), mesh(cream(0.14, 0.1), clay(0x8a4a2a), 0, 0, 0));
  g.add(mesh(rope([[0, h, 0], [0.06, h + 0.2, 0], [0.3, h + 0.24, 0], [0.42, h + 0.05, 0]], 0.04), sugar(0x7a3d22)));
  g.add(mesh(flan(0.2, 0.12, 0.2, { flutes: 8 }), sugar(0xff9f5a, { side: THREE.DoubleSide }), 0.42, h - 0.12, 0), mesh(ball(0.1), lit(on ? 0xffe2a0 : 0x8a7a70, on ? 2.4 : 0.1), 0.42, h - 0.13, 0, { cast: false }));
  return g;
}

/** A house: a turned-out pudding with glaze, cream, a berry, a door, and windows. */
export function house({ r = 1, h = 2, c = 0xff9fb0, top = 0x8a4526, seed = 1, door = true, windows = 2, berry = 0xe0213f, lights = false, flutes = 12, detail = true } = {}) {
  const g = G(), R = rand(seed + 3), r1 = r * 0.78;
  g.add(mesh(flan(r, r1, h, { flutes, depth: 0.04 }), jelly(c, { to: new THREE.Color(c).multiplyScalar(0.78).getHex(), y0: 0, y1: h * 0.5, glow: 0.22 })));
  g.add(mesh(glaze(r1 * 0.98, { thick: r * 0.1, drip: h * 0.34, seed, slope: (r - r1) / h }), sugar(top, { wob: 1 }), 0, h - r * 0.05, 0));
  g.add(mesh(cream(r1 * 0.5, r * 0.62), clay(0xfffaf0, { rough: 0.6, wob: 1 }), 0, h + r * 0.03, 0), mesh(ball(r * 0.13), sugar(berry), 0, h + r * 0.62, 0));
  if (detail) g.add(sprinkles(16, (i) => { const a = i * 2.4 + seed, q = r1 * (0.5 + R() * 0.42); return { p: [Math.sin(a) * q, h + r * 0.045, Math.cos(a) * q], r: [Math.PI / 2, 0, R() * 6] }; }, r * 0.07));
  const wall = (y) => r + (r1 - r) * Math.pow(Math.min(1, y / (h * 0.9)), 0.85);
  if (door) {
    const w = r * 0.42, dh = r * 0.78, q = wall(dh / 2) * 1.0, d = G(); d.position.set(0, 0, q - 0.02);
    d.add(mesh(box(w + 0.16, dh + 0.1, 0.14, 0.07), crumb(0xf3dcae), 0, dh / 2, 0), mesh(new THREE.CylinderGeometry(w / 2 + 0.08, w / 2 + 0.08, 0.14, 30, 1, false), crumb(0xf3dcae), 0, dh, 0, { rx: Math.PI / 2 }), mesh(box(w, dh, 0.1, 0.05), sugar(0x7a3d22, { rough: 0.4 }), 0, dh / 2, 0.06), mesh(new THREE.CylinderGeometry(w / 2, w / 2, 0.1, 30), sugar(0x7a3d22, { rough: 0.4 }), 0, dh, 0.06, { rx: Math.PI / 2 }), mesh(ball(0.035), sugar(0xffcf52, { metal: 0.5 }), w * 0.3, dh * 0.5, 0.13));
    g.add(d); g.userData.door = d;
  }
  for (let i = 0; i < windows; i++) {
    const a = windows === 1 ? 0 : (i / (windows - 1) - 0.5) * 1.5, y = h * (0.5 + (i % 2) * 0.06), q = wall(y), w = G(); w.position.set(Math.sin(a) * q, y, Math.cos(a) * q); w.rotation.y = a; w.scale.setScalar(r);
    w.add(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 28), crumb(0xf3dcae), 0, 0, 0, { rx: Math.PI / 2 }), mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.1, 26), lights ? lit(0xffd98a, 1.1) : sugar(0xfff0b8, { rough: 0.1 }), 0, 0, 0, { rx: Math.PI / 2, cast: false }), mesh(box(0.25, 0.025, 0.12, 0.01), crumb(0xf3dcae)), mesh(box(0.025, 0.25, 0.12, 0.01), crumb(0xf3dcae)));
    g.add(w);
  }
  return g;
}

/** A tree of candy floss. */
export function flossTree(s = 1, c = 0xffb3cf, seed = 1) {
  const g = G(candyPole(0.9, 0.07, 0xfff3df, 0xd98a4a)), R = rand(seed), m = clay(c, { rough: 1, bump: 1.1, scale: 5, glow: 0.45, mottle: 0.2 });
  g.add(mesh(ball(0.55, 24, 18), m, 0, 1.25, 0, { s: [1, 0.95, 1] })); for (let i = 0; i < 6; i++) { const a = i * 1.05 + R(); g.add(mesh(ball(0.3 + R() * 0.12, 18, 14), m, Math.cos(a) * 0.4, 1.1 + R() * 0.45, Math.sin(a) * 0.36)); }
  g.scale.setScalar(s); return g;
}
export const gumdrop = (r, c) => mesh(turned((v) => [r * Math.cos(v * 1.45) * (v > 0.99 ? 0 : 1), r * 1.1 * Math.sin(v * 1.57)], 12, 28), sugar(c, { bump: 0.7, scale: 30, rough: 0.5 }));

/** A pebble beach or icing sugar: many small balls. */
export const crumbs = (n, x0, x1, z0, z1, { c = 0xd99a5a, s = 0.05, y = 0, seed = 2 } = {}) => { const R = rand(seed); return many(new THREE.DodecahedronGeometry(1, 0), crumb(c), n, () => ({ p: [x0 + R() * (x1 - x0), y, z0 + R() * (z1 - z0)], r: [R() * 6, R() * 6, 0], s: s * (0.5 + R()) })); };

/** Bunting between two points. */
export function bunting(a, b, n = 12, sag = 0.5) {
  const p = (k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * sag, a[2] + (b[2] - a[2]) * k], g = G(mesh(rope([p(0), p(0.25), p(0.5), p(0.75), p(1)], 0.012), clay(0xfff3df)));
  const tri = new THREE.Shape([new THREE.Vector2(-0.12, 0), new THREE.Vector2(0.12, 0), new THREE.Vector2(0, -0.28)]), geo = new THREE.ShapeGeometry(tri), ry = Math.atan2(-(b[2] - a[2]), b[0] - a[0]);
  g.add(many(geo, clay(0xffffff, { side: THREE.DoubleSide, rough: 0.9 }), n, (i) => ({ p: p((i + 0.5) / n), r: [0, ry, 0], c: SWEETS[i % SWEETS.length] }), { cast: true })); return g;
}
/** A sign that is written again when the language changes: room.relabel() finds them by userData.redraw. */
export const words = (w, h, keys, o) => sign(w, h, () => keys.map((k) => (typeof k === 'string' ? t(k) : { ...k, text: t(k.key) })), o);
export const relabel = (s) => s.room.group.traverse((o) => o.userData.redraw?.());
export { contact };
