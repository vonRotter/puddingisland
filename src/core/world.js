import * as THREE from 'three';
import { COLORS, toon, sharedGeo } from './palette.js';

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function addLights(scene, { size = 30, target = new THREE.Vector3(), dir = new THREE.Vector3(-0.5, 1, 0.6) } = {}) {
  const hemi = new THREE.HemisphereLight(0xffffff, 0x9ad48a, 1.5);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff2dd, 1.9);
  sun.position.copy(target).add(dir.clone().normalize().multiplyScalar(40));
  sun.target.position.copy(target);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const c = sun.shadow.camera;
  c.left = -size; c.right = size; c.top = size; c.bottom = -size;
  c.near = 1; c.far = 120;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);
  return { hemi, sun };
}

/** Screen-space vertical gradient used as scene.background. */
export function skyTexture(top = '#7fd3ff', bottom = '#fff1d6') {
  const c = document.createElement('canvas');
  c.width = 4; c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  g.fillStyle = grad;
  g.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const sph = (r) => sharedGeo(`wsph${r}`, () => new THREE.SphereGeometry(r, 16, 12));

export function makeCloud(rand = Math.random, scale = 1) {
  const g = new THREE.Group();
  const n = 3 + Math.floor(rand() * 3);
  for (let i = 0; i < n; i++) {
    const b = new THREE.Mesh(sph(1), toon(COLORS.cloud));
    const t = i / (n - 1) - 0.5;
    b.position.set(t * 2.6, Math.sin((i / (n - 1)) * Math.PI) * 0.5, (rand() - 0.5) * 0.4);
    b.scale.setScalar(0.7 + Math.sin((i / (n - 1)) * Math.PI) * 0.5);
    g.add(b);
  }
  g.scale.set(scale, scale * 0.8, scale);
  return g;
}

