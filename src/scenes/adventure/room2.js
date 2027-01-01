import { THREE, U, clay, sugar, jelly, crumb, lit, mesh, box, ball, pole, pill, rope, flan, glaze, cream, turned, contact, many, rand } from './look.js';
import { G, at, words, relabel, candyPole, plank, lamp, house, flossTree, gumdrop, bunting, knit, doily, glassLid, woodenSpoon, coin } from './props.js';
import { makeMayor, makeGull, makeGranny, makeWobbles, makeSock } from './puppet.js';
import { doing, runBlock } from './script.js';
import { puzzles } from './skip.js';

// Chapter 2: the square in the middle of town, and Granny's pudding shop.

const STONE = () => clay(0xcfc6cf, { rough: 0.95, bump: 0.5, scale: 7, mottle: 0.35, rim: 0.25 });

/** Admiral Custard, yawning, in stone. */
function admiral() {
  const g = G(), m = STONE(), d = clay(0x6f6675, { rough: 1, bump: 0 });
  g.add(mesh(box(1.25, 0.24, 1.0, 0.05), m, 0, 0.12, 0), mesh(box(0.98, 0.8, 0.78, 0.05), m, 0, 0.62, 0), mesh(box(1.12, 0.12, 0.92, 0.04), m, 0, 1.06, 0));
  const b = G(); b.position.y = 1.1; g.add(b);
  b.add(mesh(pill(0.3, 0.34), m, 0, 0.5, 0, { s: [1.05, 1, 0.9] }), mesh(ball(0.3), m, 0, 1.08, 0.04));
  b.add(mesh(ball(0.13), d, 0, 0.97, 0.26, { s: [0.95, 1.15, 0.5] }), mesh(new THREE.TorusGeometry(0.125, 0.028, 8, 26), m, 0, 0.97, 0.3, { s: [0.95, 1.15, 1] }));
  for (const s of [-1, 1]) {
    b.add(mesh(new THREE.TorusGeometry(0.06, 0.016, 8, 16, Math.PI), d, s * 0.12, 1.16, 0.29, { rz: Math.PI }), mesh(pill(0.02, 0.1), m, s * 0.12, 1.27, 0.27, { rz: Math.PI / 2 + s * 0.35 }));
    b.add(mesh(pill(0.09, 0.2), m, s * 0.15, 0.1, 0.05));
  }
  b.add(mesh(rope([[-0.3, 0.7, 0.05], [-0.48, 0.66, 0.2], [-0.3, 0.84, 0.36], [-0.15, 0.95, 0.4]], 0.085), m), mesh(ball(0.1), m, -0.15, 0.97, 0.4), mesh(rope([[0.3, 0.7, 0], [0.5, 0.5, 0.05], [0.46, 0.22, 0.12]], 0.085), m), mesh(ball(0.1), m, 0.46, 0.2, 0.13));
  // the hat: a folded pancake
  b.add(mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.16, 40, 1, false, -Math.PI / 2, Math.PI), m, 0, 1.24, 0.05, { rx: Math.PI / 2, ry: 0, rz: 0, s: [1, 1, 0.75] }));
  b.add(mesh(ball(0.06), m, 0, 1.4, 0.15));
  g.add(mesh(box(0.7, 0.36, 0.03, 0.02), sugar(0xd9a84a, { metal: 0.5 }), 0, 0.62, 0.4), at(words(0.6, 0.26, ['sign.admiral'], { bg: '#d9a84a', frame: 0xb8862f, size: 0.1, thick: 0.02 }), 0, 0.62, 0.415));
  return g;
}

function fountain() {
  const g = G(), dish = clay(0xfff4e4, { rough: 0.2, bump: 0.03, side: THREE.DoubleSide }), cus = jelly(0xffdf8a, { rough: 0.12, glow: 0.35, wob: 1.2 });
  g.add(mesh(turned((v, a) => [(v < 0.5 ? 1.05 + v * 0.44 : 1.27 - (v - 0.5) * 0.34) * (1 + 0.025 * Math.cos(a * 18)), v < 0.5 ? v * 1.2 : 0.6 - (v - 0.5) * 0.5], 22, 144), dish));
  const pool = mesh(new THREE.CylinderGeometry(1.14, 1.1, 0.05, 50), cus, 0, 0.5, 0); g.add(pool);
  g.add(mesh(turned((v) => [0.24 - 0.13 * Math.sin(v * Math.PI), v * 1.05], 14, 30), dish, 0, 0.4, 0), mesh(turned((v, a) => [(v < 0.5 ? 0.12 + v * 1.1 : 0.67 - (v - 0.5) * 0.3) * (1 + 0.03 * Math.cos(a * 12)), v < 0.5 ? v * 0.44 : 0.22 - (v - 0.5) * 0.24], 18, 96), dish, 0, 1.36, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.6, 0.55, 0.05, 40), cus, 0, 1.56, 0), mesh(pole(0.07, 0.34, 0.1), dish, 0, 1.5, 0), mesh(ball(0.14), sugar(0xe0213f), 0, 1.98, 0), mesh(cream(0.2, 0.16), clay(0xfffaf0), 0, 1.78, 0));
  const fall = []; for (let i = 0; i < 9; i++) { const a = i * 0.698 + 0.2, r = 0.66 + (i % 3) * 0.02; const d = mesh(rope([[Math.cos(a) * 0.56, 1.58, Math.sin(a) * 0.56], [Math.cos(a) * r, 1.53, Math.sin(a) * r], [Math.cos(a) * (r + 0.05), 1.1, Math.sin(a) * (r + 0.05)], [Math.cos(a) * (r + 0.07), 0.5, Math.sin(a) * (r + 0.07)]], 0.045 + (i % 3) * 0.014, 24), cus); g.add(d); fall.push(d); }
  const skin = mesh(new THREE.CircleGeometry(0.34, 24), clay(0xf0c468, { rough: 0.5, bump: 0.7, scale: 9 }), 0.45, 0.532, 0.72, { rx: -Math.PI / 2, cast: false }); g.add(skin);
  return { g, pool, fall, skin };
}

