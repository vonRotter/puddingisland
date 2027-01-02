import * as THREE from 'three';
import { clay, sugar, jelly, mesh, box, ball, pill, pole, cream, flan, glaze, turned, rope, contact, rand } from './look.js';

// The people: a Face (eyes with lids, brows, and a painted mouth) on a body that breathes, hops, and turns.
//   p.mood('shock')   the face from now on        p.say(true)   the mouth moves
//   p.hop(k)          a jump                      p.squash(k)   a push from above
//   p.turn(dir)       -1 left, 1 right, 0 at the camera
//   p.head            where hats go, and where a bubble points

// ---------- faces ----------

const INK = '#3a2038', TONGUE = '#ff7f93', DARK = '#6b1f3d';
const arc = (c, pts, w = 12) => { c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = INK; c.beginPath(); c.moveTo(pts[0], pts[1]); if (pts.length === 6) c.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]); else c.bezierCurveTo(...pts.slice(2)); c.stroke(); };
const open = (c, rx, ry, { y = 64, tongue = 0.5, teeth = 0, flat = 0 } = {}) => {
  const lips = () => { c.beginPath(); if (flat) { c.moveTo(128 - rx, y - ry * 0.55); c.quadraticCurveTo(128, y - ry * 0.25, 128 + rx, y - ry * 0.55); c.bezierCurveTo(128 + rx, y + ry * 1.1, 128 - rx, y + ry * 1.1, 128 - rx, y - ry * 0.55); } else c.ellipse(128, y, rx, ry, 0, 0, 7); c.closePath(); };
  c.save(); lips(); c.fillStyle = DARK; c.fill(); c.clip();
  if (tongue) { c.fillStyle = TONGUE; c.beginPath(); c.ellipse(128, y + ry * 0.95, rx * 0.7, ry * tongue, 0, 0, 7); c.fill(); }
  if (teeth) { c.fillStyle = '#fffaf0'; c.fillRect(0, y - ry, 256, ry * teeth); }
  c.restore(); lips(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke();
};
/** Mouths on a 256 x 128 picture. */
const MOUTHS = {
  smile: (c) => arc(c, [78, 52, 128, 100, 178, 52]),
  flat: (c) => arc(c, [88, 64, 128, 64, 168, 64]),
  frown: (c) => arc(c, [82, 82, 128, 36, 174, 82]),
  smirk: (c) => arc(c, [88, 70, 140, 90, 176, 48]),
  small: (c) => arc(c, [110, 62, 128, 76, 146, 62], 10),
  o: (c) => open(c, 24, 30, { tongue: 0.3 }),
  oo: (c) => open(c, 40, 46, { tongue: 0.45 }),
  grin: (c) => open(c, 62, 44, { flat: 1, teeth: 0.72, tongue: 0.5 }),
  laugh: (c) => open(c, 78, 58, { flat: 1, teeth: 0.62, tongue: 0.75 }),
  talk1: (c) => open(c, 30, 15, { tongue: 0.5 }),
  talk2: (c) => open(c, 36, 30, { tongue: 0.55 }),
  talk3: (c) => open(c, 18, 20, { tongue: 0.3 }),
  wave: (c) => { c.lineWidth = 12; c.lineCap = 'round'; c.strokeStyle = INK; c.beginPath(); for (let x = 62; x <= 194; x += 4) c.lineTo(x, 64 + Math.sin((x - 62) / 10.5) * 10); c.stroke(); },
  tongue: (c) => { arc(c, [70, 48, 128, 84, 186, 48]); c.fillStyle = TONGUE; c.beginPath(); c.moveTo(112, 66); c.lineTo(164, 60); c.quadraticCurveTo(170, 118, 140, 120); c.quadraticCurveTo(112, 118, 112, 66); c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); arc(c, [139, 72, 141, 84, 140, 96], 5); },
  teeth: (c) => { open(c, 58, 24, { teeth: 2, tongue: 0 }); c.lineWidth = 5; c.strokeStyle = INK; for (let x = 84; x <= 172; x += 22) { c.beginPath(); c.moveTo(x, 42); c.lineTo(x, 86); c.stroke(); } c.beginPath(); c.moveTo(70, 64); c.lineTo(186, 64); c.stroke(); },
  gum: (c) => { arc(c, [84, 58, 128, 84, 172, 58], 16); arc(c, [98, 84, 128, 98, 158, 84], 6); arc(c, [104, 40, 128, 48, 152, 40], 6); },
  kiss: (c) => { arc(c, [136, 40, 112, 52, 134, 62], 10); arc(c, [134, 62, 112, 74, 136, 88], 10); },
  none: () => {},
};
// lid 0 open .. 1 shut, low: lower lid, px/py: where the eyes look, big: eye size, brow [height, tilt], arc: laughing eyes
export const MOODS = {
  calm: { lid: 0.12, mouth: 'small', brow: [0, 0] }, happy: { lid: 0, low: 0.25, mouth: 'smile', brow: [0.1, 0.1] }, glad: { arc: 1, mouth: 'grin', brow: [0.2, 0.15] },
  laugh: { arc: 1, mouth: 'laugh', brow: [0.3, 0.2] }, sad: { lid: 0.25, mouth: 'frown', brow: [0.1, 0.5], py: -0.3 }, angry: { lid: 0.3, mouth: 'frown', brow: [-0.25, -0.5] },
  stern: { lid: 0.35, mouth: 'flat', brow: [-0.2, -0.3] }, shock: { lid: -0.2, big: 1.18, small: 0.6, mouth: 'oo', brow: [0.5, 0.15] }, gasp: { lid: -0.1, big: 1.1, mouth: 'o', brow: [0.4, 0.2] },
  sly: { lid: 0.45, low: 0.2, mouth: 'smirk', brow: [-0.05, -0.2], px: 0.5 }, sleep: { lid: 1, mouth: 'small', brow: [0, 0.1] }, sleepy: { lid: 0.62, mouth: 'flat', brow: [0.1, 0.3] },
  strain: { lid: 0.15, low: 0.45, mouth: 'wave', brow: [0.35, 0.35] }, worry: { lid: 0, mouth: 'wave', brow: [0.3, 0.5] }, proud: { lid: 0.5, mouth: 'smirk', brow: [0.4, 0] },
  think: { lid: 0.2, mouth: 'small', brow: [0.3, -0.2], px: -0.4, py: 0.5 }, whisper: { lid: 0.1, mouth: 'talk3', brow: [0.25, 0.2] }, whistle: { lid: 0.3, mouth: 'kiss', brow: [0.35, 0], px: 0.7, py: 0.5 },
  // Faces for the straight-face contest
  cod: { lid: -0.3, big: 1.35, small: 0.55, apart: 1, mouth: 'o', brow: [0.7, 0] }, lick: { lid: 0, big: 1.05, mouth: 'tongue', cross: 1, brow: [0.4, 0.3] }, grump: { lid: 0.5, low: 0.2, mouth: 'frown', brow: [-0.35, -0.7] },
  gums: { lid: 0.55, low: 0.5, mouth: 'gum', brow: [0.3, 0.4] }, important: { lid: 0.62, mouth: 'kiss', brow: [0.8, 0], py: -0.4 }, stone: { lid: 0.34, mouth: 'flat', brow: [0, 0] }, teeth: { lid: -0.1, mouth: 'teeth', big: 1.1, brow: [0.3, -0.4] },
};

