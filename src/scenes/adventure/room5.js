import { THREE, U, clay, sugar, jelly, crumb, lit, mesh, box, ball, pole, rope, glaze, turned, sea, contact, many, rand } from './look.js';
import { G, at, words, relabel, candyPole, plank, crate, house, flossTree, bunting, parcel, postPen, letter } from './props.js';
import { Face, Puppet, makeMayor, makeGull, makeGranny, makeGrum, makeClawdia, makeDigby, makeStan, makeWobbles } from './puppet.js';
import { doing, runBlock } from './script.js';
import { contest } from './contest.js';
import { lighthouse } from './room1.js';
import { puzzles } from './skip.js';
import { t } from '../../core/i18n.js';

// Chapter 5: the sandbank in front of the island (all of it, awake), and the first day back at school.

/** Somebody who is an island. R: how wide, H: how high, skin: grass or rock, sand: the lower part. */
function makeIsland({ R = 8, H = 12.5, skin = 0x6fa06a, sand = 0xf0c98a, brow = 0x2f4a35, eye = 0.19, gap = 0.31, hands = true, nose = true, mw = 0.86, seed = 1 } = {}) {
  const b = G(), m = jelly(skin, { to: sand, y0: H * 0.12, y1: H * 0.24, rough: 0.9, bump: 0.45, scale: 9 / R, mottle: 0.3, glow: 0.2, wob: 0 });
  const wide = (y) => R * (1 - 0.1 * y / H) * Math.pow(Math.max(0, 1 - Math.pow(Math.max(0, y / H), 3.6)), 0.5);
  b.add(mesh(turned((v, a) => { const y = H * Math.sin(v * Math.PI / 2); return [wide(y) * (1 + 0.012 * Math.sin(a * 5 + seed) + 0.01 * Math.sin(a * 9 + y)), y]; }, 50, 110), m));
  const ey = H * 0.69, fz = wide(ey) * 0.9, my = -H * 0.29, face = new Face({ fine: true, r: R * eye, gap: R * gap, skin, brow, mw: R * mw, my, curve: R * 0.94, mz: wide(ey + my) * 1.02 - fz, cheeks: 0xe89a7a, out: 0.6 });
  face.g.position.set(0, ey, fz); b.add(face.g);
  if (nose) { const n = jelly(skin, { rough: 0.85, bump: 0.3, scale: 8 / R, mottle: 0.2, glow: 0.25, wob: 0 }), g = at(G(mesh(ball(R * 0.15), n, 0, 0, 0, { s: [1.15, 0.9, 0.9] }), ...[-1, 1].map((k) => mesh(ball(R * 0.035), clay(0x1f2f22, { rough: 1 }), k * R * 0.06, -R * 0.035, R * 0.115, { s: [1, 0.8, 0.5], cast: false }))), 0, ey - R * 0.19, wide(ey) + R * 0.02); b.add(g); }
  const hs = [], hm = jelly(skin, { rough: 0.9, bump: 0.4, scale: 9 / R, mottle: 0.25, glow: 0.25, wob: 0 }); if (hands) for (const k of [-1, 1]) { const g = G(mesh(ball(R * 0.14), hm, 0, 0, 0, { s: [1, 0.72, 1.1] })); for (let i = 0; i < 4; i++) g.add(mesh(ball(R * 0.055), hm, (i - 1.5) * R * 0.072, -R * 0.02, R * 0.15, { s: [0.8, 0.85, 1.5] })); g.position.set(k * R * 0.98, R * 0.2, R * 0.72); hs.push(g); }
  const p = new Puppet({ body: b, face, top: H * 0.86, hands: hs, front: 0.14, sway: 0.5, wide: 0.01 }); p.wide = wide; p.H = H; p.R = R; return p;
}

/** The town, small, on top of somebody's head. */
function townOn(p, seed = 3) {
  const g = G(), R = rand(seed), k = p.R / 8, cs = [0xff9fb0, 0xffd98a, 0xa9dfc8, 0xc5b3f2, 0xffc09a, 0xf7a6c8];
  for (let i = 0; i < 9; i++) { const a = i * 2.4, d = Math.sqrt(i / 9) * 3.4 * k, x = Math.sin(a) * d * 1.15, z = Math.cos(a) * d * 0.9 + 0.6 * k, r = Math.hypot(x, z); let y = p.H; while (p.wide(y) < r && y > 0) y -= 0.05; g.add(at(house({ r: 0.72 * k, h: (1.5 + R() * 0.9) * k, c: cs[i % 6], seed: i + 2, top: [0x8a4526, 0xc9772e, 0xfff3df][i % 3], detail: false, lights: i % 2 === 0 }), x, y - 0.1 * k, z)); }
  for (const [x, z, c] of [[-4.1, 1.8, 0xffb3cf], [4.3, 1.5, 0xbfe6d2], [3.4, 2.9, 0xffd9a0]]) { const r = Math.hypot(x, z) * k; let y = p.H; while (p.wide(y) < r && y > 0) y -= 0.05; g.add(at(flossTree(1.1 * k, c, 2), x * k, y - 0.1 * k, z * k)); }
  p.body.add(g); return g;
}

function ship() {
  const w = crumb(0xb97a42, { scale: 5 }), g = G(mesh(turned((v, a) => { const k = 1 + 0.25 * Math.pow(Math.max(0, Math.cos(a)), 3); return [(0.5 + 0.42 * Math.sin(v * 1.57)) * k - (v > 0.97 ? 0.08 : 0), v * 0.95]; }, 20, 70), clay(0x2f5fa8, { to: 0xd6473c, y0: 0.18, y1: 0.24, rough: 0.5, side: THREE.DoubleSide }), 0, 0, 0, { s: [1.9, 1, 1] }), mesh(new THREE.CircleGeometry(0.88, 40).rotateX(-Math.PI / 2), w, 0.06, 0.72, 0, { s: [1.95, 1, 1] }), mesh(box(0.9, 0.5, 0.8, 0.08), clay(0xfff3df), -0.85, 0.95, 0), mesh(box(1.05, 0.1, 0.95, 0.04), sugar(0x7a3d22), -0.85, 1.25, 0));
  g.add(at(words(0.95, 0.2, ['sign.ship'], { size: 0.1, thick: 0.02 }), 0.1, 0.62, 0.95)); for (const x of [-0.9, 0.9]) g.add(mesh(box(0.14, 0.5, 1.9, 0.04), crumb(0xe3aa66), x, -0.05, 0)); return g;
}

