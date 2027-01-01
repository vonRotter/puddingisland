import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// How the game looks: a small handmade world of dessert, lit softly and seen through a lens with little depth.
//   clay()   the one material: matt or glossy, slightly uneven, lighter at the edge, wobbles when somebody is loud
//   shapes   flan(), glaze(), cream(), box(), rope(), sprinkles() ...
//   sky(), sea()   the big surfaces
//   Lens     draws the picture: glow, soft foreground and background, darker corners
// Everything shares U: the time, the shaking (a loud noise), and the breath (the whole island breathes, six seconds).

export const BREATH = 6;
export const U = { time: { value: 0 }, shake: { value: 0 }, breath: { value: 0 } };
export const C = (c) => new THREE.Color(c);

const NOISE = /* glsl */`
float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ return vn(p) * .6 + vn(p * 2.1 + 7.) * .28 + vn(p * 4.3 + 3.) * .12; }
`;

// ---------- the material ----------

const mats = new Map();
/**
 * o: rough, metal, bump (how uneven), scale (of the unevenness), mottle (uneven colour), rim (light edge), glow (shines
 * through), wob (wobbles with the noise), to + y0/y1 (a second colour, from height y0 up to y1), emissive, ei, opacity.
 */
export function clay(color, o = {}) {
  const key = `${color}|${JSON.stringify(o)}`;
  let m = mats.get(key);
  if (m) return m;
  const { rough = 0.62, metal = 0, bump = 0.12, scale = 5, mottle = 0.1, rim = 0.3, glow = 0.12, wob = 0, to = null, y0 = 0, y1 = 1, emissive = 0, ei = 1, opacity = 1, side = THREE.FrontSide, map = null } = o;
  m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, emissive, emissiveIntensity: ei, transparent: opacity < 1, opacity, side, map, envMapIntensity: 0.55 + (1 - rough) * 0.6 });
  const u = { uTime: U.time, uShake: U.shake, uK: { value: new THREE.Vector4(bump, scale, mottle, rim) }, uL: { value: new THREE.Vector4(glow, wob, to === null ? -9e3 : y0, to === null ? -8e3 : y1) }, uTo: { value: C(to ?? color) } };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
      uniform float uTime, uShake; uniform vec4 uL; varying vec3 vOP;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      vOP = position;
      float ph = modelMatrix[3].x * 1.7 + modelMatrix[3].z;
      transformed.xz += vec2(sin(uTime * 17. + ph + position.y * 2.), cos(uTime * 13. + ph)) * uShake * uL.y * max(position.y, 0.) * .07;
      transformed.y *= 1. + sin(uTime * 21. + ph) * uShake * uL.y * .05;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      uniform vec4 uK, uL; uniform vec3 uTo; uniform mat3 normalMatrix; varying vec3 vOP; ${NOISE}
      float bn(vec3 p){ return vn(p) * .7 + vn(p * 2.3 + 5.) * .3; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float nz = fbm(vOP * uK.y);
      diffuseColor.rgb = mix(uTo, diffuseColor.rgb, smoothstep(uL.z, uL.w, vOP.y));
      diffuseColor.rgb *= 1. + (nz - .5) * uK.z * 2. / (1. + fwidth(vOP.x + vOP.z) * uK.y);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { float fade = 1. / (1. + fwidth(vOP.x + vOP.z) * uK.y * 1.6); vec3 q = vOP * uK.y; vec2 e = vec2(.06, 0.);
        float b0 = bn(q); vec3 gr = vec3(bn(q + e.xyy) - b0, bn(q + e.yxy) - b0, bn(q + e.yyx) - b0) / e.x;
        vec3 gv = normalMatrix * gr; gv -= normal * dot(gv, normal); normal = normalize(normal - gv * uK.x * fade); }`)
      .replace('#include <opaque_fragment>', `
      float nv = 1. - clamp(abs(dot(normal, normalize(vViewPosition))), 0., 1.);
      outgoingLight += diffuseColor.rgb * uL.x * pow(nv, 1.4) + vec3(1., .96, .9) * uK.w * pow(nv, 4.) * .55;
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'clay2';
  m.userData.shared = true;
  mats.set(key, m);
  return m;
}
/** Shiny sugar (caramel, glaze, boiled sweets), a bit of light shining through. */
export const sugar = (color, o = {}) => clay(color, { rough: 0.16, bump: 0.05, scale: 3, mottle: 0.12, rim: 0.5, glow: 0.35, ...o });
/** Wobbly pudding. */
export const jelly = (color, o = {}) => clay(color, { rough: 0.28, bump: 0.05, scale: 3, mottle: 0.05, rim: 0.5, glow: 0.3, wob: 1, ...o });
/** Dry and crumbly: biscuit, wafer, sand. */
export const crumb = (color, o = {}) => clay(color, { rough: 0.95, bump: 0.3, scale: 9, mottle: 0.2, rim: 0.12, ...o });
/** Light that is not lit (lamps, windows). */
export const lit = (color, ei = 1) => clay(color, { emissive: color, ei, rough: 1, bump: 0, mottle: 0, rim: 0 });