/** The Register: a book like a door, and a lock like a book. */
function register() {
  const g = G(), c = clay(0x7a2f3c, { rough: 0.8, bump: 0.35, scale: 12 }), pg = clay(0xfff3dc, { bump: 0.4, scale: 30 }), gold = sugar(0xffcf52, { metal: 0.5 });
  g.add(mesh(pole(0.13, 0.8, 0.1), crumb(0xb97a42), 0, 0, 0), mesh(new THREE.CylinderGeometry(0.4, 0.46, 0.12, 30), crumb(0xa9703c), 0, 0.06, 0), mesh(box(1.25, 0.08, 0.5, 0.03), crumb(0xb97a42), 0, 0.82, 0.05, { rx: 0.35 }));
  const b = G(); b.position.set(0, 0.86, 0.04); b.rotation.x = -0.32; g.add(b);
  b.add(mesh(box(1.1, 1.4, 0.07, 0.03), c, 0, 0.72, -0.13), mesh(box(1.0, 1.3, 0.2, 0.02), pg, 0.02, 0.72, 0));
  const page = words(0.94, 1.24, [{ key: 'sign.owner1', size: 0.12 }, { key: 'sign.owner2', size: 0.2, color: '#b3202f' }, { key: 'sign.owner3', size: 0.1 }], { bg: '#fff3dc', frame: 0xfff3dc, thick: 0.01 }); page.position.set(0.02, 0.72, 0.1); page.scale.setScalar(0.94); b.add(page);
  const lid = G(); lid.position.set(-0.55, 0.72, 0.13); b.add(lid);
  lid.add(mesh(box(1.1, 1.4, 0.07, 0.03), c, 0.55, 0, 0), mesh(box(0.5, 0.16, 0.03, 0.03), gold, 0.55, 0.42, 0.04)); for (const y of [-0.55, 0.62]) lid.add(mesh(box(1.12, 0.08, 0.09, 0.02), gold, 0.55, y, 0));
  const lock = G(mesh(box(0.34, 0.3, 0.14, 0.05), gold, 0, 0, 0), mesh(new THREE.TorusGeometry(0.11, 0.03, 10, 22, Math.PI), sugar(0xdfe4ee, { metal: 0.7 }), 0, 0.14, 0), mesh(ball(0.035), clay(0x3a2038), 0, 0.02, 0.07), mesh(box(0.03, 0.09, 0.02, 0.01), clay(0x3a2038), 0, -0.04, 0.07)); lock.position.set(0.95, -0.08, 0.1); lid.add(lock);
  return { g, lid, lock };
}

/** The seagull rides along on Pip's head (also into the shop). */
export const aboard = (s, gull) => { gull.group.position.set(0, 0.02, -0.02); gull.group.rotation.set(0, 0, 0); gull.turn(0.2); gull.group.scale.setScalar(0.9); s.ride(gull.group); };

