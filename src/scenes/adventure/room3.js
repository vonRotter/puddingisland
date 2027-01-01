import { THREE, U, clay, sugar, jelly, crumb, lit, mesh, box, ball, pole, pill, rope, turned, contact, many, rand, mist } from './look.js';
import { G, at, words, relabel, crate } from './props.js';
import { makeMayor, makeGull, makeGranny, makeStan, makeSock, Face } from './puppet.js';
import { doing, runBlock, runTalk } from './script.js';
import { contest } from './contest.js';
import { puzzles } from './skip.js';

// Chapter 3: the Straight Face Club under the pudding shop, and the Ear behind the round door.

/** A paper bag with two holes to look out of. w: how wide, h: how tall; the top is at y = 0. */
function paperBag(w = 0.5, h = 0.8, eyes = 0.12) {
  const g = G(), p = clay(0xd2a56c, { rough: 1, bump: 0.35, scale: 7, mottle: 0.25, side: THREE.DoubleSide });
  const bag = turned((v, a) => { const c = Math.cos(a), s = Math.sin(a), q = Math.pow(Math.pow(Math.abs(c), 5) + Math.pow(Math.abs(s), 5), -0.2), k = v < 0.88 ? 1 + 0.03 * Math.sin(a * 9 + v * 9) * (1 - v) : (1 - v) / 0.12; return [w * q * k * (v < 0.02 ? 1.03 : 1), -h + v * h]; }, 22, 60);
  g.add(mesh(bag, p));
  for (const s of [-1, 1]) g.add(mesh(ball(eyes, 18, 12), clay(0x2b1a33, { rough: 0.9, bump: 0 }), s * w * 0.42, -h * 0.5, w * 0.98, { s: [1, 1.1, 0.25], cast: false }), mesh(ball(eyes * 0.62, 16, 12), clay(0xffffff, { rough: 0.2, bump: 0 }), s * w * 0.42, -h * 0.5, w * 1.02, { s: [1, 1, 0.3], cast: false }), mesh(ball(eyes * 0.3, 12, 8), clay(0x2b1a33, { rough: 0.1, bump: 0 }), s * w * 0.42 + 0.01, -h * 0.5, w * 1.07, { s: [1, 1, 0.3], cast: false }));
  return g;
}
const potato = (r, seed = 1) => { const R = rand(seed), g = G(mesh(ball(r, 20, 14), clay(0xd9ae6a, { rough: 0.95, bump: 0.5, scale: 7, mottle: 0.5 }), 0, r * 0.75, 0, { s: [1.1 + R() * 0.3, 0.85, 0.95] })); g.rotation.y = R() * 6; return g; };
function sack(k = 1, seed = 1) { const g = G(mesh(turned((v, a) => [0.46 * (v < 0.75 ? 0.9 + 0.16 * Math.sin(v * 4) : 1 - (v - 0.75) * 1.1) * (1 + 0.04 * Math.sin(a * 7 + seed)), v * 0.72], 18, 50), clay(0xb58a58, { rough: 1, bump: 0.9, scale: 18, side: THREE.DoubleSide }))); const R = rand(seed + 4); for (let i = 0; i < 6; i++) { const a = i * 1.05; g.add(at(potato(0.15 + R() * 0.05, i + seed), Math.cos(a) * 0.18 * (i ? 1 : 0), 0.58 + R() * 0.08, Math.sin(a) * 0.18 * (i ? 1 : 0))); } g.scale.setScalar(k); return g; }

/** Stan's face, in chalk. smile: 0 straight, 1 smiling. */
function chalkFace() {
  const g = G(), m = clay(0xffffff, { rough: 1, bump: 0, emissive: 0xffffff, ei: 0.25 }); g.eyes = G(); g.straight = G(); g.smile = G(); g.add(g.eyes, g.straight, g.smile);
  for (const s of [-1, 1]) g.eyes.add(mesh(new THREE.TorusGeometry(0.075, 0.016, 8, 20), m, s * 0.19, 0.12, 0, { cast: false }), mesh(ball(0.03), m, s * 0.19, 0.12, 0, { cast: false }));
  g.straight.add(mesh(rope([[-0.2, -0.1, 0], [0, -0.1, 0.03], [0.1, -0.1, 0.03]], 0.018), m, 0, 0, 0, { cast: false }));
  g.smile.add(mesh(rope([[-0.2, -0.1, 0], [0, -0.13, 0.04], [0.14, -0.1, 0.03], [0.25, 0.02, -0.03]], 0.018), m, 0, 0, 0, { cast: false }));
  return g;
}