// ---------- shapes ----------

/** A mesh that throws and takes shadows. */
export function mesh(geo, mat, x = 0, y = 0, z = 0, { cast = true, get = true, rx = 0, ry = 0, rz = 0, s = null } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  if (s) { if (Array.isArray(s)) m.scale.set(...s); else m.scale.setScalar(s); }
  m.castShadow = cast; m.receiveShadow = get;
  return m;
}
export const box = (w, h, d, r = 0.06) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const ball = (r, w = 28, h = 20) => new THREE.SphereGeometry(r, w, h);
export const pole = (r, h, r2 = r, seg = 18) => new THREE.CylinderGeometry(r2, r, h, seg).translate(0, h / 2, 0);
export const pill = (r, l) => new THREE.CapsuleGeometry(r, l, 8, 18);

/** A surface from rings: f(v 0..1, angle) gives [radius, height]. */
export function turned(f, nv = 18, na = 72, { cap = true } = {}) {
  const pos = [], idx = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= na; i++) {
    const a = (i / na) * Math.PI * 2, [r, y] = f(j / nv, a);
    pos.push(Math.sin(a) * r, y, Math.cos(a) * r);
  }
  const w = na + 1;
  for (let j = 0; j < nv; j++) for (let i = 0; i < na; i++) { const a = j * w + i; idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  if (cap) { // (the seam: the same normal on both sides)
    const n = g.attributes.normal;
    for (let j = 0; j <= nv; j++) { const a = j * w, b = a + na; const x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); }
  }
  return g;
}

/** A turned-out pudding: wider at the foot, with flutes, and a soft edge at the top. */
export function flan(r0, r1, h, { flutes = 12, depth = 0.045, soft = 0.16 } = {}) {
  return turned((v, a) => {
    if (v > 0.86) { const k = (v - 0.86) / 0.14, c = Math.cos(k * Math.PI / 2), s = Math.sin(k * Math.PI / 2); // over the edge, and in to the middle
      return v === 1 ? [0, h + 0.01] : [(r1 - soft * r1) * (1 - k * 0.999) + soft * r1 * c, h - soft * r1 * 0.6 * (1 - s)]; }
    const k = v / 0.86, y = k * (h - soft * r1 * 0.6);
    return [(r0 + (r1 - r0) * Math.pow(k, 0.85)) * (1 + depth * Math.cos(a * flutes) * (1 - Math.pow(k, 8))), y];
  }, 22, flutes * 8);
}

const wob = (a, seed) => Math.sin(a * 3 + seed) * 0.35 + Math.sin(a * 5 + seed * 2.3) * 0.3 + Math.sin(a * 8 + seed * 4.1) * 0.35;
/** Glaze poured over the top: thick, and running down the side in drops. */
export function glaze(r, { thick = 0.08, drip = 0.5, seed = 1, slope = 0 } = {}) {
  return turned((v, a) => {
    const L = drip * (0.35 + 0.65 * Math.pow(0.5 + 0.5 * wob(a, seed), 1.5));
    if (v < 0.08) return [r - thick * 0.2 + slope * L, -L + thick * 0.15];
    if (v < 0.6) { const k = (v - 0.08) / 0.52; return [r + thick * (0.9 - 0.25 * k) + slope * L * (1 - k) + thick * 0.5 * Math.exp(-k * 7) * (L / drip), -L * (1 - k)]; }
    const k = (v - 0.6) / 0.4, c = Math.cos(k * Math.PI / 2);
    return v === 1 ? [0, thick * 1.1] : [(r + thick * 0.65) * (k < 0.35 ? 1 - 0.35 * k * k : (1 - 0.35 * 0.1225) * (1 - (k - 0.35) / 0.65)), thick * (1.1 - c * 1.1)];
  }, 26, 84);
}
/** Whipped cream from a bag: a twisted star that ends in a point. */
export const cream = (r, h, { points = 7, twist = 2.4 } = {}) => turned((v, a) => [r * Math.sin(Math.min(1, v * 3.2 + 0.25) * Math.PI / 2) * Math.pow(1 - v, 0.75) * (1 + 0.14 * Math.cos(points * (a + v * twist))) * (1 + 0.12 * Math.sin(v * 15)), v * h], 26, points * 8);