function buildSquare(s, group) {
  const P = {}, R = rand(8), add = (...o) => { group.add(...o); return o[0]; };
  // the ground: sugar, with biscuits for cobbles
  add(mesh(new THREE.PlaneGeometry(70, 40).rotateX(-Math.PI / 2), crumb(0xd9a468, { scale: 2, bump: 0.25 }), 0, -0.01, -12, { cast: false }));
  const cob = []; for (let z = 0; z < 9; z++) for (let x = 0; x < 34; x++) cob.push([-13.4 + x * 0.8 + (z % 2) * 0.4 + (R() - 0.5) * 0.1, 2.6 - z * 0.72 + (R() - 0.5) * 0.1]);
  add(many(turned((v, a) => [0.37 * (v < 0.5 ? 1 : 1 - (v - 0.5) * 2) * (1 + 0.025 * Math.cos(a * 16)), Math.min(1, v * 2.2) * 0.06], 8, 64), crumb(0xffffff, { scale: 8, bump: 0.3 }), cob.length, (i) => ({ p: [cob[i][0], -0.035 + R() * 0.02, cob[i][1]], r: [0, R() * 6, 0], c: [0xd99f5c, 0xe6b374, 0xcf9350, 0xedc389][Math.floor(R() * 4)], s: 0.96 + R() * 0.1 })));
  // houses all around
  const near = [[-8.3, -4.6, 1.35, 2.7, 0xa9dfc8, 1], [-5.3, -6.2, 1.3, 3.2, 0xffd98a, 2], [-2.3, -7.4, 1.35, 2.6, 0xf7a6c8, 4], [5.4, -7.6, 1.3, 3.4, 0xa8cdf2, 5], [11.3, -4.4, 1.5, 3.1, 0xffc09a, 3], [-11.6, -3.8, 1.5, 3.4, 0xff9fb0, 6]];
  for (const [x, z, r, h, c, seed] of near) { add(at(house({ r, h, c, seed, top: [0x8a4526, 0xc9772e, 0xfff3df, 0x9b2f4f][seed % 4], lights: seed === 2 }), x, 0, z, -x * 0.03)); add(contact(r * 1.5, x, z + 0.2)); }
  for (const [x, z, r, h, c, seed] of [[-15, -12, 1.8, 4.2, 0xffd98a, 7], [-9.5, -12, 1.6, 4.4, 0xc5b3f2, 8], [-5.6, -14, 1.7, 4.8, 0xff9fb0, 9], [-1.2, -14, 1.6, 4.6, 0xffc09a, 10], [9.4, -12.5, 1.8, 5.4, 0xa9dfc8, 11], [13.5, -12, 1.8, 4.6, 0xf7a6c8, 12], [5.5, -15, 1.8, 5.8, 0xffd98a, 13]]) add(at(house({ r, h, c, seed, top: [0x8a4526, 0xfff3df, 0x9b2f4f][seed % 3], detail: false }), x, 0, z));
  for (const [x, y, z, r, c] of [[-16, -6, -34, 13, 0x93c884], [8, -6, -40, 17, 0x86bd7c], [27, -6, -34, 14, 0x9acb80]]) add(mesh(ball(r, 40, 24), jelly(c, { to: 0xe9b46a, y0: 0, y1: r * 0.5, glow: 0.3 }), x, y, z, { s: [1.3, 0.75, 1], cast: false }));
  // the town hall: three layers, a clock that is always nearly five to
  const hall = add(at(G(), 2.5, 0, -6.6)); hall.add(house({ r: 1.95, h: 2.3, c: 0xfff0d8, top: 0xffb3cf, seed: 21, windows: 4, lights: true, flutes: 20 }), at(house({ r: 1.2, h: 1.7, c: 0xffe3ea, top: 0x9b2f4f, seed: 22, door: false, windows: 0 }), 0, 2.2, 0));
  hall.add(mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.1, 36), crumb(0xf3dcae), 0, 3.05, 1.1, { rx: Math.PI / 2 }), mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.12, 36), clay(0xfffaf0, { bump: 0 }), 0, 3.05, 1.11, { rx: Math.PI / 2 }), mesh(box(0.03, 0.26, 0.02, 0.01), clay(0x3a2038), -0.06, 3.15, 1.19, { rz: 0.5 }), mesh(box(0.03, 0.18, 0.02, 0.01), clay(0x3a2038), 0.05, 2.98, 1.19, { rz: 0.8 + Math.PI / 2 - 1.1 }), at(words(1.5, 0.34, ['sign.hall'], { size: 0.22 }), 0, 1.98, 1.98));
  add(contact(2.9, 2.5, -6.3)); add(bunting([-9.5, 3.6, -3.4], [-4.6, 4.0, -4.6], 13, 0.7), bunting([-4.4, 4.0, -4.6], [3.6, 3.9, -4.4], 20, 0.9), bunting([5.4, 3.9, -4.4], [11.6, 3.7, -3.1], 15, 0.8));
  // the path to the quay
  add(at(candyPole(2.3, 0.08), -8.9, 0, -1.0), at(words(1.15, 0.36, ['sign.to'], { size: 0.16 }), -8.9, 2.1, -0.9, 0.18));
  // the map, turned over thirteen times
  const map = add(at(G(at(candyPole(1.9, 0.07), -0.85, 0, 0), at(candyPole(1.9, 0.07), 0.85, 0, 0)), -7.0, 0, -1.7)); P.map = at(words(1.6, 1.15, [{ key: 'sign.map1', size: 0.14 }, { key: 'sign.map2', size: 0.09 }, { key: 'sign.blank', size: 0.6 }], { bg: '#bfe3e0', frame: 0x8a5a36 }), 0, 1.38, 0.05); map.add(P.map);
  P.map.add(mesh(ball(0.19), crumb(0xf1d9a0), 0.1, -0.2, 0.05, { s: [1.5, 0.9, 0.12] })); for (let i = 0; i < 13; i++) for (const k of [-1, 1]) P.map.add(mesh(box(0.1, 0.017, 0.01, 0.004), clay(i ? 0x8c7f92 : 0xe0213f), -0.62 + (i * 0.397) % 1.25, -0.44 + (i * 0.233) % 0.55, 0.058, { rz: k * 0.78, cast: false }));
  add(contact([1.1, 0.4], -7, -1.6));
  // the admiral, and Mine on top of him
  P.statue = add(at(admiral(), -4.1, 0, -1.7, 0.12)); add(contact([1.05, 0.9], -4.1, -1.6));
  P.gull = makeGull(); if (s.flag('swapped')) P.gull.socks[0].visible = P.gull.socks[1].visible = false;
  if (s.flag('gullon')) aboard(s, P.gull); else { P.gull.group.position.set(-4.05, 2.66, -1.68); P.gull.turn(0.5); add(P.gull.group); }
  // the fountain
  Object.assign(P, { fount: fountain() }); add(at(P.fount.g, -0.55, 0, -2.1)); add(contact(1.75, -0.55, -2));
  P.coin = at(coin(), -0.12, 0.52, -1.25, 0.3, 0.5); P.coin.rotation.x = -1.2; P.coin.visible = !s.flag('coin.got'); add(P.coin); P.fount.skin.visible = !s.flag('coin.got');
  // the mayor and his book
  P.reg = register(); add(at(P.reg.g, 3.75, 0, -1.75, -0.12)); add(contact([0.9, 0.6], 3.75, -1.6)); if (s.flag('read.register')) { P.reg.lid.rotation.y = -2.5; P.reg.lock.visible = false; }
  P.mayor = makeMayor(); P.mayor.group.position.set(2.05, 0, -0.35); P.mayor.turn(-1); P.mayor.mood('important'); add(P.mayor.group); P.mayor.key.visible = !s.flag('key.got');
  P.crack = mesh(rope([[-0.42, 1.573, 0.12], [-0.2, 1.583, -0.04], [-0.06, 1.583, 0.1], [0.14, 1.583, -0.08], [0.42, 1.573, 0.05]], 0.028, 40), jelly(0xffe2a0)); P.crack.visible = !!s.flag('cracked'); P.mayor.body.add(P.crack);
  // the shop, and the machine for the queue
  P.shop = add(at(house({ r: 1.95, h: 2.9, c: 0xff8fa6, top: 0x7a3d22, seed: 31, windows: 0, flutes: 18 }), 7.5, 0, -3.1, -0.18)); P.shop.scale.set(1, 1, 1); add(contact(2.8, 7.5, -2.8));
  const d = P.shop.userData.door; d.scale.setScalar(1.12);
  P.shop.add(at(words(2.0, 0.42, ['sign.shop'], { size: 0.22, bg: '#fff3df', frame: 0xd9416a }), 0, 2.12, 1.93)); for (const x of [-1.12, 1.12]) { const w = G(mesh(box(0.72, 0.72, 0.12, 0.12), crumb(0xf3dcae)), mesh(box(0.58, 0.58, 0.14, 0.08), lit(0xffdf9a, 1.0)), at(makePud(0xff8ea6, 0x9b2f4f, 0.55), 0, -0.27, 0.1)); w.position.set(x * 0.98, 1.05, 1.56); w.rotation.y = x * 0.5; P.shop.add(w); }
  for (let i = 0; i < 9; i++) P.shop.add(mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.5, 16, 1, false), clay(i % 2 ? 0xfff3df : 0xe8607e, { rough: 0.9 }), -0.96 + i * 0.24, 1.78, 2.0 - Math.abs(i - 4) * 0.05, { rx: 1.0 }));
  P.machine = add(at(G(candyPole(0.95, 0.07), mesh(box(0.5, 0.46, 0.34, 0.1), sugar(0xe0213f), 0, 1.15, 0), mesh(box(0.24, 0.03, 0.03, 0.01), clay(0x3a2038), 0, 1.06, 0.175), at(words(0.4, 0.13, ['sign.ticket'], { size: 0.07, thick: 0.015 }), 0, 1.24, 0.178)), 5.55, 0, -1.3, -0.1)); P.paper = mesh(box(0.2, 0.16, 0.01, 0.004), clay(0xfff8e8), 0, 1.0, 0.2, { rx: 0.25 }); P.machine.add(P.paper); add(contact(0.35, 5.55, -1.3));
  add(at(lamp(2.6), -2.45, 0, -2.5), at(lamp(2.6), 9.75, 0, -2.0), at(lamp(2.6), -9.9, 0, -2.5));
  add(at(flossTree(1.15, 0xffb3cf, 2), -9.9, 0, -1.9), at(flossTree(1.0, 0xbfe6d2, 5), 1.65, 0, -4.5), at(flossTree(0.9, 0xffe0a8, 7), 10.4, 0, -1.2));
  for (const [x, z, c] of [[-5.7, 2.55, 0xff6b8a], [-5.3, 2.7, 0xffd25a], [3.4, 2.65, 0x6fd6c2], [3.75, 2.5, 0x8f8bf0], [-1.5, 2.75, 0xff9a52]]) add(at(gumdrop(0.17, c), x, 0, z));
  return P;
}
/** A small pudding for shelves. */
function makePud(c, top, k = 1, seed = 1) { const g = G(mesh(flan(0.3, 0.22, 0.4, { flutes: 9, depth: 0.05 }), jelly(c)), mesh(glaze(0.215, { thick: 0.05, drip: 0.17, seed, slope: 0.2 }), sugar(top), 0, 0.39, 0), mesh(cream(0.1, 0.14), clay(0xfffaf0), 0, 0.42, 0), mesh(ball(0.05), sugar(0xe0213f), 0, 0.57, 0)); g.scale.setScalar(k); return g; }