/** The sail, with room for a name. sail.write(n): the first n letters. */
function makeSail() {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const geo = new THREE.PlaneGeometry(6, 3, 24, 12), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / 6 + 0.5) * Math.PI) * 0.3 + Math.sin(p.getY(i) * 2) * 0.05); geo.computeVertexNormals();
  const g = G(mesh(geo, clay(0xffffff, { map: tex, side: THREE.DoubleSide, rough: 0.95, bump: 0.25, scale: 6 })), mesh(pole(0.06, 6.4), crumb(0xb97a42), 3.2, 1.52, 0, { rz: Math.PI / 2 })); let n = 0;
  const draw = () => {
    const c = cv.getContext('2d'), w = [...t('sign.letsign')]; c.fillStyle = '#fff6e2'; c.fillRect(0, 0, 1024, 512); c.fillStyle = '#e8d5b4'; for (const x of [256, 512, 768]) c.fillRect(x, 0, 3, 512); c.fillStyle = '#c9a98a'; c.fillRect(90, 400, 844, 5); c.font = '600 54px Fredoka, sans-serif'; c.textAlign = 'center'; c.fillText('X', 62, 418);
    c.fillStyle = '#23407a'; w.slice(0, n).forEach((l, i) => { const s = 150 + ((i * 37) % 60); c.save(); c.translate(130 + (i + 0.3) * (800 / w.length), 300 + ((i * 53) % 90) - 30); c.rotate(Math.sin(i * 2.3) * 0.22); if (i === 4) c.scale(-1, 1); c.font = `700 ${s}px Fredoka, sans-serif`; c.fillText(l, 0, 60); c.restore(); }); tex.needsUpdate = true;
  };
  g.write = (k) => { n = k; draw(); }; g.userData.redraw = draw; g.length = () => [...t('sign.letsign')].length; draw(); return g;
}

const HATS = {
  pot: () => G(mesh(turned((v) => (v < 0.15 ? [v / 0.15 * 0.34, 0.34] : [0.34, 0.34 - (v - 0.15) * 0.42]), 10, 36), clay(0xaab2c4, { metal: 0.6, rough: 0.3, side: THREE.DoubleSide })), mesh(pole(0.03, 0.5), clay(0x3a3448), 0.34, 0.1, 0, { rz: -1.4 })),
  pants: () => { const w = clay(0xfff8ee, { rough: 1, bump: 0.5, scale: 12 }), d = clay(0xe0213f, { rough: 1 }), g = G(mesh(turned((v) => [0.36 * Math.cos(v * 1.3) + 0.05, v * 0.42], 12, 36), w), mesh(new THREE.TorusGeometry(0.41, 0.045, 10, 40), d, 0, 0.01, 0, { rx: Math.PI / 2 })); for (const k of [-1, 1]) { g.add(mesh(turned((v) => [0.17 - v * 0.02, v * 0.3], 8, 26), clay(0xfff8ee, { rough: 1, bump: 0.5, scale: 12, side: THREE.DoubleSide }), k * 0.24, 0.24, 0, { rz: -k * 0.7 })); } for (let i = 0; i < 9; i++) { const a = -1.1 + (i % 5) * 0.55; g.add(mesh(ball(0.035), d, Math.sin(a) * 0.4, 0.13 + (i > 4 ? 0.12 : 0), Math.cos(a) * 0.37, { cast: false })); } return g; },
  cap: () => { const w = clay(0x8f8bf0, { rough: 1, bump: 1, scale: 26 }), c = clay(0xfff3df, { rough: 1, bump: 1, scale: 30 }); return G(mesh(turned((v) => [0.34 * Math.cos(v * 1.5), v * 0.5], 12, 30), w), mesh(new THREE.TorusGeometry(0.34, 0.08, 10, 30), c, 0, 0, 0, { rx: 1.57 }), mesh(rope([[0, 0.45, 0], [0.24, 0.58, 0], [0.5, 0.3, 0], [0.54, 0.05, 0]], 0.07), w), mesh(ball(0.11), c, 0.54, -0.04, 0)); },
  wob: () => { const g = makeWobbles().group; g.scale.setScalar(0.85); return g; },
};
const FOLK = [['grum', makeGrum, -6.3, -0.9, 0.5], ['granny', makeGranny, 4.3, -0.5, -0.5], ['stan', makeStan, 5.65, -1.0, 0], ['claw', makeClawdia, 7.1, -0.4, -0.5], ['digby', makeDigby, 3.5, -1.9, -0.4]];
const STAGE = [0.55, 0.45, -1.5];

/** Five thin lines in the mayor's sugar. */
const cracks = (c) => G(...[0.3, 1.5, 2.6, 3.9, 5.2].map((a, i) => mesh(rope([[0.03, 1.585, 0], [Math.sin(a) * 0.2, 1.583, Math.cos(a) * 0.2], [Math.sin(a + 0.25) * 0.36, 1.56, Math.cos(a + 0.25) * 0.36], [Math.sin(a + 0.1) * 0.47, 1.49, Math.cos(a + 0.1) * 0.47]], 0.013 + (i % 2) * 0.004, 14), sugar(c, { mottle: 0 }), 0, 0, 0, { cast: false })));

