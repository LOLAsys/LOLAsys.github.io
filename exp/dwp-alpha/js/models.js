// Low-poly characters & props, all built from primitives. Painterly flat shading.
import * as THREE from "three";

// Smooth shaded (less blocky than flatShading). Keep Lambert for perf.
const mat = (color) => new THREE.MeshLambertMaterial({ color, flatShading: false });

function mesh(geo, color, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat(color));
  m.position.set(x, y, z);
  m.castShadow = false;
  m.receiveShadow = false;
  return m;
}

// ---------- DOG ----------
// opts: { coat, belly, accent, nose, eye, ear: "perky"|"flop", tail: "up"|"curl", scale, muzzle?: "#hex",
//         collar?: "#hex", sweater?: "#hex", booties?: "#hex", charm?: "#hex",
//         headScale?: number (big-head breeds), earScale?: number (radar ears), cowboyHat?: "#hex" }
export function makeDog(opts = {}) {
  const o = {
    coat: "#b98a4e",
    belly: "#e8d9b8",
    accent: "#7a5430",
    nose: "#141414",
    eye: "#1a1a1a",
    ear: "perky",
    tail: "up",
    scale: 1,
    ...opts,
  };
  const g = new THREE.Group();

  // body
  const body = mesh(new THREE.CapsuleGeometry(0.26, 0.5, 6, 14), o.coat, 0, 0.42, -0.02);
  body.rotation.x = Math.PI / 2;
  g.add(body);

  // chest patch
  const chest = mesh(new THREE.SphereGeometry(0.17, 14, 10), o.belly, 0, 0.38, 0.3);
  chest.scale.set(1, 0.9, 0.7);
  g.add(chest);

  // sweater: obvious dog sweater shell + neck/hem trim so it reads as clothing.
  if (o.sweater) {
    const sw = mesh(new THREE.CapsuleGeometry(0.33, 0.46, 6, 14), o.sweater, 0, 0.42, -0.02);
    sw.rotation.x = Math.PI / 2;
    g.add(sw);
    const swChest = mesh(new THREE.SphereGeometry(0.21, 8, 6), o.sweater, 0, 0.38, 0.3);
    swChest.scale.set(1, 0.95, 0.75);
    g.add(swChest);
    // neck rib + hem trim
    g.add(mesh(new THREE.TorusGeometry(0.2, 0.045, 6, 14), "#f4efe6", 0, 0.53, 0.28).rotateX(Math.PI / 2 - 0.45));
    g.add(mesh(new THREE.TorusGeometry(0.26, 0.04, 6, 14), "#f4efe6", 0, 0.4, -0.26).rotateX(Math.PI / 2));
    // chest stripe so color reads as a jersey/sweater
    g.add(mesh(new THREE.BoxGeometry(0.34, 0.1, 0.08), "#f4efe6", 0, 0.4, 0.33));
  }

  // head (headScale lets tiny-body/big-head breeds read at scene distance)
  const hs = o.headScale || 1;
  const head = mesh(new THREE.SphereGeometry(0.22 * hs, 16, 12), o.coat, 0, 0.64, 0.48);
  head.scale.set(1, 0.95, 1);
  g.add(head);

  // muzzle
  const snout = mesh(new THREE.CapsuleGeometry(0.1 * hs, 0.16 * hs, 5, 12), o.belly, 0, 0.58 - 0.02 * (hs - 1), 0.68 + 0.14 * (hs - 1));
  snout.rotation.x = Math.PI / 2;
  g.add(snout);

  // nose
  g.add(mesh(new THREE.SphereGeometry(0.045 * hs, 6, 5), o.nose, 0, 0.6 - 0.02 * (hs - 1), 0.8 + 0.18 * (hs - 1)));

  // eyes
  const eyeGeo = new THREE.SphereGeometry(0.032 * hs, 6, 5);
  g.add(mesh(eyeGeo, o.eye, -0.095 * hs, 0.68 + 0.03 * (hs - 1), 0.64 + 0.16 * (hs - 1)));
  g.add(mesh(eyeGeo, o.eye, 0.095 * hs, 0.68 + 0.03 * (hs - 1), 0.64 + 0.16 * (hs - 1)));

  // cowboy hat (jaunty tilt; brim + crown sized to the head)
  if (o.cowboyHat) {
    const hat = new THREE.Group();
    const brim = mesh(new THREE.CylinderGeometry(0.3 * hs, 0.32 * hs, 0.035, 12), o.cowboyHat, 0, 0, 0);
    hat.add(brim);
    hat.add(mesh(new THREE.CylinderGeometry(0.16 * hs, 0.19 * hs, 0.2 * hs, 10), o.cowboyHat, 0, 0.1 * hs, 0));
    hat.position.set(0, 0.64 + 0.21 * hs, 0.46);
    hat.rotation.set(0.14, 0, -0.1);
    g.add(hat);
  }

  // ball cap (city colors, charm-slot wearable). o.cap = { cap, brim } or hex string.
  if (o.cap) {
    const capCol = typeof o.cap === "object" ? (o.cap.cap || "#333") : o.cap;
    const brimCol = typeof o.cap === "object" ? (o.cap.brim || capCol) : capCol;
    const capG = new THREE.Group();
    capG.add(mesh(new THREE.CylinderGeometry(0.19 * hs, 0.21 * hs, 0.14 * hs, 10), capCol, 0, 0, 0));
    capG.add(mesh(new THREE.BoxGeometry(0.32 * hs, 0.04 * hs, 0.24 * hs), brimCol, 0, -0.03 * hs, 0.2 * hs));
    // button on top + seam line so it reads as a real cap
    capG.add(mesh(new THREE.SphereGeometry(0.035 * hs, 6, 5), brimCol, 0, 0.075 * hs, 0));
    capG.position.set(0, 0.64 + 0.22 * hs, 0.48);
    capG.rotation.x = 0.18;
    g.add(capG);
  }

  // collar + tag + charm (equipped dog gear, formerly stats-only)
  let charm = null;
  if (o.collar) {
    const band = mesh(new THREE.TorusGeometry(0.185, 0.035, 6, 14), o.collar, 0, 0.54, 0.36);
    band.rotation.x = Math.PI / 2 - 0.5;
    g.add(band);
    g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 8), "#ffd166", 0, 0.4, 0.46));
    if (o.charm) {
      charm = mesh(new THREE.SphereGeometry(0.055, 7, 6), o.charm, 0.16, 0.42, 0.42);
      g.add(charm);
    }
  }

  // ears (earScale = radar ears on big-head breeds)
  const es = o.earScale || 1;
  if (o.ear === "flop") {
    for (const s of [-1, 1]) {
      const e = mesh(new THREE.SphereGeometry(0.1 * es, 6, 5), o.accent, s * 0.2 * hs, 0.63 + 0.16 * (hs - 1), 0.44);
      e.scale.set(0.35, 0.9 * es, 0.55);
      e.rotation.z = s * 0.35;
      g.add(e);
    }
  } else {
    for (const s of [-1, 1]) {
      const e = mesh(new THREE.ConeGeometry(0.08 * es, 0.2 * es, 4), o.accent, s * 0.13 * hs, 0.84 + 0.12 * (hs - 1) + 0.08 * (es - 1), 0.44);
      e.rotation.z = -s * 0.18;
      g.add(e);
    }
  }

  // legs on pivots at the shoulder/hip so a walk cycle can swing them
  // (order: front-left, front-right, back-left, back-right)
  const legGeo = new THREE.CylinderGeometry(0.055, 0.05, 0.34, 6);
  const legs = [];
  for (const [x, z] of [[-0.16, 0.27], [0.16, 0.27], [-0.16, -0.3], [0.16, -0.3]]) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.34, z);
    pivot.add(mesh(legGeo, o.coat, 0, -0.17, 0));
    if (o.booties) pivot.add(mesh(new THREE.CylinderGeometry(0.072, 0.078, 0.11, 6), o.booties, 0, -0.305, 0));
    g.add(pivot);
    legs.push(pivot);
  }

  // tail
  const tl = mesh(new THREE.CylinderGeometry(0.035, 0.055, 0.34, 6), o.coat, 0, 0.5, -0.42);
  if (o.tail === "curl") tl.rotation.z = 1.2;
  else tl.rotation.x = -0.8;
  g.add(tl);

  g.scale.setScalar(o.scale);
  g.userData.parts = { legs, tail: tl, head, body, charm };
  return g;
}