function buildClub(s, group) {
  const P = {}, R = rand(6), add = (...o) => { group.add(...o); return o[0]; };
  // a cellar of dark chocolate bricks
  add(mesh(box(14.4, 0.3, 8, 0.02), crumb(0x6b4230, { scale: 3 }), 0, -0.15, 0, { cast: false }));
  const br = []; for (let y = 0; y < 10; y++) for (let x = 0; x < 15; x++) br.push([-7 + x * 1.0 + (y % 2) * 0.5, 0.25 + y * 0.5]);
  add(mesh(box(15, 5.4, 0.2, 0.01), clay(0x3a2018), 0, 2.6, -3.2, { cast: false }), many(box(0.94, 0.45, 0.22, 0.07), sugar(0xffffff, { rough: 0.45, bump: 0.2, scale: 5, glow: 0.1 }), br.length, (i) => ({ p: [br[i][0], br[i][1], -3.08 + R() * 0.05], c: [0x6e4030, 0x7a4a36, 0x643828, 0x845240][Math.floor(R() * 4)] })));
  for (const x of [-7, 7.1]) add(mesh(box(0.3, 5.4, 7, 0.02), sugar(0x5a3226, { rough: 0.5, bump: 0.3 }), x, 2.6, 0, { cast: false }));
  for (const x of [-4.1, 0, 4.1]) { add(mesh(new THREE.TorusGeometry(2.05, 0.17, 10, 40, Math.PI), crumb(0xd99a5a), x, 2.9, -2.75, { s: [1, 0.72, 1] })); } for (const x of [-6.15, -2.05, 2.05, 6.15]) add(mesh(box(0.34, 2.95, 0.34, 0.08), crumb(0xd99a5a), x, 1.45, -2.75), mesh(box(0.52, 0.18, 0.5, 0.05), crumb(0xe9b878), x, 2.95, -2.75));
  // curtains round the champion, and a rug
  for (const k of [-1, 1]) add(mesh(turned((v, a) => [0.26 * (1 + 0.22 * Math.cos(a * 8)) * (0.72 + 0.6 * Math.abs(v - 0.4)), v * 3.1], 16, 96), clay(0xa8283f, { rough: 1, bump: 0.35, scale: 14 }), 2.05 + 2.05 + k * 1.72, 0, -2.45)); add(mesh(turned((v, a) => [0.28 * (1 + 0.2 * Math.cos(a * 7)), v * 3.9], 10, 84), clay(0xa8283f, { rough: 1, bump: 0.35, scale: 14 }), 6.05 - 0.02, 3.2, -2.45, { rz: Math.PI / 2 }));
  add(at(words(3.0, 0.5, ['sign.club'], { size: 0.27, bg: '#3a1626', ink: '#ffd98a', frame: 0xd9a84a }), 0, 4.15, -2.5));
  add(mesh(new THREE.CylinderGeometry(3.1, 3.1, 0.03, 60), clay(0x7a2438, { rough: 1, bump: 0.7, scale: 9 }), 1.3, 0.012, 0.1, { s: [1, 1, 0.42] }), mesh(new THREE.TorusGeometry(2.8, 0.05, 6, 70), clay(0xffd98a, { rough: 1 }), 1.3, 0.025, 0.1, { rx: Math.PI / 2, s: [1, 0.42, 1] }));
  // the ladder, with daylight
  const la = add(at(G(), -5.75, 0, -1.5)); for (const k of [-0.32, 0.32]) la.add(mesh(pole(0.06, 4.9), crumb(0xe3aa66), k, 0, 0)); for (let i = 0; i < 9; i++) la.add(mesh(pole(0.045, 0.7), crumb(0xf0c48a), -0.35, 0.4 + i * 0.5, 0, { rz: -Math.PI / 2 })); la.rotation.x = -0.14;
  const ray = mesh(new THREE.ConeGeometry(1.5, 5.4, 30, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe9c0, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }), -5.75, 2.7, -1.5, { cast: false, get: false }); add(ray);
  // lost property, sacks, and the cup nobody can find
  const lo = add(at(crate(1.05, 0.55, 0.75, 0xc98a4e), -4.15, 0, -1.55, 0.08)); lo.add(at(words(0.8, 0.2, ['sign.lost'], { size: 0.11, thick: 0.02 }), 0, 0.3, 0.4)); for (const [x, c, r] of [[-0.3, 0x6fd6c2, 0.25], [-0.1, 0xff6b8a, -0.1], [0.15, 0xffd25a, 0.3]]) lo.add(mesh(pole(0.022, 0.75), sugar(0x7a3d22), x, 0.3, -0.1, { rz: -r }), mesh(new THREE.ConeGeometry(0.09, 0.5, 10), clay(c, { rough: 0.9 }), x + r * 0.62, 0.78, -0.1, { rz: -r + Math.PI })); P.sock = makeSock(0xffd25a, 1.5); P.sock.position.set(0.32, 0.5, 0.18); P.sock.rotation.z = -0.6; lo.add(P.sock); add(contact([0.75, 0.5], -4.15, -1.45));
  for (const [x, z, k, q] of [[-6.2, 1.9, 1.1, 2], [-5.1, 2.35, 0.95, 5], [4.5, 2.5, 1, 7], [5.6, 2.15, 1.15, 9], [6.5, 1.4, 1.1, 12]]) { add(at(sack(k, q), x, 0, z)); add(contact(0.6 * k, x, z)); }
  P.cup = add(at(G(mesh(ball(0.2, 20, 14), sugar(0xffc93c, { metal: 0.7, rough: 0.2, bump: 0.3, scale: 8 }), 0, 0.14, 0, { s: [1.25, 0.9, 1] })), 5.55, 0.72, 2.2, 0.5));
  // the champions
  for (let i = 0; i < 5; i++) { const o = add(at(G(mesh(box(0.56, 0.7, 0.07, 0.04), sugar(0xe7ae3c, { metal: 0.5 })), mesh(box(0.44, 0.58, 0.09, 0.02), clay([0xffe0a8, 0xbfe3e0, 0xd9ccf2, 0xbfe3e0, 0xd9ccf2][i])), mesh(ball(0.16), clay(0xa98bd6, { rough: 1, bump: 1, scale: 22 }), i ? 0 : 0.03, -0.1, 0.05, { s: [1, 1, 0.3] }), mesh(ball(i ? 0.07 : 0.05), clay(i ? 0xf4eefc : 0x7a55c7, { rough: 1 }), i ? 0 : -0.17, i ? 0.1 : -0.06, 0.06, { s: [1, 1, 0.3] })), -5.15 + i * 0.68 + 1.05, 2.15 + (i % 2) * 0.22, -2.9)); o.rotation.z = (R() - 0.5) * 0.12; if (!i) o.add(mesh(ball(0.05), clay(0x7a55c7, { rough: 1 }), 0.23, -0.06, 0.06, { s: [1, 1, 0.3] }), mesh(ball(0.06), clay(0x6b1f3d), 0.03, -0.13, 0.1, { s: [1.3, 1, 0.2] })); }
  // the scoreboard with its chalk
  add(at(words(1.75, 1.3, [{ key: 'sign.rules1', size: 0.085 }, { key: 'sign.rules2', size: 0.085 }, { key: 'sign.score1', size: 0.17, color: '#ffd98a' }, { key: 'sign.score2', size: 0.15 }, { key: 'sign.score3', size: 0.12 }], { bg: '#26352f', ink: '#f4f1e6', frame: 0xb97a42 }), 0.05, 2.45, -2.85)); add(mesh(box(1.3, 0.06, 0.16, 0.02), crumb(0xb97a42), 0.05, 1.74, -2.74)); P.chalk = add(mesh(pill(0.035, 0.16), clay(0xffffff, { rough: 1 }), 0.35, 1.81, -2.7, { rz: Math.PI / 2 })); P.chalk.visible = !s.has('chalk') && !s.flag('stan.out');
  // Stan on his stool
  P.stan = makeStan(); P.stan.group.position.set(0.55, 0.42, -0.95); add(P.stan.group); add(mesh(new THREE.CylinderGeometry(0.62, 0.55, 0.14, 40), clay(0xa8283f, { rough: 1, bump: 0.5, scale: 16 }), 0.55, 0.36, -0.95), ...[0, 1, 2].map((i) => mesh(pole(0.06, 0.34), sugar(0xd9a84a, { metal: 0.4 }), 0.55 + Math.cos(i * 2.1 + 0.5) * 0.4, 0, -0.95 + Math.sin(i * 2.1 + 0.5) * 0.4))); add(contact(0.85, 0.55, -0.9));
  P.face = chalkFace(); P.face.position.set(0, 0.6, 0.57); P.stan.body.add(P.face); const out = !!s.flag('stan.out'); P.face.eyes.visible = P.face.smile.visible = out; P.face.straight.visible = false;
  // the champion in her chair
  const ch = add(at(G(mesh(box(1.5, 0.5, 0.95, 0.16), clay(0xd9a84a, { rough: 0.9, bump: 0.5, scale: 12 }), 0, 0.28, 0), mesh(box(1.5, 1.6, 0.34, 0.2), clay(0xd9a84a, { rough: 0.9, bump: 0.5, scale: 12 }), 0, 1.0, -0.42), ...[-1, 1].map((k) => mesh(box(0.28, 0.85, 1.0, 0.13), clay(0xe7bb60, { rough: 0.9, bump: 0.5, scale: 12 }), k * 0.72, 0.5, 0.02))), 3.3, 0, -1.25, -0.16)); add(contact([1.1, 0.8], 3.3, -1.1)); void ch;
  P.granny = makeGranny(); P.granny.group.position.set(3.25, 0.5, -0.98); P.granny.turn(-0.5); add(P.granny.group); P.granny.mood(s.flag('granny.beaten') ? 'happy' : 'stone');
  const tb = add(at(G(mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.06, 30), crumb(0xe3aa66), 0, 0.85, 0), mesh(pole(0.06, 0.84), crumb(0xb97a42))), 4.6, 0, -0.9)); P.candle = G(mesh(pole(0.09, 0.3, 0.1), sugar(0xffe2a0, { glow: 0.8 }), 0, 0, 0), mesh(ball(0.05), lit(0xffd27a, 3), 0, 0.37, 0, { s: [0.8, 1.7, 0.8], cast: false })); P.candle.position.y = 0.88; tb.add(P.candle); P.candle.visible = !s.flag('candle.taken'); add(contact(0.35, 4.6, -0.85));
  P.glow = new THREE.PointLight(0xffb45a, 9, 8, 1.6); P.glow.position.set(4.4, 1.9, 0.2); add(P.glow); const l2 = new THREE.PointLight(0xffc87a, 7, 9, 1.6); l2.position.set(-1.2, 3.0, 0.2); add(l2);
  for (const x of [-2.05, 2.05]) add(mesh(pole(0.07, 0.22), sugar(0xffe2a0, { glow: 0.8 }), x, 3.06, -2.5), mesh(ball(0.05), lit(0xffd27a, 3), x, 3.36, -2.5, { s: [0.8, 1.7, 0.8], cast: false }));
  // two members nobody knows
  const beaten = !!s.flag('granny.beaten');
  P.mayor = makeMayor(); P.mayor.group.position.set(-2.75, 0, -0.75); P.mayor.turn(0.6); P.mayor.key.visible = false; add(P.mayor.group); P.bag1 = at(paperBag(0.5, 0.86, 0.105), 0, 1.72, 0.03); P.mayor.body.add(P.bag1); P.bag1.visible = !beaten; P.mayor.face.g.visible = beaten;
  add(at(crate(0.7, 0.62, 0.6), -1.35, 0, -1.3, 0.15)); add(contact(0.5, -1.35, -1.25)); P.gull = makeGull(); if (s.flag('swapped')) P.gull.socks[0].visible = P.gull.socks[1].visible = false; P.gull.group.position.set(-1.35, 0.63, -1.25); P.gull.turn(0.5); add(P.gull.group); P.bag2 = at(paperBag(0.19, 0.42, 0.05), 0, 0.93, 0.15); P.gull.body.add(P.bag2); P.bag2.visible = !beaten; for (const q of [P.gull.face.g, P.gull.beak]) q.visible = beaten; P.gull.socks[2].visible = P.gull.socks[3].visible = beaten;
  // the round door
  const dr = add(at(G(), 6.0, 1.35, -2.2, -0.35)); dr.add(mesh(new THREE.TorusGeometry(1.22, 0.2, 14, 50), crumb(0xe9b878)), mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.1, 50), jelly(0xff9fa8), 0, 0, -0.1, { rx: Math.PI / 2 })); P.door = G(mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.2, 50), sugar(0x8a4526, { rough: 0.3 }), 1.1, 0, 0, { rx: Math.PI / 2 }), ...[-0.6, 0, 0.6].map((y) => mesh(box(2 * Math.sqrt(1.2 - y * y) * 0.95, 0.12, 0.24, 0.04), sugar(0xd9a84a, { metal: 0.5 }), 1.1, y, 0)), at(words(0.72, 0.5, [{ key: 'sign.ear1', size: 0.24, color: '#e0213f' }, { key: 'sign.ear2', size: 0.1 }], { thick: 0.03 }), 1.1, 0.28, 0.17), mesh(ball(0.09), sugar(0xffcf52, { metal: 0.6 }), 1.95, 0, 0.16)); P.door.position.set(-1.1, 0, 0.04); dr.add(P.door);
  return P;
}