export const square = {
  pre: 'square', breath: 0.35,
  camera: { viewW: 12.4, viewH: 6.4, lookY: 1.75, pitch: 0.17, fov: 30, range: [-4.9, 5.0] },
  light: { sky: { top: 0x6fa8dc, mid: 0xbfe0f2, low: 0xffe9d2, sun: 0xfff3cc, at: [0.5, 0.42], cloud: 0xffffff, clouds: 0.75, size: 1 }, sun: [0xffeac4, 2.35, [0.55, 1, 0.7]], hemi: [0xd6ebff, 0xe0a880, 0.72], env: 0.42, fog: [0xcfe6f0, 22, 74], lens: { y: 0.4, band: 0.22, dark: 0.26, glow: 0.45 } },
  entries: { start: { x: -8.2, z: 0.8, face: 1 }, shop: { x: 7.1, z: 0.1, face: -1 } },
  walk: [[-8.8, -0.2, 9.0, 1.6]],
  build: buildSquare, relabel,
  actors: (s, P) => ({ mayor: { puppet: P.mayor }, gull: { puppet: P.gull, name: 'who.mine' } }),
  hotspots: [
    { id: 'quaypath', kind: 'exit', box: [-9.2, 1.1, -0.6, 1.2, 2.5, 1.6], walk: [-8.7, 0.3], face: -1 },
    { id: 'map', box: [-7.0, 1.35, -1.65, 1.8, 1.4, 0.3], verb: 'look', walk: [-7.0, -0.2], face: 0 },
    { id: 'statue', box: [-4.1, 1.2, -1.6, 1.2, 2.5, 0.9], verb: 'look', walk: [-4.1, -0.1], face: 0 },
    { id: 'gull', kind: 'person', when: (s) => !s.flag('gullon'), box: [-4.05, 3.05, -1.6, 0.8, 0.95, 0.8], walk: [-4.6, -0.1], priority: 2 },
    { id: 'fountain', box: [-0.55, 0.95, -2, 2.5, 2.2, 1.8], verb: (s) => (s.flag('coin.got') ? 'use' : 'look'), walk: [-0.4, -0.2], face: 0 },
    { id: 'mayor', kind: 'person', anchor: (s) => s.room.props.mayor.group, box: [0, 0.9, 0, 1.15, 1.8, 0.9], walk: [0.75, 0.35], priority: 2 },
    { id: 'register', box: [3.75, 1.35, -1.6, 1.4, 1.9, 0.5], verb: 'look', walk: [3.6, -0.2], face: 0 },
    { id: 'machine', box: [5.55, 0.9, -1.25, 0.7, 1.4, 0.6], walk: [5.5, -0.2], face: 0 },
    { id: 'shop', kind: 'exit', box: [7.45, 1.3, -1.9, 2.9, 2.6, 1.4], walk: [7.15, -0.1], face: 0 },
    { id: 'houses', box: [-2, 2.2, -9, 24, 5, 2], verb: 'look', walk: null, priority: -2 },
  ],
  update(s, dt, P) { P.fount.fall.forEach((f, i) => { f.scale.x = f.scale.z = 1 + Math.sin(U.time.value * 7 + i * 2) * 0.03; }); },
  loud(s, k) { if (k > 0.8) { const m = s.room.props.map; s.tween(m, { rz: m.rotation.z > 0 ? -0.06 : 0.07 }, 0.3, { ease: 'back' }); } },
};