function buildBeach(s, group) {
  const P = {}, R = rand(21), add = (...o) => { group.add(...o); return o[0]; }, laughed = !!s.flag('laughed');
  const sg = new THREE.PlaneGeometry(40, 12, 130, 50).rotateX(-Math.PI / 2), p = sg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, -Math.max(0, -z - 2.3 - Math.sin(x * 0.7) * 0.25) * 0.42 - Math.max(0, Math.abs(x) - 9.5) * 0.25 + (z > 1.9 ? Math.sin(x * 1.1) * 0.04 - (z - 1.9) * 0.06 : 0)); } sg.computeVertexNormals();
  add(mesh(sg, crumb(0xf3dcae, { scale: 5, bump: 0.22 }), 0, 0, 0, { cast: false })); add(many(new THREE.DodecahedronGeometry(1, 0), clay(0xffffff, { rough: 0.6 }), 90, (i) => ({ p: [(R() - 0.5) * 19, 0.01, 2.6 - R() * 4.8], r: [R() * 6, R() * 6, 0], s: 0.02 + R() * 0.05, c: [0xff9fb0, 0xfff3df, 0x9fd6c8, 0xd99a5a][i % 4] })));
  add(sea({ deep: 0x2f8fb0, pale: 0x8fdcd8, sky: 0xcdeaf5, sun: 0xfff0c0, sx: -9 }, { y: -0.35, near: 3, foam: [[0, -16, 8.6]] }));
  P.light = lighthouse(); P.light.cap.visible = false; add(at(P.light, 15.5, 0.5, -27, 0, 1.5));
  P.flan = makeIsland(); P.flan.group.position.set(0.2, -1.4, -16); P.flan.group.scale.setScalar(0.88); add(P.flan.group); P.flan.mood(laughed ? 'happy' : 'grump'); P.town = townOn(P.flan);
  P.toes = [-1, 1].flatMap((k) => [0, 1, 2, 3, 4].map((i) => { const r = 0.52 - i * 0.065, o = add(mesh(ball(r, 24, 18), jelly(0x6fa06a, { to: 0xf0c98a, y0: -0.25, y1: 0.0, rough: 0.9, bump: 0.3, scale: 3, mottle: 0.25, wob: 0 }), 0.2 + k * (1.5 + i * 0.88), -0.25, -6.0 - i * 0.12, { s: [0.85, 1.1, 0.9] })); return o; }));
  // the stage
  add(at(G(at(crate(1.1, 0.42, 1.0), -0.95, 0, 0), at(crate(1.1, 0.42, 1.0, 0xe3aa66), 0.95, 0, 0), ...[-0.42, 0, 0.42].map((z) => at(plank(3.3, 0.08, 0.38), 0, 0.42, z)), at(candyPole(2.5, 0.07), -1.6, 0, -0.45), at(candyPole(2.5, 0.07), 1.6, 0, -0.45), at(words(1.7, 0.34, ['sign.stage'], { size: 0.16, thick: 0.04 }), 0, 0.2, 0.58)), STAGE[0], 0, STAGE[2])); add(bunting([STAGE[0] - 1.6, 2.45, STAGE[2] - 0.45], [STAGE[0] + 1.6, 2.45, STAGE[2] - 0.45], 11, 0.35)); add(contact([2, 0.8], STAGE[0], STAGE[2] + 0.1));
  add(at(crate(0.75, 0.5, 0.55), 2.75, 0, -0.6, -0.3)); { const c = at(HATS.pants(), 2.7, 0.44, -0.55, 0.3, 0.85), d = at(HATS.pot(), 3.0, 0.4, -0.7, 0, 0.7); d.rotation.z = 0.7; add(c, d); } add(contact(0.5, 2.75, -0.55));
  // everybody
  P.home = {}; P.folk = {};
  for (const [id, make, x, z, d] of FOLK) { const q = make(); add(q.group); P.folk[id] = q; P.home[id] = [x, 0, z, d]; }
  P.mayor = P.folk.mayor = makeMayor(); add(P.mayor.group); P.mayor.key.visible = false; const whole = !!s.flag('mayor.whole'); P.home.mayor = [-3.1, 0, -0.9, 0.3]; P.crack = cracks(0x5a2408); P.glue = cracks(0xffb84a); P.mayor.body.add(P.crack, P.glue); P.crack.visible = !whole; P.glue.visible = whole; P.mayor.group.visible = whole;
  P.gull = makeGull(); if (s.flag('swapped')) P.gull.socks[0].visible = P.gull.socks[1].visible = false; add(P.gull.group); P.home.gull = [STAGE[0] + 1.6, 2.55, STAGE[2] - 0.45, -0.4];
  if (laughed) for (const q of Object.values(P.folk)) q.mood('happy');
  add(at(G(mesh(box(1.1, 0.1, 0.6, 0.04), crumb(0xc98a4e), 0, 0.05, 0)), 4.3, 0, -0.5)); { const tb = at(mesh(box(0.85, 0.7, 0.6, 0.22), sugar(0xfff6e6, { rough: 0.14, glow: 0.4 })), 2.75, 0.3, -2.2, 0.3); tb.rotation.z = 0.12; add(tb); }
  // the boat with shoes
  P.boat = at(G(mesh(new THREE.SphereGeometry(1, 40, 16, 0, 7, 0, Math.PI / 2), clay(0xe86a7c, { rough: 0.45, bump: 0.15 }), 0, 0.12, 0, { s: [1.3, 1.0, 0.8] }), mesh(new THREE.TorusGeometry(1, 0.05, 10, 50), crumb(0xfff3df), 0, 0.13, 0, { rx: Math.PI / 2, s: [1.3, 0.8, 1] }), mesh(rope([[-1.3, 0.2, 0], [-0.9, 0.86, 0], [0, 1.15, 0], [0.9, 0.86, 0], [1.3, 0.2, 0]], 0.045), crumb(0xb97a42))), -3.1, 0, -0.9); P.shoes = [-0.2, 0.2].map((x) => mesh(ball(0.1, 16, 12), sugar(0x2b2340), x, 0.06, 0.86, { s: [1, 0.7, 1.5] })); P.boat.add(...P.shoes); add(P.boat); if (whole) { P.boat.position.set(-4.55, 0.62, -2.1); P.boat.rotation.set(-0.2, 0.3, 1.9); P.shoes.forEach((o) => { o.visible = false; }); }
  // the ship
  P.ship = at(ship(), -8.0, 0.2, -2.1, 0.25); add(P.ship); add(contact([1.9, 1], -8, -2)); P.mast = G(at(candyPole(4.6, 0.085, 0xfff3df, 0xd98a4a), 0, 0, 0), mesh(ball(0.13), sugar(0xffcf52, { metal: 0.5 }), 0, 4.65, 0)); P.nib = at(postPen(), 0, -0.55, 0, 0, 1.3); P.nib.visible = false; P.mast.add(P.nib); P.mast.position.set(-7.85, 0.95, -2.1); add(P.mast); P.nib.visible = !!s.flag('signed');
  P.sail = makeSail(); P.sail.scale.setScalar(0.34); P.sail.position.set(-7.75, 4.1, -2.0); add(P.sail); if (s.flag('signed')) P.sail.write(99);
  P.on = { who: null, wears: null }; P.hats = {};
  P.open = at(G(at(parcel(), 0, 0, 0)), 0.55, 0.47, -0.7, 0, 1.0); P.open.visible = false; add(P.open);
  P.place = () => { for (const [id, h] of Object.entries(P.home)) { const q = P.folk[id] || P.gull; if (id === P.on.who || (id === 'gull' && P.on.who && P.on.wears === 'gull')) continue; q.group.position.set(h[0], h[1], h[2]); q.group.rotation.set(0, q.yaw, 0); q.turn(h[3]); } };
  P.place(); return P;
}

