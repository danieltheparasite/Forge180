/*
 * The hero's renderer. Per frame:
 *   1. shadow map      soft directional shadows (variance shadow maps)
 *   2. reflection      the scene mirrored across the plinth, mipmapped for roughness blur
 *   3. beauty          HDR, 4x MSAA
 *   4. GTAO            ground-truth ambient occlusion
 *   5. bloom           only values above 1.0 (screen, lamp, rim of the plinth)
 *   6. fog             volumetric, half resolution
 *   7. composite       ACES filmic tone mapping, transparent where the page should show
 *   8. cards           drawn last so their colours and text stay exact, depth-tested against step 4
 */
import * as THREE from "three";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";
import { CARD_H, CARD_W, drawCard, drawScreen, loadFonts, loadSprites, type CardSpec } from "./canvases";
import { createMacintosh, createRelics } from "./models";
import { cardMaterial, compositeMaterial, fogMaterial, lightDirs, patchReflector } from "./shaders";
import { plinthMaps } from "./textures";

export interface SceneOptions {
  cards: CardSpec[];
  /** Seconds for one full turn of the ring. */
  ringSeconds: number;
  /** Narrow screens: tighter orbit, framed to the element's own size. */
  compact: boolean;
  still: boolean;
}

const TAU = Math.PI * 2;
const clamp = THREE.MathUtils.clamp;
const ease = (x: number) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const DIST = 22, ELEV = THREE.MathUtils.degToRad(9);