export class Face {
  /** r: eye radius; gap: half the distance between the eyes; skin: colour of the lids; mw: mouth width; my: mouth height below the eyes; curve: radius of the body there. */
  constructor({ r = 0.15, gap = 0.17, skin = 0xffc93c, brow = 0x3a2038, mw = 0.5, my = -0.26, curve = 0.45, mz = 0.02, cheeks = 0xff8fa8, pupil = 0x2b1a33, out = 0.55, tilt = 0, eyeZ = 0, fine = false } = {}) {
    this.g = new THREE.Group();
    this.o = { r, gap, out };
    this.eyes = []; this.brows = [];
    const white = clay(0xffffff, { rough: 0.2, bump: 0, mottle: 0, rim: 0.1, glow: 0 }), ink = clay(pupil, { rough: 0.12, bump: 0, mottle: 0, rim: 0.3 }), lidM = clay(skin, { rough: 0.5, bump: 0.05 }), lineM = clay(brow, { rough: 0.8, bump: 0 });
    for (const s of [-1, 1]) {
      const e = new THREE.Group(); e.position.set(s * gap, 0, eyeZ); e.rotation.y = s * 0.16;
      const b = new THREE.Group(); b.scale.set(r, r * 1.12, r * out); e.add(b);
      b.add(mesh(ball(1, ...(fine ? [60, 44] : [24, 18])), white, 0, 0, 0, { cast: false }));
      const p = new THREE.Group(); b.add(p);
      const pu = mesh(ball(0.5, ...(fine ? [56, 40] : [20, 14])), ink, 0, 0, 0.66, { cast: false, s: [1, 0.95, 0.75] }); p.add(pu);
      const shine = mesh(ball(0.15, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0.16, 0.2, 1.0, { cast: false, get: false }); p.add(shine);
      const dome = new THREE.SphereGeometry(1.07, fine ? 60 : 24, fine ? 30 : 12, 0, Math.PI * 2, 0, Math.PI / 2);
      const up = mesh(dome, lidM, 0, 0, 0, { cast: false }), low = mesh(dome, lidM, 0, 0, 0, { cast: false });
      b.add(up, low);
      const ar = mesh(new THREE.TorusGeometry(r * 0.8, r * 0.17, 8, 18, Math.PI), lineM, 0, -r * 0.3, r * out * 0.7, { cast: false }); e.add(ar);
      this.g.add(e);
      this.eyes.push({ e, b, p, pu, up, low, ar, s, shine: fine ? shine : null });
      const br = new THREE.Group(); br.position.set(s * gap, r * 1.5, r * out * 0.6 + eyeZ);
      br.add(mesh(pill(r * 0.16, r * 1.1), lineM, 0, 0, 0, { rz: Math.PI / 2, cast: false })); this.g.add(br); this.brows.push({ br, s, y: br.position.y });
    }
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128;
    this.cv = cv; this.tex = new THREE.CanvasTexture(cv); this.tex.colorSpace = THREE.SRGBColorSpace;
    const th = mw / curve, patch = new THREE.CylinderGeometry(curve, curve, mw / 2, 16, 1, true, -th / 2, th);
    const mo = new THREE.Mesh(patch, new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4 }));
    mo.position.set(0, my, mz - curve); mo.rotation.x = tilt; mo.renderOrder = 2;
    this.mouth = mo; this.g.add(mo);
    if (cheeks) for (const s of [-1, 1]) this.g.add(mesh(ball(r * 0.5, 14, 10), clay(cheeks, { rough: 0.9, bump: 0, glow: 0.3 }), s * (gap + r * 1.25), my * 0.55, mz - r * 0.55, { s: [1, 0.66, 0.35], cast: false }));
    this.now = { lid: 0, low: 0, px: 0, py: 0, big: 1, small: 1, by: 0, bt: 0, apart: 0, cross: 0 };
    this.look = [0, 0]; this.blink = 1 + Math.random() * 4; this.shut = 0;
    this.talking = false; this.tt = 0; this.sylMouth = '';
    this.set('calm'); this.update(1);
  }
  set(m) { if (MOODS[m]) { this.mood = m; this.m = MOODS[m]; } }
  draw(name) {
    if (this.drawn === name) return;
    this.drawn = name;
    const c = this.cv.getContext('2d'); c.clearRect(0, 0, 256, 128); (MOUTHS[name] || MOUTHS.small)(c); this.tex.needsUpdate = true;
  }
  update(dt) {
    const n = this.now, m = this.m, k = Math.min(1, dt * 16), to = (key, v) => { n[key] += (v - n[key]) * k; };
    if ((this.blink -= dt) < 0) { this.blink = 2 + Math.random() * 4; this.shut = (m.lid ?? 0) < 0 ? 0 : 0.13; } // (the startled do not blink)
    this.shut -= dt;
    to('lid', m.lid ?? 0); to('low', m.low ?? 0); to('px', (m.px ?? 0) + this.look[0]); to('py', (m.py ?? 0) + this.look[1]); to('big', m.big ?? 1); to('small', m.small ?? 1); to('by', m.brow?.[0] ?? 0); to('bt', m.brow?.[1] ?? 0); to('apart', m.apart ?? 0); to('cross', m.cross ?? 0);
    const { r, gap } = this.o, lid = this.shut > 0 ? 1 : n.lid;
    for (const e of this.eyes) {
      const a = !!m.arc; e.b.visible = !a; e.ar.visible = a;
      e.b.scale.set(r * n.big, r * 1.12 * n.big, r * this.o.out * n.big); e.e.position.x = e.s * gap * (1 + n.apart * 0.22);
      e.pu.scale.set(n.small, 0.95 * n.small, 0.75);
      e.p.rotation.y = THREE.MathUtils.clamp(n.px * 0.55 - e.s * n.cross * 0.6, -0.75, 0.75); e.p.rotation.x = -n.py * 0.45;
      e.up.rotation.x = -1.25 + lid * 2.0; e.low.rotation.x = Math.PI + 1.25 - n.low * 1.3 - (lid > 0.9 ? 0.55 : 0); e.up.visible = lid > 0.02; if (e.shine) e.shine.visible = lid < 0.42; e.low.visible = n.low > 0.04 || lid > 0.9;
    }
    for (const b of this.brows) { b.br.position.y = b.y + n.by * r * 0.6; b.br.position.x = b.s * gap * (1 + n.apart * 0.22); b.br.rotation.z = -b.s * n.bt * -0.6 * -1; }
    if (this.talking) { if ((this.tt -= dt) < 0) { this.tt = 0.07 + Math.random() * 0.08; const l = ['talk1', 'talk2', 'talk3', 'small', m.arc ? 'laugh' : 'talk2']; this.sylMouth = l[Math.floor(Math.random() * l.length)]; } this.draw(this.sylMouth); } else this.draw(m.mouth);
  }
}