/** A rope or a stick of sweets along points [[x,y,z], ...]. */
export const rope = (pts, r = 0.05, seg = 40) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), seg, r, 10);

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3();
/** Many of the same thing: at(i) gives { p: [x,y,z], r: [x,y,z], s, c }. */
export function many(geo, mat, n, at, { cast = false } = {}) {
  const m = new THREE.InstancedMesh(geo, mat, n);
  for (let i = 0; i < n; i++) {
    const o = at(i), s = o.s ?? 1;
    m.setMatrixAt(i, _m.compose(_p.set(...o.p), _q.setFromEuler(_e.set(...(o.r || [0, 0, 0]))), Array.isArray(s) ? _s.set(...s) : _s.setScalar(s)));
    if (o.c != null) m.setColorAt(i, C(o.c));
  }
  m.castShadow = cast; m.receiveShadow = true;
  m.computeBoundingSphere();
  return m;
}
export const SWEETS = [0xff6b8a, 0xffd25a, 0x6fd6c2, 0x8f8bf0, 0xfff3df, 0xff9a52];
export const sprinkles = (n, at, size = 0.05) => many(pill(size * 0.34, size), clay(0xffffff, { rough: 0.35, bump: 0 }), n, (i) => ({ c: SWEETS[i % SWEETS.length], ...at(i) }));

export function rand(seed = 1) { let s = seed * 9301 + 49297; return () => { s = (s * 16807) % 2147483647; return (s & 0xfffff) / 0x100000; }; }

/** A soft dark spot where something stands on the ground. */
let spotTex = null;
export function contact(r, x = 0, z = 0, a = 0.34, y = 0.012) {
  if (!spotTex) {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 2, 32, 32, 32);
    gr.addColorStop(0, 'rgba(40,16,40,1)'); gr.addColorStop(0.5, 'rgba(40,16,40,.55)'); gr.addColorStop(1, 'rgba(40,16,40,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    spotTex = new THREE.CanvasTexture(c); spotTex.userData.shared = true;
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: spotTex, transparent: true, opacity: a, depthWrite: false }));
  m.position.set(x, y, z);
  if (Array.isArray(r)) m.scale.set(r[0], 1, r[1]); else m.scale.set(r, 1, r);
  m.renderOrder = 1;
  return m;
}

// ---------- signs ----------

/** A painted board. lines: strings (or { text, size, color, font }); drawn again with redraw() when the language changes. */
export function sign(w, h, lines, { bg = '#fbe6bd', ink = '#5a3426', frame = 0xb9743f, size = 0.2, thick = 0.08, px = 200 } = {}) {
  const g = new THREE.Group();
  const cv = document.createElement('canvas'); cv.width = Math.round(w * px); cv.height = Math.round(h * px);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const draw = () => {
    const c = cv.getContext('2d'), W = cv.width, H = cv.height, r = rand(3);
    c.fillStyle = bg; c.fillRect(0, 0, W, H);
    c.globalAlpha = 0.07; c.fillStyle = ink; for (let i = 0; i < 40; i++) c.fillRect(0, r() * H, W, 1 + r() * 3); c.globalAlpha = 1;
    const ls = (typeof lines === 'function' ? lines() : lines).map((l) => (typeof l === 'string' ? { text: l } : l));
    const sizes = ls.map((l) => (l.size ?? size) * px), tot = sizes.reduce((a, b) => a + b * 1.2, 0);
    let y = (H - tot) / 2;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    ls.forEach((l, i) => {
      let fs = sizes[i]; const f = (z) => `${l.weight || 700} ${z}px Fredoka, sans-serif`;
      c.font = f(fs); const tw = c.measureText(l.text).width; if (tw > W * 0.9) { fs *= (W * 0.9) / tw; c.font = f(fs); }
      c.fillStyle = l.color || ink; c.save(); c.translate(W / 2, y + sizes[i] * 0.62); c.rotate(l.tilt || 0); c.fillText(l.text, 0, 0); c.restore();
      y += sizes[i] * 1.2;
    });
    tex.needsUpdate = true;
  };
  draw();
  g.add(mesh(box(w + 0.12, h + 0.12, thick, 0.05), clay(frame, { bump: 0.3, scale: 6, mottle: 0.2 }), 0, 0, 0));
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
  face.position.z = thick / 2 + 0.006; face.receiveShadow = true;
  g.add(face);
  g.userData.redraw = draw;
  return g;
}

