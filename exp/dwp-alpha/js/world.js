// Zones — six blocks across two trails. Each is a small open field with its
// own palette, weather, props and mob table. Terrain height comes from
// baked real elevation (see elevation.js); zones without data use the
// procedural fallback below.
import * as THREE from "three";
import { groundTexture, barkTexture } from "./textures.js";
import { makeTree, makeGiantRoot, makeRock, makeMobVisual, makeHuman, makeDog, makeCat, makeNameplate, makeQuestMark } from "./models.js";
import { ELEVATION, ELEVATION_N, ELEVATION_HALF } from "./elevation.js";

export const ZONES = [
  {
    id: "mossy_starter",
    trail: "mossy",
    tier: "starter",
    name: "SANDY FOOTHILLS",
    sub: "HOOD ROUTE — BARLOW ROAD",
    sky: "#93aaa1",
    fog: "#9fb5ac",
    ground: {
      base: "#3a5f30",
      blobs: [["#2f5228", 0.5, 120, 10, 32], ["#4a7a3c", 0.45, 100, 8, 24], ["#6b5a33", 0.3, 40, 6, 18]],
      specks: [["#c9e08a", 0.45, 220, 1.4], ["#16280f", 0.45, 200, 1.6]],
    },
    bark: { base: "#5c4630", moss: "#3e6b34" },
    leaf: "#2f5d2a", leaf2: "#3e7a36", rock: "#5f6b5a",
    trees: 42, pine: 0.12, grass: 120, flowers: ["#c9e08a", "#e9c46a", "#b6d97a"], roots: 5,
    weather: "rain",
    mobs: [
      { name: "GUTTER RAT", kind: "rat", hp: 26, atk: 5, spd: 10, xp: 14 },
      { name: "MOSS TURTLE", kind: "turtle", hp: 34, atk: 6, spd: 4, xp: 18 },
      { name: "SQUIRREL BANDIT", kind: "squirrel", hp: 24, atk: 6, spd: 12, xp: 15 },
    ],
    boss: null,
    npc: "KEEPER ROWAN",
  },
  {
    id: "hollow_leveling",
    trail: "mossy",
    tier: "leveling",
    name: "MIRROR LAKE",
    sub: "HOOD ROUTE",
    sky: "#b58a5a",
    fog: "#c39a68",
    ground: {
      base: "#7a5a3a",
      blobs: [["#6b4e30", 0.5, 120, 9, 28], ["#8d6b45", 0.45, 100, 8, 22], ["#a37f5f", 0.35, 60, 5, 14]],
      specks: [["#4a3826", 0.5, 240, 1.6], ["#c9b18a", 0.4, 180, 1.4]],
    },
    bark: { base: "#4a3826", moss: "#6b5a33" },
    leaf: "#b5651d", leaf2: "#d98e2b", rock: "#7a6a5a",
    trees: 38, pine: 0.35, grass: 108, flowers: ["#e9c46a", "#d98e2b"], roots: 3,
    weather: "leaves",
    mobs: [
      { name: "CREEK HOUND", kind: "dog", coat: "#5a4632", hp: 44, atk: 9, spd: 10, xp: 26 },
      { name: "HONK GOOSE", kind: "goose", hp: 38, atk: 11, spd: 8, xp: 30 },
      { name: "MUD TURTLE", kind: "turtle", hp: 52, atk: 9, spd: 4, xp: 32 },
    ],
    boss: null,
    npc: "WARDEN HAZEL",
  },
  {
    id: "ember_raid",
    trail: "mossy",
    tier: "raid",
    name: "TIMBERLINE LODGE",
    sub: "HOOD ROUTE — SUMMIT 6,000 FT",
    sky: "#aebfd0",
    fog: "#c3d2de",
    ground: {
      base: "#7d8b94",
      blobs: [["#6b7a84", 0.55, 120, 10, 30], ["#93a5ae", 0.5, 100, 8, 24], ["#e8eef2", 0.45, 80, 7, 20]],
      specks: [["#f2f6f8", 0.55, 240, 1.6], ["#4c5a63", 0.45, 200, 1.8]],
    },
    bark: { base: "#4a3a2c", moss: "#3d5a4a" },
    leaf: "#234237", leaf2: "#2f5747", rock: "#7d8a94",
    trees: 34, pine: 0.85, grass: 24, flowers: ["#f2f6f8", "#e9c46a"], roots: 4,
    weather: "snow",
    mobs: [
      { name: "CAMP RAT", kind: "rat", hp: 46, atk: 10, spd: 12, xp: 40 },
      { name: "WINTER HOUND", kind: "dog", coat: "#9aa8b2", hp: 56, atk: 12, spd: 10, xp: 44 },
    ],
    boss: { name: "THE WINTERKEEPER", kind: "dog", coat: "#dfe6ea", hp: 170, atk: 16, spd: 7, xp: 160, gold: 80 },
    npc: "BRAND KEEPER",
  },
  {
    id: "clover_starter",
    trail: "clover",
    tier: "starter",
    name: "CLOVER PARK",
    sub: "COAST ROUTE — STARTER",
    sky: "#9fd0e8",
    fog: "#bfe3f0",
    ground: {
      base: "#4f8a44",
      blobs: [["#3e7a36", 0.5, 120, 10, 30], ["#6aa85c", 0.45, 110, 8, 22], ["#c9b18a", 0.25, 40, 5, 14]],
      specks: [["#cdeaa0", 0.45, 240, 1.3], ["#1e4020", 0.45, 180, 1.5]],
    },
    bark: { base: "#7d6444", moss: "#4f8a44" },
    leaf: "#3e7a36", leaf2: "#74b95e", rock: "#8a8f7a",
    trees: 38, pine: 0.05, grass: 130, flowers: ["#e9c46a", "#f4a6c0", "#cdeaa0"], roots: 2,
    weather: "petals",
    mobs: [
      { name: "PARK RAT", kind: "rat", hp: 26, atk: 5, spd: 10, xp: 14 },
      { name: "PICNIC GOOSE", kind: "goose", hp: 30, atk: 6, spd: 9, xp: 17 },
      { name: "ACORN SQUIRREL", kind: "squirrel", hp: 24, atk: 6, spd: 13, xp: 15 },
    ],
    boss: null,
    npc: "KEEPER WILLOW",
  },
  {
    id: "tide_leveling",
    trail: "clover",
    tier: "leveling",
    name: "NEHALEM BAY",
    sub: "COAST ROUTE — NEHALEM RIVER",
    sky: "#8fc0d8",
    fog: "#a9d4e4",
    ground: {
      base: "#c9b18a",
      blobs: [["#b8a078", 0.5, 120, 9, 28], ["#d9c49e", 0.5, 110, 8, 22], ["#8d99ae", 0.25, 50, 6, 16]],
      specks: [["#f2e6cc", 0.4, 220, 1.4], ["#6b5a45", 0.4, 180, 1.6]],
    },
    bark: { base: "#6f4e2e", moss: "#8d99ae" },
    leaf: "#4f8a44", leaf2: "#74b95e", rock: "#8d99ae",
    trees: 32, pine: 0.1, grass: 100, flowers: ["#f4a6c0", "#e9c46a"], roots: 2,
    weather: "petals",
    mobs: [
      { name: "DOCK RAT", kind: "rat", hp: 46, atk: 9, spd: 12, xp: 27 },
      { name: "TIDE GOOSE", kind: "goose", hp: 44, atk: 11, spd: 8, xp: 30 },
      { name: "SHELL TURTLE", kind: "turtle", hp: 56, atk: 8, spd: 4, xp: 33 },
    ],
    boss: null,
    npc: "HARBOR MOSS",
  },
  {
    id: "moon_raid",
    trail: "clover",
    tier: "raid",
    name: "NEWPORT",
    sub: "COAST ROUTE — BAYFRONT",
    sky: "#7fb0c9",
    fog: "#a8c8d8",
    ground: {
      base: "#6f7f66",
      blobs: [["#5f7059", 0.55, 120, 10, 30], ["#8a9478", 0.5, 100, 8, 24], ["#b8a078", 0.45, 70, 7, 18]],
      specks: [["#d9e2d2", 0.45, 220, 1.6], ["#3e4f3a", 0.45, 200, 1.8]],
    },
    bark: { base: "#5d4a36", moss: "#4f6b4a" },
    leaf: "#3e6b4a", leaf2: "#55805e", rock: "#7d8478",
    trees: 30, pine: 0.45, grass: 72, flowers: ["#f4a6c0", "#e9c46a"], roots: 3,
    weather: "leaves",
    mobs: [
      { name: "SHORE RAT", kind: "rat", hp: 48, atk: 10, spd: 12, xp: 42 },
      { name: "HEADLAND HOUND", kind: "dog", coat: "#6b6f66", hp: 58, atk: 12, spd: 10, xp: 46 },
    ],
    boss: { name: "THE HARBOR HOUND", kind: "dog", coat: "#c9cfc4", hp: 180, atk: 17, spd: 8, xp: 170, gold: 90 },
    npc: "HARBOR KEEPER",
  },
];

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = (h ^ str.charCodeAt(i)) * 16777619;
  return (h >>> 0) / 4294967296;
}