// ---------- bodies ----------

export class Puppet {
  /** body: everything that squashes; top: height of the head; feet, hands: meshes that step and wave. */
  constructor({ body, face, top, feet = [], hands = [], front = 0.62, wide = 0.5, sway = 1, lift = 0.55 }) {
    this.group = new THREE.Group(); this.pivot = new THREE.Group(); this.group.add(this.pivot); this.pivot.add(body);
    this.body = body; this.face = face; this.top = top; this.feet = feet; this.hands = hands; this.o = { front, sway, lift };
    for (const f of feet) { this.group.add(f); f.userData.at = f.position.clone(); }
    for (const h of hands) { this.pivot.add(h); h.userData.at = h.position.clone(); }
    this.head = new THREE.Group(); this.head.position.y = top; this.pivot.add(this.head);
    this.group.add(contact([wide * 1.5, wide * 1.1]));
    this.yaw = this.targetYaw = 0; this.sq = 1; this.vq = 0; this.y = 0; this.vy = 0; this.step = 0; this.t = Math.random() * 9; this.pose = 'rest'; this.base = 'calm';
  }
  turn(d) { this.targetYaw = d * this.o.front; }
  faceSide(d) { this.turn(d >= 0 ? 1 : -1); }
  mood(m, keep = true) { this.face?.set(m); if (keep) this.base = m; }
  say(on) { if (this.face) this.face.talking = on; }
  squash(k) { this.sq = k; }
  hop(k = 1) { this.vy = 2.6 * k; }
  update(dt, { moving = 0 } = {}) {
    this.t += dt; this.step += dt * 11 * moving;
    let d = this.targetYaw - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.yaw += d * Math.min(1, dt * 12); this.group.rotation.y = this.yaw;
    if (this.vy || this.y > 0) { this.y += this.vy * dt; this.vy -= 12 * dt; if (this.y <= 0) { this.y = 0; this.vy = 0; this.sq = 0.86; } }
    this.vq += (1 + Math.sin(this.t * 1.9) * 0.012 * this.o.sway + (this.face?.talking ? Math.sin(this.t * 19) * 0.018 : 0) - this.sq) * 260 * dt; this.vq *= Math.exp(-11 * dt); this.sq += this.vq * dt; this.sq = THREE.MathUtils.clamp(this.sq, 0.5, 1.5);
    const w = 1 / Math.sqrt(this.sq); this.pivot.scale.set(w, this.sq, w);
    const st = Math.sin(this.step) * moving;
    this.pivot.position.y = this.y + Math.abs(st) * 0.07; this.pivot.rotation.z = st * 0.07; this.pivot.rotation.x = moving * 0.06;
    this.feet.forEach((f, i) => { const s = i % 2 ? -1 : 1, a = f.userData.at; f.position.set(a.x, a.y + Math.max(0, st * s) * 0.14 + this.y, a.z + st * s * 0.16); });
    this.hands.forEach((h, i) => { const s = i % 2 ? -1 : 1, a = h.userData.at, up = this.pose === 'up' ? this.o.lift : this.pose === 'hush' && i === 0 ? 0.35 : 0;
      h.position.lerp(_v.set(a.x * (this.pose === 'hush' && i === 0 ? 0.3 : 1), a.y + up + Math.sin(this.t * 2 + i * 2) * 0.012 + (this.pose === 'up' ? Math.sin(this.t * 14 + i) * 0.05 : 0), a.z - st * s * 0.16 + (this.face?.talking ? Math.sin(this.t * 6 + i * 2.5) * 0.05 : 0)), Math.min(1, dt * 12)); });
    this.face?.update(dt);
    this.tick?.(dt, this.t);
  }
}
const _v = new THREE.Vector3();