export const club = {
  pre: 'club', breath: 0.6,
  camera: { viewW: 11.2, viewH: 5.8, lookY: 1.8, pitch: 0.15, fov: 30, range: [-1.5, 1.5], faceY: 1.15 },
  light: (s) => ({ back: 0x140a10, sun: [0xffcf94, s.flag('granny.beaten') ? 1.9 : 1.35, [-0.5, 1, 0.85]], hemi: [0xd8c0e8, 0x8a4a3a, s.flag('granny.beaten') ? 0.72 : 0.5], env: 0.3, lens: { y: 0.42, band: 0.28, blur: 0.5, dark: 0.55, glow: 0.7, tint: 0xfff0e0 } }),
  entries: { start: { x: -4.9, z: 0.5, face: 1 }, ear: { x: 5.1, z: 0.3, face: -1 } },
  walk: [[-5.9, 0.0, 5.3, 1.4]],
  build: buildClub, relabel,
  actors: (s, P) => ({ granny: { puppet: P.granny }, stan: { puppet: P.stan }, mayor: { puppet: P.mayor, name: s.flag('granny.beaten') ? 'who.mayor' : 'club.mayor' }, gull: { puppet: P.gull, name: s.flag('granny.beaten') ? 'who.mine' : 'club.gull' } }),
  hotspots: [
    { id: 'ladder', kind: 'exit', box: [-5.75, 2.2, -1.5, 1.0, 4.4, 0.8], walk: [-5.5, 0.0], face: 0 },
    { id: 'box', box: [-4.15, 0.5, -1.45, 1.1, 1.0, 0.8], verb: 'take', walk: [-4.1, 0.0], face: 0 },
    { id: 'portraits', box: [-2.7, 2.3, -2.85, 3.5, 1.0, 0.2], verb: 'look', walk: [-2.0, 0.3], face: 0 },
    { id: 'mayor', kind: 'person', box: [-2.75, 0.95, -0.65, 1.1, 1.8, 0.9], walk: [-3.8, 0.3], face: 1, priority: 2 },
    { id: 'gull', kind: 'person', box: [-1.35, 1.15, -1.2, 0.7, 1.05, 0.7], walk: [-1.5, 0.1], face: 0, priority: 2 },
    { id: 'board', box: [0.05, 2.4, -2.8, 1.9, 1.6, 0.3], verb: (s) => (!s.has('chalk') && !s.flag('stan.out') ? 'take' : 'look'), walk: [-0.5, 0.1], face: 0 },
    { id: 'stan', kind: 'person', box: [0.55, 1.0, -0.85, 1.3, 1.2, 1], walk: [1.75, 0.3], face: -1, priority: 2 },
    { id: 'granny', kind: 'person', box: [3.25, 1.35, -0.9, 1.2, 1.7, 1], walk: [2.1, 0.35], face: 1, priority: 2 },
    { id: 'candle', kind: 'item', when: (s) => !s.flag('candle.taken'), box: [4.6, 1.1, -0.85, 0.5, 0.7, 0.5], walk: [4.6, 0.0], face: 0, priority: 2 },
    { id: 'earDoor', kind: 'exit', box: [6.0, 1.35, -2.0, 2.2, 2.6, 0.6], walk: [5.2, 0.0], face: 0.5 },
    { id: 'cup', box: [5.6, 0.65, 2.15, 1.0, 1.1, 0.8], verb: 'look', walk: [5.0, 1.3], face: 1 },
    { id: 'sacks', box: [-5.6, 0.5, 2.1, 2.0, 1.0, 1], verb: 'look', walk: [-4.6, 1.3], face: -1 },
  ],
  update(s, dt, P) { const t = U.time.value; P.glow.intensity = (P.candle.visible ? 9 : 4) + Math.sin(t * 9) * 0.5 + Math.sin(t * 23) * 0.3; P.door.parent.scale.setScalar(1 + U.breath.value * 0.008); },
};