// ---------- CAT (Cassini / Luci shopkeepers, from the live site) ----------
export function makeCat(opts = {}) {
  const o = { coat: "#4b5563", belly: "#e5e7eb", eye: "#38bdf8", scale: 1, ...opts };
  const g = new THREE.Group();
  const body = mesh(new THREE.CapsuleGeometry(0.2, 0.38, 5, 12), o.coat, 0, 0.34, -0.02);
  body.rotation.x = Math.PI / 2;
  g.add(body);
  const chest = mesh(new THREE.SphereGeometry(0.13, 8, 6), o.belly, 0, 0.32, 0.24);
  chest.scale.set(1, 0.9, 0.7);
  g.add(chest);
  g.add(mesh(new THREE.SphereGeometry(0.17, 10, 8), o.coat, 0, 0.52, 0.36));
  for (const s of [-1, 1]) {
    const ear = mesh(new THREE.ConeGeometry(0.06, 0.16, 4), o.coat, s * 0.1, 0.68, 0.34);
    ear.rotation.z = -s * 0.18;
    g.add(ear);
    g.add(mesh(new THREE.SphereGeometry(0.026, 6, 5), o.eye, s * 0.07, 0.54, 0.5));
  }
  g.add(mesh(new THREE.SphereGeometry(0.03, 6, 5), "#181a1f", 0, 0.48, 0.52));
  const legGeo = new THREE.CylinderGeometry(0.04, 0.035, 0.26, 6);
  for (const [x, z] of [[-0.12, 0.2], [0.12, 0.2], [-0.12, -0.22], [0.12, -0.22]]) {
    g.add(mesh(legGeo, o.coat, x, 0.13, z));
  }
  const tail = mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.4, 6), o.coat, 0, 0.42, -0.36);
  tail.rotation.x = -0.9;
  g.add(tail);
  g.userData.parts = { tail };
  g.scale.setScalar(o.scale);
  return g;
}