export async function createScene(host: HTMLElement, o: SceneOptions) {
  await Promise.all([loadFonts(), loadSprites([...o.cards.flatMap((c) => (c.kind === "term" ? [] : [c.sprite])), "term", "eye"])]);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab";
  host.appendChild(canvas);

  const scene = new THREE.Scene(), cardScene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(15, 1, 8, 60);
  const target = new THREE.Vector3(0, o.compact ? 0.08 : 0.754, 0);
  const aim = (cam: THREE.PerspectiveCamera, az: number, el: number) => {
    cam.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(DIST).add(target);
    cam.lookAt(target);
    cam.updateMatrixWorld();
  };

  /* ---------- environment and lights ---------- */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new THREE.Scene();
  room.background = new THREE.Color("#060b08");
  const softbox = (color: string, power: number, w: number, h: number, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
  };
  softbox("#fff1da", 3.2, 6, 4, -6, 6, 6);
  softbox("#3dff8a", 1.3, 2, 7, 8, 2, -4);
  softbox("#7fa8ff", 1.2, 2, 6, -8, 1, -3);
  softbox("#cfe8d8", 0.8, 9, 3, 0, 9, -2);
  const envRT = pmrem.fromScene(room, 0.03);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.75;

  scene.add(new THREE.HemisphereLight("#8a948e", "#14100c", 0.85));
  const key = new THREE.DirectionalLight("#fff0dc", 2.5);
  key.position.set(-4.5, 8, 6.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -4.5, right: 4.5, top: 5, bottom: -3.5, near: 2, far: 22 });
  key.shadow.radius = 7; key.shadow.blurSamples = 16; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.025;
  const rim = new THREE.DirectionalLight("#41ff90", 1.05);
  rim.position.set(5, 3.6, -4.5);
  const fill = new THREE.DirectionalLight("#9db8ff", 0.6);
  fill.position.set(-6, 2, -2);
  scene.add(key, rim, fill);
  const backDir = new THREE.Vector3(1.6, 3.2, -5).normalize();

  /* ---------- objects ---------- */
  const screenCanvas = document.createElement("canvas");
  drawScreen(screenCanvas, 0, o.still ? 1 : 0);
  const screenTex = new THREE.CanvasTexture(screenCanvas);
  screenTex.colorSpace = THREE.SRGBColorSpace; screenTex.anisotropy = 8;
  const mac = createMacintosh(screenTex);
  mac.group.scale.setScalar(o.compact ? 0.82 : 1.07);
  scene.add(mac.group);
  if (o.compact) mac.group.position.x = 0.15; // the keyboard reaches further left than the mouse does right
  RectAreaLightUniformsLib.init();
  const screenLight = new THREE.RectAreaLight("#3dff8a", 1.8, 1.55, 1.12);
  screenLight.position.copy(mac.screenAnchor.position);
  screenLight.rotation.y = Math.PI;
  mac.body.add(screenLight);
  const relics = createRelics();
  if (o.compact) relics.scale.setScalar(0.82);
  scene.add(relics);

  const R = 2.55, PZ = 0.2;
  const reflRT = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 4 });
  const reflMatrix = new THREE.Matrix4();
  const pm = plinthMaps();
  const topMat = patchReflector(new THREE.MeshStandardMaterial({ color: "#0a120e", roughness: 0.85, metalness: 0.35, normalMap: pm.normal, normalScale: new THREE.Vector2(0.7, 0.7), roughnessMap: pm.rough, envMapIntensity: 0.3 }), reflRT.texture, reflMatrix, 0.85);
  const plinth = new THREE.Group();
  const top = new THREE.Mesh(new THREE.CircleGeometry(R, 96), topMat);
  top.rotation.x = -Math.PI / 2; top.receiveShadow = true;
  const sideMat = new THREE.MeshStandardMaterial({ color: "#121c17", roughness: 0.42, metalness: 0.65 });
  const side = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 0.965, 0.2, 96, 1, true), sideMat);
  side.position.y = -0.1;
  const glow = new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#3dff7a", emissiveIntensity: 1.7 });
  const lip = new THREE.Mesh(new THREE.TorusGeometry(R, 0.008, 8, 160), glow);
  lip.rotation.x = Math.PI / 2;
  const under = new THREE.Mesh(new THREE.TorusGeometry(R * 0.93, 0.01, 8, 160), glow);
  under.rotation.x = Math.PI / 2; under.position.y = -0.24;
  plinth.add(top, side, lip, under);
  plinth.position.z = PZ;
  if (o.compact) plinth.scale.set(0.74, 1, 0.74);
  scene.add(plinth);

  /* ---------- the orbit ---------- */
  const path = o.compact ? { a: 2.31, b: 2.26, rz: 2.8, yc: 0.55, lift: 0.22, size: 0.95 } : { a: 4.9, b: 1.0, rz: 3.3, yc: 0.4, lift: 0, size: 1 };
  const at = (th: number, out = new THREE.Vector3()) => out.set(path.a * Math.sin(th), path.yc - path.b * Math.cos(th) + path.lift * Math.sin(th) ** 2, path.rz * Math.cos(th));
  const cw = 1.33 * path.size, ch = (cw * CARD_H) / CARD_W;
  const linear = { value: 0 }, resolution = new THREE.Vector2();

  const cardGeo = new THREE.PlaneGeometry(cw, ch, 20, 1);
  const cp = cardGeo.getAttribute("position");
  for (let i = 0; i < cp.count; i++) cp.setZ(i, -0.085 * Math.pow((2 * cp.getX(i)) / cw, 2));
  cardGeo.computeVertexNormals();

  const depthHolder = new THREE.DepthTexture(1, 1); // swapped for the AO pass's depth below
  const cards = o.cards.map((spec) => {
    const c = document.createElement("canvas");
    drawCard(c, spec, 0);
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const mat = cardMaterial(tex, depthHolder, resolution, linear);
    const mesh = new THREE.Mesh(cardGeo, mat);
    cardScene.add(mesh);
    return { spec, canvas: c, tex, mat, mesh, hover: 0 };
  });

  const trackMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uDepth: { value: depthHolder }, uRes: { value: resolution }, uLinear: linear, uTime: { value: 0 } },
    vertexShader: `varying float vU; void main() { vU = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform sampler2D uDepth; uniform vec2 uRes; uniform float uLinear, uTime; varying float vU;
      void main() {
        if (uLinear < 0.5 && gl_FragCoord.z > texture2D(uDepth, gl_FragCoord.xy / uRes).x) discard;
        float pulse = pow(fract(vU * 3.0 - uTime * 0.09), 14.0);
        gl_FragColor = vec4(vec3(0.22, 1.0, 0.5), 0.17 + pulse * 0.8);
      }`,
  });
  const curve = new THREE.CatmullRomCurve3(Array.from({ length: 120 }, (_, i) => at((i / 120) * TAU)), true);
  const track = new THREE.Mesh(new THREE.TubeGeometry(curve, 240, 0.009, 6, true), trackMat);
  track.renderOrder = -1;
  cardScene.add(track);

  // Cards are spaced by on-screen distance divided by their perspective size, so gaps look even all the way round.
  const SAMPLES = 360;
  const table = new Float32Array(SAMPLES + 1);
  let perimeter = 1;
  const measurePath = () => {
    aim(camera, 0, ELEV);
    const p = new THREE.Vector3(), prev = new THREE.Vector3();
    const project = (th: number, out: THREE.Vector3) => { at(th, out); const depth = out.clone().applyMatrix4(camera.matrixWorldInverse).z; out.project(camera); out.x *= camera.aspect; return -depth; };
    project(0, prev);
    for (let i = 1; i <= SAMPLES; i++) {
      const depth = project((i / SAMPLES) * TAU, p);
      table[i] = table[i - 1] + Math.hypot(p.x - prev.x, p.y - prev.y) * (depth / DIST);
      prev.copy(p);
    }
    perimeter = table[SAMPLES];
  };
  const angleAt = (u: number) => {
    const s = (((u % 1) + 1) % 1) * perimeter;
    let lo = 0, hi = SAMPLES;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (table[mid] <= s) lo = mid; else hi = mid; }
    return ((lo + (s - table[lo]) / (table[hi] - table[lo] || 1)) / SAMPLES) * TAU;
  };
  const placeCard = (card: (typeof cards)[number], th: number, intro: number) => {
    const m = card.mesh, front = Math.cos(th);
    at(th, m.position);
    m.position.y += (1 - intro) * -0.25 + card.hover * 0.06;
    m.rotation.set(-0.07 * front, 0.5 * Math.sin(th), -0.03);
    m.scale.setScalar(1 + card.hover * 0.1);
    m.renderOrder = front;
    card.mat.uniforms.uOpacity.value = intro;
    card.mat.uniforms.uDim.value = 0.52 + 0.48 * THREE.MathUtils.smoothstep(front, -0.9, 0.5) + card.hover * 0.25;
    card.mat.uniforms.uHover.value = card.hover;
  };

  /* ---------- passes ---------- */
  const sceneRT = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
  const aoRT = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
  const fogRT = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
  const gtao = new GTAOPass(scene, camera, 1, 1);
  gtao.updateGtaoMaterial({ radius: 0.34, distanceExponent: 1.4, thickness: 0.6, scale: 1.25, samples: 12, screenSpaceRadius: false });
  gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, rings: 2, samples: 12 });
  gtao.blendIntensity = 0.95;
  cards.forEach((c) => (c.mat.uniforms.uDepth.value = gtao.depthTexture));
  trackMat.uniforms.uDepth.value = gtao.depthTexture;
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.45, 1.05);
  const fogMat = fogMaterial(), compMat = compositeMaterial(), quad = new FullScreenQuad(fogMat);
  compMat.uniforms.tColor.value = aoRT.texture; compMat.uniforms.tCover.value = sceneRT.texture; compMat.uniforms.tFog.value = fogRT.texture;
  if (o.compact) compMat.uniforms.uEdge.value.set(0.08, 0.1);

  /* ---------- planar reflection ---------- */
  const mirror = new THREE.PerspectiveCamera();
  const clipPlane = new THREE.Plane(), clip = new THREE.Vector4(), q = new THREE.Vector4();
  const renderReflection = () => {
    mirror.position.set(camera.position.x, -camera.position.y, camera.position.z);
    mirror.up.set(0, -1, 0);
    mirror.lookAt(target.x, -target.y, target.z);
    mirror.near = camera.near; mirror.far = camera.far;
    mirror.updateMatrixWorld();
    mirror.projectionMatrix.copy(camera.projectionMatrix);
    reflMatrix.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(mirror.projectionMatrix).multiply(mirror.matrixWorldInverse);
    // oblique near plane: nothing below the mirror may appear in it
    clipPlane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), new THREE.Vector3()).applyMatrix4(mirror.matrixWorldInverse);
    clip.set(clipPlane.normal.x, clipPlane.normal.y, clipPlane.normal.z, clipPlane.constant);
    const e = mirror.projectionMatrix.elements;
    q.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    clip.multiplyScalar(2 / clip.dot(q));
    e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1; e[14] = clip.w;
    plinth.visible = false; linear.value = 1;
    renderer.setRenderTarget(reflRT);
    renderer.clear();
    renderer.render(scene, mirror);
    renderer.autoClear = false;
    renderer.render(cardScene, mirror);
    renderer.autoClear = true;
    plinth.visible = true; linear.value = 0;
  };

  /* ---------- sizing and quality ---------- */
  let tier = 0; // 0 full, 1 lighter, 2 lightest
  const resize = () => {
    const w = host.offsetWidth, h = host.offsetHeight;
    if (!w || !h) return false;
    const cssScale = host.getBoundingClientRect().width / w || 1;
    const ratio = Math.min(cssScale * (window.devicePixelRatio || 1), [1.6, 1.2, 0.9][tier]);
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const visible = o.compact ? Math.max(6.4, 5.9 / camera.aspect) : h / 100;
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(visible / 2 / DIST));
    camera.updateProjectionMatrix();
    renderer.getDrawingBufferSize(resolution);
    const W = resolution.x, H = resolution.y;
    sceneRT.setSize(W, H); aoRT.setSize(W, H);
    fogRT.setSize(Math.ceil(W / 2), Math.ceil(H / 2));
    reflRT.setSize(Math.ceil(W / 2), Math.ceil(H / 2));
    gtao.setSize(W, H); bloom.setSize(W, H);
    compMat.uniforms.uTexel.value.set(2 / W, 2 / H);
    measurePath();
    return true;
  };

  /* ---------- input ---------- */
  const pointer = new THREE.Vector2(), smooth = new THREE.Vector2(), ndc = new THREE.Vector2(9, 9);
  const ray = new THREE.Raycaster();
  let drag: { x: number } | null = null, velocity = 0, phase = 0, speed = 1, hovered = -1;
  const onMove = (e: PointerEvent) => {
    const b = canvas.getBoundingClientRect();
    if (!b.width) return;
    pointer.set(clamp(((e.clientX - b.left) / b.width - 0.5) * 2, -1, 1), clamp(((e.clientY - b.top) / b.height - 0.5) * 2, -1, 1));
    if (e.target === canvas) ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2); else ndc.set(9, 9);
    if (drag) {
      const units = ((e.clientX - drag.x) / b.width) * 2 * camera.aspect;
      phase += units / perimeter; velocity = units / perimeter;
      drag.x = e.clientX;
    }
  };
  const onDown = (e: PointerEvent) => { drag = { x: e.clientX }; velocity = 0; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = "grabbing"; };
  const onUp = () => { drag = null; canvas.style.cursor = "grab"; };
  const onLeave = () => ndc.set(9, 9);
  if (!o.still) {
    window.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onLeave);
  }

  /* ---------- frame ---------- */
  let clock = 0, drawn = 0, screenAt = 0, nextCard = 0, lost = false;
  const world = new THREE.Vector3(), viewDir = new THREE.Vector3();
  const frame = (dt: number) => {
    if (lost) return;
    clock += dt;
    const t = o.still ? 0 : clock;
    const intro = o.still ? 1 : ease(clock / 1.5);

    smooth.lerp(pointer, 1 - Math.exp(-dt * 4));
    aim(camera, smooth.x * 0.035, ELEV - smooth.y * 0.018);
    mac.group.rotation.y = -0.3 + Math.sin(t * 0.23) * 0.045 + smooth.x * 0.15;
    mac.group.position.y = (1 - intro) * -0.22;
    relics.children.forEach((m, i) => {
      m.position.y = m.userData.y + Math.sin(t * 0.8 + m.userData.phase) * 0.09;
      m.rotation.set(t * (0.22 + i * 0.03) + i, t * (0.31 - i * 0.02) + i * 2, 0.2);
    });

    if (!o.still) {
      if (!drag) { phase += velocity; velocity *= Math.exp(-dt * 4); }
      speed += ((hovered >= 0 || drag ? 0 : 1) - speed) * (1 - Math.exp(-dt * 6));
      phase += (dt / o.ringSeconds) * speed;
      // the tube warms up, and the screen refreshes at its own modest rate
      if (clock - screenAt > 1 / 14 || clock < 2) {
        screenAt = clock;
        drawScreen(screenCanvas, t, clamp((clock - 0.3) / 1.6, 0, 1));
        screenTex.needsUpdate = true;
      }
      for (let k = 0; k < 2; k++, nextCard = (nextCard + 1) % cards.length) { drawCard(cards[nextCard].canvas, cards[nextCard].spec, t); cards[nextCard].tex.needsUpdate = true; }
    }
    const boot = o.still ? 1 : clamp((clock - 0.3) / 1.6, 0, 1);
    mac.screenMat.emissiveIntensity = 1.25 + (o.still ? 0 : Math.sin(t * 47) * 0.02);
    screenLight.intensity = 1.8 * boot;

    cards.forEach((card, i) => {
      card.hover += ((hovered === i ? 1 : 0) - card.hover) * (1 - Math.exp(-dt * 10));
      placeCard(card, angleAt(i / cards.length + phase + 0.012), o.still ? 1 : ease((clock - 0.6 - i * 0.07) / 0.7));
    });

    // hover: the card under the pointer, unless the computer is in front of it
    hovered = -1;
    if (ndc.x <= 1 && !drag) {
      cardScene.updateMatrixWorld();
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(cards.map((c) => c.mesh))[0];
      if (hit) {
        const block = ray.intersectObject(mac.group, true)[0];
        if (!block || block.distance > hit.distance) hovered = cards.findIndex((c) => c.mesh === hit.object);
      }
      canvas.style.cursor = hovered >= 0 ? "pointer" : "grab";
    }

    scene.updateMatrixWorld();
    viewDir.copy(rim.position).normalize().transformDirection(camera.matrixWorldInverse);
    lightDirs.rim.value.copy(viewDir);
    lightDirs.back.value.copy(viewDir.copy(backDir).transformDirection(camera.matrixWorldInverse));

    renderer.shadowMap.needsUpdate = true;
    renderReflection();

    renderer.setRenderTarget(sceneRT);
    renderer.clear();
    renderer.render(scene, camera);
    gtao.render(renderer, aoRT, sceneRT, dt, false);
    bloom.render(renderer, aoRT, aoRT, dt, false);

    fogMat.uniforms.tDepth.value = gtao.depthTexture;
    fogMat.uniforms.uProjInv.value.copy(camera.projectionMatrixInverse);
    fogMat.uniforms.uViewInv.value.copy(camera.matrixWorld);
    fogMat.uniforms.uCam.value.copy(camera.position);
    fogMat.uniforms.uTime.value = t;
    fogMat.uniforms.uPower.value = boot;
    fogMat.uniforms.uScreenPos.value.copy(mac.screenAnchor.getWorldPosition(world));
    quad.material = fogMat;
    renderer.setRenderTarget(fogRT);
    quad.render(renderer);

    compMat.uniforms.uTime.value = t;
    quad.material = compMat;
    renderer.setRenderTarget(null);
    renderer.clear();
    quad.render(renderer);
    trackMat.uniforms.uTime.value = t;
    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(cardScene, camera);
    renderer.autoClear = true;
    drawn++;
  };

  /* ---------- loop: only while on screen, and steps quality down on slow machines ---------- */
  let raf = 0, last = 0, onScreen = true, slow = 0, count = 0;
  const loop = (now: number) => {
    const dt = Math.min((now - (last || now)) / 1000, 0.1);
    if (last && drawn > 30) { slow += now - last; if (++count === 90) { if (slow / count > 26 && tier < 2) { tier++; if (tier === 2) gtao.updateGtaoMaterial({ samples: 6 }); resize(); } slow = count = 0; } }
    last = now;
    frame(dt);
    raf = requestAnimationFrame(loop);
  };
  const sync = () => {
    const run = !o.still && onScreen && !document.hidden && host.offsetWidth > 0;
    if (run && !raf) { last = 0; raf = requestAnimationFrame(loop); }
    if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); });
  io.observe(host);
  document.addEventListener("visibilitychange", sync);
  const onLost = (e: Event) => { e.preventDefault(); lost = true; };
  const onRestored = () => { lost = false; };
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);

  const redraw = () => { if (resize() && o.still) { frame(0); frame(0); } sync(); };
  redraw();

  /** Test hook (?orbitdebug): samples the whole orbit and counts front-half cards that overlap the computer on screen. */
  const audit = (steps = 720) => {
    aim(camera, 0, ELEV);
    const v = new THREE.Vector3();
    const rect = (mesh: THREE.Mesh) => {
      mesh.updateWorldMatrix(true, false);
      const r = { x0: 9, y0: 9, x1: -9, y1: -9 }, pos = mesh.geometry.getAttribute("position");
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld).project(camera);
        r.x0 = Math.min(r.x0, v.x); r.x1 = Math.max(r.x1, v.x); r.y0 = Math.min(r.y0, v.y); r.y1 = Math.max(r.y1, v.y);
      }
      return r;
    };
    const cross = (a: ReturnType<typeof rect>, b: ReturnType<typeof rect>) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
    let overMac = 0, overCard = 0, worst = 0;
    const angles = new Set<number>();
    for (const yaw of [-0.49, -0.3, -0.1]) {
      mac.group.rotation.y = yaw; mac.group.position.y = 0; mac.group.updateMatrixWorld(true);
      const parts: ReturnType<typeof rect>[] = [];
      mac.group.traverse((m) => { if (m instanceof THREE.Mesh) parts.push(rect(m)); });
      for (let s = 0; s < steps; s++) {
        const th = angleAt(s / steps);
        if (Math.cos(th) <= 0) continue;
        placeCard(cards[0], th, 1);
        const a = rect(cards[0].mesh);
        const hits = parts.filter((p) => cross(a, p));
        if (hits.length) { overMac++; angles.add(Math.round(THREE.MathUtils.radToDeg(th) / 10) * 10); hits.forEach((p) => (worst = Math.max(worst, Math.min(a.x1 - p.x0, p.x1 - a.x0, a.y1 - p.y0, p.y1 - a.y0)))); }
        placeCard(cards[1], angleAt(s / steps + 1 / cards.length), 1);
        if (cross(a, rect(cards[1].mesh))) overCard++;
      }
    }
    return { overMac, overCard, worst: +worst.toFixed(3), angles: [...angles] };
  };

  return {
    redraw,
    audit,
    dispose() {
      cancelAnimationFrame(raf); raf = 0;
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onMove);
      for (const s of [scene, cardScene]) s.traverse((m) => {
        if (!(m instanceof THREE.Mesh)) return;
        m.geometry.dispose();
        for (const mat of [m.material].flat() as THREE.MeshStandardMaterial[]) {
          [mat.map, mat.normalMap, mat.roughnessMap, mat.emissiveMap].forEach((x) => x?.dispose());
          mat.dispose();
        }
      });
      cards.forEach((c) => c.tex.dispose());
      [sceneRT, aoRT, fogRT, reflRT, envRT].forEach((r) => r.dispose());
      gtao.dispose(); bloom.dispose(); pmrem.dispose(); fogMat.dispose(); compMat.dispose(); quad.dispose(); depthHolder.dispose();
      renderer.dispose(); renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