const darker = (c, k) => new THREE.Color(c).multiplyScalar(k).getHex();
const pair = (f) => [f(-1), f(1)];

/** The Sea Post's cap. */
export function postCap() {
  const g = new THREE.Group(), blue = clay(0x2f5fa8, { rough: 0.9, bump: 0.25, scale: 14 });
  g.add(mesh(turned((v, a) => [0.3 + 0.1 * Math.sin(v * Math.PI * 0.5) * (v < 0.99 ? 1 : 0) - (v > 0.7 ? (v - 0.7) * 1.3 : 0), v * 0.2 + Math.cos(a) * 0.05 * v], 12, 40), blue, 0, 0, 0, { rx: -0.08 }));
  g.add(mesh(new THREE.CylinderGeometry(0.305, 0.3, 0.085, 36, 1, true), clay(0x1d2f5c, { rough: 0.8, side: THREE.DoubleSide }), 0, 0.02, 0));
  const peak = new THREE.SphereGeometry(0.33, 28, 8, 0, Math.PI, Math.PI * 0.4, Math.PI * 0.12);
  g.add(mesh(peak, sugar(0x1a1f38, { side: THREE.DoubleSide }), 0, -0.085, 0.07, { s: [1, 0.9, 1.05] }));
  g.add(mesh(box(0.15, 0.1, 0.03, 0.02), sugar(0xffd45e, { metal: 0.4 }), 0, 0.085, 0.31, { rx: -0.1 }));
  return g;
}

/** Pip: a bean in the service of the Sea Post. */
export function makePip(color = 0xffc93c) {
  const b = new THREE.Group(), skin = clay(color, { to: darker(color, 0.82), y0: -0.6, y1: 0.1, glow: 0.2, bump: 0.08 });
  b.add(mesh(pill(0.41, 0.4), skin, 0, 0.64, 0));
  const face = new Face({ r: 0.135, gap: 0.155, skin: color, mw: 0.56, my: -0.2, curve: 0.425, mz: 0.065 });
  face.g.position.set(0, 0.86, 0.36); b.add(face.g);
  const strap = clay(0x8a4f2b, { bump: 0.3, scale: 16 });
  b.add(mesh(new THREE.TorusGeometry(0.455, 0.028, 8, 40), strap, 0, 0.47, 0, { rx: Math.PI / 2, ry: 0.5, s: [0.97, 0.97, 1.5] }));
  const bag = new THREE.Group(); bag.position.set(-0.44, 0.3, 0.05); bag.rotation.z = 0.1;
  bag.add(mesh(box(0.2, 0.34, 0.42, 0.06), strap), mesh(box(0.23, 0.2, 0.44, 0.05), clay(0xa8643a, { bump: 0.3, scale: 16 }), 0, 0.09, 0), mesh(ball(0.03), sugar(0xffd45e), -0.125, 0.02, 0));
  b.add(bag);
  const dark = clay(darker(color, 0.62)), feet = pair((s) => mesh(ball(0.13, 18, 12), dark, s * 0.17, 0.07, 0.05, { s: [1, 0.62, 1.4] })), hands = pair((s) => mesh(ball(0.095, 16, 12), skin, s * 0.5, 0.5, 0.14));
  const p = new Puppet({ body: b, face, top: 1.2, feet, hands, wide: 0.45, front: 0.72 });
  p.bag = bag; p.cap = postCap(); p.cap.position.set(0.02, 1.13, 0.02); p.cap.rotation.set(-0.05, 0, -0.1); b.add(p.cap);
  return p;
}