export const beach = {
  pre: 'beach', breath: 0.4,
  camera: { viewW: 16.4, viewH: 9.2, lookY: 2.85, pitch: 0.1, fov: 34, range: [-2.4, 2.2], contestNear: 1 },
  light: { sky: { top: 0x5fa8e0, mid: 0xa9dcf2, low: 0xffeccc, sun: 0xfff2c8, at: [-0.5, 0.3], cloud: 0xffffff, clouds: 0.75, size: 1.2 }, sun: [0xfff0cc, 2.7, [-0.55, 0.95, 0.85]], hemi: [0xe0f0ff, 0xd9b890, 1.0], env: 0.5, fog: [0xcfe8ef, 34, 120], lens: { y: 0.5, band: 0.5, blur: 0.25, dark: 0.22, glow: 0.45 } },
  entries: { start: { x: -1.4, z: 0.9, face: 1 } },
  walk: [[-7.6, 0.1, 7.4, 1.6]],
  build: buildBeach, relabel,
  actors: (s, P) => ({ ...Object.fromEntries(Object.entries(P.folk).map(([id, puppet]) => [id, { puppet }])), gull: { puppet: P.gull, name: 'who.mine' }, flan: { puppet: P.flan, wide: true, head: (v) => v.set(0.2, 8.3, -9) }, mum: { head: (v) => v.set(0.55, 2.3, -0.7) }, crowd: { head: (v) => v.set(1, 3.4, 0), voice: 'crowd' } }),
  hotspots: [
    { id: 'ship', box: [-8.0, 0.8, -1.9, 3.4, 1.7, 1.2], verb: 'look', walk: [-7.2, 0.3], face: -1, priority: 1 },
    { id: 'grum', kind: 'person', box: [-6.3, 0.95, -0.9, 1.5, 1.9, 1], walk: [-5.0, 0.35], face: -1, priority: 2 },
    { id: 'boat', kind: 'person', when: (s) => !s.flag('mayor.whole'), box: [-3.1, 0.6, -0.8, 2.6, 1.2, 1.3], walk: [-1.6, 0.25], face: -1, priority: 2 },
    { id: 'mayor', kind: 'person', when: (s) => s.flag('mayor.whole'), box: [-3.1, 0.95, -0.9, 1.1, 1.8, 0.9], walk: [-2.0, 0.3], face: -1, priority: 2 },
    { id: 'stage', box: [0.55, 0.9, -1.3, 3.2, 1.8, 1], walk: [0.5, 0.35], face: 0, verb: 'use' },
    { id: 'gull', kind: 'person', box: [2.15, 3.05, -1.95, 0.7, 1.0, 0.7], walk: [1.9, 0.3], face: 0.3, priority: 2 },
    { id: 'chest', box: [2.8, 0.4, -0.55, 0.9, 0.8, 0.6], verb: 'look', walk: [2.3, 0.35], face: 1, priority: 1 },
    { id: 'digby', kind: 'person', box: [3.5, 0.75, -1.9, 0.9, 1.5, 0.8], walk: [3.2, 0.3], face: 0.2, priority: 1 },
    { id: 'granny', kind: 'person', box: [4.3, 0.95, -0.4, 1, 1.7, 0.9], walk: [3.4, 0.6], face: 1, priority: 2 },
    { id: 'stan', kind: 'person', box: [5.65, 0.6, -0.9, 1.2, 1.2, 0.9], walk: [5.6, 0.4], face: 0, priority: 2 },
    { id: 'claw', kind: 'person', box: [7.1, 0.5, -0.4, 1.4, 1.1, 0.8], walk: [6.2, 0.6], face: 1, priority: 2 },
    { id: 'feet', box: [0.2, -0.05, -5.9, 11, 0.9, 0.8], verb: 'look', walk: [-1.1, 0.2], face: 0 },
    { id: 'town', box: [0.2, 12.6, -14, 9, 3.2, 4], verb: 'look', walk: [-1.1, 0.4], face: 0 },
    { id: 'flan', kind: 'person', box: [0.2, 5.4, -12, 14, 11, 4], walk: [-1.1, 0.3], face: 0, priority: -1 },
  ],
  /** What is chosen so far stands on the stage. */
  stage(s, pick) {
    const P = s.room.props; if (P.on.who === pick.who && P.on.wears === pick.wears) return;
    const was = P.on.who; P.on = { who: pick.who, wears: pick.wears }; P.place(); const q = P.folk[pick.who]; q.group.position.set(...STAGE); q.turn(0); q.mood('calm'); if (was !== pick.who) q.squash(0.75); s.sfx('pop');
    for (const k of Object.keys(HATS)) { if (k === pick.wears) { const h = (P.hats[k] ||= HATS[k]()); h.position.set(0, k === 'wob' ? -0.06 : -0.12, 0); h.rotation.set(0, 0, 0); q.head.add(h); } else P.hats[k]?.removeFromParent(); }
  },
  /** And then it happens. */
  *act(s, pick) {
    this.stage(s, pick); s.shot(STAGE[0], 1.75); const P = s.room.props, q = P.folk[pick.who], g = q.group, hat = pick.wears === 'gull' ? null : P.hats[pick.wears]; yield s.wait(0.5); s.sfx('select');
    if (pick.does === 'bow') { s.tween(g, { rx: 0.85 }, 0.5); yield s.wait(0.6); yield* runBlock(s, `show.${pick.who}.bow`); s.tween(g, { rx: 0 }, 0.35); yield s.wait(0.4); } else if (pick.does === 'dance') { for (let i = 0; i < 6; i++) { q.turn(i % 2 ? 1 : -1); q.hop(0.9); q.pose = 'up'; s.tween(g, { rz: i % 2 ? 0.16 : -0.16 }, 0.2); s.sfx(i % 2 ? 'blip' : 'tick'); yield s.wait(0.32); } q.pose = 'rest'; s.tween(g, { rz: 0 }, 0.2); q.turn(0); yield* runBlock(s, `show.${pick.who}.dance`); } else if (pick.does === 'slip') {
      const first = pick.who === 'mayor'; if (first) { q.turn(0.8); yield* runBlock(s, 'show.mayor.slip'); } s.sfx('boing'); q.mood('shock', false); q.hop(1.5); s.tween(g, { rz: -1.45 }, 0.4); yield s.wait(0.5); s.sfx('thud'); s.quake = 0.4; q.squash(0.7); yield s.wait(0.6); if (!first) yield* runBlock(s, `show.${pick.who}.slip`); if (!(first && pick.wears === 'gull')) s.tween(g, { rz: 0 }, 0.4); yield s.wait(0.4); q.mood('calm');
    } else if (pick.does === 'hush') { q.pose = 'hush'; s.sfx('shh'); yield s.wait(0.6); yield* runBlock(s, `show.${pick.who}.hush`); q.pose = 'rest'; yield s.wait(0.4); } else { q.squash(1.25); q.mood('gasp', false); s.sfx('wind'); yield s.wait(0.6); q.squash(0.6); s.sfx('snort'); if (hat) { s.tween(hat, { y: 1.1, rz: 2 }, 0.25, { ease: 'out' }); } else P.gull.flap = 1; yield s.wait(0.35); if (hat) s.tween(hat, { y: -0.1, rz: 0 }, 0.3, { ease: 'in' }); q.mood('calm'); yield* runBlock(s, `show.${pick.who}.sneeze`); }
    if (pick.wears === 'gull') s.noise('mine'); yield s.wait(0.7); s.shot(null); // (and then: what does the island say?)
  },
  update(s, dt, P) {
    const k = U.time.value; P.toes.forEach((o, i) => { o.rotation.x = Math.sin(k * 1.6 + i * 0.7) * 0.16 + (P.glad ? Math.sin(k * 15 + i) * 0.4 : 0); });
    if (P.on.who && P.on.wears === 'gull') { const q = P.folk[P.on.who]; q.head.getWorldPosition(P.gull.group.position); P.gull.group.position.y -= 0.14; P.gull.group.rotation.z = q.group.rotation.z * 0.6; P.gull.turn(0.2); }
    if (!s.flag('mayor.whole')) P.boat.rotation.z = Math.sin(k * 23) * 0.008 * (1 + Math.sin(k * 0.9));
    if (P.glad) P.town.children.forEach((h, i) => { h.position.y += Math.sin(k * 16 + i * 2) * 0.02; });
  },
};