// ---------- HUMAN ----------
export function makeHuman(opts = {}) {
  const o = { skin: "#c98a5a", shirt: "#2d6a4f", pants: "#3a3f4a", hair: "#6b4423", hairStyle: 0, hat: false, body: "masc", scale: 1, ...opts };
  const g = new THREE.Group();
  const fem = o.body === "fem";

  // legs on hip pivots (index 0 = left, 1 = right) for the walk cycle
  const legs = [];
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(s * (fem ? 0.09 : 0.1), 0.58, 0);
    pivot.add(mesh(new THREE.BoxGeometry(fem ? 0.14 : 0.15, 0.5, fem ? 0.16 : 0.17), o.pants, 0, -0.25, 0));
    pivot.add(mesh(new THREE.BoxGeometry(0.17, 0.1, 0.24), "#2b2b2b", 0, -0.53, 0.03));
    g.add(pivot);
    legs.push(pivot);
  }

  const torsoW = fem ? 0.38 : 0.42;
  const torso = mesh(new THREE.BoxGeometry(torsoW, 0.5, 0.24), o.shirt, 0, 0.86, 0);
  g.add(torso);
  if (fem) g.add(mesh(new THREE.BoxGeometry(0.32, 0.14, 0.24), o.pants, 0, 0.66, 0));

  // arms on shoulder pivots, swinging opposite the same-side leg
  const arms = [];
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(s * (fem ? 0.25 : 0.28), 1.08, 0);
    pivot.rotation.z = s * 0.08;
    pivot.add(mesh(new THREE.BoxGeometry(fem ? 0.1 : 0.11, 0.46, fem ? 0.12 : 0.13), o.shirt, 0, -0.23, 0));
    pivot.add(mesh(new THREE.SphereGeometry(0.06, 6, 5), o.skin, 0, -0.48, 0));
    g.add(pivot);
    arms.push(pivot);
  }

  g.add(mesh(new THREE.SphereGeometry(0.16, 10, 8), o.skin, 0, 1.28, 0));
  // eyes
  const eye = new THREE.SphereGeometry(0.018, 5, 4);
  g.add(mesh(eye, "#141414", -0.06, 1.28, 0.15));
  g.add(mesh(eye, "#141414", 0.06, 1.28, 0.15));
  // hair: 0 short, 1 bun, 2 spiky, 3 bald (same styles as the porch creator)
  const style = Number(o.hairStyle) || 0;
  if (style !== 3) {
    const hair = mesh(new THREE.SphereGeometry(0.17, 14, 10), o.hair, 0, 1.34, -0.03);
    hair.scale.set(1, fem && style === 0 ? 0.78 : 0.65, 1);
    g.add(hair);
  }
  if (style === 1) g.add(mesh(new THREE.SphereGeometry(0.085, 7, 6), o.hair, 0, 1.5, -0.1));
  if (style === 2) {
    for (const [x, z, r] of [[-0.08, -0.03, 0.3], [0, 0.02, 0], [0.08, -0.03, -0.3]]) {
      const spike = mesh(new THREE.ConeGeometry(0.055, 0.16, 5), o.hair, x, 1.48, z);
      spike.rotation.z = r;
      g.add(spike);
    }
  }
  if (fem && style === 0) {
    const pony = mesh(new THREE.BoxGeometry(0.1, 0.28, 0.1), o.hair, 0, 1.06, -0.14);
    g.add(pony);
  }
  if (o.hat) {
    g.add(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 10), "#c9b18a", 0, 1.4, 0));
    g.add(mesh(new THREE.BoxGeometry(0.3, 0.05, 0.18), "#c9b18a", 0, 1.36, 0.2));
  }

  g.scale.setScalar(o.scale);
  g.userData.parts = { legs, arms, torso };
  return g;
}