/** Furry ball: many small tufts on a lumpy body. */
function fur(r, color, { n = 420, seed = 4, sy = 1, tip = null } = {}) {
  const g = new THREE.Group(), R = rand(seed), m = clay(color, { rough: 0.95, glow: 0.3, bump: 0.3, to: darker(color, 0.7), y0: -r, y1: r * 0.4 });
  g.add(mesh(ball(r, 36, 26), m, 0, 0, 0, { s: [1, sy, 1] }));
  const cone = new THREE.ConeGeometry(r * 0.085, r * 0.3, 5).translate(0, r * 0.1, 0), im = new THREE.InstancedMesh(cone, clay(tip ?? color, { rough: 0.95, glow: 0.35, bump: 0 }), n), o = new THREE.Object3D(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3();
  let k = 0;
  for (let i = 0; i < n * 3 && k < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / (n * 1.25), q = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996; if (y < -1) break;
    v.set(Math.cos(a) * q, y, Math.sin(a) * q); if (v.z > 0.72 && v.y > -0.35 && v.y < 0.62) continue; // (the face stays clear)
    o.position.copy(v).multiplyScalar(r * 0.97); o.position.y *= sy; v.y += -0.55; v.x += (R() - 0.5) * 0.5; v.normalize(); o.quaternion.setFromUnitVectors(up, v); o.scale.setScalar(0.7 + R() * 0.7); o.updateMatrix(); im.setMatrixAt(k++, o.matrix);
  }
  im.count = k; im.castShadow = true; im.receiveShadow = true; g.add(im);
  return g;
}

/** Grumbleton: a great deal of harbour master in very little uniform. */
export function makeGrum() {
  const b = new THREE.Group(), r = 0.82, col = 0x7a55c7, body = fur(r, col, { n: 520, tip: 0x8d68dc }); body.position.y = 0.95; b.add(body);
  const navy = clay(0x24356e, { rough: 0.9, bump: 0.3, scale: 12 }), gold = sugar(0xffcf52, { metal: 0.35 });
  b.add(mesh(turned((v, a) => { const y = -0.52 + v * 0.5, q = Math.sqrt(r * r - y * y) + 0.05 + 0.02 * Math.sin(a * 9); return [q * (v === 0 ? 0.96 : 1), 0.95 + y - (Math.cos(a) > 0.96 ? 0.02 : 0)]; }, 10, 72), clay(0x24356e, { rough: 0.9, bump: 0.3, scale: 12, side: THREE.DoubleSide })));
  for (let i = 0; i < 2; i++) b.add(mesh(ball(0.045), gold, i * 0.03, 0.5 + i * 0.14, 0.745 + i * 0.05, { s: [1, 1, 0.5] }));
  for (const s of [-1, 1]) { b.add(mesh(box(0.3, 0.07, 0.22, 0.03), gold, s * 0.72, 1.0, 0.16, { rz: -s * 0.5 })); b.add(mesh(new THREE.ConeGeometry(0.1, 0.3, 14), sugar(0xffe2a0), s * 0.46, 1.68, 0, { rz: -s * 0.5 })); }
  const face = new Face({ r: 0.2, gap: 0.22, skin: 0x6a48b4, mw: 0.74, my: -0.37, curve: 0.8, mz: 0.19, cheeks: 0xc07be0, brow: 0x2b1745 }); face.g.position.set(0, 1.18, 0.72); b.add(face.g);
  // a moustache, and under it the mouth
  const mu = clay(0x3b2266, { rough: 0.95, bump: 0.5, scale: 18 }); for (const s of [-1, 1]) b.add(mesh(turned((v) => [0.085 * Math.sin(Math.PI * Math.min(1, v * 1.05)) + 0.004, v * 0.42], 12, 14), mu, s * 0.02, 1.0, 0.86, { rz: -s * 1.75, rx: 0.1, s: [1, 1, 0.8] }));
  const cap = new THREE.Group(); cap.position.set(0.1, 1.76, 0.08); cap.rotation.z = -0.16;
  cap.add(mesh(new THREE.CylinderGeometry(0.25, 0.18, 0.13, 30), clay(0xf7f2e6, { rough: 0.9 }), 0, 0.1, 0), mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.07, 30), navy, 0, 0.02, 0), mesh(ball(0.035), gold, 0, 0.08, 0.21), mesh(new THREE.SphereGeometry(0.2, 22, 6, 0, Math.PI, Math.PI * 0.42, Math.PI * 0.1), sugar(0x14182e, { side: THREE.DoubleSide }), 0, -0.03, 0.05)); b.add(cap);
  const feet = pair((s) => mesh(ball(0.19, 18, 12), sugar(0xff9f43, { rough: 0.5 }), s * 0.3, 0.1, 0.12, { s: [1, 0.6, 1.45] })), hands = pair((s) => mesh(ball(0.16, 18, 14), clay(col, { bump: 0.4, scale: 12 }), s * 0.92, 0.66, 0.26));
  const p = new Puppet({ body: b, face, top: 1.86, feet, hands, wide: 0.8, front: 0.5 }); p.cap = cap; return p;
}

/** Granny Grumbleton: small, round, glasses, a bun with two knitting needles in it. */
export function makeGranny() {
  const b = new THREE.Group(), r = 0.56, body = fur(r, 0xa98bd6, { n: 320, tip: 0xbda3e6 }); body.position.y = 0.66; b.add(body);
  b.add(mesh(turned((v, a) => { const y = -0.42 + v * 0.42; return [Math.sqrt(r * r - y * y) + 0.05 + 0.035 * Math.abs(Math.sin(a * 11)) * (1 - v), 0.66 + y]; }, 10, 88), clay(0xe8607e, { rough: 0.95, bump: 0.6, scale: 20, side: THREE.DoubleSide })));
  b.add(mesh(turned((v, a) => { const y = -0.06 + v * 0.2; return [Math.sqrt(r * r - y * y) + 0.07 - v * 0.05, 0.66 + y - 0.06 * Math.abs(Math.sin(a * 6)) * (1 - v) * 0.6]; }, 8, 72), clay(0xfff1de, { rough: 0.95, bump: 0.7, scale: 24, side: THREE.DoubleSide })));
  const hair = clay(0xf4eefc, { rough: 0.9, bump: 0.7, scale: 14 });
  b.add(mesh(ball(0.46, 28, 18), hair, 0, 0.96, -0.1, { s: [1.05, 0.72, 0.95] }), mesh(ball(0.23), hair, 0, 1.36, -0.08, { s: [1, 0.85, 1] }));
  for (const s of [-1, 1]) { b.add(mesh(pole(0.014, 0.66), clay(0xc98b4a), s * 0.02, 1.1, -0.1, { rz: s * 0.9 }), mesh(ball(0.045), sugar(s > 0 ? 0xff6b8a : 0x6fd6c2), -s * 0.53, 1.51, -0.1)); }
  const face = new Face({ r: 0.125, gap: 0.16, skin: 0x9678c6, mw: 0.36, my: -0.22, curve: 0.58, mz: 0.175, brow: 0xe8def7 }); face.g.position.set(0, 0.82, 0.48); b.add(face.g);
  for (const s of [-1, 1]) b.add(mesh(new THREE.TorusGeometry(0.16, 0.016, 10, 30), sugar(0xe8b64a, { metal: 0.5 }), s * 0.16, 0.81, 0.58, { ry: s * 0.12 }));
  const feet = pair((s) => mesh(ball(0.11, 16, 12), clay(0xd9527a, { bump: 0.5, scale: 20 }), s * 0.2, 0.06, 0.1, { s: [1, 0.66, 1.5] })), hands = pair((s) => mesh(ball(0.095, 14, 10), clay(0xa98bd6), s * 0.6, 0.5, 0.26));
  return new Puppet({ body: b, face, top: 1.62, feet, hands, wide: 0.55, front: 0.5 });
}