// ---------- school ----------

/** The class, the teacher, the board, and the moon: looked at from the front, or from the top of the one who came late. */
function classmates(P, add) {
  // two rows, and the teacher (a volcano, with glasses)
  P.kids = [[-9.0, -19, 3.0, 5.4, 0xe8a0b8, 0xfff0d8], [-2.5, -20, 3.3, 6.6, 0x8fc7d8, 0xfff3df], [5.2, -19, 2.7, 4.8, 0xd9c46a, 0xf3dcae], [-6.4, -28, 4.2, 9.8, 0xa594d8, 0xe8dcf8], [0.9, -29, 3.9, 9.3, 0xe89a6a, 0xffe0b8]].map(([x, z, r, h, skin, sand], i) => { const q = makeIsland({ R: r, H: h, skin, sand, hands: i < 3, seed: i + 3, eye: 0.2 + (i % 2) * 0.03, gap: 0.31, brow: 0x3a3048 }); q.group.position.set(x, -5.4, z); add(q.group); q.mood(['happy', 'think', 'sleepy', 'calm', 'happy'][i]); return q; });
  { const k = P.kids; k[0].body.add(at(flossTree(1.5, 0xfff3df, 3), -0.6, 5.2, 0), at(flossTree(1.1, 0xffd9a0, 5), 0.9, 5.0, 0.3)); k[1].body.add(at(lighthouse(), 0.4, 6.3, 0, 0, 0.55)); k[2].body.add(mesh(ball(0.75), clay(0xe0213f, { rough: 1, bump: 1 }), 0, 5.3, 0), mesh(turned((v) => [1.5 - v * 0.9, v * 0.9], 8, 40), clay(0xfff3df, { rough: 1, bump: 1, scale: 3 }), 0, 4.4, 0)); k[3].body.add(mesh(ball(2.4), clay(0xffffff, { rough: 1, bump: 0.4 }), 0, 9.1, 0, { s: [1, 0.36, 1] })); for (let i = 0; i < 5; i++) k[4].body.add(at(candyPole(1.5, 0.1), Math.sin(i * 1.3) * 1.3, 8.8, Math.cos(i * 1.3) * 1.2)); }
  P.teacher = makeIsland({ R: 5.0, H: 11.5, skin: 0x8a5a58, sand: 0x6a4a58, brow: 0x3a2030, hands: false, seed: 9, eye: 0.15, gap: 0.24, mw: 0.66 }); P.teacher.group.position.set(10.6, -6.4, -23); P.teacher.turn(-2.4); P.teacher.mood('stern'); add(P.teacher.group);
  { const b = P.teacher.body, f = P.teacher.face.g; b.add(mesh(turned((v) => [2.3 - v * 0.7, v * 1.7], 10, 50), clay(0x8a5a58, { rough: 0.95, bump: 0.5, scale: 2 }), 0, 10.6, 0), mesh(new THREE.TorusGeometry(1.6, 0.3, 12, 40), lit(0xff8a3c, 1.3), 0, 12.25, 0, { rx: Math.PI / 2 }), mesh(glaze(1.7, { thick: 0.25, drip: 2.2, seed: 4, slope: 0.4 }), lit(0xff7a2c, 1.0), 0, 12.1, 0)); for (const k of [-1, 1]) f.add(mesh(new THREE.TorusGeometry(1.0, 0.09, 10, 40), sugar(0xffcf52, { metal: 0.6 }), k * 1.2, 0, 0.75)); f.add(mesh(pole(0.07, 0.5), sugar(0xffcf52, { metal: 0.6 }), 0.25, 0, 0.8, { rz: Math.PI / 2 })); P.smoke = [0, 1, 2, 3].map((i) => { const o = mesh(ball(1), clay(0xffffff, { rough: 1, bump: 0.5, glow: 0.5 }), 0, 13, 0, { cast: false }); b.add(o); o.userData.k = i / 4; return o; }); }
  add(at(G(words(6.4, 3.2, [{ key: 'school.board1', size: 0.62 }, { key: 'school.board2', size: 0.44 }, { key: 'school.board3', size: 0.44 }], { bg: '#2f5a4a', ink: '#f4fff0', thick: 0.2, px: 90 }), ...[-2.6, 2.6].map((x) => mesh(pole(0.14, 9), crumb(0xb97a42), x, -10.5, -0.15))), -15.6, 3.1, -25, 0.3));
  // the moon, asleep
  P.moon = at(G(mesh(ball(1.9, 44, 30), clay(0xf4f0e2, { rough: 1, bump: 0.5, scale: 1.1, mottle: 0.3, emissive: 0xbfc8dc, ei: 0.45 }), 0, 0, 0, { cast: false })), 5.0, 11.6, -32); P.mface = new Face({ r: 0.36, gap: 0.62, skin: 0xe6e1d0, brow: 0x9a94a8, mw: 1.5, my: -0.75, curve: 1.9, mz: 0.2, cheeks: 0xf0c8b8 }); P.mface.g.position.set(0, 0.1, 1.72); P.moon.add(P.mface.g); P.mface.set('sleep'); add(P.moon);
}

