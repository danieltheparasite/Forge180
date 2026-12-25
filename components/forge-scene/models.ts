/*
 * The centrepiece: a compact all-in-one computer in the classic Macintosh shape, its keyboard and mouse,
 * a polished plinth, and a few translucent relic cubes. Built from primitives; 1 unit = 100 design px.
 * The front badge is Forge180's own cube.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { patchSurface } from "./shaders";
import { noiseCanvasTexture, plasticMaps } from "./textures";

/** Re-projects UVs from world-sized box faces so grain is the same size on every part. */
function boxUV<T extends THREE.BufferGeometry>(g: T): T {
  const p = g.getAttribute("position"), n = g.getAttribute("normal"), uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    if (ax >= ay && ax >= az) uv.set([p.getZ(i), p.getY(i)], i * 2);
    else if (ay >= az) uv.set([p.getX(i), p.getZ(i)], i * 2);
    else uv.set([p.getX(i), p.getY(i)], i * 2);
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
}

function roundRect(path: THREE.Shape | THREE.Path, x: number, y: number, w: number, h: number, r: number) {
  path.moveTo(x + r, y);
  path.lineTo(x + w - r, y); path.quadraticCurveTo(x + w, y, x + w, y + r);
  path.lineTo(x + w, y + h - r); path.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  path.lineTo(x + r, y + h); path.quadraticCurveTo(x, y + h, x, y + h - r);
  path.lineTo(x, y + r); path.quadraticCurveTo(x, y, x + r, y);
}