// ---------- the shop ----------

function buildShop(s, group) {
  const P = {}, R = rand(3), add = (...o) => { group.add(...o); return o[0]; };
  for (let i = 0; i < 22; i++) add(at(plank(0.58, 0.1, 6.6, [0xc98a4e, 0xd79a5c, 0xbf7f45][i % 3]), -6.3 + i * 0.6, -0.05, 0.3));
  // the wall: wafer below, wallpaper above
  const W = clay(0xffd3dc, { rough: 0.95, bump: 0.12, scale: 5 }); add(mesh(box(13.6, 4.6, 0.2, 0.02), W, 0, 2.3, -3.0, { cast: false })); for (let i = 0; i < 23; i++) add(mesh(box(0.1, 3.0, 0.03, 0.01), clay(0xffe9ec, { rough: 0.95, bump: 0 }), -6.6 + i * 0.6, 3, -2.9, { cast: false }));
  add(mesh(box(13.6, 1.2, 0.12, 0.03), crumb(0xe3aa66), 0, 0.6, -2.88)); for (let i = 0; i < 18; i++) add(mesh(box(0.66, 0.9, 0.08, 0.06), crumb(0xf0c48a), -6.4 + i * 0.75, 0.58, -2.82)); add(mesh(box(13.6, 0.12, 0.24, 0.04), sugar(0x7a3d22), 0, 1.22, -2.82), mesh(box(13.6, 0.3, 0.4, 0.1), sugar(0x7a3d22), 0, 4.55, -2.8));
  for (const x of [-6.6, 6.6]) add(mesh(box(0.2, 4.6, 6, 0.02), W, x, 2.3, 0, { cast: false }));
  // a window with the square in it
  const win = add(at(G(mesh(box(1.9, 1.7, 0.12, 0.2), crumb(0xf3dcae)), mesh(box(1.62, 1.42, 0.14, 0.12), lit(0xcfeaf7, 0.95), 0, 0, 0, { cast: false }), mesh(box(1.7, 0.07, 0.18, 0.02), crumb(0xf3dcae)), mesh(box(0.07, 1.5, 0.18, 0.02), crumb(0xf3dcae))), -3.35, 2.6, -2.86)); for (const k of [-1, 1]) win.add(mesh(turned((v, a) => [0.2 * (1 + 0.25 * Math.cos(a * 7)) * (0.7 + 0.5 * Math.abs(v - 0.35)), v * 1.9], 14, 84), clay(0xe8607e, { rough: 1, bump: 0.5, scale: 16 }), k * 1.0, -1.0, 0.12, { s: [1, 1, 0.5] }));
  // the door
  const dr = add(at(G(mesh(box(1.5, 2.7, 0.14, 0.14), crumb(0xf3dcae), 0, 1.35, 0), mesh(box(1.22, 2.45, 0.16, 0.12), sugar(0x7a3d22, { rough: 0.35 }), 0, 1.25, 0.03), mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 30), lit(0xcfeaf7, 0.9), 0, 1.85, 0.03, { rx: Math.PI / 2, cast: false }), mesh(ball(0.06), sugar(0xffcf52, { metal: 0.5 }), 0.44, 1.15, 0.14)), -5.55, 0, -2.85)); P.bell = at(woodenSpoon(), 0, 2.95, 0.3, 0, 0.5); P.bell.rotation.z = Math.PI; dr.add(P.bell); const mit = knit(0.1, 0.18); mit.position.set(0, 2.38, 0.3); dr.add(mit);
  // shelves full of puddings that look straight ahead
  P.puds = []; const cols = [[0xffd98a, 0x8a4526], [0xa9dfc8, 0xfff3df], [0xf7a6c8, 0x9b2f4f], [0xc5b3f2, 0xfff3df], [0xffc09a, 0x7a3d22], [0xa8cdf2, 0xfff3df]];
  for (let k = 0; k < 2; k++) { const y = 1.95 + k * 1.0; add(mesh(box(5.0, 0.1, 0.55, 0.03), crumb(0xc98a4e), 2.6, y, -2.6)); for (let i = 0; i < 7; i++) { const c = cols[(i * 2 + k) % 6], p = add(at(makePud(c[0], c[1], 0.95 + R() * 0.15, i + k * 7 + 1), 0.45 + i * 0.72, y + 0.05, -2.55)); for (const q of [-1, 1]) p.add(mesh(ball(0.032, 10, 8), clay(0x2b1a33, { rough: 0.1, bump: 0 }), q * 0.075, 0.24, 0.26)); p.add(mesh(box(0.05, 0.012, 0.01, 0.004), clay(0x2b1a33), 0, 0.17, 0.275)); P.puds.push(p); } }
  // the counter
  add(mesh(box(4.7, 0.95, 0.75, 0.06), crumb(0xe3aa66), 1.7, 0.48, -0.95), mesh(box(4.95, 0.13, 0.95, 0.05), sugar(0xfff3df), 1.7, 1.0, -0.95)); for (let i = 0; i < 6; i++) add(mesh(box(0.66, 0.66, 0.05, 0.06), jelly([0xff9fb0, 0xffd98a][i % 2]), -0.25 + i * 0.78, 0.47, -0.56)); add(contact([3.2, 0.8], 1.7, -0.7));
  P.granny = makeGranny(); P.granny.group.position.set(1.3, 0.66, -1.72); P.granny.turn(-0.4); add(P.granny.group); add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.66, 30), crumb(0xc98a4e), 1.3, 0.33, -1.72));
  P.serve = add(at(words(1.0, 0.8, [{ key: 'sign.serve', size: 0.11 }, { key: 'sign.n99', size: 0.42, color: '#e0213f' }], { bg: '#3a2433', ink: '#ffe9c0', frame: 0x7a3d22 }), -0.9, 2.5, -2.78)); add(at(words(1.25, 0.9, [{ key: 'sign.menu1', size: 0.15, color: '#ffb3cf' }, { key: 'sign.menu2', size: 0.09 }, { key: 'sign.menu3', size: 0.09 }], { bg: '#3a2433', ink: '#fff3df', frame: 0x7a3d22 }), -0.9, 1.72 - 0.05, -2.78 + 0.0));
  // Wobbles, under glass
  add(mesh(turned((v) => [v < 0.7 ? 0.1 + 0.2 * (1 - v) : 0.1 + (v - 0.7) * 1.15, v * 0.16], 12, 40), sugar(0xffffff), 3.1, 1.06, -0.85));
  P.wob = makeWobbles(); P.wob.group.position.set(3.1, 1.22, -0.85); P.wob.group.scale.setScalar(0.72); P.wob.wobble = 0.5; add(P.wob.group); P.lid = add(at(glassLid(0.44), 3.1, 1.23, -0.85)); P.lid.scale.y = 1.75; P.tag = add(at(words(0.34, 0.16, ['sign.wob'], { size: 0.08, thick: 0.02 }), 3.1, 1.14, -0.46)); P.wob.group.visible = P.lid.visible = !s.flag('wob.free');
  // the basket, the portrait, the doily
  const bk = add(at(G(mesh(turned((v, a) => [(0.34 + v * 0.1) * (1 + 0.03 * Math.cos(a * 20 + (Math.floor(v * 8) % 2) * 3)), v * 0.4], 16, 120), clay(0xc98a4e, { rough: 1, bump: 0.8, scale: 16, side: THREE.DoubleSide })), ...[[0, 0.4, 0, 0xff6b8a], [0.2, 0.36, 0.12, 0x6fd6c2], [-0.2, 0.37, 0.1, 0xffd25a], [0.05, 0.36, -0.2, 0x8f8bf0]].map(([x, y, z, c]) => mesh(ball(0.19), clay(c, { rough: 1, bump: 1.2, scale: 22 }), x, y, z)), mesh(pole(0.014, 0.7), clay(0xfff3df), 0.1, 0.35, 0, { rz: -0.4 }), mesh(pole(0.014, 0.7), clay(0xfff3df), 0.06, 0.35, 0.05, { rz: 0.35 })), -2.55, 0, -1.45)); for (const [x, c, r] of [[-0.3, 0xff6b8a, 1.9], [0.32, 0xffd25a, -1.9]]) { const k = makeSock(c, 1.25); k.position.set(x, 0.42, 0.14); k.rotation.z = r; bk.add(k); } add(contact(0.6, -2.55, -1.4));
  const po = add(at(G(mesh(box(0.8, 0.95, 0.08, 0.06), sugar(0xe7ae3c, { metal: 0.5 })), mesh(box(0.64, 0.79, 0.1, 0.03), clay(0xbfe3e0)), mesh(ball(0.23), clay(0x8d68dc, { rough: 1, bump: 1.2, scale: 20 }), 0, -0.1, 0.05, { s: [1, 1, 0.35] }), mesh(new THREE.CylinderGeometry(0.1, 0.07, 0.06, 20), clay(0xf7f2e6), 0.03, 0.17, 0.08)), -1.75, 3.55, -2.84)); po.rotation.z = 0.04; for (const k of [-1, 1]) po.add(mesh(ball(0.035), clay(0x2b1a33, { rough: 0.1 }), k * 0.07, -0.05, 0.13)); po.add(mesh(box(0.1, 0.014, 0.01, 0.004), clay(0x2b1a33), 0, -0.17, 0.13));
  add(mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.07, 40), crumb(0xe3aa66), -4.05, 0.82, -1.6), mesh(pole(0.07, 0.8), crumb(0xb97a42), -4.05, 0, -1.6)); P.doily = add(at(doily(), -4.05, 0.84, -1.6)); P.doily.scale.setScalar(1.25); add(at(makePud(0xffc09a, 0x7a3d22, 0.6, 4), -4.05, 0.89, -1.6)); add(contact(0.5, -4.05, -1.5));
  // the hatch: rug, scarf, chair, and a sign that gives it all away
  P.hatch = add(G()); P.hatch.position.set(5.0, 0.02, 0.45); P.hatch.add(mesh(box(1.25, 0.07, 1.0, 0.03), crumb(0x8a5a36), 0.62, 0, 0), mesh(new THREE.TorusGeometry(0.09, 0.02, 8, 22), sugar(0xdfe4ee, { metal: 0.7 }), 1.0, 0.05, 0.2, { rx: Math.PI / 2 })); P.hole = add(mesh(new THREE.PlaneGeometry(1.2, 0.95).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1a0c1c }), 5.62, 0.006, 0.45, { cast: false }));
  P.rug = add(mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.03, 50), clay(0x8f8bf0, { rough: 1, bump: 0.9, scale: 14 }), 5.55, 0.07, 0.5, { s: [1, 1, 0.62] })); P.rug2 = add(mesh(new THREE.TorusGeometry(0.72, 0.035, 6, 50), clay(0xfff3df, { rough: 1 }), 5.55, 0.085, 0.5, { rx: Math.PI / 2, s: [1, 0.62, 1] }));
  P.chair = add(at(G(mesh(box(0.55, 0.07, 0.5, 0.03), crumb(0xc98a4e), 0, 0.5, 0), mesh(box(0.55, 0.6, 0.07, 0.04), crumb(0xc98a4e), 0, 0.84, -0.22), ...[[-0.22, -0.2], [0.22, -0.2], [-0.22, 0.2], [0.22, 0.2]].map(([x, z]) => mesh(pole(0.035, 0.5), sugar(0x7a3d22), x, 0, z))), 5.75, 0.08, 0.4, -0.35));
  add(at(words(1.25, 0.4, ['sign.down'], { size: 0.11 }), 5.65, 1.75, -2.78)); add(mesh(box(0.3, 0.05, 0.04, 0.02), clay(0xe0213f), 5.65, 1.4, -2.78), mesh(new THREE.ConeGeometry(0.1, 0.18, 4), clay(0xe0213f), 5.65, 1.3, -2.78, { rx: Math.PI }));
  // the scarf
  const pts = [[-6.5, 0.05, -2.2], [-5.9, 0.05, -0.9], [-4.3, 0.05, -0.55], [-2.9, 0.05, -0.6], [-1.6, 0.05, -0.35], [-0.6, 0.05, -0.15], [1.6, 0.05, -0.1], [3.6, 0.05, -0.15], [4.7, 0.1, 0.4], [5.6, 0.1, 0.75], [6.3, 0.05, 0.2]], sc = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), n = 64; for (let i = 0; i < n; i++) { const a = sc.getPoint(i / n), b = sc.getPoint((i + 1) / n), m = mesh(box(a.distanceTo(b) * 1.08, 0.045, 0.3, 0.02), clay([0xff6b8a, 0xfff3df, 0x6fd6c2, 0xffd25a][(i >> 1) % 4], { rough: 1, bump: 1, scale: 26 }), (a.x + b.x) / 2, a.y, (a.z + b.z) / 2, { ry: -Math.atan2(b.z - a.z, b.x - a.x) }); add(m); }
  for (const x of [-2.9, 1.7, 4.9]) { const l = add(at(G(mesh(pole(0.012, 0.9), sugar(0x7a3d22), 0, 0.15, 0), mesh(flan(0.34, 0.16, 0.3, { flutes: 10 }), sugar(0xff9f5a, { side: THREE.DoubleSide })), mesh(ball(0.13), lit(0xffe2a0, 2.2), 0, 0.04, 0, { cast: false })), x, 3.5, -0.9)); P.lamps = [...(P.lamps || []), l]; }
  if (s.flag('gullon')) { P.gull = makeGull(); if (s.flag('swapped')) P.gull.socks[0].visible = P.gull.socks[1].visible = false; aboard(s, P.gull); }
  return P;
}