// ---------- the Ear ----------

function buildEar(s, group) {
  const P = {}, R = rand(12), add = (...o) => { group.add(...o); return o[0]; };
  const skin = (c, o = {}) => jelly(c, { rough: 0.42, bump: 0.16, scale: 2.4, mottle: 0.16, glow: 0.5, wob: 0.15, ...o });
  // the floor and the folds: a snail shell seen from inside
  add(mesh(new THREE.PlaneGeometry(40, 20, 90, 40).rotateX(-Math.PI / 2), skin(0xf0a08e), 0, -0.02, -4, { cast: false })); { const p = group.children.at(-1).geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 4; p.setY(i, z < -1.2 ? Math.pow((-1.2 - z) * 0.5, 2) * 0.5 + Math.sin(x * 1.3 + z) * 0.08 : z > 1.9 ? (z - 1.9) * 0.3 + Math.sin(x * 1.7) * 0.07 : 0); } group.children.at(-1).geometry.computeVertexNormals(); }
  const cx = 2.3, cy = 2.5; P.folds = [];
  for (let i = 0; i < 7; i++) { const r = 6.6 - i * 0.82, tone = [0xf3ab98, 0xee9c8d, 0xe98d84, 0xe07c7b, 0xd26a71, 0xbd5665, 0x9a4056][i], q = mesh(new THREE.TorusGeometry(r, 0.8 - i * 0.05, 18, 90), skin(tone), cx + Math.cos(i * 0.9) * 0.28 * i * 0.5, cy + Math.sin(i * 0.9) * 0.16 * i * 0.5, -1.9 - i * 1.05, { s: [1.18, 0.86, 1.5], cast: i < 2 }); P.folds.push(add(q)); }
  add(mesh(new THREE.PlaneGeometry(60, 30), clay(0x7a3044, { rough: 1 }), 0, 4, -10.5, { cast: false }), mesh(ball(1.5, 30, 20), new THREE.MeshBasicMaterial({ color: 0x24091c }), cx, cy + 0.1, -9.0, { s: [1.15, 1, 0.3], cast: false }));
  // reeds (that is: hairs)
  const hair = clay(0xc98a5a, { rough: 0.8, bump: 0.2, glow: 0.3 }); P.hairs = []; for (let i = 0; i < 11; i++) { const x = -5.6 + (i % 8) * 0.38 + R() * 0.15, z = i < 8 ? -1.55 - R() * 0.4 : 2.15 + R() * 0.4, h = (i < 8 ? 2.3 : 1.15) + R() * 1.0, o = G(mesh(turned((v) => [0.055 * (1 - v) + 0.006, v * h], 14, 10), hair)); const p = o.children[0].geometry.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k) / h; p.setX(k, p.getX(k) + y * y * 0.55); } o.children[0].geometry.computeVertexNormals(); P.hairs.push(add(at(o, x + (i < 8 ? 0 : 0.6), 0, z))); }
  // the door back
  const dr = add(at(G(mesh(new THREE.TorusGeometry(1.0, 0.16, 14, 44), crumb(0xe9b878)), mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.14, 44), sugar(0x8a4526, { rough: 0.3 }), 0, 0, -0.04, { rx: Math.PI / 2 }), mesh(ball(0.07), sugar(0xffcf52, { metal: 0.6 }), 0.7, 0, 0.1)), -6.2, 1.2, -1.3, 0.55)); void dr;
  // the puddle, and the scratches of the first postman
  add(mesh(new THREE.CircleGeometry(0.75, 40).rotateX(-Math.PI / 2), sugar(0x9fd6e0, { rough: 0.05, bump: 0.03 }), -2.4, 0.015, 1.25, { cast: false, s: [1, 1, 0.5] }));
  const sc = add(at(G(mesh(box(1.5, 1.0, 0.1, 0.05), skin(0xe98d84))), -2.35, 1.5, -1.75, 0.12)); for (let i = 0; i < 27; i++) { const q = i % 9, r = Math.floor(i / 9); if (q % 5 === 4) continue; sc.add(mesh(box(0.018, 0.17, 0.02, 0.006), clay(0x8a3044), -0.58 + q * 0.125, 0.28 - r * 0.24, 0.055, { rz: (R() - 0.5) * 0.15, cast: false })); } for (let r = 0; r < 3; r++) sc.add(mesh(box(0.5, 0.018, 0.02, 0.006), clay(0x8a3044), -0.4, 0.28 - r * 0.24, 0.058, { rz: 0.25, cast: false }));
  // the wax
  P.wax = add(G()); const gold = jelly(0xffb22e, { rough: 0.2, glow: 0.55, bump: 0.1, scale: 3 }); P.wax.position.set(0.75, 0, -0.1); for (let i = 0; i < 34; i++) { const y = (i % 7) * 0.52 + R() * 0.2, z = -1.7 + Math.floor(i / 7) * 0.72 + R() * 0.3; P.wax.add(mesh(ball(0.42 + R() * 0.26, 20, 14), gold, (R() - 0.5) * 0.7 + y * 0.06, y * (1 - Math.max(0, z) * 0.34), z, { s: [1, 1.05, 1] })); } for (let i = 0; i < 7; i++) P.wax.add(mesh(turned((v) => [0.09 * Math.sin(Math.min(1, v * 1.15) * Math.PI * 0.9 + 0.2), -v * 0.9], 10, 14), gold, -0.35 + R() * 0.3, 2.6 - i * 0.2, -0.9 + i * 0.3));
  P.wax.visible = !s.flag('wax.gone'); if (s.flag('wax.soft')) P.wax.scale.set(1.12, 0.72, 1.05);
  // the Echo lives in the next fold: two eyes, and rings in the air
  P.echo = G(); P.echo.position.set(3.0, 2.15, -1.9); add(P.echo); P.echo.add(mesh(ball(0.85, 30, 20), new THREE.MeshBasicMaterial({ color: 0x32102a }), 0, 0, -0.25, { s: [1.15, 1, 0.35], cast: false }), mesh(new THREE.TorusGeometry(0.88, 0.2, 14, 44), skin(0xe07c7b), 0, 0, -0.2, { s: [1.15, 1, 1] }));
  P.eface = new Face({ r: 0.2, gap: 0.27, skin: 0x5a2a4a, mw: 0.7, my: -0.4, curve: 2, mz: 0.1, cheeks: 0, brow: 0xffc0d0, out: 0.5 }); P.eface.g.position.set(0, 0.12, 0.12); P.eface.mouth.material.color.set(0xffc0d0); P.echo.add(P.eface.g); P.echo.visible = true; P.eface.g.visible = !!s.flag('wax.gone');
  P.rings = [0, 1, 2].map((i) => { const m = mesh(new THREE.TorusGeometry(0.9, 0.025, 8, 60), new THREE.MeshBasicMaterial({ color: 0xffe0d0, transparent: true, opacity: 0, depthWrite: false }), 3.0, 2.15, -1.5, { cast: false, get: false }); add(m); return m; });
  // the drum
  const dm = add(at(G(), 6.1, 1.75, -1.1, -0.75)); dm.add(mesh(new THREE.TorusGeometry(1.55, 0.3, 16, 60), skin(0xe98d84))); P.drum = mesh(new THREE.SphereGeometry(1.5, 44, 20, 0, 7, 0, 0.5), clay(0xffc9a8, { emissive: 0xff9a6a, ei: 0.55, rough: 0.45, bump: 0.06, rim: 0.6 }), 0, 0, -1.25, { rx: Math.PI / 2, cast: false }); P.drum.scale.set(2.05, 1, 2.05); dm.add(P.drum);
  P.dl = new THREE.PointLight(0xff9a62, 14, 10, 1.5); P.dl.position.set(5.0, 2.1, 0.6); add(P.dl);
  add(mist(0xffd9cc, { y: 0.5, z: -2.6, h: 2.2, w: 34, a: 0.35, speed: 0.03 }));
  return P;
}