// ---------- MOB VARIANTS ----------
export function makeMobVisual(kind, opts = {}) {
  const g = new THREE.Group();
  const add = (m) => { g.add(m); return m; };
  // Rare fan mobs (opts.fan): city-color rivalry flair (colors/likeness only,
  // no team names/logos/marks). New York = pinstripe white kit + navy cap;
  // Boston = red jersey + navy cap with red brim.
  const fanCfg = (opts.fan === "newyork" || opts.fan === "yankees")
    ? { cap: "#132448", brim: "#132448", jersey: "#f4f4f0", pin: "#1a2d52" }
    : (opts.fan === "boston" || opts.fan === "redsox")
      ? { cap: "#0c2340", brim: "#bd3039", jersey: "#bd3039", pin: null }
      : null;
  const addCap = (x, y, z, r) => {
    if (!fanCfg) return;
    const c = new THREE.Group();
    c.add(mesh(new THREE.CylinderGeometry(r, r * 1.08, r * 0.8, 10), fanCfg.cap, 0, 0, 0));
    c.add(mesh(new THREE.BoxGeometry(r * 1.7, r * 0.22, r * 1.2), fanCfg.brim, 0, -r * 0.08, r * 1.0));
    c.add(mesh(new THREE.SphereGeometry(r * 0.2, 6, 5), fanCfg.brim, 0, r * 0.42, 0));
    c.position.set(x, y, z);
    c.rotation.x = 0.16;
    g.add(c);
  };
  const addPinstripes = (cx, cy, cz, w, h, d) => {
    if (!fanCfg?.pin) return;
    for (const ox of [-w * 0.28, -w * 0.1, w * 0.1, w * 0.28]) {
      g.add(mesh(new THREE.BoxGeometry(0.015, h, d), fanCfg.pin, cx + ox, cy, cz));
    }
  };

  // Pivoted leg (hip/shoulder at pivot, foot hangs below) so gait can swing it.
  const mkLeg = (x, y, z, geo, color, footGeo = null, footColor = null) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, z);
    pivot.add(mesh(geo, color, 0, -y / 2 - 0.02, 0));
    if (footGeo) {
      const f = mesh(footGeo, footColor, 0, -y + 0.02, 0.04);
      pivot.add(f);
    }
    g.add(pivot);
    return pivot;
  };

  if (kind === "goose") {
    if (fanCfg) add(mesh(new THREE.SphereGeometry(0.355, 10, 8), fanCfg.jersey, 0, 0.45, 0)).scale.set(1, 0.85, 1.2);
    addCap(0, 1.3, 0.26, 0.14);
    add(mesh(new THREE.SphereGeometry(0.34, 16, 12), "#e8e6df", 0, 0.45, 0)).scale.set(1, 0.85, 1.2);
    add(mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.55, 6), "#e8e6df", 0, 0.85, 0.22));
    add(mesh(new THREE.SphereGeometry(0.15, 12, 10), "#e8e6df", 0, 1.14, 0.26));
    add(mesh(new THREE.ConeGeometry(0.08, 0.24, 5), "#e0912f", 0, 1.13, 0.46)).rotation.x = Math.PI / 2;
    add(mesh(new THREE.SphereGeometry(0.026, 5, 4), "#111", -0.07, 1.19, 0.38));
    add(mesh(new THREE.SphereGeometry(0.026, 5, 4), "#111", 0.07, 1.19, 0.38));
    const gooseLegs = [
      mkLeg(-0.12, 0.3, 0, new THREE.BoxGeometry(0.05, 0.3, 0.05), "#d9a043", new THREE.BoxGeometry(0.14, 0.04, 0.2), "#d9a043"),
      mkLeg(0.12, 0.3, 0, new THREE.BoxGeometry(0.05, 0.3, 0.05), "#d9a043", new THREE.BoxGeometry(0.14, 0.04, 0.2), "#d9a043"),
    ];
    for (const s of [-1, 1]) add(mesh(new THREE.SphereGeometry(0.16, 7, 6), "#cfc8b8", s * 0.3, 0.48, -0.02)).scale.set(0.45, 0.8, 1.1);
    add(mesh(new THREE.ConeGeometry(0.12, 0.28, 4), "#ddd", -0.1, 0.5, -0.34)).rotation.x = -0.5;
    g.userData.parts = { legs: gooseLegs };
    return g;
  }

  if (kind === "rat") {
    add(mesh(new THREE.CapsuleGeometry(0.2, 0.3, 5, 12), "#6f6a63", 0, 0.3, 0)).rotation.x = Math.PI / 2;
    if (fanCfg) {
      const jersey = mesh(new THREE.CapsuleGeometry(0.218, 0.3, 5, 12), fanCfg.jersey, 0, 0.3, -0.02);
      jersey.rotation.x = Math.PI / 2;
      add(jersey);
      addPinstripes(0, 0.32, 0.22, 0.28, 0.22, 0.02);
    }
    addCap(0, 0.56, 0.28, 0.14);
    add(mesh(new THREE.SphereGeometry(0.17, 14, 10), "#7a746c", 0, 0.38, 0.3));
    add(mesh(new THREE.SphereGeometry(0.06, 5, 4), "#e9b7b7", 0, 0.36, 0.46));
    for (const s of [-1, 1]) add(mesh(new THREE.SphereGeometry(0.09, 6, 5), "#8a847c", s * 0.15, 0.52, 0.28)).scale.set(0.5, 1, 1);
    for (const s of [-1, 1]) add(mesh(new THREE.SphereGeometry(0.025, 4, 3), "#111", s * 0.07, 0.42, 0.44));
    add(mesh(new THREE.CylinderGeometry(0.015, 0.03, 0.5, 4), "#c9a0a0", 0, 0.3, -0.42)).rotation.x = -1.2;
    for (const s of [-1, 1]) {
      const w = add(mesh(new THREE.BoxGeometry(0.16, 0.012, 0.012), "#d8d2c8", s * 0.12, 0.36, 0.48));
      w.rotation.y = s * 0.5;
    }
    const ratLegs = [[-0.1, 0.12], [0.1, 0.12], [-0.1, -0.12], [0.1, -0.12]].map(([x, z]) =>
      mkLeg(x, 0.18, z, new THREE.CylinderGeometry(0.025, 0.02, 0.18, 4), "#6f6a63"));
    g.userData.parts = { legs: ratLegs };
    return g;
  }

  if (kind === "squirrel") {
    add(mesh(new THREE.CapsuleGeometry(0.19, 0.26, 5, 12), "#8a5a35", 0, 0.34, 0)).rotation.x = Math.PI / 2;
    if (fanCfg) add(mesh(new THREE.CapsuleGeometry(0.208, 0.26, 5, 12), fanCfg.jersey, 0, 0.34, -0.02)).rotation.x = Math.PI / 2;
    addCap(0, 0.58, 0.24, 0.12);
    add(mesh(new THREE.SphereGeometry(0.16, 12, 10), "#9a6a40", 0, 0.44, 0.26));
    add(mesh(new THREE.SphereGeometry(0.05, 5, 4), "#d9b48a", 0, 0.4, 0.4));
    for (const s of [-1, 1]) add(mesh(new THREE.ConeGeometry(0.055, 0.14, 4), "#7a4a2a", s * 0.09, 0.58, 0.24));
    for (const s of [-1, 1]) add(mesh(new THREE.SphereGeometry(0.022, 4, 3), "#111", s * 0.06, 0.47, 0.4));
    const tail = add(mesh(new THREE.SphereGeometry(0.22, 8, 6), "#a87040", 0, 0.6, -0.3));
    tail.scale.set(0.7, 1.5, 0.7);
    add(mesh(new THREE.SphereGeometry(0.055, 6, 5), "#c98a4e", 0, 0.32, 0.44));
    add(mesh(new THREE.ConeGeometry(0.05, 0.07, 6), "#6b4423", 0, 0.39, 0.44));
    const sqLegs = [[-0.09, 0.1], [0.09, 0.1], [-0.09, -0.1], [0.09, -0.1]].map(([x, z]) =>
      mkLeg(x, 0.2, z, new THREE.CylinderGeometry(0.022, 0.018, 0.2, 4), "#8a5a35"));
    g.userData.parts = { legs: sqLegs, tail };
    return g;
  }

  if (kind === "turtle") {
    addCap(0, 0.42, 0.4, 0.1);
    if (fanCfg) add(mesh(new THREE.BoxGeometry(0.52, 0.07, 0.55), fanCfg.jersey, 0, 0.53, 0.02)); // jersey vest over the shell
    add(mesh(new THREE.SphereGeometry(0.36, 16, 12), "#4f7a3f", 0, 0.32, 0)).scale.set(1, 0.55, 1.1);
    add(mesh(new THREE.SphereGeometry(0.2, 8, 6), "#6b5a33", 0, 0.42, 0.05)).scale.set(1.05, 0.4, 1.15);
    for (const z of [-0.16, 0.05, 0.26]) add(mesh(new THREE.BoxGeometry(0.2, 0.05, 0.14), "#55462a", 0, 0.5, z));
    add(mesh(new THREE.SphereGeometry(0.13, 7, 6), "#7a8a4a", 0, 0.3, 0.4));
    for (const s of [-1, 1]) add(mesh(new THREE.SphereGeometry(0.02, 4, 3), "#111", s * 0.05, 0.33, 0.51));
    const tuLegs = [[-0.22, 0.18], [0.22, 0.18], [-0.22, -0.18], [0.22, -0.18]].map(([x, z]) =>
      mkLeg(x, 0.16, z, new THREE.CylinderGeometry(0.05, 0.04, 0.16, 4), "#5f7a4a"));
    g.userData.parts = { legs: tuLegs };
    return g;
  }

  // default: a scruffy wild dog (fan jersey = sweater shell; cap on top)
  const dog = makeDog({
    coat: opts.coat || "#6b5442", belly: "#cfc0a0", accent: "#463526", ear: "perky", scale: opts.scale || 1,
    sweater: fanCfg ? fanCfg.jersey : null,
  });
  if (fanCfg) {
    const capG = new THREE.Group();
    capG.add(mesh(new THREE.CylinderGeometry(0.17, 0.18, 0.13, 10), fanCfg.cap, 0, 0, 0));
    capG.add(mesh(new THREE.BoxGeometry(0.26, 0.035, 0.18), fanCfg.brim, 0, -0.02, 0.16));
    capG.position.set(0, 0.86, 0.48);
    capG.rotation.x = 0.14;
    dog.add(capG);
  }
  return dog;
}