export function createMacintosh(screenTex: THREE.Texture) {
  const maps = plasticMaps();
  const plastic = (color: string, extra: Parameters<typeof patchSurface>[1] = {}, rough = 1) =>
    patchSurface(new THREE.MeshStandardMaterial({
      color, map: maps.albedo, normalMap: maps.normal, normalScale: new THREE.Vector2(0.11, 0.11),
      roughnessMap: maps.rough, roughness: rough, metalness: 0, envMapIntensity: 0.85,
    }), { rim: 0.55, sss: 0.28, sssColor: "#ffbf85", ...extra });

  const beige = plastic("#d3c8ae"), beigeDark = plastic("#ada38a"), key = plastic("#ddd4ba", { sss: 0.55 }, 0.85);
  const dark = plastic("#26251f", { sss: 0, rim: 0.5 }), black = new THREE.MeshStandardMaterial({ color: "#050605", roughness: 0.55 });

  const all = new THREE.Group(), body = new THREE.Group();
  const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0, shadow = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const box = (w: number, h: number, d: number, r: number, seg = 3) => boxUV(new RoundedBoxGeometry(w, h, d, seg, r));

  const W = 2.16, H = 2.72, D = 1.86, FOOT = 0.17, F = D / 2;
  // recessed foot, then the shell
  add(body, box(1.98, FOOT, 1.62, 0.04), beigeDark, 0, FOOT / 2, -0.06);
  add(body, box(W - 0.03, H - 0.03, D - 0.3, 0.11, 5), beige, 0, FOOT + H / 2, -0.15);

  // front plate with the screen opening cut through it, bevelled like a moulded case
  const SW = 1.66, SH = 1.27, SY = FOOT + H - 0.2 - SH; // opening: bottom edge height
  const plate = new THREE.Shape(); roundRect(plate, -W / 2 + 0.05, FOOT + 0.05, W - 0.1, H - 0.1, 0.11);
  const hole = new THREE.Path(); roundRect(hole, -SW / 2, SY, SW, SH, 0.12);
  plate.holes.push(hole);
  const plateGeo = new THREE.ExtrudeGeometry(plate, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 4, curveSegments: 10 });
  add(body, plateGeo, beige, 0, 0, F - 0.27);

  // the tube: black surround, gently curved phosphor face
  add(body, new THREE.PlaneGeometry(SW + 0.02, SH + 0.02), black, 0, SY + SH / 2, F - 0.205, false);
  const tube = new THREE.PlaneGeometry(1.5, 1.09, 32, 24);
  const tp = tube.getAttribute("position");
  for (let i = 0; i < tp.count; i++) { const u = tp.getX(i) / 0.75, v = tp.getY(i) / 0.545; tp.setZ(i, 0.075 * (1 - u * u) * (1 - v * v * 0.6) + 0.012 * (1 - v * v)); }
  tube.computeVertexNormals();
  const screenMat = new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#ffffff", emissiveMap: screenTex, emissiveIntensity: 1.25, roughness: 0.12, metalness: 0, envMapIntensity: 0.35 });
  add(body, tube, screenMat, 0, SY + SH / 2, F - 0.19, false);
  const screenAnchor = new THREE.Object3D(); screenAnchor.position.set(0, SY + SH / 2, F + 0.08); body.add(screenAnchor);

  // parting line, floppy drive with its finger scoop, badge, power lamp
  const front = F + 0.004;
  add(body, new THREE.BoxGeometry(W - 0.14, 0.014, 0.008), dark, 0, SY - 0.2, front, false);
  add(body, box(0.9, 0.12, 0.05, 0.022), beigeDark, 0.46, FOOT + 0.64, front - 0.012);
  add(body, new THREE.BoxGeometry(0.8, 0.038, 0.02), black, 0.46, FOOT + 0.645, front + 0.012, false);
  const scoop = add(body, new THREE.CircleGeometry(0.11, 24, Math.PI, Math.PI), dark, 0.46, FOOT + 0.578, front + 0.016, false);
  scoop.scale.set(1.2, 0.75, 1);
  add(body, new THREE.BoxGeometry(0.09, 0.028, 0.012), black, 0.91, FOOT + 0.45, front, false);

  const badge = document.createElement("canvas"); badge.width = badge.height = 128;
  const bg = badge.getContext("2d")!;
  const face = (pts: number[], fill: string) => { bg.fillStyle = fill; bg.beginPath(); bg.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) bg.lineTo(pts[i], pts[i + 1]); bg.fill(); };
  face([64, 8, 114, 36, 64, 64, 14, 36], "#3dff7a"); face([14, 42, 61, 69, 61, 120, 14, 93], "#1c9a45"); face([114, 42, 67, 69, 67, 120, 114, 93], "#0f5c2a");
  const badgeTex = new THREE.CanvasTexture(badge); badgeTex.colorSpace = THREE.SRGBColorSpace;
  add(body, new THREE.PlaneGeometry(0.21, 0.21), new THREE.MeshStandardMaterial({ map: badgeTex, transparent: true, roughness: 0.35 }), -0.76, FOOT + 0.45, front + 0.006, false);

  const ledMat = new THREE.MeshStandardMaterial({ color: "#000", emissive: "#3dff7a", emissiveIntensity: 5 });
  add(body, new THREE.SphereGeometry(0.022, 12, 8), ledMat, 0.91, FOOT + 0.24, front, false);

  // carrying-handle well on top, vents down the sides
  const topY = FOOT + H - 0.014;
  add(body, box(1.06, 0.03, 0.34, 0.014), dark, 0, topY, -0.5, false);
  add(body, box(0.92, 0.05, 0.09, 0.02), beige, 0, topY + 0.012, -0.64);
  for (const side of [-1, 1]) for (let i = 0; i < 9; i++) {
    add(body, new THREE.BoxGeometry(0.012, 0.46, 0.042), black, side * (W / 2 - 0.012), FOOT + H - 0.55, -0.72 + i * 0.095, false);
    if (i < 6) add(body, new THREE.BoxGeometry(0.012, 0.26, 0.042), black, side * (W / 2 - 0.012), FOOT + 0.42, -0.6 + i * 0.095, false);
  }
  body.position.z = -0.55;
  all.add(body);

  /* keyboard */
  const kb = new THREE.Group();
  add(kb, box(2.16, 0.14, 0.8, 0.05), beige, 0, 0.09, 0);
  add(kb, box(2.0, 0.02, 0.66, 0.008), beigeDark, 0, 0.165, 0, false);
  const rows: number[][] = [Array(13).fill(1), [1.4, ...Array(11).fill(1), 1.1], [1.7, ...Array(10).fill(1), 1.8], [2.3, ...Array(9).fill(1), 2.2], [1.3, 1.3, 6.2, 1.3, 1.3]];
  const caps = new Map<number, THREE.BufferGeometry>();
  rows.forEach((row, r) => {
    const unit = 1.92 / row.reduce((a, b) => a + b, 0);
    let x = -0.96;
    row.forEach((w) => {
      const wd = Math.round((w * unit - 0.022) * 1000) / 1000;
      if (!caps.has(wd)) caps.set(wd, box(wd, 0.07, 0.1, 0.018, 2));
      add(kb, caps.get(wd)!, key, x + (w * unit) / 2, 0.195, -0.25 + r * 0.125);
      x += w * unit;
    });
  });
  kb.position.set(-0.2, 0, 1.28); kb.rotation.x = 0.045;
  all.add(kb);

  /* mouse: boxy, one button */
  const mouse = new THREE.Group();
  add(mouse, box(0.34, 0.15, 0.52, 0.045), beige, 0, 0.085, 0);
  add(mouse, box(0.24, 0.035, 0.17, 0.012), key, 0, 0.168, -0.11);
  mouse.position.set(1.36, 0, 1.3); mouse.rotation.y = -0.12;
  all.add(mouse);

  /* cords */
  const cordMat = plastic("#9d937a", { sss: 0.2 });
  class Coil extends THREE.Curve<THREE.Vector3> {
    constructor(private base: THREE.Curve<THREE.Vector3>, private turns: number, private radius: number) { super(); }
    getPoint(t: number, out = new THREE.Vector3()) {
      this.base.getPoint(t, out);
      const a = t * this.turns * Math.PI * 2, fade = Math.min(1, t * 9, (1 - t) * 9) * this.radius;
      out.y += Math.sin(a) * fade; out.z += Math.cos(a) * fade;
      return out;
    }
  }
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const kbCord = new THREE.CatmullRomCurve3([v(-1.27, 0.09, 1.2), v(-1.62, 0.06, 0.95), v(-1.45, 0.07, 0.6), v(-0.9, 0.1, 0.52), v(-0.72, 0.28, 0.37)]);
  add(all, new THREE.TubeGeometry(new Coil(kbCord, 46, 0.042), 700, 0.013, 6), cordMat);
  const mouseCord = new THREE.CatmullRomCurve3([v(1.39, 0.08, 1.04), v(1.55, 0.02, 0.6), v(1.5, 0.02, -0.4), v(0.9, 0.12, -1.3), v(0.5, 0.3, -1.45)]);
  add(all, new THREE.TubeGeometry(mouseCord, 80, 0.016, 6), cordMat);

  return { group: all, body, screenAnchor, screenMat, ledMat };
}

/** Translucent cubes drifting behind the machine: the clearest read of the subsurface light. */
export function createRelics() {
  const specs: [number, number, number, number, string][] = [
    [-2.55, 2.55, -1.1, 0.26, "#3dff7a"], [2.5, 2.9, -1.5, 0.22, "#ff5b5b"], [3.0, 2.3, -0.6, 0.18, "#ffb02e"], [-3.2, 2.15, -0.5, 0.16, "#38e1ff"], [1.9, 2.3, -2.4, 0.19, "#dfe8e2"],
  ];
  const group = new THREE.Group();
  specs.forEach(([x, y, z, s, color], i) => {
    const mat = patchSurface(new THREE.MeshStandardMaterial({ map: noiseCanvasTexture(i * 37 + 5, color), roughness: 0.28, emissive: color, emissiveIntensity: 0.16 }), { sss: 2.4, sssColor: "#ffffff", rim: 1.1, rimColor: color });
    const m = new THREE.Mesh(new RoundedBoxGeometry(s, s, s, 2, s * 0.14), mat);
    m.position.set(x, y, z); m.userData = { y, phase: i * 1.7 }; m.castShadow = true;
    group.add(m);
  });
  return group;
}