export const ear = {
  pre: 'ear', breath: 1.4,
  camera: { viewW: 11.6, viewH: 6, lookY: 1.85, pitch: 0.13, fov: 32, range: [-2.2, 1.9] },
  light: { back: 0x3a1226, sun: [0xffd9c0, 1.55, [-0.45, 1, 0.9]], hemi: [0xffcfd0, 0xc0505a, 0.8], env: 0.35, fog: [0x8a3a4c, 12, 34], lens: { y: 0.42, band: 0.24, blur: 0.8, dark: 0.55, glow: 0.65, tint: 0xfff0ec } },
  entries: { start: { x: -5.2, z: 0.5, face: 1 } },
  walk: (s) => (s.flag('wax.gone') ? [[-5.6, -0.1, 4.7, 1.5]] : [[-5.6, -0.1, -0.35, 1.5]]),
  build: buildEar, relabel,
  actors: (s, P) => ({
    echo: { puppet: null, head: (v) => P.echo.localToWorld(v.set(0, 0.95, 0)) },
    mayor: { name: 'who.mayor', head: (v) => v.set(-4.5, 3.4, 0) }, flan: { name: 'who.flan', head: (v) => v.set(4.6, 3.2, 0) },
  }),
  hotspots: [
    { id: 'back', kind: 'exit', box: [-6.1, 1.2, -1.2, 1.8, 2.2, 0.8], walk: [-5.5, 0.0], face: -1 },
    { id: 'hairs', box: [-4.3, 1.4, -1.7, 2.6, 2.6, 0.6], verb: 'look', walk: [-4.2, 0.0], face: 0 },
    { id: 'scratch', box: [-2.35, 1.5, -1.7, 1.6, 1.1, 0.2], verb: 'look', walk: [-2.3, 0.0], face: 0, priority: 1 },
    { id: 'puddle', box: [-2.4, 0.05, 1.25, 1.5, 0.1, 0.7], verb: 'look', walk: [-2.4, 0.6], face: 0 },
    { id: 'wax', when: (s) => !s.flag('wax.soft') && !s.flag('wax.gone'), box: [0.75, 1.5, 0, 1.5, 3.2, 3.2], walk: [-0.5, 0.5], face: 1, priority: 1 },
    { id: 'wax2', when: (s) => s.flag('wax.soft') && !s.flag('wax.gone'), box: [0.75, 1.2, 0, 1.6, 2.5, 3.2], walk: [-0.5, 0.5], face: 1, priority: 1 },
    { id: 'echo', kind: 'person', when: (s) => s.flag('wax.gone'), box: [3.0, 2.15, -1.8, 2.0, 1.9, 0.6], walk: [2.0, 0.3], face: 1, priority: 2 },
    { id: 'drum', when: (s) => s.flag('wax.gone'), box: [5.9, 1.75, -1, 2.2, 3.2, 1.6], verb: 'look', walk: [4.6, 0.4], face: 1 },
    { id: 'hum', box: [1, 5.5, -4, 16, 2.6, 1], verb: 'look', walk: null, priority: -2 },
  ],
  update(s, dt, P) {
    const t = U.time.value, b = U.breath.value; P.hairs.forEach((h, i) => { h.rotation.z = -b * 0.09 - Math.sin(t * 1.3 + i) * 0.02 - U.shake.value * Math.sin(t * 20 + i) * 0.12; });
    P.folds.forEach((f, i) => { f.scale.y = 0.86 + b * 0.006 * (i + 1); }); P.drum.scale.y = 1 + b * 0.22; P.dl.intensity = 12 + b * 4;
    const talking = s.isTalking('echo'); P.eface.talking = talking; if (s.bubbleCmd?.who === 'echo' && s.bubbleCmd.mood) P.eface.set(s.bubbleCmd.mood); else if (!talking) P.eface.set('happy'); P.eface.update(dt);
    P.ring = talking ? 1 : Math.max(0, (P.ring || 0) - dt); P.rings.forEach((r, i) => { const k = (t * 0.7 + i / 3) % 1; r.scale.setScalar(1 + k * 2.6); r.material.opacity = (1 - k) * 0.5 * P.ring; r.position.z = -1.5 + k * 1.2; });
  },
};