function rng(seed) {
  let x = (seed * 4294967296) >>> 0 || 1;
  return () => {
    x = (x * 1664525 + 1013904223) >>> 0;
    return x / 4294967296;
  };
}

export function createZone(scene, zone) {
  const group = new THREE.Group();
  scene.add(group);
  // Idle-life animation refs collected as NPCs are built (breathing, tail sway).
  const idleHumans = []; // {parts} of standing humans
  const idleCatTails = []; // tail meshes
  const idleDogTails = []; // tail meshes
  const seed = hash(zone.id);
  const R = rng(seed);

  // Generous invisible click targets (the visible meshes are fiddly aims).
  const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
  const addHitProxy = (node, x, y, z, r) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), hitMat);
    m.position.set(x, y, z);
    node.add(m);
    return m;
  };

  // Gradient sky dome (zone sky -> fog -> ground) for overhead depth,
  // instead of a flat background color.
  {
    const c = document.createElement("canvas");
    c.width = 4; c.height = 256;
    const g2 = c.getContext("2d");
    const gr = g2.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, zone.sky);
    gr.addColorStop(0.55, zone.fog);
    gr.addColorStop(1, zone.ground.base);
    g2.fillStyle = gr;
    g2.fillRect(0, 0, 4, 256);
    const skyTex = new THREE.CanvasTexture(c);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(110, 16, 12),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false })
    );
    dome.position.y = -6;
    group.add(dome);
  }

  // ----- terrain -----
  const geo = new THREE.PlaneGeometry(184, 184, 88, 88);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    pos.setY(i, heightAt(zone, x, z));
  }
  geo.computeVertexNormals();

  const tex = groundTexture(zone.ground, Math.floor(seed * 9999) + 3);
  tex.repeat.set(18, 18);
  const groundMat = new THREE.MeshLambertMaterial({ map: tex, flatShading: false });
  const terrain = new THREE.Mesh(geo, groundMat);
  terrain.receiveShadow = false;
  group.add(terrain);

  // ----- props -----
  const obstacles = [];
  const placed = [];
  const canPlace = (x, z, r) => {
    if (Math.hypot(x, z - 18) < 14 + r) return false; // keep the spawn clearing clear
    for (const p of placed) if (Math.hypot(x - p.x, z - p.z) < r + p.r + 0.8) return false;
    return true;
  };
  // Terrain-aware placement on the real elevation: no trees in the sea,
  // nothing perched on cliffs. maxGrad = max rise per world unit.
  const groundedOk = (x, z, maxGrad) => {
    const h = heightAt(zone, x, z);
    if (h < -0.5) return false; // baked sea cells sit at -1.2
    if (maxGrad > 0) {
      const gx = Math.abs(heightAt(zone, x + 1.5, z) - heightAt(zone, x - 1.5, z)) / 3;
      const gz = Math.abs(heightAt(zone, x, z + 1.5) - heightAt(zone, x, z - 1.5)) / 3;
      if (Math.max(gx, gz) > maxGrad) return false;
    }
    return true;
  };

  const barkTex = barkTexture(zone.bark, Math.floor(seed * 500) + 11);
  const barkMat = new THREE.MeshLambertMaterial({ map: barkTex, flatShading: true });
  const treeShadowGeo = new THREE.CircleGeometry(1.5, 14);
  const treeShadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false });

  for (let i = 0; i < zone.trees; i++) {
    let x, z, tries = 0;
    do { x = (R() - 0.5) * 148; z = (R() - 0.5) * 148; tries++; } while ((!canPlace(x, z, 2) || !groundedOk(x, z, 1.4)) && tries < 30);
    const pine = R() < zone.pine;
    const tree = makeTree({
      foliage: zone.leaf, foliage2: zone.leaf2,
      bark: zone.bark.base, pine, scale: 0.8 + R() * 0.9,
    });
    tree.position.set(x, heightAt(zone, x, z), z);
    const tsh = new THREE.Mesh(treeShadowGeo, treeShadowMat);
    tsh.rotation.x = -Math.PI / 2;
    tsh.position.set(x, heightAt(zone, x, z) + 0.03, z);
    group.add(tsh);
    tree.rotation.y = R() * Math.PI * 2;
    // tint trunks with texture material
    tree.children.forEach((c) => { if (c.geometry && c.geometry.type === "CylinderGeometry") c.material = barkMat; });
    group.add(tree);
    placed.push({ x, z, r: 1.1 });
    obstacles.push({ x, z, r: 0.9 });
  }

  for (let i = 0; i < Math.floor(zone.trees / 2.4); i++) {
    let x, z, tries = 0;
    do { x = (R() - 0.5) * 152; z = (R() - 0.5) * 152; tries++; } while ((!canPlace(x, z, 1.4) || !groundedOk(x, z, 2.6)) && tries < 24);
    const rock = makeRock({ color: zone.rock, scale: 0.6 + R() * 1.4 });
    rock.position.set(x, heightAt(zone, x, z) + 0.1, z);
    group.add(rock);
    placed.push({ x, z, r: 1 });
    obstacles.push({ x, z, r: 0.8 });
  }

  for (let i = 0; i < (zone.roots || 0); i++) {
    let x, z, tries = 0;
    do { x = (R() - 0.5) * 140; z = (R() - 0.5) * 140; tries++; } while ((!canPlace(x, z, 2.6) || !groundedOk(x, z, 1.3)) && tries < 24);
    const root = makeGiantRoot({ bark: zone.bark.base, moss: zone.leaf, scale: 0.8 + R() * 0.8 });
    root.position.set(x, heightAt(zone, x, z), z);
    root.rotation.y = R() * Math.PI * 2;
    group.add(root);
    placed.push({ x, z, r: 2 });
    obstacles.push({ x, z, r: 1.6 });
  }

  // ----- ground cover: instanced to keep draw calls phone-friendly -----
  const tmp = new THREE.Object3D();

  const bladesPerTuft = 3;
  const bladeGeo = new THREE.ConeGeometry(0.045, 1, 3);
  bladeGeo.translate(0, 0.5, 0); // base sits on the ground
  const grassTufts = Math.round(zone.grass * 1.6);
  const grass = new THREE.InstancedMesh(
    bladeGeo,
    new THREE.MeshLambertMaterial({ color: zone.leaf, flatShading: true }),
    grassTufts * bladesPerTuft,
  );
  for (let i = 0; i < grassTufts; i++) {
    let x = (R() - 0.5) * 160, z = (R() - 0.5) * 160, ok = false;
    for (let t = 0; t < 6 && !ok; t++) { ok = groundedOk(x, z, 1.6); if (!ok) { x = (R() - 0.5) * 160; z = (R() - 0.5) * 160; } }
    const y = ok ? heightAt(zone, x, z) : -10; // no valid ground: bury the tuft
    for (let b = 0; b < bladesPerTuft; b++) {
      tmp.position.set(x + (R() - 0.5) * 0.2, y, z + (R() - 0.5) * 0.2);
      tmp.rotation.set((R() - 0.5) * 0.3, R() * Math.PI, (R() - 0.5) * 0.4);
      tmp.scale.set(1, 0.26 + R() * 0.22, 1);
      tmp.updateMatrix();
      grass.setMatrixAt(i * bladesPerTuft + b, tmp.matrix);
    }
  }
  group.add(grass);

  const flowerCount = 28;
  const stemGeo = new THREE.CylinderGeometry(0.012, 0.016, 0.22, 4);
  stemGeo.translate(0, 0.11, 0);
  const stems = new THREE.InstancedMesh(stemGeo, new THREE.MeshLambertMaterial({ color: "#3e7a36", flatShading: true }), flowerCount);
  const heads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 6, 5), new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }), flowerCount);
  const flowerColor = new THREE.Color();
  for (let i = 0; i < flowerCount; i++) {
    let x = (R() - 0.5) * 152, z = (R() - 0.5) * 152, ok = false;
    for (let t = 0; t < 6 && !ok; t++) { ok = groundedOk(x, z, 1.2); if (!ok) { x = (R() - 0.5) * 152; z = (R() - 0.5) * 152; } }
    const y = ok ? heightAt(zone, x, z) : -10;
    tmp.position.set(x, y, z);
    tmp.rotation.set(0, 0, 0);
    tmp.scale.setScalar(0.85 + R() * 0.5);
    tmp.updateMatrix();
    stems.setMatrixAt(i, tmp.matrix);
    tmp.position.y = y + 0.24 * tmp.scale.y;
    tmp.updateMatrix();
    heads.setMatrixAt(i, tmp.matrix);
    heads.setColorAt(i, flowerColor.set(zone.flowers[(R() * zone.flowers.length) | 0]));
  }
  group.add(stems, heads);

  // ----- trailhead framing props (fixed, so every zone opens on a composition) -----
  const frameRoot = makeGiantRoot({ bark: zone.bark.base, moss: zone.leaf, scale: 1.35 });
  frameRoot.position.set(-20, heightAt(zone, -20, 6), 6);
  frameRoot.rotation.y = 0.9;
  group.add(frameRoot);
  obstacles.push({ x: -20, z: 6, r: 1.8 });

  const frameRock = makeRock({ color: zone.rock, scale: 2.1 });
  frameRock.position.set(17, heightAt(zone, 17, 10) + 0.1, 10);
  group.add(frameRock);
  obstacles.push({ x: 17, z: 10, r: 1.4 });

  const frameTree = makeTree({ foliage: zone.leaf, foliage2: zone.leaf2, bark: zone.bark.base, pine: false, scale: 1.5 });
  frameTree.position.set(19, heightAt(zone, 19, -8), -8);
  frameTree.children.forEach((c) => { if (c.geometry && c.geometry.type === "CylinderGeometry") c.material = barkMat; });
  group.add(frameTree);
  obstacles.push({ x: 19, z: -8, r: 1.1 });

  // ----- trail + themed landmarks (non-starter zones) -----
  {
    const lamL = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: true });
    const put = (mesh, x, z, ry = 0, r = 1) => {
      mesh.position.set(x, heightAt(zone, x, z), z);
      mesh.rotation.y = ry;
      group.add(mesh);
      obstacles.push({ x, z, r });
      return mesh;
    };
    const box = (w, h, d, c, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lamL(c));
      m.position.set(x, y, z);
      return m;
    };
    const cyl = (r1, r2, h, c, x, y, z, seg = 7) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), lamL(c));
      m.position.set(x, y, z);
      return m;
    };

    if (zone.tier !== "starter") {
      // Dirt trail: spawn (0,9) winding north to the zone's far end / boss.
      const trailMat = new THREE.MeshLambertMaterial({ color: zone.tier === "raid" ? "#7a6a58" : "#8a6f4d", flatShading: true });
      const endZ = zone.tier === "raid" ? -54 : -36;
      for (let z = 16; z >= endZ; z -= 3.4) {
        const x = Math.sin(z * 0.15 + seed) * 4.4;
        const d = new THREE.Mesh(new THREE.CircleGeometry(2.6, 16), trailMat);
        d.rotation.x = -Math.PI / 2;
        d.position.set(x, heightAt(zone, x, z) + 0.035, z);
        group.add(d);
      }
    }

    if (zone.id === "hollow_leveling") {
      // Creek ribbon + stepping-stone ford across it.
      const waterMat = new THREE.MeshLambertMaterial({ color: "#2f6f8f", transparent: true, opacity: 0.92, flatShading: true });
      for (let x = -40; x <= 40; x += 4.2) {
        const z = -12 + Math.sin(x * 0.11) * 4.4;
        const d = new THREE.Mesh(new THREE.CircleGeometry(3.2, 16), waterMat);
        d.rotation.x = -Math.PI / 2;
        d.position.set(x, heightAt(zone, x, z) + 0.04, z);
        group.add(d);
      }
      for (let i = -1; i <= 1; i++) {
        put(cyl(1.4, 1.7, 0.3, zone.rock, 0, 0.16, i * 3.6), 0.8, -12 + i * 3.6, 0, 1.3);
      }
    } else if (zone.id === "ember_raid") {
      // Timberline lodge + snow patches on the summit approach.
      const lodge = new THREE.Group();
      lodge.add(box(6, 2.6, 4, "#7a5a3a", 0, 1.3, 0));
      const lodgeRoof = new THREE.Mesh(new THREE.ConeGeometry(4.6, 1.8, 4), lamL("#5d4a3a"));
      lodgeRoof.position.y = 3.5;
      lodgeRoof.rotation.y = Math.PI / 4;
      lodgeRoof.scale.set(1, 1, 0.78);
      lodge.add(lodgeRoof);
      lodge.add(box(0.5, 1.4, 0.5, "#8d99ae", 1.8, 3.4, -0.8));
      lodge.add(box(0.9, 1.3, 0.1, "#ffd166", -1.6, 1.4, 2.03));
      lodge.add(box(0.9, 1.3, 0.1, "#ffd166", 1.6, 1.4, 2.03));
      lodge.add(box(0.8, 1.6, 0.1, "#4a3220", 0, 0.8, 2.03));
      put(lodge, -15, -26, 0.5, 3.2);
      const snowMat = new THREE.MeshLambertMaterial({ color: "#eef3f6", flatShading: true });
      for (const [x, z, r] of [[8, -18, 3.4], [-6, -34, 4.2], [14, -44, 3], [-20, -12, 2.6], [4, -52, 3.6]]) {
        const patch = new THREE.Mesh(new THREE.CircleGeometry(r, 14), snowMat);
        patch.rotation.x = -Math.PI / 2;
        patch.position.set(x, heightAt(zone, x, z) + 0.04, z);
        group.add(patch);
      }
    } else if (zone.id === "tide_leveling") {
      // Dock planks reaching into the pond + buoys + a sandcastle.
      const dock = new THREE.Group();
      for (let i = 0; i < 5; i++) dock.add(box(2.4, 0.12, 0.55, "#8a6a48", i * 0.62, 0.28, 0));
      put(dock, 16.4, 20, 0, 1.2);
      for (const [x, z] of [[27, 16.4], [22, 24.6]]) {
        const buoy = new THREE.Group();
        const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 6), lamL("#e63946"));
        b1.scale.y = 0.75;
        buoy.add(b1);
        buoy.add(box(0.68, 0.14, 0.68, "#f1faee", 0, 0, 0));
        put(buoy, x, z, R() * 3, 0.4);
      }
      const castle = new THREE.Group();
      castle.add(cyl(0.7, 1.0, 0.9, "#c9b18a", 0, 0.45, 0, 8));
      castle.add(cyl(0.3, 0.42, 0.9, "#c9b18a", 0.75, 0.45, 0.3, 7));
      castle.add(cyl(0.3, 0.42, 0.9, "#c9b18a", -0.75, 0.45, 0.3, 7));
      put(castle, -18, 24, 0.4, 1.1);
    } else if (zone.id === "moon_raid") {
      // Ecola: driftwood arch, sea stacks, a tide pool, beached logs.
      const arch = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.32, 7, 18, Math.PI), lamL("#8a7a63"));
      ring.position.y = 0.2;
      arch.add(ring);
      put(arch, -12, -24, 0.35, 1.2);
      for (const [x, z, h] of [[14, -18, 3.4], [19, -28, 2.6], [-22, -38, 4.2], [10, -48, 3]]) {
        const stack = new THREE.Group();
        stack.add(cyl(0.9, 1.5, h, zone.rock, 0, h / 2, 0, 7));
        stack.add(cyl(0.95, 0.9, 0.3, "#eef3f6", 0, h + 0.1, 0, 7));
        put(stack, x, z, R() * 3, 1.4);
      }
      const pool = new THREE.Mesh(new THREE.CircleGeometry(2.6, 16), lamL("#2f6f8f"));
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(10, heightAt(zone, 10, -32) + 0.04, -32);
      group.add(pool);
      for (const [x, z, ry] of [[-6, -14, 0.7], [16, -8, 2.2], [-18, -30, 1.4]]) {
        const drift = cyl(0.22, 0.3, 3.4, "#9a8d7a", 0, 0.25, 0, 7);
        drift.rotation.z = Math.PI / 2;
        drift.rotation.y = ry;
        const dg = new THREE.Group();
        dg.add(drift);
        put(dg, x, z, 0, 1.2);
      }
    } else if (zone.id === "clover_starter") {
      // Picnic table + benches in the park grass.
      const table = new THREE.Group();
      table.add(box(2.4, 0.12, 1.2, "#9a6a45", 0, 0.85, 0));
      for (const s of [-1, 1]) {
        table.add(box(2.4, 0.1, 0.4, "#9a6a45", 0, 0.5, s * 0.95));
        table.add(box(0.15, 0.85, 1.4, "#7a5433", s * 0.9, 0.42, 0));
      }
      put(table, -17, -18, 0.5, 1.4);
    } else if (zone.id === "mossy_starter") {
      // Mushroom cluster + fallen log in the deep grass.
      for (const [x, z, s, cap] of [[-20, -22, 1.3, "#b03a2e"], [-17.2, -19.2, 0.9, "#e9c46a"], [-23.2, -17.6, 0.7, "#b03a2e"]]) {
        const mush = new THREE.Group();
        mush.add(cyl(0.22 * s, 0.34 * s, 0.9 * s, "#f1e6d2", 0, 0.45 * s, 0, 8));
        const capM = new THREE.Mesh(new THREE.ConeGeometry(0.85 * s, 0.6 * s, 10), lamL(cap));
        capM.position.y = 1.05 * s;
        mush.add(capM);
        put(mush, x, z, R() * 3, 0.8 * s);
      }
      const log = new THREE.Group();
      const trunkL = cyl(0.42, 0.5, 5.2, "#5c4630", 0, 0.45, 0, 8);
      trunkL.rotation.z = Math.PI / 2;
      log.add(trunkL);
      put(log, 20, -26, 0.7, 1.6);
    }
  }

  // ----- mobs -----
  const mobs = [];
  const spawnMob = (def, x, z, boss = false) => {
    const visual = makeMobVisual(def.kind, { coat: def.coat, scale: boss ? 1.9 : 1 });
    const node = new THREE.Group();
    node.add(visual);
    // Soft contact shadow so grounded mobs don't read as hovering.
    const shR = { rat: 0.42, squirrel: 0.34, turtle: 0.55, goose: 0.4, dog: 0.6 }[def.kind] || 0.5;
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(shR, 12),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.03;
    node.add(shadow);
    node.position.set(x, heightAt(zone, x, z), z);
    node.rotation.y = R() * Math.PI * 2;
    const plate = makeNameplate(def.name, boss ? "#ff3355" : "#ff6b6b", boss, { hp: def.hp, maxHp: def.hp, bar: false });
    node.add(plate);
    group.add(node);
    const data = {
      name: def.name, kind: def.kind, hp: def.hp, maxHp: def.hp,
      atk: def.atk, spd: def.spd, xp: def.xp, gold: def.gold || 8,
      boss, node, plate, dead: false, cooldown: 0,
      home: new THREE.Vector2(x, z),
      bob: R() * Math.PI * 2,
      wander: R() * Math.PI * 2,
    };
    addHitProxy(node, 0, 0.9, 0, 1.5);
    node.userData.mob = data;
    node.traverse((o) => { o.userData.mob = data; });
    mobs.push(data);
    placed.push({ x, z, r: 1 });
  };

  const count = zone.boss ? 5 : 7;
  for (let i = 0; i < count; i++) {
    let x, z, tries = 0;
    do { x = (R() - 0.5) * 120; z = (R() - 0.5) * 120; tries++; } while ((!canPlace(x, z, 2) || Math.hypot(x, z - 18) < 24) && tries < 40);
    const def = zone.mobs[(R() * zone.mobs.length) | 0];
    spawnMob(def, x, z);
  }
  if (zone.boss) spawnMob(zone.boss, 0, -60, true);

  // ----- npc -----
  const npc = makeHuman({ skin: "#d9a878", shirt: zone.trail === "clover" ? "#2f6f8f" : "#7a3a22", pants: "#3a3f4a", hair: "#4a3524", hat: true });
  if (npc.userData.parts) idleHumans.push({ parts: npc.userData.parts, phase: R() * 6.28 });
  const interactables = [];
  const npcNode = new THREE.Group();
  npcNode.add(npc);
  npcNode.position.set(4.8, heightAt(zone, 4.8, 3), 3);
  npcNode.rotation.y = -0.6;
  const npcPlate = makeNameplate(zone.npc, "#ffd166", false);
  npcPlate.position.y = 1.9;
  npcNode.add(npcPlate);
  const npcMark = makeQuestMark();
  npcMark.position.y = 2.55;
  npcNode.add(npcMark);
  const KEEPER_LINES = {
    mossy_starter: [
      "Stray curled up west of the path, by the spring. Ball or a treat — that's how you earn 'em out here.",
      "Spring's west of spawn. Cold water, patched-up pack, grove grows back.",
      "Cassini's stall is east of spawn. Treats, cheese, a rod if you're feeling patient.",
    ],
    hollow_leveling: [
      "Mirror Lake's up the trail — calm water, cold ducks, colder mornings.",
      "Creek's running clear. Fish the ponds with a rod and cheese if you've got both.",
      "Keep your dog close by the water. Geese out here hold grudges.",
    ],
    ember_raid: [
      "Timberline Lodge, up the slope. Sign the register at the top — 6,000 feet and worth every step.",
      "Snow doesn't care how brave your dog is. Feed the pack before the climb.",
      "The Winterkeeper walks the high trail. Most dogs turn back. The good ones don't.",
    ],
    clover_starter: [
      "Park's gentle. Stray dog's been watching the path — toss a ball, share a treat.",
      "Picnic table north-west if you just want to sit a spell.",
      "Cassini sells bait by the path. Pond fish bring fair prices at the Paw.",
    ],
    tide_leveling: [
      "Nehalem Bay's the fishing town. Marlowe down by the dock pays best of anyone — ask him.",
      "River meets the bay west of here. Gulls, driftwood, good fishing.",
      "Watch the tide flats. Pretty, slick, gone before you know it.",
    ],
    moon_raid: [
      "Newport bayfront. Sea stacks offshore, harbor dogs everywhere.",
      "Heard a sign bolted up by the fence — I-90. Three thousand miles from home, still pointing east.",
      "Harbor Hound's up the headland. Feed your dog, then go say hello.",
    ],
  };
  addHitProxy(npcNode, 0, 1, 0, 1.5);
  npcNode.userData.npc = { name: zone.npc, zone: zone.id, line: KEEPER_LINES[zone.id] || ["Keep your dog close and your treats closer."] };
  npcNode.traverse((o) => { o.userData.npc = npcNode.userData.npc; });
  group.add(npcNode);
  interactables.push(npcNode);
  obstacles.push({ x: 4.8, z: 3, r: 0.45 }); // don't walk through the keeper

  // ----- stray dog (starter trails): earned by fetch/feed trust rolls -----
  let stray = null;
  if (zone.tier === "starter") {
    const pal = zone.trail === "clover"
      ? { coat: "#cd8500", belly: "#deb887", accent: "#b5651d", eye: "#181a1f", ear: "perky", tail: "curl" }
      : { coat: "#1b1d23", belly: "#fbf6ea", accent: "#111318", eye: "#8b4513", ear: "flop", tail: "up" };
    const strayNode = new THREE.Group();
    strayNode.add(makeDog({ ...pal, scale: 1.25 }));
    // West of the path, south of the shrine — in the first frame from spawn,
    // ringed in gold so the pup you must earn is unmissable.
    strayNode.position.set(-2.8, heightAt(zone, -2.8, 10.4), 10.4);
    strayNode.rotation.y = 2.6;
    const strayPlate = makeNameplate("STRAY DOG", "#ffd166", false);
    strayPlate.position.y = 1.5;
    strayNode.add(strayPlate);
    const strayRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.06, 6, 24),
      new THREE.MeshLambertMaterial({ color: "#ffd166", flatShading: true })
    );
    strayRing.rotation.x = -Math.PI / 2;
    strayRing.position.y = 0.08;
    strayNode.add(strayRing);
    const strayMark = makeQuestMark();
    strayMark.position.y = 2.15;
    strayNode.add(strayMark);
    addHitProxy(strayNode, 0, 0.8, 0, 1.6);
    strayNode.traverse((o) => { o.userData.stray = true; });
    group.add(strayNode);
    obstacles.push({ x: -2.8, z: 10.4, r: 0.6 });
    stray = { node: strayNode, plate: strayPlate, ring: strayRing, mark: strayMark, hop: 0, home: new THREE.Vector2(-2.8, 10.4) };
  }

  // ----- shrine + Kari, shop stall + Cassini/Luci (starter trails) -----
  const shopkeepers = { cassini: null, luci: null };
  const labNpcs = { oona: null, hunter: null };
  if (zone.tier === "starter") {
    const lam = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: true });
    const yAt = (x, z) => heightAt(zone, x, z);

    // The spring (west of spawn): a rock-ringed pool, same as the porch.
    // Drinking heals the pack and regrows gather nodes.
    const shrine = new THREE.Group();
    const water = new THREE.Mesh(new THREE.CircleGeometry(1.15, 18), lam("#2f6f8f"));
    water.material.transparent = true;
    water.material.opacity = 0.9;
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.16;
    shrine.add(water);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const rock = makeRock({ color: zone.rock, scale: 0.55 });
      rock.position.set(Math.cos(a) * 1.2, 0.14, Math.sin(a) * 1.2);
      shrine.add(rock);
    }
    const lip = makeRock({ color: zone.rock, scale: 0.8 });
    lip.position.set(0, 0.1, 1.35);
    lip.scale.y = 0.5;
    shrine.add(lip);
    // Cairn: a small stack travelers leave stones on.
    const cairnCols = ["#6c7a8d", "#8d99ae", "#adb5bd"];
    cairnCols.forEach((c, i) => {
      const stone = new THREE.Mesh(new THREE.BoxGeometry(0.42 - i * 0.08, 0.13, 0.3), lam(c));
      stone.position.set(-1.7, 0.08 + i * 0.13, 0.5);
      stone.rotation.y = i * 0.3;
      shrine.add(stone);
    });
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), lam("#ffd166"));
    tip.position.set(-1.7, 0.5, 0.5);
    shrine.add(tip);
    shrine.position.set(-9, yAt(-9, 8), 8);
    shrine.rotation.y = 0.63;
    group.add(shrine);
    obstacles.push({ x: -9, z: 8, r: 1.2 });

    addHitProxy(shrine, 0, 0.6, 0, 1.8);
    shrine.traverse((o) => { o.userData.npc = { name: "THE SPRING", kind: "heal", zone: zone.id }; });
    interactables.push(shrine);

    // Shop stall (east of spawn): counter + vine awning, keeper behind it.
    const stall = new THREE.Group();
    const counter = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.75, 0.7), lam("#7a5a3a"));
    counter.position.y = 0.38;
    stall.add(counter);
    for (const s of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.9, 6), lam("#5c3a21"));
      post.position.set(s * 0.9, 0.95, -0.3);
      stall.add(post);
    }
    const awning = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.08, 1.2), lam("#2d6a4f"));
    awning.position.set(0, 1.92, 0);
    awning.rotation.x = 0.18;
    stall.add(awning);
    stall.position.set(8, yAt(8, 6.8), 6.8);
    stall.rotation.y = -0.85;
    group.add(stall);
    obstacles.push({ x: 8, z: 6.8, r: 1.1 });

    const mkKeeper = (catOpts, plateColor, keeperName) => {
      const node = new THREE.Group();
      node.add(makeCat(catOpts));
      node.position.set(8, yAt(8, 9.2), 9.2); // in front of the counter, visible from spawn
      node.rotation.y = -0.85;
      const plate = makeNameplate(keeperName.toUpperCase(), plateColor, false);
      plate.position.y = 1.25;
      node.add(plate);
      addHitProxy(node, 0, 0.7, 0, 1.4);
      node.traverse((o) => { o.userData.npc = { name: keeperName.toUpperCase(), kind: "shop", keeper: keeperName, zone: zone.id }; });
      group.add(node);
      interactables.push(node);
      return node;
    };
    shopkeepers.cassini = mkKeeper({ coat: "#4b5563", belly: "#e5e7eb", eye: "#38bdf8" }, "#bfe3f2", "Cassini");
    shopkeepers.luci = mkKeeper({ coat: "#181a1f", belly: "#f1faee", eye: "#ffd166" }, "#ffd166", "Luci");
    for (const k of [shopkeepers.cassini, shopkeepers.luci]) {
      const tail = k?.children[0]?.userData?.parts?.tail;
      if (tail) idleCatTails.push(tail);
    }
    shopkeepers.luci.visible = false;
    obstacles.push({ x: 8, z: 9.2, r: 0.5 });

    // Oona & Hunter: yellow-lab NPC dogs at the starter hub. Oona wakes up;
    // Hunter mostly does not. Told apart by nameplate and coat shade.
    const mkLabNpc = (name, x, z, coat, line, plateColor, scale = 1.0) => {
      const node = new THREE.Group();
      node.add(makeDog({ coat, belly: "#f4d58a", accent: "#b97f2e", eye: "#181a1f", ear: "flop", tail: "up", scale }));
      node.position.set(x, yAt(x, z), z);
      node.rotation.y = Math.atan2(-x, 18 - z);
      const plate = makeNameplate(name.toUpperCase(), plateColor, false);
      plate.position.y = 1.55;
      node.add(plate);
      addHitProxy(node, 0, 0.9, 0, 1.6);
      node.traverse((o) => { o.userData.npc = { name: name.toUpperCase(), kind: name === "Oona" || name === "Hunter" ? "labpair" : "info", line, zone: zone.id }; });
      group.add(node);
      interactables.push(node);
      obstacles.push({ x, z, r: 0.5 });
      return node;
    };
    const oonaNode = mkLabNpc("Oona", 6.2, 11, "#e3b356", "Check the journal if you lose track of what you're doing. Press J.", "#e88ca0");
    labNpcs.oona = oonaNode;
    // Hunter: big, sweet, mostly motivated by food and naps.
    const hunterNode = mkLabNpc("Hunter", 11, 10, "#dfa94e", [
      "Ate a sandwich, a sock, and most of my lunch. Still could eat.",
      "Fish the creek and tide ponds with a rod and cheese. Cassini sells both at the stall.",
      "I was going to help. Then I sat down.",
      "If it looks like food, I'm interested.",
    ], "#7ec8e3", 1.28);
    labNpcs.hunter = hunterNode;
    // Hunter starts asleep on his side by the spawn path (Oona watching).
    hunterNode.children[0].rotation.z = 1.35;
    hunterNode.children[0].position.y = 0.28;

    // Starter hub: path, houses, fences, lamps, beds, treeline backdrop.
    const dirtMat = new THREE.MeshLambertMaterial({ color: "#8a6f4d", flatShading: true });
    const discAt = (x, z, r, mat, yOff = 0.035) => {
      const d = new THREE.Mesh(new THREE.CircleGeometry(r, 18), mat);
      d.rotation.x = -Math.PI / 2;
      d.position.set(x, heightAt(zone, x, z) + yOff, z);
      group.add(d);
      return d;
    };
    discAt(0, 13, 4.4, dirtMat); // spawn clearing
    for (let z = 16; z >= -32; z -= 2.9) {
      const x = Math.sin(z * 0.16) * 2.6;
      discAt(x, z, 2.6, dirtMat);
    }

    const mkHouse = (x, z, rotY, wallCol, roofCol) => {
      const h = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(3, 2.1, 2.6), lam(wallCol));
      base.position.y = 1.05;
      h.add(base);
      const roofM = new THREE.Mesh(new THREE.ConeGeometry(2.7, 1.5, 4), lam(roofCol));
      roofM.position.y = 2.85;
      roofM.rotation.y = Math.PI / 4;
      h.add(roofM);
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.15, 0.08), lam("#5c3a21"));
      door.position.set(0, 0.58, 1.32);
      h.add(door);
      for (const s of [-1, 1]) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.52, 0.06), lam("#ffd166"));
        win.position.set(s * 0.85, 1.3, 1.32);
        h.add(win);
      }
      const chim = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.9, 0.4), lam("#8d99ae"));
      chim.position.set(0.9, 3.1, -0.4);
      h.add(chim);
      h.position.set(x, heightAt(zone, x, z), z);
      h.rotation.y = rotY;
      h.scale.setScalar(1.35);
      group.add(h);
      obstacles.push({ x, z, r: 2.3 });
    };
    mkHouse(-16, -6, 0.55, "#d9c9a6", "#7a4a35");
    mkHouse(17, -12, -0.5, "#cfe0e8", "#46586b");

    const beamBetween = (a, b, r, mat) => {
      const dir = new THREE.Vector3().subVectors(b, a);
      const len = dir.length();
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 5), mat);
      m.position.copy(a).addScaledVector(dir, 0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      group.add(m);
    };
    const fenceMat = lam("#7a5a3a");
    for (const side of [-1, 1]) {
      let prev = null;
      for (let z = 13; z >= -20; z -= 4.4) {
        const x = Math.sin(z * 0.16) * 2.6 + side * 4.8;
        const gy = heightAt(zone, x, z);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.8, 5), fenceMat);
        post.position.set(x, gy + 0.4, z);
        group.add(post);
        obstacles.push({ x, z, r: 0.28 });
        const cur = { top: new THREE.Vector3(x, gy + 0.66, z), mid: new THREE.Vector3(x, gy + 0.36, z) };
        if (prev) {
          beamBetween(prev.top, cur.top, 0.035, fenceMat);
          beamBetween(prev.mid, cur.mid, 0.03, fenceMat);
        }
        prev = cur;
      }
    }

    const mkLamp = (x, z) => {
      const g2 = new THREE.Group();
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 2.3, 6), lam("#22252a"));
      pole.position.y = 1.15;
      g2.add(pole);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), lam("#ffd166"));
      orb.position.y = 2.42;
      g2.add(orb);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.22, 6), lam("#22252a"));
      cap.position.y = 2.62;
      g2.add(cap);
      g2.position.set(x, heightAt(zone, x, z), z);
      group.add(g2);
      obstacles.push({ x, z, r: 0.35 });
    };
    mkLamp(-5.4, 1);
    mkLamp(5.8, -17);

    for (const [bx, bz] of [[-6.8, -9], [7.2, -5], [-7.6, 5]]) {
      const bed = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.12, 12), lam("#4a3826"));
      bed.position.set(bx, heightAt(zone, bx, bz) + 0.06, bz);
      group.add(bed);
      for (let i = 0; i < 6; i++) {
        const fx = bx + (R() - 0.5) * 1.6, fz = bz + (R() - 0.5) * 1.6;
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 5), lam(zone.flowers[(R() * zone.flowers.length) | 0]));
        fl.position.set(fx, heightAt(zone, fx, fz) + 0.2, fz);
        group.add(fl);
      }
    }

    // distant treeline + hills ring (depth backdrop beyond the play edge)
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + R() * 0.3;
      const rad = 84 + R() * 6;
      const tx = Math.cos(a) * rad, tz = Math.sin(a) * rad;
      const t = makeTree({ foliage: zone.leaf, foliage2: zone.leaf2, bark: zone.bark.base, pine: R() < zone.pine, scale: 3.4 + R() * 1.8 });
      t.position.set(tx, heightAt(zone, tx, tz), tz);
      t.rotation.y = R() * Math.PI * 2;
      group.add(t);
    }
    for (const a of [0.4, 1.5, 2.8, 4.2, 5.5]) {
      const hill = new THREE.Mesh(new THREE.SphereGeometry(15 + R() * 7, 10, 7), lam(zone.rock));
      hill.scale.y = 0.42;
      hill.position.set(Math.cos(a) * 108, -1.5, Math.sin(a) * 108);
      group.add(hill);
    }
  }

  // ----- Kari the sage (raid trails, endgame): yellow lab, perspective dealer -----
  if (zone.tier === "raid") {
    const kari = new THREE.Group();
    kari.add(makeDog({ coat: "#e8c476", belly: "#f4e9d8", accent: "#8a7a63", eye: "#181a1f", ear: "flop", tail: "up", scale: 0.95 }));
    if (kari.children[0]?.userData?.parts?.tail) idleDogTails.push(kari.children[0].userData.parts.tail);
    kari.position.set(7, heightAt(zone, 7, 8), 8);
    kari.rotation.y = Math.atan2(-7, 10);
    const kariPlate = makeNameplate("KARI", "#ffd166", false);
    kariPlate.position.y = 1.45;
    kari.add(kariPlate);
    const sageLines = zone.id === "ember_raid"
      ? [
          "The Winterkeeper is not angry. He is patient, and enormous, and the snow keeps his secrets.",
          "You cannot out-bark a mountain. Feed the pack first, then climb.",
          "Small dogs. Big shadows. Same heart.",
        ]
      : [
          "The Harbor Hound made his home where the river meets the sea. He remembers every ball ever thrown.",
          "Cold trails teach patience. So do old labs. Listen.",
          "Rest, feed, then go. Pride is a poor warm coat.",
        ];
    addHitProxy(kari, 0, 0.9, 0, 1.6);
    kari.traverse((o) => { o.userData.npc = { name: "KARI", kind: "sage", line: sageLines, zone: zone.id }; });
    group.add(kari);
    interactables.push(kari);
    obstacles.push({ x: 7, z: 8, r: 0.5 });

    if (zone.id === "ember_raid") {
      // Summit register: a weathered sign + book box on the way up.
      // Signing it (after the Winterkeeper) earns the summit reward, once.
      const lamR = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: true });
      const reg = new THREE.Group();
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 1.5, 6), lamR(zone.bark.base));
      post.position.y = 0.75;
      reg.add(post);
      const board = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.5, 0.08), lamR("#7a5a3a"));
      board.position.y = 1.35;
      reg.add(board);
      const book = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.18, 0.4), lamR("#f1faee"));
      book.position.set(0, 1.12, 0.12);
      reg.add(book);
      const regPlate = makeNameplate("SUMMIT REGISTER", "#ffd166", false);
      regPlate.position.y = 2.1;
      reg.add(regPlate);
      reg.position.set(3.5, heightAt(zone, 3.5, -52), -52);
      reg.rotation.y = 0.4;
      addHitProxy(reg, 0, 1, 0, 1.4);
      reg.traverse((o) => { o.userData.npc = { name: "SUMMIT REGISTER", kind: "summit", zone: zone.id }; });
      group.add(reg);
      interactables.push(reg);
      obstacles.push({ x: 3.5, z: -52, r: 0.5 });
    }
  }

  // ----- Nehalem fish trader (prime fishing spot) + Newport I-90 sign -----
  const lamT = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: true });
  if (zone.id === "tide_leveling") {
    const fisher = new THREE.Group();
    fisher.add(makeHuman({ skin: "#d9a878", shirt: "#d9b23a", pants: "#3a3f4a", hair: "#8a8f7a", hat: true }));
    if (fisher.children[0]?.userData?.parts) idleHumans.push({ parts: fisher.children[0].userData.parts, phase: 2.4 });
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 1.6, 5), lamT("#5c3a21"));
    rod.position.set(0.38, 1.05, 0.35);
    rod.rotation.set(-0.7, 0, 0.5);
    fisher.add(rod);
    fisher.position.set(13.5, heightAt(zone, 13.5, 17.5), 17.5);
    fisher.rotation.y = Math.PI / 2;
    const fPlate = makeNameplate("MARLOWE", "#ffd166", false);
    fPlate.position.y = 1.95;
    fisher.add(fPlate);
    addHitProxy(fisher, 0, 1, 0, 1.5);
    fisher.traverse((o) => { o.userData.npc = { name: "MARLOWE", kind: "fisher", zone: zone.id }; });
    group.add(fisher);
    interactables.push(fisher);
    obstacles.push({ x: 13.5, z: 17.5, r: 0.5 });
  }
  if (zone.id === "moon_raid") {
    // A lost I-90 shield on a Newport fence post. Somebody's homesick.
    const sign = new THREE.Group();
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.7, 6), lamT("#5d4a36"));
    post.position.y = 0.85;
    sign.add(post);
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.78, 0.07), lamT("#1d3a6b"));
    board.position.y = 1.45;
    sign.add(board);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.64, 0.02), lamT("#f1faee"));
    trim.position.set(0, 1.45, 0.05);
    sign.add(trim);
    const sPlate = makeNameplate("I-90", "#e63946", false);
    sPlate.position.set(0, 1.5, 0.12);
    sPlate.scale.set(1.1, 0.55, 1);
    sign.add(sPlate);
    sign.position.set(6, heightAt(zone, 6, -14), -14);
    sign.rotation.y = 0.5;
    addHitProxy(sign, 0, 1.1, 0, 1.3);
    sign.traverse((o) => { o.userData.npc = { name: "OLD HIGHWAY SIGN", kind: "i90", zone: zone.id }; });
    group.add(sign);
    interactables.push(sign);
    obstacles.push({ x: 6, z: -14, r: 0.45 });
  }

  // ----- fishing spots (creek / tide zones) -----
  const fishSpots = [];
  if (zone.id === "hollow_leveling" || zone.id === "tide_leveling") {
    const lam = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: true, transparent: c === "#2f6f8f", opacity: c === "#2f6f8f" ? 0.92 : 1 });
    const spots = zone.id === "hollow_leveling" ? [[20, -12], [-24, 16]] : [[0, -30], [24, 20], [18, 26]];
    spots.forEach(([x, z], i) => {
      const node = new THREE.Group();
      const disc = new THREE.Mesh(new THREE.CircleGeometry(4.4, 20), lam("#2f6f8f"));
      disc.rotation.x = -Math.PI / 2;
      disc.position.y = 0.04;
      node.add(disc);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.07, 6, 18), lam("#ffd166"));
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.1;
      node.add(ring);
      node.position.set(x, heightAt(zone, x, z), z);
      addHitProxy(node, 0, 0.5, 0, 3);
      node.traverse((o) => { o.userData.fish = { id: i }; });
      group.add(node);
      fishSpots.push({ node, ring, id: i, x, z });
    });
  }

  // ----- gather nodes (click to pick up; shrine regrows them) -----
  const nodes = [];
  {
    const lam = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: true });
    const KINDS = ["flower", "branch", "stone", "apple", "flower"];
    const SPOTS = [[12, -6], [-14, -16], [24, 12], [-26, -4], [6, -28]];
    SPOTS.forEach(([x, z], i) => {
      const kind = KINDS[(i + zone.id.length) % KINDS.length];
      const node = new THREE.Group();
      if (kind === "flower") {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.34, 5), lam("#3e7a36"));
        stem.position.y = 0.17;
        node.add(stem);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.1, 7, 6), lam(zone.flowers[i % zone.flowers.length]));
        head.position.y = 0.4;
        node.add(head);
      } else if (kind === "branch") {
        const br = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.85, 5), lam("#7a5a3a"));
        br.rotation.z = 1.25;
        br.position.y = 0.16;
        node.add(br);
      } else if (kind === "stone") {
        const st = makeRock({ color: zone.rock, scale: 0.65 });
        st.position.y = 0.22;
        node.add(st);
      } else {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.5, 6), lam("#6b4a2a"));
        trunk.position.y = 0.25;
        node.add(trunk);
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.26, 7, 6), lam("#3e7a36"));
        leaf.position.y = 0.62;
        leaf.scale.y = 0.75;
        node.add(leaf);
        const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.08, 7, 6), lam("#e63946"));
        fruit.position.set(0.18, 0.55, 0.1);
        node.add(fruit);
      }
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.03, 5, 16), lam("#ffd166"));
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.05;
      node.add(ring);
      const homeY = heightAt(zone, x, z);
      node.position.set(x, homeY, z);
      addHitProxy(node, 0, 0.55, 0, 1.15);
      node.traverse((o) => { o.userData.gather = { kind, node }; });
      group.add(node);
      nodes.push({ node, kind, homeY });
    });
  }

  // ----- distant treeline + hills (non-starter zones get the same depth ring) -----
  if (zone.tier !== "starter") {
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + R() * 0.3;
      const rad = 84 + R() * 6;
      const tx = Math.cos(a) * rad, tz = Math.sin(a) * rad;
      const t = makeTree({ foliage: zone.leaf, foliage2: zone.leaf2, bark: zone.bark.base, pine: R() < zone.pine, scale: 3.4 + R() * 1.8 });
      t.position.set(tx, heightAt(zone, tx, tz), tz);
      t.rotation.y = R() * Math.PI * 2;
      group.add(t);
    }
    for (const a of [0.4, 1.5, 2.8, 4.2, 5.5]) {
      const hill = new THREE.Mesh(new THREE.SphereGeometry(15 + R() * 7, 10, 7), new THREE.MeshLambertMaterial({ color: zone.rock, flatShading: true }));
      hill.scale.y = 0.42;
      hill.position.set(Math.cos(a) * 108, -1.5, Math.sin(a) * 108);
      group.add(hill);
    }
  }

  // ----- distant landmarks: Hood grows as you climb; the ocean opens west -----
  {
    const peak = (x, z, r, h, snow) => {
      const g6 = new THREE.Group();
      const body = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), new THREE.MeshLambertMaterial({ color: "#5d6d7d", flatShading: true }));
      body.position.y = h / 2 - 2;
      g6.add(body);
      if (snow) {
        const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.38, h * 0.34, 8), new THREE.MeshLambertMaterial({ color: "#f2f6f8", flatShading: true }));
        cap.position.y = h - 2 - h * 0.17;
        g6.add(cap);
      }
      g6.position.set(x, 0, z);
      group.add(g6);
    };
    if (zone.trail === "mossy") {
      // Hood on the horizon, closer and bigger the higher the route goes.
      const d = zone.tier === "starter" ? 118 : zone.tier === "leveling" ? 104 : 92;
      const s = zone.tier === "starter" ? 0.75 : zone.tier === "leveling" ? 0.95 : 1.25;
      peak(38, -d, 24 * s, 30 * s, true);
      peak(-52, -d - 8, 17 * s, 20 * s, true);
    } else {
      // Ocean to the west + a low headland silhouette.
      const sea = new THREE.Mesh(new THREE.CircleGeometry(58, 24), new THREE.MeshLambertMaterial({ color: "#2f6f8f", flatShading: true, transparent: true, opacity: 0.95 }));
      sea.rotation.x = -Math.PI / 2;
      sea.position.set(-98, -0.5, -6);
      group.add(sea);
      peak(-88, -58, 20, 13, false);
    }
  }

  // Seagulls over the coast zones: slow circles, wings flapping.
  const gulls = [];
  if (zone.trail === "clover" && zone.tier !== "starter") {
    const gullMat = new THREE.MeshLambertMaterial({ color: "#f1faee", flatShading: true });
    const wingMat = new THREE.MeshLambertMaterial({ color: "#cfd8dc", flatShading: true });
    for (let i = 0; i < 3; i++) {
      const gu = new THREE.Group();
      const bd = new THREE.Mesh(new THREE.SphereGeometry(0.16, 7, 6), gullMat);
      bd.scale.set(1, 0.8, 1.6);
      gu.add(bd);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), gullMat);
      hd.position.set(0, 0.08, 0.24);
      gu.add(hd);
      const bk = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.14, 5), new THREE.MeshLambertMaterial({ color: "#e0912f", flatShading: true }));
      bk.rotation.x = Math.PI / 2;
      bk.position.set(0, 0.07, 0.38);
      gu.add(bk);
      const wings = [];
      for (const sd of [-1, 1]) {
        const wp = new THREE.Group();
        const wm = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.03, 0.22), wingMat);
        wm.position.x = sd * 0.3;
        wp.add(wm);
        wp.position.set(sd * 0.1, 0.06, 0);
        gu.add(wp);
        wings.push(wp);
      }
      group.add(gu);
      gulls.push({ node: gu, wings, ang: R() * 6.28, rad: 11 + i * 4, h: 8 + i * 2.2, spd: 0.12 + i * 0.03, cx: zone.id === "tide_leveling" ? 16 : 6, cz: zone.id === "tide_leveling" ? 14 : -20 });
    }
  }

  // ----- weather -----
  const wCount = zone.weather === "rain" ? 520 : 240;
  const wGeo = new THREE.BufferGeometry();
  const wPos = new Float32Array(wCount * 3);
  for (let i = 0; i < wCount; i++) {
    wPos[i * 3] = (R() - 0.5) * 92;
    wPos[i * 3 + 1] = R() * 22;
    wPos[i * 3 + 2] = (R() - 0.5) * 92;
  }
  wGeo.setAttribute("position", new THREE.BufferAttribute(wPos, 3));
  const wColor = zone.weather === "ember" ? "#ff9a4a" : zone.weather === "petals" ? "#f4a6c0" : "#dfe9f2";
  const wMat = new THREE.PointsMaterial({
    color: wColor, size: zone.weather === "petals" ? 0.14 : 0.09,
    transparent: true, opacity: 0.75, depthWrite: false,
  });
  const weather = new THREE.Points(wGeo, wMat);
  group.add(weather);
  const wSpeed = zone.weather === "snow" ? 1.4 : zone.weather === "petals" ? 1.1 : zone.weather === "ember" ? -1.8 : 9;

  const spawn = new THREE.Vector3(0, heightAt(zone, 0, 18), 18);

  const api = {
    zone,
    group,
    mobs,
    npc: npcNode,
    obstacles,
    terrain,
    spawn,
    stray,
    fishSpots,
    nodes,
    shopkeepers,
    labNpcs,
    interactables,
    frozen: false, // battle staging freezes mob wandering in place
    heightAt: (x, z) => heightAt(zone, x, z),
    setHunterAsleep(asleep) {
      const c = labNpcs.hunter?.children[0];
      if (!c) return;
      c.rotation.z = asleep ? 1.35 : 0;
      c.position.y = asleep ? 0.28 : 0;
      if (!asleep) c.scale.y = c.scale.x;
    },
    setShopkeeper(who) {
      if (shopkeepers.cassini) shopkeepers.cassini.visible = who !== "luci";
      if (shopkeepers.luci) shopkeepers.luci.visible = who === "luci";
      return who === "luci" ? "Luci" : "Cassini";
    },
    resetNodes() {
      nodes.forEach((n) => (n.node.visible = true));
    },
    update(dt, playerPos) {
      // mobs idle + slow wander, always facing where they're walking
      const turnToward = (node, target, rate) => {
        let diff = ((target - node.rotation.y + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
        node.rotation.y += diff * Math.min(1, dt * rate);
      };
      for (const m of mobs) {
        if (m.dead) continue;
        m.cooldown = Math.max(0, m.cooldown - dt);
        m.wander += dt * 0.35;
        if (!api.frozen) {
          const r = 4.2;
          const tx = m.home.x + Math.cos(m.wander) * r;
          const tz = m.home.y + Math.sin(m.wander * 0.8) * r;
          const ox = m.node.position.x, oz = m.node.position.z;
          const stepK = Math.min(1, dt * 0.6);
          m.node.position.x += (tx - ox) * stepK;
          m.node.position.z += (tz - oz) * stepK;
          const mvx = m.node.position.x - ox, mvz = m.node.position.z - oz;
          const moving = Math.hypot(mvx, mvz) > 0.0004;
          m.bob += dt * (moving ? 9 : 1.5);
          // Face the player when close and alert; otherwise face travel direction.
          const pdx = playerPos.x - m.node.position.x, pdz = playerPos.z - m.node.position.z;
          const pdNow = Math.hypot(pdx, pdz);
          if (!m.boss && pdNow < 9) turnToward(m.node, Math.atan2(pdx, pdz), 6);
          else if (moving) turnToward(m.node, Math.atan2(mvx, mvz), 5);
          // Grounded: feet on the terrain (squirrels get a tiny hop).
          m.node.position.y = heightAt(zone, m.node.position.x, m.node.position.z);
          const vis = m.node.children[0];
          const parts = vis?.userData?.parts;
          if (parts?.legs) {
            const amp = { turtle: 0.28, goose: 0.42, rat: 0.5, squirrel: 0.6, dog: 0.55 }[m.kind] || 0.5;
            const sw = moving ? Math.sin(m.bob) * amp : 0;
            const targets = parts.legs.length === 2 ? [sw, -sw] : [sw, -sw, -sw, sw];
            parts.legs.forEach((leg, i) => { leg.rotation.x += ((targets[i] || 0) - leg.rotation.x) * Math.min(1, dt * 10); });
          }
          if (parts?.tail) parts.tail.rotation.y = Math.sin(performance.now() / 240 + m.bob) * 0.35;
          if (m.kind === "goose" || m.kind === "turtle") {
            vis.rotation.z = moving ? Math.sin(m.bob) * 0.06 : 0;
          } else if (vis) vis.rotation.z = 0;
          if (moving) {
            const bobAmp = { goose: 0.025, rat: 0.015, squirrel: 0.05, turtle: 0.008 }[m.kind] || 0;
            if (bobAmp) m.node.position.y += Math.abs(Math.sin(m.bob)) * bobAmp;
          }
        }
        // keep nameplates from ballooning when the mob is close to the camera
        const pd = Math.hypot(playerPos.x - m.node.position.x, playerPos.z - m.node.position.z);
        const k = Math.max(0.32, Math.min(1, pd / 11));
        m.plate.scale.set((m.boss ? 4.2 : 2.3) * k, (m.boss ? 0.92 : 0.5) * k, 1);
      }

      // idle life: standing humans breathe/sway, cats flick tails, sage wags
      {
        const now = performance.now();
        for (const h of idleHumans) {
          const br = Math.sin(now / 900 + h.phase);
          if (h.parts.torso) h.parts.torso.scale.y = 1 + br * 0.02;
          if (h.parts.arms) h.parts.arms.forEach((a2, i) => {
            a2.rotation.x += (Math.sin(now / 900 + h.phase + (i ? 0.4 : 0)) * 0.05 - a2.rotation.x) * 0.08;
          });
        }
        idleCatTails.forEach((t, i) => { t.rotation.y = Math.sin(now / 700 + i * 2.1) * 0.3; });
        idleDogTails.forEach((t, i) => { t.rotation.y = Math.sin(now / 500 + i * 1.7) * 0.3; });
      }

      // gulls circle overhead on the coast routes
      for (const gu of gulls) {
        gu.ang += dt * gu.spd;
        const gx = gu.cx + Math.cos(gu.ang) * gu.rad;
        const gz = gu.cz + Math.sin(gu.ang) * gu.rad;
        gu.node.position.set(gx, gu.h + Math.sin(gu.ang * 2) * 0.8, gz);
        gu.node.rotation.y = Math.atan2(Math.cos(gu.ang), -Math.sin(gu.ang));
        const flap = Math.sin(performance.now() / 180 + gu.rad) * 0.55;
        gu.wings[0].rotation.z = flap;
        gu.wings[1].rotation.z = -flap;
      }

      // weather follows the player
      const arr = weather.geometry.attributes.position.array;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i + 1] -= wSpeed * dt;
        if (zone.weather === "rain" || zone.weather === "ember") {
          arr[i] -= dt * 0.6;
        } else {
          arr[i] += Math.sin((arr[i + 1] + i) * 0.6) * dt * 0.4;
        }
        if (arr[i + 1] < 0) {
          arr[i + 1] = 20;
          arr[i] = playerPos.x + (R() - 0.5) * 92;
          arr[i + 2] = playerPos.z + (R() - 0.5) * 92;
        }
        if (arr[i + 1] > 22) arr[i + 1] = 0;
      }
      weather.geometry.attributes.position.needsUpdate = true;
      weather.position.set(0, 0, 0);

      // stray dog: watches you, tail going, hops when you toss the ball
      if (stray && stray.node.visible) {
        if (stray.hop > 0) stray.hop -= dt;
        const sdx = playerPos.x - stray.node.position.x, sdz = playerPos.z - stray.node.position.z;
        const sd = Math.hypot(sdx, sdz);
        if (sd < 9) stray.node.rotation.y = Math.atan2(sdx, sdz);
        stray.node.position.y =
          heightAt(zone, stray.home.x, stray.home.y) +
          (stray.hop > 0 ? Math.abs(Math.sin(stray.hop * 12)) * 0.35 : Math.abs(Math.sin(performance.now() / 500)) * 0.02);
        const sparts = stray.node.children[0]?.userData.parts;
        if (sparts?.tail) sparts.tail.rotation.y = Math.sin(performance.now() / 130) * (stray.hop > 0 ? 0.7 : 0.4);
        const sk = Math.max(0.4, Math.min(1, sd / 13));
        stray.plate.scale.set(2.3 * sk, 0.5 * sk, 1);
        if (stray.mark) stray.mark.position.y = 2.15 + Math.sin(performance.now() / 420) * 0.09;
        if (stray.ring) {
          const rp = 1 + Math.sin(performance.now() / 500) * 0.14;
          stray.ring.scale.set(rp, rp, 1);
        }
      }

      // Hunter breathing while asleep
      if (labNpcs.hunter) {
        const hc = labNpcs.hunter.children[0];
        if (hc.rotation.z > 1) hc.scale.y = hc.scale.x * (1 + Math.sin(performance.now() / 600) * 0.04);
      }

      // gather-node sparkle bob + fishing ring pulse
      nodes.forEach((n, i) => {
        if (n.node.visible) n.node.position.y = n.homeY + Math.abs(Math.sin(performance.now() / 420 + i * 1.7)) * 0.06;
      });
      fishSpots.forEach((s, i) => {
        const p = 1 + Math.sin(performance.now() / 600 + i * 2) * 0.14;
        s.ring.scale.set(p, p, p);
      });

      // quest marker bob
      npcMark.position.y = 2.55 + Math.sin(performance.now() / 420) * 0.1;
      const nd = Math.hypot(playerPos.x - npcNode.position.x, playerPos.z - npcNode.position.z);
      const nk = Math.max(0.4, Math.min(1, nd / 13));
      npcPlate.scale.set(2.3 * nk, 0.5 * nk, 1);
    },
    dispose() {
      scene.remove(group);
      group.traverse((o) => {
        if (o.isMesh || o.isPoints) {
          o.geometry?.dispose();
          if (o.material) {
            if (o.material.map) o.material.map.dispose();
            o.material.dispose();
          }
        }
        if (o.isSprite) {
          o.material?.map?.dispose();
          o.material?.dispose();
        }
      });
      tex.dispose();
      barkTex.dispose();
    },
  };
  return api;
}