function buildSchool(s, group) {
  const P = {}, add = (...o) => { group.add(...o); return o[0]; }, R = rand(8);
  // the top of a head, seen from behind
  const gr = new THREE.PlaneGeometry(44, 20, 110, 50).rotateX(-Math.PI / 2), p = gr.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 4; p.setZ(i, z); p.setY(i, -Math.pow(Math.max(0, -z - 1.6), 2) * 0.16 - Math.pow(Math.max(0, Math.abs(x) - 7.2), 2) * 0.11 - Math.max(0, z - 2) * 0.12); } gr.computeVertexNormals();
  add(mesh(gr, jelly(0x6fa06a, { rough: 0.95, bump: 0.5, scale: 1.8, mottle: 0.35, glow: 0.15, wob: 0 }), 0, 0, 0, { cast: false })); add(many(new THREE.ConeGeometry(0.035, 0.2, 5).translate(0, 0.08, 0), clay(0x8fc07c, { rough: 1, bump: 0 }), 260, () => ({ p: [(R() - 0.5) * 17, 0, 2.6 - R() * 4.6], r: [(R() - 0.5) * 0.5, R() * 6, (R() - 0.5) * 0.5], s: 0.7 + R() * 0.8 })));
  add(sea({ deep: 0x2f8fb0, pale: 0x8fdcd8, sky: 0xcdeaf5, sun: 0xfff0c0, sx: 9 }, { y: -5.3, near: 6 }));
  classmates(P, add);
  // everybody
  P.folk = {}; for (const [id, make, x, z, d] of [['grum', makeGrum, -6.2, -0.3, 0.6], ['granny', makeGranny, 3.4, -0.7, 0.2], ['mayor', makeMayor, 0.6, -1.0, 0], ['stan', makeStan, 4.8, -0.6, 0], ['claw', makeClawdia, 6.1, -0.3, -0.3], ['digby', makeDigby, 7.4, -0.8, -0.3]]) { const q = make(); q.group.position.set(x, 0, z); q.turn(d); q.mood('happy'); add(q.group); P.folk[id] = q; } P.folk.mayor.key.visible = false; P.folk.mayor.body.add(cracks(0xffb84a));
  add(at(house({ r: 0.8, h: 1.7, c: 0xffd98a, seed: 4 }), -8.7, -0.2, -1.6, 0.3), at(house({ r: 0.7, h: 1.4, c: 0xa9dfc8, seed: 6, top: 0xc9772e }), 8.3, -0.2, -1.7, -0.3), at(flossTree(1, 0xffb3cf, 2), -6.7, 0, -2.2));
  P.gull = makeGull(); if (s.flag('swapped')) P.gull.socks[0].visible = P.gull.socks[1].visible = false; P.gull.group.position.set(-9, 7, 1); P.gull.group.visible = false; add(P.gull.group); P.new = at(parcel(), 0, -0.5, 0.2, 0, 0.8); P.gull.group.add(P.new);
  return P;
}

export const school = {
  pre: 'school', breath: 0.3, bare: true, last: true,
  camera: { viewW: 14.6, viewH: 8.2, lookY: 2.5, pitch: 0.07, fov: 34, range: [-2.5, 2.5] },
  light: { sky: { top: 0x4f9ade, mid: 0xa4d8f4, low: 0xfff0d2, sun: 0xfff2c8, at: [-0.55, 0.42], cloud: 0xffffff, clouds: 0.5, size: 0.9 }, sun: [0xfff0cc, 2.6, [-0.5, 0.95, 0.9]], hemi: [0xe0f0ff, 0xa8b890, 1.0], env: 0.5, fog: [0xcfe8ef, 40, 140], lens: { y: 0.45, band: 0.5, blur: 0.22, dark: 0.22, glow: 0.45 } },
  entries: { start: { x: -2.6, z: 0.8, face: 0 } },
  walk: [[-6, 0, 6, 1.5]],
  build: buildSchool, relabel, hotspots: [],
  actors: (s, P) => ({ ...Object.fromEntries(Object.entries(P.folk).map(([id, puppet]) => [id, { puppet }])), gull: { puppet: P.gull, name: 'who.mine' }, teacher: { puppet: P.teacher, wide: true, head: (v) => v.set(8.6, 7.2, -20) }, flan: { wide: true, head: (v) => v.set(-0.5, 1.0, 2.2) }, crowd: { wide: true, head: (v) => v.set(-2.9, 3.9, -18), voice: 'crowd' } }),
  update(s, dt, P) { for (const q of P.kids) { if (q.calmIn > 0) continue; q.update(dt); } P.mface.update(dt); for (const o of P.smoke) { o.userData.k = (o.userData.k + dt * 0.16) % 1; const k = o.userData.k; o.position.set(Math.sin(k * 5) * 0.4 + k * 1.4, 12.6 + k * 4.5, 0); o.scale.setScalar(Math.sin(k * Math.PI) * 0.9 + 0.01); } },
};