// ---------- PROPS ----------
export function makeTree({ foliage = "#2f5d2a", foliage2 = null, bark = "#5c4630", pine = false, scale = 1 }) {
  const g = new THREE.Group();
  const trunkH = 1.5 * scale;
  const trunk = mesh(new THREE.CylinderGeometry(0.13 * scale, 0.22 * scale, trunkH, 7), bark, 0, trunkH / 2, 0);
  g.add(trunk);

  if (pine) {
    for (let i = 0; i < 3; i++) {
      const r = (0.9 - i * 0.22) * scale;
      const c = mesh(new THREE.ConeGeometry(r, 0.9 * scale, 7), foliage, 0, trunkH + i * 0.55 * scale, 0);
      g.add(c);
    }
  } else {
    const heights = [trunkH * 0.95, trunkH * 1.35, trunkH * 1.65];
    const radii = [0.95, 0.72, 0.45];
    heights.forEach((h, i) => {
      const f = mesh(new THREE.IcosahedronGeometry(radii[i] * scale, 0), i % 2 && foliage2 ? foliage2 : foliage, 0, h, 0);
      f.rotation.set(Math.random(), Math.random(), Math.random());
      f.scale.y = 0.8;
      g.add(f);
    });
  }
  return g;
}

export function makeGiantRoot({ bark = "#5c4630", moss = "#2f5d2a", scale = 1 }) {
  const g = new THREE.Group();
  const arc = mesh(new THREE.TorusGeometry(1.1 * scale, 0.28 * scale, 6, 10, Math.PI), bark, 0, 0.1, 0);
  arc.rotation.x = 0.2;
  g.add(arc);
  const knee = mesh(new THREE.CylinderGeometry(0.3 * scale, 0.42 * scale, 0.9 * scale, 6), bark, -1.1 * scale, 0.35 * scale, 0);
  g.add(knee);
  const mossy = mesh(new THREE.SphereGeometry(0.3 * scale, 6, 5), moss, -1.1 * scale, 0.8 * scale, 0);
  mossy.scale.set(1, 0.35, 1);
  g.add(mossy);
  return g;
}