export const shop = {
  pre: 'shop', breath: 0.35,
  camera: { viewW: 10.6, viewH: 5.6, lookY: 1.72, pitch: 0.14, fov: 30, range: [-1.5, 1.6], faceY: 1.25 },
  light: { back: 0x3a2030, sun: [0xffe2b0, 2.3, [-0.5, 1, 0.95]], hemi: [0xffe9da, 0xc98a6a, 0.85], env: 0.42, lens: { y: 0.44, band: 0.3, blur: 0.5, dark: 0.42, glow: 0.5, tint: 0xfff4e8 } },
  entries: { start: { x: -5.1, z: 0.3, face: 1 }, door: { x: -5.1, z: 0.3, face: 1 } },
  walk: [[-5.9, 0.0, 4.5, 1.5]],
  build: buildShop, relabel,
  actors: (s, P) => ({ granny: { puppet: P.granny }, ...(s.flag('wob.free') ? {} : { wob: { puppet: P.wob } }), ...(P.gull ? { gull: { puppet: P.gull, name: 'who.mine' } } : {}) }),
  hotspots: [
    { id: 'door', kind: 'exit', box: [-5.55, 1.35, -2.8, 1.4, 2.7, 0.3], walk: [-5.4, 0.0], face: 0 },
    { id: 'doily', kind: 'item', box: [-4.05, 0.95, -1.6, 1.1, 0.5, 0.9], walk: [-4.0, 0.0], face: 0 },
    { id: 'basket', kind: 'item', box: [-2.55, 0.4, -1.4, 1.1, 0.9, 0.8], walk: [-2.5, 0.0], face: 0 },
    { id: 'portrait', box: [-1.75, 3.55, -2.8, 0.9, 1, 0.2], verb: 'look', walk: [-1.7, 0.2], face: 0 },
    { id: 'serving', box: [-0.9, 2.5, -2.75, 1.1, 0.9, 0.2], verb: 'look', walk: [-0.9, 0.2], face: 0 },
    { id: 'granny', kind: 'person', box: [1.3, 1.65, -1.5, 1.3, 1.5, 1], walk: [0.5, 0.2], face: 0.6, priority: 2 },
    { id: 'wob', kind: 'person', when: (s) => !s.flag('wob.free'), box: [3.1, 1.5, -0.85, 0.9, 1, 0.8], walk: [3.7, 0.25], face: -0.7, priority: 3 },
    { id: 'shelf', box: [2.6, 2.7, -2.5, 5, 1.9, 0.5], verb: 'look', walk: [2.4, 0.3], face: 0 },
    { id: 'hatch', box: [5.6, 0.5, 0.5, 1.9, 1.3, 1.2], walk: [4.5, 0.6], face: 1 },
    { id: 'scarf', box: [-1.2, 0.06, -0.25, 3.6, 0.15, 0.7], verb: 'look', walk: null, priority: -1 },
  ],
  update(s, dt, P) { const sh = U.shake.value; P.lamps.forEach((l, i) => { l.rotation.z = Math.sin(U.time.value * 1.1 + i) * 0.02 + Math.sin(U.time.value * 9) * sh * 0.14; }); P.puds.forEach((p, i) => { p.rotation.z = Math.sin(U.time.value * 12 + i) * sh * 0.1; }); P.wob.wobble = 0.35 + sh; },
};