/** The whole class from the front, and a town that comes in late on somebody's head. */
function buildClass(s, group) {
  const P = {}, add = (...o) => { group.add(...o); return o[0]; };
  add(sea({ deep: 0x2f8fb0, pale: 0x8fdcd8, sky: 0xcdeaf5, sun: 0xfff0c0, sx: 9 }, { y: -5.3, near: 6 })); classmates(P, add);
  P.flan = makeIsland({ R: 3.6, H: 6.4 }); P.flan.group.position.set(-25, -4.7, -13); P.flan.turn(1.5); P.flan.mood('worry'); add(P.flan.group); townOn(P.flan);
  return P;
}

export const class5 = {
  pre: 'school', breath: 0.3, bare: true, noPip: true, last: true,
  camera: { viewW: 31, viewH: 16.5, lookY: 1.2, pitch: 0.06, fov: 34, z: -18, range: [0, 0], close: false },
  light: { sky: { top: 0x4f9ade, mid: 0xa4d8f4, low: 0xfff0d2, sun: 0xfff2c8, at: [-0.55, 0.42], cloud: 0xffffff, clouds: 0.5, size: 0.9 }, sun: [0xfff0cc, 2.6, [-0.5, 0.95, 0.9]], hemi: [0xe0f0ff, 0xa8b890, 1.0], env: 0.5, fog: [0xcfe8ef, 40, 140], lens: { y: 0.45, band: 0.5, blur: 0.22, dark: 0.22, glow: 0.45 } },
  entries: { start: { x: 0, z: 0, face: 0 } }, walk: [[0, 0, 0, 0]], hotspots: [],
  build: buildClass, relabel,
  actors: (s, P) => ({ teacher: { puppet: P.teacher, wide: true }, flan: { puppet: P.flan, wide: true }, crowd: { wide: true, head: (v) => v.set(-1.5, 4.6, -26), voice: 'crowd' } }),
  enter(s, P) { s.sfx('splash'); s.tween(P.flan.group, { x: 1.5 }, 2.4, { ease: 'out' }); },
  update(s, dt, P) { school.update(s, dt, P); P.flan.group.position.y = -4.7 + Math.sin(U.time.value * 5) * 0.12 * Math.min(1, Math.abs(P.flan.group.position.x - 1.5)); if (P.flan.group.position.x > 1) P.flan.turn(0); },
};