// ---------- sky and sea ----------

/** c: { top, mid, low, sun (colour), at: [x, y] where the sun stands (-1..1, 0..1), cloud (colour), clouds 0..1 }. */
export function sky(c) {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uTime: U.time, a: { value: C(c.top) }, b: { value: C(c.mid) }, d: { value: C(c.low) }, s: { value: C(c.sun ?? 0xfff0c8) }, cl: { value: C(c.cloud ?? 0xffffff) }, k: { value: c.clouds ?? 0.5 }, sz: { value: c.size ?? 1 },
      dir: { value: new THREE.Vector3(c.at?.[0] ?? 0.3, c.at?.[1] ?? 0.25, -1).normalize() }, stars: { value: c.stars ?? 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }',
    fragmentShader: `uniform vec3 a, b, d, s, cl, dir; uniform float uTime, k, stars, sz; varying vec3 vD; ${NOISE}
      void main(){ vec3 n = normalize(vD); float h = n.y;
        vec3 c = mix(d, b, smoothstep(-.02, .16, h)); c = mix(c, a, smoothstep(.12, .55, h));
        float q = dot(n, dir); c += s * (pow(max(q, 0.), 60.) * .45 + pow(max(q, 0.), 8.) * .18);
        c = mix(c, s * 1.5, smoothstep(.9975 - .004 * (sz - 1.), .9985 - .004 * (sz - 1.), q));
        vec2 w = n.xz / (abs(h) + .22); float f = fbm(vec3(w * 1.6 + vec2(uTime * .008, 0.), 1.)) * .7 + fbm(vec3(w * 4. + vec2(uTime * .012, 0.), 4.)) * .3;
        float m = smoothstep(.62 - k * .25, .8 - k * .2, f) * smoothstep(.0, .12, h); c = mix(c, mix(cl, cl * .5 + d * .55, smoothstep(.55, .9, f)), m * .8);
        vec3 g = floor(n * 130.); c += stars * step(.9975, h31(g)) * smoothstep(.1, .4, h) * (.6 + .4 * sin(uTime * 2. + h31(g + 3.) * 30.));
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  });
  const o = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), m);
  o.frustumCulled = false; o.renderOrder = -10;
  return o;
}

/** The sea, from z = near to far away. c: { deep, pale, sky, sun }. It rises and falls with the breath. */
export function sea(c, { y = -0.9, near = 14, far = 90, width = 220, foam = [] } = {}) {
  const f = foam.slice(0, 12); // round places with foam: [x, z, radius]
  const m = new THREE.ShaderMaterial({
    uniforms: { uTime: U.time, uBreath: U.breath, deep: { value: C(c.deep) }, pale: { value: C(c.pale) }, skyc: { value: C(c.sky) }, sun: { value: C(c.sun ?? 0xfff4d8) }, sx: { value: c.sx ?? 6 },
      foam: { value: Array.from({ length: 12 }, (_, i) => new THREE.Vector3(...(f[i] || [0, 0, 0]))) } },
    vertexShader: 'uniform float uTime, uBreath; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); w.y += uBreath * .07 + sin(w.x * .7 + uTime) * .025 + sin(w.z * .9 - uTime * .8) * .025; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform vec3 deep, pale, skyc, sun, foam[12]; uniform float uTime, uBreath, sx; varying vec3 vW; ${NOISE}
      void main(){ vec2 p = vW.xz; float far = clamp((14. - p.y) / 75., 0., 1.);
        float st = mix(1., .22, far);
        float n = fbm(vec3(p.x * .5, p.y * 1.3, uTime * .18)), n2 = vn(vec3(p.x * 1.7 * st + uTime * .25, p.y * 4.5 * st, uTime * .35));
        vec3 c = mix(deep, pale, smoothstep(.35, .8, n) * .75 + .1);
        c = mix(c, skyc, smoothstep(.1, 1., far) * .85);
        float gl = smoothstep(.77, .84, n2) * (1. - far * .5); c += sun * gl * .32;
        float path = exp(-pow((p.x - sx) / (2.5 + far * 14.), 2.)) * smoothstep(.05, .7, far); c += sun * path * (.25 + smoothstep(.6, .8, n2) * .6);
        float fo = 0.;
        for (int i = 0; i < 12; i++) { float r = foam[i].z; if (r <= 0.) continue; float d = length((p - foam[i].xy) * vec2(1., 1.5)) - r - uBreath * .16 + (vn(vec3(p * 3., uTime * .4)) - .5) * .25;
          fo = max(fo, smoothstep(.14, .05, abs(d)) * .9 + smoothstep(.06, .0, abs(d - .42 - uBreath * .1)) * .4); }
        c = mix(c, vec3(1., .98, .94), clamp(fo, 0., 1.) * .8);
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(width, near + far, 60, 40).rotateX(-Math.PI / 2), m);
  o.position.set(0, y, near - (near + far) / 2);
  return o;
}

/** Thin mist lying at z, slowly drifting. */
export function mist(color, { x = 0, y = 0.5, z = -3, w = 40, h = 3, a = 0.5, speed = 0.05 } = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uTime: U.time, col: { value: C(color) }, k: { value: new THREE.Vector4(a, speed, w / h, z) } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform vec3 col; uniform vec4 k; uniform float uTime; varying vec2 vUv; ${NOISE}
      void main(){ vec2 p = vec2(vUv.x * k.z, vUv.y); float f = fbm(vec3(p.x * 1.1 + uTime * k.y, p.y * 2.2, k.w + uTime * .03));
        float e = smoothstep(0., .35, vUv.y) * smoothstep(1., .35, vUv.y) * smoothstep(0., .1, vUv.x) * smoothstep(1., .9, vUv.x);
        gl_FragColor = vec4(col, smoothstep(.3, .75, f) * e * k.x);
        #include <colorspace_fragment>
      }` }));
  m.position.set(x, y, z);
  m.renderOrder = 5;
  return m;
}