const P = (s) => s.room.props;
doing({
  /** The spoon goes down through the skin, and up comes a coin. */
  *fish(s) {
    const p = P(s), sp = at(woodenSpoon(), -0.1, 1.7, -1.1, 0, 1.3); sp.rotation.set(Math.PI + 0.25, 0, 0.25); s.room.group.add(sp); s.pipChar.turn(0); s.pipChar.pose = 'up';
    s.tween(sp, { y: 1.15 }, 0.5); yield s.wait(0.5); s.sfx('squelch'); p.fount.skin.visible = false; for (let i = 0; i < 2; i++) { s.tween(sp, { x: 0.15 - i * 0.35 }, 0.4); yield s.wait(0.4); }
    s.tween(p.coin, { y: 1.9, x: -0.3, s: 0.75 }, 0.5, { ease: 'back' }); s.tween(sp, { y: 1.9 }, 0.5); s.sfx('pop'); yield s.wait(0.9); p.coin.visible = false; s.room.group.remove(sp); s.pipChar.pose = 'rest';
  },
  /** Mine signs for what is hers: everything. */
  *gullsign(s) { const g = P(s).gull; g.hop(1); g.flap = 0.8; yield s.wait(0.5); s.sfx('stamp'); g.squash(0.75); yield s.wait(0.5); },
  *gullon(s) {
    const g = P(s).gull, w = g.group.getWorldPosition(new s.V3()); s.sfx('flap'); g.flap = 1.4; const h = s.pipHead();
    s.tween(g.group, { x: (w.x + h.x) / 2, y: h.y + 1.6, z: (w.z + h.z) / 2 }, 0.5); yield s.wait(0.5); s.tween(g.group, { x: h.x, y: h.y, z: h.z }, 0.4, { ease: 'in' }); yield s.wait(0.4); aboard(s, g); s.pipChar.squash(0.6); s.sfx('pop'); s.setFlag('gullon'); yield s.wait(0.5);
  },
  /** MINE, said the mayor. */
  *crack(s) {
    const p = P(s), g = p.gull, h = s.pipHead(); g.mood('angry'); yield s.wait(0.5);
    s.ride(null); g.group.scale.setScalar(1); g.group.position.copy(h); s.room.group.add(g.group); g.flap = 1.3; s.sfx('flap'); const m = p.mayor.group.position;
    s.tween(g.group, { x: m.x, y: 3.4, z: m.z + 0.1 }, 0.55, { ease: 'out' }); yield s.wait(0.6); s.noise('mine'); s.tween(g.group, { y: 1.72 }, 0.22, { ease: 'in' }); yield s.wait(0.24);
    s.sfx('crack'); p.mayor.squash(0.6); p.crack.visible = true; p.mayor.key.visible = false; s.quake = 1; s.setFlag('cracked'); yield s.wait(0.5); s.loud(0.9); p.mayor.mood('shock');
    s.tween(g.group, { x: -4.05, y: 4, z: -1 }, 0.9); g.flap = 1.9; yield s.wait(0.9); s.tween(g.group, { y: 2.66, z: -1.68 }, 0.5); yield s.wait(0.5); g.mood('proud'); g.turn(0.5); s.setFlag('gullon', false);
    yield* runBlock(s, 'square.cracked');
    p.mayor.mood('calm'); s.setFlag('key.got'); s.give('key');
  },
  *openbook(s) { const r = P(s).reg; s.sfx('tick'); yield s.wait(0.25); s.sfx('pop'); s.tween(r.lock, { y: -1.2, rz: 2 }, 0.5, { ease: 'in' }); yield s.wait(0.5); r.lock.visible = false; s.sfx('creak'); s.tween(r.lid, { ry: -2.5 }, 1.1); s.shot(3.75, 1.5); yield s.wait(1.2); s.sfx('paper'); yield s.wait(0.4); s.shot(null); },
  *freewob(s) {
    const p = P(s); p.lid.visible = true; s.sfx('pop'); s.tween(p.lid, { y: 2.6, x: 3.6, rz: -0.9 }, 0.5, { ease: 'out' }); p.wob.hop(1.2); yield s.wait(0.55); p.lid.visible = false; s.sfx('boing');
    yield* runBlock(s, 'shop.freed'); p.wob.hop(1.6); s.sfx('boing'); yield s.wait(0.4); p.wob.group.visible = false; s.setFlag('wob.free'); s.give('wob'); s.bagWob(); yield s.wait(0.4);
  },
  *godown(s) {
    const p = P(s); yield* runBlock(s, 'shop.godown'); yield s.walk(4.5, 0.5); s.sfx('thump'); s.tween(p.chair, { x: 4.2, z: -0.2, ry: 0.6 }, 0.5); yield s.wait(0.4); s.sfx('paper'); s.tween(p.rug, { x: 6.9 }, 0.5); s.tween(p.rug2, { x: 6.9 }, 0.5); yield s.wait(0.5); s.sfx('creak'); s.tween(p.hatch, { rz: 1.9 }, 0.8); yield s.wait(0.9);
    yield s.walk(5.6, 0.5, true); s.pipChar.hop(0.8); yield s.wait(0.3); s.tween(s.pip, { y: -2.5 }, 0.5, { ease: 'in' }); s.sfx('whoosh'); yield s.wait(0.8); yield* s.nextChapter(3);
  },
});