/** Mayor Brulé: custard in a dish, with a sugar top that has never been touched. And a key. */
export function makeMayor() {
  const b = new THREE.Group(), dish = clay(0xfbf3ea, { rough: 0.2, bump: 0.02, mottle: 0.03 });
  b.add(mesh(turned((v, a) => { const k = Math.min(1, v * 1.12); return [(0.44 + 0.12 * k) * (1 + 0.028 * Math.cos(a * 24) * (k > 0.1 && k < 0.92 ? 1 : 0)) - (v > 0.9 ? (v - 0.9) * 0.8 : 0), 0.24 + Math.min(1, v * 1.06) * 0.62]; }, 20, 144), dish));
  b.add(mesh(flan(0.5, 0.45, 0.78, { flutes: 2, depth: 0, soft: 0.2 }), jelly(0xffd98a, { to: 0xf3b85c, y0: 0, y1: 0.5 }), 0, 0.78, 0));
  const top = mesh(turned((v, a) => (v > 0.99 ? [0, 0.075] : [0.475 * (1 - Math.pow(v, 3)) + 0.02 * Math.sin(a * 5), 0.055 * Math.sin(v * 1.6) + 0.02]), 10, 48), sugar(0xa9541a, { rough: 0.08, mottle: 0.7, scale: 5, bump: 0.15 }), 0, 1.5, 0); b.add(top);
  const key = makeKey(0.5); key.position.set(0.06, 1.6, 0.14); key.rotation.set(-1.2, 0.2, 0.7); b.add(key);
  const chain = sugar(0xffc93c, { metal: 0.5, rough: 0.25 }); for (let i = -6; i <= 6; i++) { const a = i * 0.16; b.add(mesh(new THREE.TorusGeometry(0.042, 0.014, 6, 12), chain, Math.sin(a) * 0.56, 0.96 - Math.cos(i * 0.24) * 0.13, Math.cos(a) * 0.56, { ry: a + (i % 2) * 1.2 })); }
  b.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.03, 24), chain, 0, 0.72, 0.6, { rx: Math.PI / 2 }));
  const face = new Face({ r: 0.105, gap: 0.14, skin: 0xf0bd68, mw: 0.32, my: -0.19, curve: 0.5, mz: 0.1, cheeks: 0xffa27a, brow: 0x8a4a1c }); face.g.position.set(0, 1.26, 0.43); b.add(face.g);
  b.add(mesh(new THREE.TorusGeometry(0.14, 0.014, 10, 30), chain, 0.145, 1.26, 0.52, { ry: 0.12 }));
  const feet = pair((s) => mesh(ball(0.1, 16, 12), sugar(0x2b2340), s * 0.17, 0.06, 0.08, { s: [1, 0.7, 1.5] })), hands = pair((s) => mesh(ball(0.085, 14, 10), clay(0xfbf3ea), s * 0.68, 0.72, 0.24));
  for (const s of [-1, 1]) b.add(mesh(pole(0.05, 0.24), clay(0x3b3560), s * 0.17, 0.06, 0.02));
  const p = new Puppet({ body: b, face, top: 1.66, feet, hands, wide: 0.55, front: 0.5 }); p.key = key; p.sugar = top; return p;
}

export function makeKey(s = 1) {
  const g = new THREE.Group(), m = sugar(0xffd04a, { metal: 0.6, rough: 0.2 });
  g.add(mesh(new THREE.TorusGeometry(0.1, 0.03, 10, 24), m, 0, 0.24, 0), mesh(pole(0.026, 0.36), m, 0, -0.2, 0), mesh(box(0.11, 0.045, 0.045, 0.01), m, 0.06, -0.16, 0), mesh(box(0.08, 0.045, 0.045, 0.01), m, 0.05, -0.08, 0));
  g.scale.setScalar(s); return g;
}

/** Wobbles: one pudding, with a cherry. */
export function makeWobbles() {
  const b = new THREE.Group(), pink = jelly(0xff8ea6, { to: 0xe85f86, y0: 0, y1: 0.4, wob: 2 });
  b.add(mesh(flan(0.34, 0.25, 0.5, { flutes: 10, depth: 0.05 }), pink, 0, 0.03, 0));
  const gl = mesh(glaze(0.235, { thick: 0.05, drip: 0.2, seed: 3, slope: 0.16 }), sugar(0x9b2f4f, { wob: 2 }), 0, 0.52, 0); b.add(gl);
  b.add(mesh(cream(0.13, 0.2), clay(0xfffaf0, { rough: 0.7 }), 0, 0.55, 0), mesh(ball(0.075), sugar(0xe0213f), 0.01, 0.75, 0), mesh(rope([[0, 0.8, 0], [0.03, 0.9, 0], [0.1, 0.96, 0.01]], 0.009), clay(0x5c7a2c)));
  const face = new Face({ r: 0.08, gap: 0.1, skin: 0xef6f90, mw: 0.24, my: -0.13, curve: 0.32, mz: 0.03, cheeks: 0xff5f86 }); face.g.position.set(0, 0.33, 0.275); b.add(face.g);
  const p = new Puppet({ body: b, face, top: 0.95, wide: 0.36, front: 0.45, sway: 4 });
  p.wobble = 0; p.tick = (dt, t) => { p.pivot.rotation.z = Math.sin(t * 9) * (0.03 + p.wobble * 0.16); p.pivot.rotation.x = Math.cos(t * 7.3) * (0.015 + p.wobble * 0.1); };
  return p;
}

