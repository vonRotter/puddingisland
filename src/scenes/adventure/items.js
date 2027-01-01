import * as THREE from 'three';
import * as P from './props.js';
import { environment } from './look.js';
import { rule } from './skip.js';
import { makeWobbles } from './puppet.js';

// What Pip can carry: a model (also the picture in the bar) and how it is turned for the picture. What Pip says about it,
// and what it does together with other things, is in strings.js and the story files (@item.<id>.look, @item.<a>+<b>).
// useOn lines: @<room>.<thing>.<item>, or @<thing>.<item>, or @gen.<item>.
// look: a script instead of lines.

export const ITEMS = {
  parcel: { model: (s) => P.parcel(!!s?.flag('quiet')), key: (s) => (s?.flag('quiet') ? 'parcel2' : 'parcel'), rx: 0.35, ry: -0.5 },
  pen: { model: P.postPen, rz: -0.6, ry: 0.4 },
  spoon: { model: P.woodenSpoon, rz: -0.65, ry: 0.2 },
  book: { model: P.ruleBook, rx: 0.15, ry: 0.5, look: function* look(s) { s.sfx('paper'); yield s.say('note', rule(s)); } },
  form: { model: (s) => P.form9(!!s?.flag('stampd')), key: (s) => (s?.flag('stampd') ? 'form2' : 'form'), rx: -0.1, ry: 0.25, rz: 0.08 },
  barnacle: { model: () => P.barnacle(), rx: 0.6 },
  porridge: { model: P.goo, rz: -0.65, ry: 0.2 },
  letterA: { model: () => P.letter(0xffb3cf, 0xe0213f), rx: -0.15, ry: 0.35, rz: 0.12 },
  letterB: { model: () => P.letter(0xb9bccb, 0x5a5a66), rx: -0.15, ry: 0.35, rz: 0.12 },
  letterC: { model: () => P.letter(0xffd25a, 0x8f8bf0), rx: -0.15, ry: 0.35, rz: 0.12 },
  ticket: { model: P.ticket, rz: 0.15, ry: 0.2 },
  coin: { model: P.coin, ry: 0.5 },
  key: { model: () => P.makeKey(1), rz: -0.6, ry: 0.3 },
  wob: { model: () => makeWobbles().group, rx: 0.1 },
  chalk: { model: () => P.G(P.stick(0xffffff)), rz: -0.7 },
  candle: { model: P.candle, rx: 0.2 },
  wax: { model: P.wax, rx: 0.2 },
  cosy: { model: () => P.knit(0.36, 0.42), rx: 0.3 },
};

const icons = new Map();
let scene = null, cam = null, rt = null;
const SIZE = 192, OUT = 96;
const srgb = (c) => { const v = c / 255, s = v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; return Math.round(Math.min(1, Math.max(0, s)) * 255); };

/** Data URL of a thing's picture, drawn with the game's renderer (kept). s: the engine. */
export function itemIcon(renderer, id, s) {
  const def = ITEMS[id], k = def?.key ? def.key(s) : id;
  if (icons.has(k)) return icons.get(k);
  if (!def || !renderer) return '';
  if (!scene) {
    scene = new THREE.Scene(); scene.environment = environment(renderer); scene.environmentIntensity = 0.75;
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd9b8c8, 1.1));
    const sun = new THREE.DirectionalLight(0xfff4e0, 2.4); sun.position.set(-1, 2, 3); scene.add(sun);
    cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    rt = new THREE.WebGLRenderTarget(SIZE, SIZE);
  }
  const m = def.model(s), hold = new THREE.Group();
  m.rotation.set(def.rx || 0, def.ry || 0, def.rz || 0);
  hold.add(m); scene.add(hold);
  const b = new THREE.Box3().setFromObject(hold).getBoundingSphere(new THREE.Sphere());
  hold.position.sub(b.center);
  const d = (b.radius / Math.sin(THREE.MathUtils.degToRad(15))) * 0.94;
  cam.position.set(0, 0, d); cam.near = d * 0.1; cam.far = d * 3; cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
  const was = { t: renderer.getRenderTarget(), c: renderer.getClearColor(new THREE.Color()), a: renderer.getClearAlpha(), s: renderer.shadowMap.autoUpdate };
  renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.shadowMap.autoUpdate = false; renderer.render(scene, cam);
  const px = new Uint8Array(SIZE * SIZE * 4); renderer.readRenderTargetPixels(rt, 0, 0, SIZE, SIZE, px);
  renderer.setRenderTarget(was.t); renderer.setClearColor(was.c, was.a); renderer.shadowMap.autoUpdate = was.s;
  scene.remove(hold);
  hold.traverse((o) => { if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose(); });
  const big = document.createElement('canvas'); big.width = big.height = SIZE;
  const c = big.getContext('2d'), img = c.createImageData(SIZE, SIZE);
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) { const i = ((SIZE - 1 - y) * SIZE + x) * 4, j = (y * SIZE + x) * 4; for (let n = 0; n < 3; n++) img.data[j + n] = srgb(px[i + n]); img.data[j + 3] = px[i + 3]; }
  c.putImageData(img, 0, 0);
  const out = document.createElement('canvas'); out.width = out.height = OUT; out.getContext('2d').drawImage(big, 0, 0, OUT, OUT);
  const url = out.toDataURL(); icons.set(k, url);
  return url;
}