const elevCache = new Map();
function elevGrid(zoneId) {
  if (elevCache.has(zoneId)) return elevCache.get(zoneId);
  const b64 = ELEVATION[zoneId];
  let grid = null;
  if (b64) {
    const bin = atob(b64);
    grid = new Int16Array(ELEVATION_N * ELEVATION_N);
    const dv = new DataView(new Uint8Array([...bin].map((c) => c.charCodeAt(0))).buffer);
    for (let i = 0; i < grid.length; i++) grid[i] = dv.getInt16(i * 2, true) / 100;
  }
  elevCache.set(zoneId, grid);
  return grid;
}

export function heightAt(zone, x, z) {
  const grid = elevGrid(zone.id);
  if (grid) {
    const gx = Math.min(ELEVATION_N - 1, Math.max(0, ((x + ELEVATION_HALF) / (ELEVATION_HALF * 2)) * (ELEVATION_N - 1)));
    const gz = Math.min(ELEVATION_N - 1, Math.max(0, ((z + ELEVATION_HALF) / (ELEVATION_HALF * 2)) * (ELEVATION_N - 1)));
    const x0 = Math.floor(gx), z0 = Math.floor(gz), fx = gx - x0, fz = gz - z0;
    const x1 = Math.min(ELEVATION_N - 1, x0 + 1), z1 = Math.min(ELEVATION_N - 1, z0 + 1);
    const a = grid[z0 * ELEVATION_N + x0], b = grid[z0 * ELEVATION_N + x1];
    const c = grid[z1 * ELEVATION_N + x0], d = grid[z1 * ELEVATION_N + x1];
    return a + (b - a) * fx + (c - a) * fz + (a - b - c + d) * fx * fz;
  }
  const s = hash(zone.id) * 6.28;
  let h =
    Math.sin(x * 0.15 + s) * Math.cos(z * 0.12 - s) * 1.15 +
    Math.sin((x + z) * 0.07 + s * 2) * 0.8 +
    Math.cos(x * 0.33 - z * 0.27 + s) * 0.25;
  const d = Math.hypot(x, z);
  const flat = Math.min(1, Math.max(0, (d - 6) / 10));
  const ridge = Math.max(0, (d - 18) / 24);
  return h * flat + Math.sin((x - z) * 0.09 + s * 3) * ridge * 2.2;
}