puzzles(
  { id: 'served', ch: 2, ready: '!served !has:ticket', flags: ['saw.ticket'], do: [['square', 'machine', 'use'], ['shop', 'granny', 'talk', 'flip', 'bye']] },
  { id: 'served', ch: 2, ready: '!served has:ticket', flags: ['saw.ticket'], do: [['shop', 'granny', 'talk', 'flip', 'bye']] },
  { id: 'letterA', ch: 2, ready: '!letterA.done', do: [['shop', 'wob', 'letterA']] },
  { id: 'coin', ch: 2, ready: 'letterA.done !coin.got', do: [['square', 'fountain', 'spoon']] },
  { id: 'order', ch: 2, ready: 'letterA.done served coin.got !wob.free', do: [['shop', 'granny', 'talk', 'buy', 'bye']] },
  { id: 'letterB', ch: 2, ready: 'served !letterB.done', do: [['shop', 'granny', 'letterB']] },
  { id: 'letterC', ch: 2, ready: '!gullon !key.got', do: [['square', 'gull', 'letterC']] },
  { id: 'key', ch: 2, ready: 'gullon !key.got', flags: ['saw.key'], do: [['square', 'mayor', 'talk', 'head2']] },
  { id: 'register', ch: 2, ready: 'key.got !read.register', do: [['square', 'register', 'key']] },
  { id: 'down', ch: 2, ready: 'read.register letterB.done wob.free', do: [['shop', 'granny', 'talk', 'down']] },
);