/** Mine, the seagull. socks: how many of the four are left on. */
export function makeGull({ socks = true } = {}) {
  const b = new THREE.Group(), w = clay(0xffffff, { rough: 0.85, bump: 0.25, scale: 12, glow: 0.25, mottle: 0.05 }), grey = clay(0x9fb0c8, { rough: 0.85, bump: 0.4, scale: 10 });
  b.add(mesh(ball(0.25, 26, 18), w, 0, 0.44, -0.04, { s: [0.95, 0.92, 1.25], rx: -0.15 }), mesh(ball(0.17, 24, 16), w, 0, 0.72, 0.14));
  b.add(mesh(new THREE.ConeGeometry(0.11, 0.3, 12), grey, 0, 0.45, -0.4, { rx: -1.75, s: [1.2, 1, 0.45] }));
  const wings = pair((s) => { const g = new THREE.Group(); g.position.set(s * 0.21, 0.52, 0.02); g.add(mesh(ball(0.2, 20, 14), grey, 0, -0.06, -0.1, { s: [0.28, 0.72, 1.35], rx: 0.2 })); b.add(g); return g; });
  const beak = new THREE.Group(); beak.position.set(0, 0.69, 0.28); beak.add(mesh(new THREE.ConeGeometry(0.055, 0.22, 14), sugar(0xffb02e), 0, 0.012, 0.08, { rx: Math.PI / 2, s: [1, 1, 0.8] }), mesh(ball(0.02), clay(0xd6452f), 0, -0.02, 0.15)); b.add(beak);
  const face = new Face({ r: 0.058, gap: 0.075, skin: 0xe8eef6, mw: 0.1, my: -0.1, curve: 0.2, mz: -0.1, cheeks: 0, brow: 0x5c6b85, out: 0.7 }); face.g.position.set(0, 0.775, 0.265); face.mouth.visible = false; b.add(face.g);
  const legs = []; for (const s of [-1, 1]) { const l = new THREE.Group(); l.position.set(s * 0.1, 0, 0); l.add(mesh(pole(0.018, 0.26), sugar(0xff9b3d), 0, 0, 0), mesh(box(0.13, 0.03, 0.19, 0.015), sugar(0xff9b3d), 0, 0.016, 0.05)); legs.push(l); }
  const p = new Puppet({ body: b, face, top: 0.92, feet: legs, wide: 0.28, front: 0.75 });
  p.socks = []; if (socks) for (let i = 0; i < 4; i++) { const k = makeSock([0xff6b8a, 0x6fd6c2, 0xffd25a, 0x8f8bf0][i], 0.72); if (i < 2) { k.position.set(0, 0.02, 0.0); legs[i].add(k); } else { k.position.set(i === 2 ? -0.06 : 0.07, 0.86, 0.1); k.rotation.set(0.3, 0, i === 2 ? 2.6 : -2.7); b.add(k); } p.socks.push(k); }
  p.flap = 0; p.beak = beak; p.tick = (dt, t) => { p.flap = Math.max(0, p.flap - dt); const f = p.flap > 0 ? Math.sin(t * 26) * 0.9 - 0.6 : Math.sin(t * 2) * 0.03; wings[0].rotation.z = f; wings[1].rotation.z = -f; beak.rotation.x = face.talking ? Math.abs(Math.sin(t * 16)) * -0.3 : 0; };
  return p;
}
export function makeSock(color = 0xff6b8a, s = 1) {
  const g = new THREE.Group(), m = clay(color, { rough: 0.98, bump: 0.8, scale: 30 }), w = clay(0xfff3df, { rough: 0.98, bump: 0.8, scale: 30 });
  g.add(mesh(pole(0.055, 0.2, 0.06), m), mesh(ball(0.06), m, 0, 0.01, 0), mesh(pill(0.056, 0.1), m, 0, 0.005, 0.06, { rx: Math.PI / 2 }), mesh(ball(0.058), w, 0, 0.005, 0.12), mesh(pole(0.069, 0.05), w, 0, 0.17, 0), mesh(new THREE.TorusGeometry(0.06, 0.012, 8, 20), w, 0, 0.1, 0, { rx: Math.PI / 2 }));
  g.scale.setScalar(s); return g;
}

/** Stan: a rock. */
export function makeStan() {
  const b = new THREE.Group(), g = new THREE.IcosahedronGeometry(0.62, 5), a = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const n = Math.sin(v.x * 5 + 1) * 0.05 + Math.sin(v.y * 7 + v.z * 4) * 0.05 + Math.sin(v.z * 9) * 0.02; v.multiplyScalar(1 + n); v.y = Math.max(-0.42, v.y); a.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); b.add(mesh(g, clay(0x9a98a6, { rough: 0.95, bump: 0.8, scale: 6, mottle: 0.5, rim: 0.2 }), 0, 0.42, 0, { s: [1.05, 1.1, 0.9] }));
  b.add(mesh(ball(0.14), clay(0x7ea85a, { bump: 0.9, scale: 20 }), -0.35, 0.95, 0.05, { s: [1.5, 0.45, 1.1] }));
  const bow = sugar(0xd0324e, { rough: 0.5 }); for (const s of [-1, 1]) b.add(mesh(new THREE.ConeGeometry(0.1, 0.18, 14), bow, s * 0.1, 0.26, 0.58, { rz: s * Math.PI / 2 })); b.add(mesh(ball(0.045), bow, 0, 0.26, 0.6));
  const p = new Puppet({ body: b, face: null, top: 1.08, wide: 0.66, sway: 0 }); p.hop = () => {}; return p;
}