const P = (s) => s.room.props;
doing({
  *beachfall(s) {
    const p = P(s), l = [...Object.entries(p.folk).filter(([id]) => id !== 'mayor').map(([, q]) => q.group), p.gull.group]; s.pipChar.mood('shock'); for (const g of l) g.position.y += 11;
    yield s.wait(0.3); for (const g of l) { s.tween(g, { y: g === p.gull.group ? p.home.gull[1] : 0 }, 0.45, { ease: 'in' }); yield s.wait(0.28); s.sfx('thud'); } yield s.wait(0.3); for (const q of Object.values(p.folk)) q.squash(0.7); s.quake = 0.5; yield s.wait(0.5);
  },
  *flanlook(s) { const f = P(s).flan; f.mood('sleepy'); yield s.wait(0.6); f.face.look[1] = -0.7; f.mood('calm'); s.loud(0.3); f.mood('calm'); yield s.wait(0.6); },
  *boatup(s) { const p = P(s); s.shot(-2.5, 1.6); s.sfx('creak'); p.shoes.forEach((o) => { o.visible = false; }); p.mayor.group.visible = true; p.mayor.mood('sad'); s.tween(p.boat, { x: -4.55, y: 0.62, z: -2.1, rz: 1.9, ry: 0.3, rx: -0.2 }, 0.9); yield s.wait(1); },
  *mend(s) { const p = P(s); if (s.inBag) { s.inBag.hop(1); } for (let i = 0; i < 5; i++) { s.sfx('squelch'); p.glue.visible = true; p.glue.children.forEach((c, k) => { c.visible = k <= i; }); p.mayor.squash(0.9); yield s.wait(0.32); } p.crack.visible = false; s.sfx('star'); p.mayor.mood('proud'); s.shot(null); yield s.wait(0.4); },
  *show(s) { yield s.walk(-1.9, 0.6); s.pipChar.turn(0); P(s).flan.mood('stone'); yield* runBlock(s, 'contest.flan.start'); yield* contest(s, 'flan'); if (!s.flag('laughed')) P(s).flan.mood('grump'); },
  clearstage(s) { const p = P(s); for (const h of Object.values(p.hats)) h.removeFromParent(); if (p.on.who) { const q = p.folk[p.on.who]; q.pose = 'rest'; } p.on = { who: null, wears: null }; p.gull.group.rotation.z = 0; p.place(); },
  /** 412 years of it. */
  *islandlaugh(s) {
    const p = P(s), f = p.flan; f.mood('laugh'); f.squash(1.2); p.glad = true; s.sfx('roar'); s.quake = 2.4; s.float('beach.ow', new THREE.Vector3(-3, 7, -8)); for (const q of Object.values(p.folk)) { q.mood('laugh'); q.pose = 'up'; }
    for (let i = 0; i < 7; i++) { f.squash(i % 2 ? 0.88 : 1.1); s.quake = 1.6; if (i % 3 === 1) s.sfx('bigGiggle'); if (i === 3) s.sfx('splash'); for (const q of Object.values(p.folk)) { if (q.y < 0.5) q.hop(0.9 + Math.random() * 0.9); }; s.pipChar.hop(1); s.pipChar.mood('laugh'); yield s.wait(0.36); } p.glad = false; for (const q of Object.values(p.folk)) { q.pose = 'rest'; q.mood('glad'); } s.pipChar.mood('happy'); f.mood('glad');
  },
  *bigpen(s) { const p = P(s); s.pipChar.hop(0.8); s.sfx('paper'); yield s.wait(0.4); p.nib.visible = true; s.sfx('pop'); yield s.wait(0.5); s.sfx('creak'); s.tween(p.mast, { y: 2.6, x: -6 }, 0.8); yield s.wait(0.5); yield* runBlock(s, 'beach.sign1'); },
  *signit(s) {
    const p = P(s), [a, b] = p.flan.hands, o = p.sail, n = o.length(); p.flan.mood('lick'); s.shot(0, 1); s.tween(o, { x: -4.6, y: 4.3, z: -6.2, s: 1, ry: 0 }, 1.2); a.userData.at.set(-10.6, 7.6, 9.4); b.userData.at.set(-1.2, 6, 10.2); s.tween(p.mast, { x: -6.5, y: 5.2, z: -5.4, rz: -0.5, s: 1.15 }, 1.2); yield s.wait(1.3);
    for (let i = 1; i <= n; i++) { const x = -7.3 + (i / n) * 4.9; s.tween(p.mast, { x, y: 4.4 + (i % 2) * 0.35, rz: -0.55 + (i % 3) * 0.1 }, 0.2); b.userData.at.set(x + 1.6, 6.1, 10.2); yield s.wait(0.24); o.write(i); s.sfx('paper'); } yield s.wait(0.5); s.sfx('fanfare'); p.flan.mood('proud'); yield s.wait(0.8);
    b.userData.at.set(7.84, 1.6, 5.76); a.userData.at.set(-7.84, 1.6, 5.76); s.tween(p.mast, { x: -7.85, y: 0.95, z: -2.1, rz: 0, s: 1 }, 1); s.tween(o, { x: -7.75, y: 4.1, z: -2.0, s: 0.34 }, 1); yield s.wait(0.9);
  },
  *openit(s) { const p = P(s); s.drop('parcel'); s.shot(0.5, 1.15); yield s.walk(-0.3, 0.3); s.pipChar.turn(1); p.open.visible = true; s.sfx('pop'); yield s.wait(0.5); s.sfx('paper'); s.tween(p.open, { s: 1.15 }, 0.2); yield s.wait(0.25); p.open.clear(); p.open.add(at(lunch(), 0, 0, 0, 0, 1)); s.tween(p.open, { s: 1 }, 0.2); s.sfx('star'); p.flan.mood('calm'); yield s.wait(0.5); },
  *eatit(s) { const p = P(s), b = p.flan.hands[1]; p.flan.mood('happy'); s.shot(0, 1); b.userData.at.set(1.2, 4, 13.2); yield s.wait(0.7); s.tween(p.open, { y: 4.2, z: -7.5 }, 0.9); yield s.wait(0.2); b.userData.at.set(1.2, 5.2, 8); yield s.wait(0.6); p.flan.mood('gasp'); yield s.wait(0.3); p.open.visible = false; s.sfx('pop'); p.flan.squash(0.93); p.flan.mood('glad'); b.userData.at.set(7.84, 1.6, 5.76); yield s.wait(0.9); p.flan.mood('calm'); },
  *standup(s) { const p = P(s); s.shot(0, 1); s.sfx('rumble'); p.flan.mood('glad'); for (const q of [...Object.values(p.folk), s.pipChar]) q.mood('glad'); s.tween(p.flan.group, { y: 1.4 }, 1.8); s.quake = 2; yield s.wait(0.9); s.sfx('splash'); s.quake = 1.6; yield s.wait(1.1); },
  *slipagain(s) { const q = P(s).folk.mayor; s.sfx('boing'); q.mood('shock'); q.hop(1.4); s.tween(q.group, { rz: 1.45 }, 0.4); yield s.wait(0.5); s.sfx('thud'); for (const k of P(s).kids) { k.mood('laugh'); k.hop(0.8); } s.sfx('bigGiggle'); yield s.wait(0.5); q.mood('glad'); s.tween(q.group, { rz: 0 }, 0.5, { delay: 0.8 }); },
  *gullin(s) { const g = P(s).gull; g.group.visible = true; g.flap = 2; s.sfx('flap'); s.tween(g.group, { x: -1.5, y: 0.5, z: 0.6 }, 1.1, { ease: 'out' }); yield s.wait(1.15); g.turn(-1); s.sfx('blorp'); yield s.wait(0.5); },
  *moonlook(s) { s.shot(2.4, 1); s.pipChar.turn(0.4); yield s.wait(2.2); const f = P(s).mface; f.set('sleepy'); yield s.wait(0.9); f.set('sleep'); yield s.wait(0.7); },
});

/** Cheese sandwich, in triangles, and a note. */
function lunch() {
  const g = G(mesh(box(0.95, 0.12, 0.7, 0.05), clay(0xe8c88a, { rough: 0.9 }), 0, 0.06, 0)), tri = (c, h, y) => { const sh = new THREE.Shape([new THREE.Vector2(-0.3, -0.22), new THREE.Vector2(0.3, -0.22), new THREE.Vector2(-0.3, 0.26)]); return mesh(new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.015, bevelSegments: 2 }).rotateX(-Math.PI / 2), c, 0, y, 0); };
  for (const [x, r] of [[-0.2, 0.1], [0.24, 3.0]]) g.add(at(G(tri(crumb(0xf3dcae), 0.07, 0.13), tri(sugar(0xffb83a), 0.035, 0.24), tri(crumb(0xf3dcae), 0.07, 0.31)), x, 0, 0, r));
  const n = at(letter(0xfff8e8, 0xff6b8a), 0.05, 0.36, -0.25, 0, 0.9); n.rotation.x = -0.25; g.add(n); return g;
}

puzzles(
  { id: 'mend', ch: 5, ready: '!mayor.whole', do: [['beach', 'boat', 'wob']] },
  { id: 'laugh', ch: 5, ready: 'mayor.whole !laughed', do: [['beach', 'stage', 'use']], contest: 'flan' },
  { id: 'mast', ch: 5, ready: 'laughed !grum.mast', do: [['beach', 'grum', 'talk', 'mast', 'form']] },
  { id: 'sign', ch: 5, ready: 'grum.mast !signed', do: [['beach', 'ship', 'pen']] },
);