const P = (s) => s.room.props;
doing({
  bagon: (s) => { const b = paperBag(0.47, 0.95, 0.12); s.wear(at(b, 0, 0.06, 0.02)); return s.wait(0.2); },
  bagoff: (s) => { s.sfx('paper'); s.wear(null); s.pipChar.squash(0.8); return s.wait(0.4); },
  takechalk: (s) => { P(s).chalk.visible = false; s.sfx('pop'); },
  takecandle: (s) => { P(s).candle.visible = false; s.setFlag('candle.taken'); },
  *drawface(s) { const f = P(s).face; s.shot(1.0, 1.75); for (const k of ['eyes', 'straight']) { yield s.wait(0.5); s.sfx('paper'); f[k].visible = true; } yield s.wait(0.7); f.straight.visible = false; f.smile.visible = true; s.sfx('paper'); },
  *grannyduel(s) {
    yield s.walk(2.0, 0.45); s.pipChar.turn(1); P(s).granny.turn(-1); P(s).granny.mood('stone');
    yield* runBlock(s, 'contest.granny.start');
    yield* contest(s, 'granny');
    if (!s.flag('granny.beaten')) P(s).granny.turn(-0.5);
  },
  *grannylaugh(s) {
    const p = P(s), g = p.granny; g.mood('laugh'); g.pose = 'up'; g.squash(1.35); s.sfx('bigGiggle'); yield s.wait(0.35); s.loud(2); g.mood('laugh'); g.calmIn = 0; s.sfx('roar');
    for (const [b, q] of [[p.bag1, p.mayor], [p.bag2, p.gull]]) { s.tween(b, { y: 3.4, rz: 1.4 }, 0.9, { ease: 'out' }); q.face.g.visible = true; } p.gull.beak.visible = p.gull.socks[2].visible = p.gull.socks[3].visible = true;
    s.actors.mayor.name = 'who.mayor'; s.actors.gull.name = 'who.mine'; yield s.wait(0.9); p.bag1.visible = p.bag2.visible = false;
  },
  *warm(s) { const { hemi, sun } = s.host.lights; for (let i = 0; i < 20; i++) { hemi.intensity += 0.011; sun.intensity += 0.027; yield s.wait(0.05); } const g = P(s).granny; g.pose = 'rest'; g.mood('glad'); },
  *melt(s) { const w = P(s).wax; s.sfx('squelch'); s.tween(w, { sx: 1.12, sy: 0.72, sz: 1.05 }, 1.4); yield s.wait(0.8); s.sfx('squelch'); yield s.wait(0.7); },
  *scoop(s) { const w = P(s).wax; for (let i = 0; i < 3; i++) { s.sfx('squelch'); s.pipChar.hop(0.6); s.tween(w, { sy: 0.45 - i * 0.2, sx: 1.15 + i * 0.1 }, 0.35); yield s.wait(0.5); } s.sfx('pop'); w.visible = false; P(s).eface.g.visible = true; s.room.props.ring = 1; yield s.wait(0.4); },
  /** Three lines, and the Echo turns each of them round. */
  *message(s) {
    s.msg = 0;
    for (const n of [1, 2, 3]) yield* runTalk(s, `ear.msg${n}`);
    if (s.msg === 3) yield* runBlock(s, 'ear.awake'); else { yield s.wait(0.6); yield* runBlock(s, 'ear.msg.no'); }
  },
  *msgyes(s) { s.msg++; s.sfx('whoosh'); yield s.wait(0.3); return 'break'; },
  *msgno(s) { s.sfx('whoosh'); yield s.wait(0.3); return 'break'; },
  breathstop: (s) => { s.room.def.breath = 0; return s.wait(1); },
  breathgo: (s) => { s.room.def.breath = 1.4; s.sfx('snore'); return s.wait(1); },
});

puzzles(
  { id: 'stan', ch: 3, ready: '!stan.out !has:chalk', do: [['club', 'board', 'take'], ['club', 'stan', 'chalk']] },
  { id: 'stan', ch: 3, ready: '!stan.out has:chalk', do: [['club', 'stan', 'chalk']] },
  { id: 'granny', ch: 3, ready: 'stan.out !granny.beaten', acts: [['face', 'important'], ['noise', 'rasp'], ['hat', 'sock']], do: [['club', 'granny', 'talk', 'duel']], contest: 'granny' },
  { id: 'wax', ch: 3, ready: 'granny.beaten !wax.soft !candle.taken', do: [['club', 'candle', 'take'], ['ear', 'wax', 'candle']] },
  { id: 'wax', ch: 3, ready: 'granny.beaten !wax.soft candle.taken', do: [['ear', 'wax', 'candle']] },
  { id: 'scoop', ch: 3, ready: 'wax.soft !wax.gone', do: [['ear', 'wax2', 'spoon']] },
  { id: 'message', ch: 3, ready: 'wax.gone', flags: ['awake.try'], do: [['ear', 'echo', 'talk', 'send', 'b', 'c', 'b']] },
);