export function makeRock({ color = "#6c757d", scale = 1 }) {
  const r = mesh(new THREE.IcosahedronGeometry(0.6 * scale, 0), color);
  r.scale.set(1 + Math.random() * 0.6, 0.6 + Math.random() * 0.6, 1 + Math.random() * 0.6);
  r.rotation.set(Math.random(), Math.random(), Math.random());
  return r;
}

// ---------- NAMEPLATE ----------
export function makeQuestMark() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  g.shadowColor = "#ffd166";
  g.shadowBlur = 18;
  g.fillStyle = "#ffd166";
  g.font = "bold 96px Georgia, serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("!", 64, 68);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false }));
  sp.scale.set(0.7, 0.7, 1);
  sp.renderOrder = 21;
  return sp;
}

// Hard-corner nameplate: name, paw flavor, corner rivets. The segmented
// HP bar + numbers appear only when showBar is set (in battle, staged over
// the fighters â€” overworld plates stay name-only, since HP lives in the
// battle frames where it matters). Redrawn in place via userData.refreshPlate.
export function makeNameplate(text, color = "#ff5555", boss = false, opts = {}) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 112;
  const g = c.getContext("2d");
  const showNumbers = opts.numbers ?? boss;
  const paint = (hp, maxHp, showBar = false) => {
    const cur = hp ?? maxHp ?? 0;
    const max = maxHp ?? hp ?? 0;
    const drawBar = showBar === true && max > 0;
    g.clearRect(0, 0, 512, 112);
    g.fillStyle = "rgba(6,8,8,.86)";
    g.fillRect(4, 4, 504, 104);
    g.strokeStyle = color;
    g.lineWidth = 3;
    g.strokeRect(4, 4, 504, 104);
    g.strokeStyle = "rgba(0,0,0,.7)";
    g.lineWidth = 1;
    g.strokeRect(8, 8, 496, 96);

    // Corner rivets.
    g.fillStyle = "#8a6b34";
    for (const [rx, ry] of [[14, 14], [488, 14], [14, 88], [488, 88]]) {
      g.fillRect(rx, ry, 10, 10);
      g.strokeStyle = "rgba(0,0,0,.7)";
      g.strokeRect(rx + 0.5, ry + 0.5, 9, 9);
    }

    const nameY = drawBar ? 34 : 52;
    g.font = `bold ${boss ? 42 : 34}px Georgia, serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    const tw = g.measureText(text).width;

    // Little paw print left of the name.
    const px = 256 - tw / 2 - 30;
    g.fillStyle = color;
    g.strokeStyle = "rgba(0,0,0,.75)";
    g.lineWidth = 1.5;
    g.beginPath();
    g.ellipse(px, nameY + 6, 9, 7, 0, 0, Math.PI * 2);
    g.fill(); g.stroke();
    for (const [ox, oy] of [[-11, -4], [-4, -8], [4, -8], [11, -4]]) {
      g.beginPath();
      g.arc(px + ox, nameY + oy, 3.4, 0, Math.PI * 2);
      g.fill(); g.stroke();
    }

    g.fillStyle = "#000";
    g.fillText(text, 256, nameY + 2);
    g.fillStyle = color;
    g.fillText(text, 254, nameY);

    if (drawBar) {
      // Segmented HP bar: 10 hard-corner blocks in the relation color.
      const frac = Math.max(0, Math.min(1, cur / max));
      const segs = 10;
      const segW = 32;
      const gap = 4;
      const totalW = segs * segW + (segs - 1) * gap;
      const sx = 256 - totalW / 2;
      const sy = 64;
      const sh = 18;
      for (let i = 0; i < segs; i++) {
        const x = sx + i * (segW + gap);
        const f = Math.max(0, Math.min(1, frac * segs - i));
        g.fillStyle = "#1c0f12";
        g.fillRect(x, sy, segW, sh);
        if (f > 0) {
          g.fillStyle = color;
          g.fillRect(x, sy, segW * f, sh);
          g.fillStyle = "rgba(255,255,255,.16)";
          g.fillRect(x, sy, segW * f, 5);
        }
        g.strokeStyle = "rgba(0,0,0,.8)";
        g.lineWidth = 1;
        g.strokeRect(x + 0.5, sy + 0.5, segW - 1, sh - 1);
      }
      if (showNumbers) {
        g.font = "bold 23px 'Courier New', monospace";
        g.textAlign = "left";
        g.fillStyle = "#000";
        g.fillText(`${Math.max(0, Math.round(cur))}/${Math.round(max)}`, 432, 78);
        g.fillStyle = "#f1faee";
        g.fillText(`${Math.max(0, Math.round(cur))}/${Math.round(max)}`, 430, 76);
      }
    } else {
      // Name-only flavor: small diamond under the name.
      g.beginPath();
      g.moveTo(256, 78);
      g.lineTo(266, 88);
      g.lineTo(256, 98);
      g.lineTo(246, 88);
      g.closePath();
      g.fillStyle = color;
      g.fill();
      g.strokeStyle = "rgba(0,0,0,.8)";
      g.stroke();
    }
  };
  paint(opts.hp, opts.maxHp, opts.bar === true);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false }));
  sp.scale.set(boss ? 4.2 : 2.3, boss ? 0.92 : 0.5, 1);
  sp.position.y = boss ? 3.6 : 1.5;
  sp.renderOrder = 20;
  sp.userData.refreshPlate = (hp, maxHp, showBar = false) => {
    paint(hp, maxHp, showBar === true);
    sp.userData.barShown = showBar === true;
    t.needsUpdate = true;
  };
  return sp;
}