/** Clawdia: a crab in a raincoat hat. */
export function makeClawdia() {
  const b = new THREE.Group(), red = sugar(0xf0533a, { rough: 0.35, to: 0xffa27a, y0: -0.2, y1: 0.05 });
  b.add(mesh(ball(0.36, 30, 20), red, 0, 0.34, 0, { s: [1.25, 0.72, 0.9] }));
  for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) b.add(mesh(rope([[s * 0.32, 0.3, 0.1 - i * 0.14], [s * (0.56 + i * 0.02), 0.34, 0.14 - i * 0.18], [s * (0.68 + i * 0.03), 0.02, 0.18 - i * 0.22]], 0.032, 12), red)); b.add(mesh(pole(0.025, 0.2), red, s * 0.13, 0.52, 0.16)); }
  const claws = pair((s) => { const g = new THREE.Group(); g.position.set(s * 0.6, 0.5, 0.26); g.add(mesh(ball(0.15, 18, 14), red, 0, 0, 0, { s: [0.9, 1.15, 0.7] }), mesh(new THREE.TorusGeometry(0.1, 0.05, 10, 16, Math.PI * 1.25), red, 0, 0.19, 0, { rz: 0.9 })); return g; });
  const face = new Face({ r: 0.1, gap: 0.13, skin: 0xe0452e, mw: 0.3, my: -0.36, curve: 0.42, mz: 0.155, cheeks: 0xff8d6a }); face.g.position.set(0, 0.74, 0.19); b.add(face.g);
  const hat = new THREE.Group(); hat.position.set(0, 0.62, -0.06); hat.add(mesh(turned((v) => [v < 0.5 ? 0.34 - v * 0.34 : 0.19 * Math.cos((v - 0.5) * Math.PI), 0.0 + (v < 0.5 ? v * 0.06 : 0.03 + Math.sin((v - 0.5) * Math.PI) * 0.16)], 14, 36), sugar(0xffd23f, { side: THREE.DoubleSide }))); b.add(hat);
  const p = new Puppet({ body: b, face, top: 0.95, hands: claws, wide: 0.6, front: 0.25, lift: 0.16 }); p.hat = hat; return p;
}

/** Digby the mole. */
export function makeDigby() {
  const b = new THREE.Group(), f = clay(0x5a4a58, { rough: 0.98, bump: 0.7, scale: 16, glow: 0.3 });
  b.add(mesh(pill(0.36, 0.3), f, 0, 0.55, 0), mesh(ball(0.22, 20, 14), clay(0x85707f, { bump: 0.6, scale: 16 }), 0, 0.42, 0.22, { s: [1, 1.2, 0.7] }), mesh(new THREE.ConeGeometry(0.15, 0.34, 20), f, 0, 0.74, 0.42, { rx: 1.45 }), mesh(ball(0.075), sugar(0xff7a95), 0, 0.72, 0.6));
  for (const s of [-1, 1]) b.add(mesh(rope([[s * 0.06, 0.7, 0.54], [s * 0.2, 0.72, 0.56], [s * 0.32, 0.68, 0.52]], 0.006, 8), clay(0xefe6ee)));
  const face = new Face({ r: 0.066, gap: 0.13, skin: 0x4c3e4a, mw: 0.26, my: -0.3, curve: 0.36, mz: 0.09, cheeks: 0, brow: 0x2b2130 }); face.g.position.set(0, 0.86, 0.32); b.add(face.g);
  const he = new THREE.Group(); he.position.set(0, 0.98, 0); he.add(mesh(new THREE.SphereGeometry(0.37, 28, 12, 0, 7, 0, Math.PI / 2), sugar(0xffc22e), 0, -0.04, 0, { s: [1, 0.8, 1] }), mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.03, 30), sugar(0xffc22e), 0, -0.04, 0.02), mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.09, 20), clay(0x5a5a66), 0, 0.1, 0.34, { rx: Math.PI / 2 }), mesh(ball(0.07), clay(0xfff2b0, { emissive: 0xffe9a0, ei: 2.2 }), 0, 0.1, 0.37, { s: [1, 1, 0.5] })); b.add(he);
  const pinkM = clay(0xff9fb0), feet = pair((s) => mesh(ball(0.11, 14, 10), pinkM, s * 0.16, 0.06, 0.08, { s: [1, 0.6, 1.5] })), hands = pair((s) => { const g = new THREE.Group(); g.position.set(s * 0.46, 0.46, 0.24); g.add(mesh(ball(0.1), pinkM, 0, 0, 0, { s: [0.7, 1, 1] })); for (let i = -1; i < 2; i++) g.add(mesh(new THREE.ConeGeometry(0.022, 0.12, 8), clay(0xfff3df), 0, -0.1, i * 0.055, { rx: Math.PI })); return g; });
  const p = new Puppet({ body: b, face, top: 1.4, feet, hands, wide: 0.45, front: 0.55 }); p.helmet = he; return p;
}

/** Pip's feet in two of the seagull's socks. */
export function putSocks(p) {
  if (p.socksOn) return;
  p.socksOn = true;
  p.feet.forEach((f, i) => { const k = makeSock([0xff6b8a, 0x6fd6c2][i], 1); k.scale.set(2.1, 2.1 / 0.62 * 0.8, 1.55); k.position.set(0, -0.07, -0.02); f.add(k); });
}