// ---------- the light in a room ----------

let env = null;
/** Soft boxes of light to reflect in sugar and glass (made once). */
export function environment(renderer) {
  if (env) return env;
  const s = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer);
  const wall = (c, i) => new THREE.MeshBasicMaterial({ color: C(c).multiplyScalar(i), side: THREE.DoubleSide });
  s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }', fragmentShader: 'varying vec3 p; void main(){ float h = normalize(p).y; gl_FragColor = vec4(mix(vec3(.55,.42,.40), mix(vec3(.85,.8,.8), vec3(.6,.72,.95), smoothstep(.1,.8,h)), smoothstep(-.3,.15,h)), 1.); }' })));
  const lamp = (x, y, z, w, h, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wall(0xfff3e0, i)); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  lamp(6, 9, 6, 6, 4, 7); lamp(-9, 5, 3, 3, 6, 3); lamp(0, 3, 12, 10, 1, 1.6);
  env = pm.fromScene(s, 0.03).texture;
  pm.dispose();
  return env;
}

// ---------- the lens ----------

const QUAD = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const pass = (uniforms, fragmentShader) => new THREE.ShaderMaterial({ uniforms, vertexShader: QUAD, fragmentShader, depthTest: false, depthWrite: false });

/** Draws the scene to a texture and from there to the screen. Turns itself off where that is too slow. */
export class Lens {
  constructor() {
    this.on = true;
    this.slow = 0; this.last = 0;
    this.focus = { y: 0.42, band: 0.2, blur: 1 }; // the sharp part of the picture (0 bottom, 1 top)
    this.grade = { tint: C(0xffffff), dark: 0.34, glow: 0.5 };
    this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.q.frustumCulled = false;
    this.s = new THREE.Scene(); this.s.add(this.q);
    this.cam = new THREE.Camera();
    this.size = new THREE.Vector2();
    this.blur = pass({ t: { value: null }, d: { value: new THREE.Vector2() }, lo: { value: 0 } }, `uniform sampler2D t; uniform vec2 d; uniform float lo; varying vec2 vUv;
      vec3 g(vec2 o){ vec3 c = min(texture2D(t, vUv + o * d).rgb, vec3(4.)); return lo > 0. ? c * smoothstep(lo, lo + .5, max(c.r, max(c.g, c.b))) : c; }
      void main(){ vec3 c = g(vec2(0.)) * .2; c += (g(vec2(1.3)) + g(vec2(-1.3))) * .17; c += (g(vec2(3.1)) + g(vec2(-3.1))) * .12; c += (g(vec2(5.)) + g(vec2(-5.))) * .07; c += (g(vec2(7.)) + g(vec2(-7.))) * .04; gl_FragColor = vec4(c, 1.); }`);
    this.mix = pass({ t: { value: null }, soft: { value: null }, glow: { value: null }, f: { value: new THREE.Vector3() }, g: { value: new THREE.Vector2() }, tint: { value: C(0xffffff) } }, `uniform sampler2D t, soft, glow; uniform vec3 f, tint; uniform vec2 g; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t, vUv).rgb; float d = smoothstep(f.y, f.y + .34, abs(vUv.y - f.x)) * f.z; c = mix(c, texture2D(soft, vUv).rgb, d);
        c += texture2D(glow, vUv).rgb * g.y; c *= tint; vec2 q = vUv - .5; c *= 1. - g.x * smoothstep(.25, .85, length(q * vec2(1., .85)) * 1.25);
        c = max(c, 0.); float l = dot(c, vec3(.3, .6, .1)); c = mix(vec3(l), c, 1.1); c = c / (1. + max(0., l - .75) * .5);
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`);
  }
  target(w, h, samples = 0) { return new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples, depthBuffer: samples > 0 || w === this.size.x }); }
  fit(r) {
    const s = r.getDrawingBufferSize(new THREE.Vector2());
    if (this.full && s.equals(this.size)) return;
    this.free(); this.size.copy(s);
    this.full = this.target(s.x, s.y, 4); this.full.depthBuffer = true;
    const a = [Math.max(2, s.x >> 1), Math.max(2, s.y >> 1)], b = [Math.max(2, s.x >> 2), Math.max(2, s.y >> 2)];
    this.a1 = this.target(...a); this.a2 = this.target(...a); this.b1 = this.target(...b); this.b2 = this.target(...b);
  }
  draw(r, mat, to) { this.q.material = mat; r.setRenderTarget(to); r.render(this.s, this.cam); }
  render(r, scene, camera) {
    const now = performance.now(), dt = now - this.last; this.last = now;
    if (this.on && dt > 30 && dt < 400) { if (++this.slow > 90) { this.on = false; r.setPixelRatio(1); } } else if (this.slow > 0) this.slow -= 2;
    if (!this.on) { r.setRenderTarget(null); r.render(scene, camera); return; }
    this.fit(r);
    r.setRenderTarget(this.full); r.render(scene, camera);
    const auto = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;
    const b = this.blur.uniforms, go = (src, dst, x, y, lo = 0) => { b.t.value = src.texture; b.d.value.set(x / dst.width, y / dst.height); b.lo.value = lo; this.draw(r, this.blur, dst); };
    const k = 1; // (the soft parts: about seven points wide at half size)
    go(this.full, this.a2, k, 0); go(this.a2, this.a1, 0, k);
    go(this.a1, this.b2, 1.6, 0, 0.82); go(this.b2, this.b1, 0, 1.6);
    const m = this.mix.uniforms; m.t.value = this.full.texture; m.soft.value = this.a1.texture; m.glow.value = this.b1.texture;
    m.f.value.set(this.focus.y, this.focus.band, this.focus.blur); m.g.value.set(this.grade.dark, this.grade.glow); m.tint.value.copy(this.grade.tint);
    this.draw(r, this.mix, null);
    r.shadowMap.autoUpdate = auto;
  }
  free() { for (const k of ['full', 'a1', 'a2', 'b1', 'b2']) { this[k]?.dispose(); this[k] = null; } }
  dispose() { this.free(); this.blur.dispose(); this.mix.dispose(); this.q.geometry.dispose(); }
}
export { THREE };
