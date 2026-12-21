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
    trees: 56, pine: 0.12, grass: 150, flowers: ["#c9e08a", "#e9c46a", "#b6d97a"], roots: 5, clearWins: 3,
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
    trees: 50, pine: 0.35, grass: 135, flowers: ["#e9c46a", "#d98e2b"], roots: 3, clearWins: 4,
    weather: "leaves",
    mobs: [
      { name: "CREEK HOUND", kind: "dog", coat: "#5a4632", hp: 44, atk: 9, spd: 10, xp: 26 },
      { name: "HONK GOOSE", kind: "goose", hp: 38, atk: 11, spd: 8, xp: 30 },
      { name: "MUD TURTLE", kind: "turtle", hp: 52, atk: 9, spd: 4, xp: 32 },
    ],
    boss: null,
    npc: "WARDEN JUNIPER", // renamed 2026-12-20: HAZEL is now the grey-tan dog at Mirror Lake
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
    trees: 44, pine: 0.85, grass: 30, flowers: ["#f2f6f8", "#e9c46a"], roots: 4, clearWins: 0, // raid clear = boss down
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
    trees: 52, pine: 0.05, grass: 160, flowers: ["#e9c46a", "#f4a6c0", "#cdeaa0"], roots: 2, clearWins: 3,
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
    trees: 44, pine: 0.1, grass: 125, flowers: ["#f4a6c0", "#e9c46a"], roots: 2, clearWins: 3,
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
    trees: 40, pine: 0.45, grass: 90, flowers: ["#f4a6c0", "#e9c46a"], roots: 3, clearWins: 0, // raid clear = boss down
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
  const swayTrees = []; // {node, phase} gentle wind sway
  const smokeSources = []; // {x,y,z} chimney tops
  const townsfolk = []; // ambient walker+dog pairs on town path loops
  const swimmers = []; // dogs paddling in place (Rita)
  const clouds = []; // drifting sky sprites
  const critters = []; // ambient butterflies/fireflies (non-interactive fauna)
  // Trail centreline x at a given z (matches the dirt discs laid below).
  const trailX = (z) => zone.tier === "starter" ? Math.sin(z * 0.16) * 2.6 : Math.sin(z * 0.15 + seed) * 4.4;
  // Soft radial glow sprite texture (lamp halos, sun-side haze).
  const glowTex = (() => {
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const g2 = c.getContext("2d");
    const gr = g2.createRadialGradient(32, 32, 2, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,.9)"); gr.addColorStop(0.4, "rgba(255,255,255,.35)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g2.fillStyle = gr; g2.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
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
  const geo = new THREE.PlaneGeometry(420, 420, 160, 160);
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
  terrain.receiveShadow = true;
  terrain.castShadow = false;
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
  const barkMat = new THREE.MeshLambertMaterial({ map: barkTex, flatShading: false });
  const treeShadowGeo = new THREE.CircleGeometry(1.5, 14);
  const treeShadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false });

  for (let i = 0; i < zone.trees; i++) {
    let x, z, tries = 0;
    do { x = (R() - 0.5) * 360; z = (R() - 0.5) * 360; tries++; } while ((!canPlace(x, z, 2) || !groundedOk(x, z, 1.4)) && tries < 30);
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
    swayTrees.push({ node: tree, phase: R() * 6.28 });
    placed.push({ x, z, r: 1.1 });
    obstacles.push({ x, z, r: 0.9 });
  }

  for (let i = 0; i < Math.floor(zone.trees / 2.4); i++) {
    let x, z, tries = 0;
    do { x = (R() - 0.5) * 380; z = (R() - 0.5) * 380; tries++; } while ((!canPlace(x, z, 1.4) || !groundedOk(x, z, 2.6)) && tries < 24);
    const rock = makeRock({ color: zone.rock, scale: 0.6 + R() * 1.4 });
    rock.position.set(x, heightAt(zone, x, z) + 0.1, z);
    group.add(rock);
    placed.push({ x, z, r: 1 });
    obstacles.push({ x, z, r: 0.8 });
  }

  for (let i = 0; i < (zone.roots || 0); i++) {
    let x, z, tries = 0;
    do { x = (R() - 0.5) * 340; z = (R() - 0.5) * 340; tries++; } while ((!canPlace(x, z, 2.6) || !groundedOk(x, z, 1.3)) && tries < 24);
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
    new THREE.MeshLambertMaterial({ color: zone.leaf, flatShading: false }),
    grassTufts * bladesPerTuft,
  );
  for (let i = 0; i < grassTufts; i++) {
    let x = (R() - 0.5) * 390, z = (R() - 0.5) * 390, ok = false;
    for (let t = 0; t < 6 && !ok; t++) { ok = groundedOk(x, z, 1.6); if (!ok) { x = (R() - 0.5) * 390; z = (R() - 0.5) * 390; } }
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
  const stems = new THREE.InstancedMesh(stemGeo, new THREE.MeshLambertMaterial({ color: "#3e7a36", flatShading: false }), flowerCount);
  const heads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 6, 5), new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: false }), flowerCount);
  const flowerColor = new THREE.Color();
  for (let i = 0; i < flowerCount; i++) {
    let x = (R() - 0.5) * 380, z = (R() - 0.5) * 380, ok = false;
    for (let t = 0; t < 6 && !ok; t++) { ok = groundedOk(x, z, 1.2); if (!ok) { x = (R() - 0.5) * 380; z = (R() - 0.5) * 380; } }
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
    const lamL = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: false });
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
      const trailMat = new THREE.MeshLambertMaterial({ color: zone.tier === "raid" ? "#7a6a58" : "#8a6f4d", flatShading: false });
      const endZ = zone.tier === "raid" ? -170 : -155;
      for (let z = 34; z >= endZ; z -= 3.4) {
        const x = Math.sin(z * 0.15 + seed) * 4.4;
        const d = new THREE.Mesh(new THREE.CircleGeometry(2.6, 16), trailMat);
        d.rotation.x = -Math.PI / 2;
        d.position.set(x, heightAt(zone, x, z) + 0.035, z);
        group.add(d);
      }
    }

    if (zone.id === "hollow_leveling") {
      // Creek ribbon + stepping-stone ford across it.
      const waterMat = new THREE.MeshLambertMaterial({ color: "#2f6f8f", transparent: true, opacity: 0.92, flatShading: false });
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
      // east wing + covered porch + hanging sign (the lodge is a place, not a box)
      lodge.add(box(3.4, 2.1, 3.2, "#6f5138", 4.4, 1.05, -0.2));
      const wingRoof = new THREE.Mesh(new THREE.ConeGeometry(3.1, 1.5, 4), lamL("#5d4a3a"));
      wingRoof.position.set(4.4, 2.85, -0.2); wingRoof.rotation.y = Math.PI / 4; wingRoof.scale.set(1, 1, 0.9);
      lodge.add(wingRoof);
      lodge.add(box(0.9, 1.1, 0.1, "#ffd166", 4.6, 1.15, 1.43));
      lodge.add(box(7.6, 0.14, 1.5, "#4a3826", 0.6, 0.18, 2.75)); // porch deck
      for (const px of [-2.6, 0.6, 3.8]) lodge.add(box(0.16, 1.9, 0.16, "#5c4630", px, 1.05, 3.35));
      lodge.add(box(7.8, 0.1, 1.7, "#5d4a3a", 0.6, 2.05, 2.8)); // porch roof
      const lodgeSign = makeNameplate("TIMBERLINE LODGE", "#ffd166", false);
      lodgeSign.position.set(0.6, 2.75, 3.1); lodgeSign.scale.set(2.6, 0.55, 1);
      lodge.add(lodgeSign);
      smokeSources.push({ x: -15 + 1.8 * 3.2, z: -26 - 0.8 * 3.2, dy: 11.5 });
      put(lodge, -15, -26, 0.5, 3.2);
      const snowMat = new THREE.MeshLambertMaterial({ color: "#eef3f6", flatShading: false });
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
  const spawnMob = (def, x, z, boss = false, fanOverride = null) => {
    // Rare rivalry mobs: ~4% New York colors, ~4% Boston colors (never bosses).
    // Colors/likeness only — no team names/logos/marks.
    let fan = fanOverride;
    if (!fan && !boss) {
      const roll = R();
      fan = roll < 0.04 ? "newyork" : roll < 0.08 ? "boston" : null;
    }
    const displayName = fan ? `${def.name} (${fan === "newyork" ? "NEW YORK FAN" : "BOSTON FAN"})` : def.name;
    const visual = makeMobVisual(def.kind, { coat: def.coat, scale: boss ? 1.9 : 1, fan });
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
    const plate = makeNameplate(displayName, boss ? "#ff3355" : "#ff6b6b", boss, { hp: def.hp, maxHp: def.hp, bar: false });
    node.add(plate);
    group.add(node);
    const data = {
      name: displayName, kind: def.kind, fan: fan || undefined, hp: def.hp, maxHp: def.hp,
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

  const count = zone.boss ? 7 : 9;
  for (let i = 0; i < count; i++) {
    let x, z, tries = 0;
    do {
      const a = R() * Math.PI * 2, rad = Math.sqrt(R()) * 72; // disc r<=72 keeps spawns inside the player radius clamp (76)
      x = Math.cos(a) * rad; z = 18 + Math.sin(a) * rad - 18; // centred on the field, biased readable
      z = Math.max(-72, Math.min(64, z));
      tries++;
    } while ((!canPlace(x, z, 2) || !groundedOk(x, z, 2.2) || Math.hypot(x, z - 18) < 24) && tries < 40);
    const def = zone.mobs[(R() * zone.mobs.length) | 0];
    spawnMob(def, x, z);
  }
  if (zone.boss) spawnMob(zone.boss, 0, -72, true);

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
      "Keep your dog close by the water. Geese around here hold grudges.",
    ],
    ember_raid: [
      "Timberline Lodge is up the slope. Sign the register at the top - 6,000 feet and worth the legs.",
      "Snow doesn't care how brave your dog is. Feed the pack before you climb.",
      "The Winterkeeper walks the high trail. Most dogs turn back. Some don't.",
    ],
    clover_starter: [
      "Park's gentle. Stray dog's been watching the path — toss a ball, share a treat.",
      "Picnic table north-west if you just want to sit a spell.",
      "Cassini sells bait by the path. Pond fish get a fair price at the Paw.",
    ],
    tide_leveling: [
      "Nehalem Bay's the fishing town. Marlowe down by the dock pays best of anyone — ask him.",
      "River meets the bay west of here. Gulls, driftwood, good fishing.",
      "Watch the tide flats. Pretty, slick, gone before you know it.",
    ],
    moon_raid: [
      "Newport bayfront. Sea stacks offshore, harbor dogs everywhere.",
      "Heard there's a Route 20 shield bolted up by the fence in Newport. Boston to here, one long road.",
      "Harbor Hound's up the headland. Feed your dog, then go say hello.",
    ],
  };
  addHitProxy(npcNode, 0, 1, 0, 1.5);
  npcNode.userData.npc = { name: zone.npc, zone: zone.id, line: KEEPER_LINES[zone.id] || ["Keep your leash short and your pockets full."] };
  npcNode.traverse((o) => { o.userData.npc = npcNode.userData.npc; });
  group.add(npcNode);
  interactables.push(npcNode);
  obstacles.push({ x: 4.8, z: 3, r: 0.45 }); // don't walk through the keeper

  // ----- trail milestones + north trailhead sign (connected-route feel) -----
  {
    const lamM = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: false });
    const tierOrder = ["starter", "leveling", "raid"];
    const chain = ZONES.filter((zz) => zz.trail === zone.trail);
    const nextZone = chain[tierOrder.indexOf(zone.tier) + 1] || null;
    for (const mz of [-18, -36, -54]) {
      const mx = trailX(mz) + 2.7;
      const ms = new THREE.Group();
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 1.3, 6), lamM(zone.bark.base));
      post.position.y = 0.65; ms.add(post);
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.22, 0.06), lamM("#ffd166"));
      band.position.set(0, 1.15, 0.06); ms.add(band);
      ms.position.set(mx, heightAt(zone, mx, mz), mz);
      ms.rotation.y = Math.PI;
      group.add(ms);
      obstacles.push({ x: mx, z: mz, r: 0.3 });
    }
    const tz = -68, tx = trailX(tz) + 2.6;
    const sign = new THREE.Group();
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 2.2, 6), lamM(zone.bark.base));
    post.position.y = 1.1; sign.add(post);
    const dirBoard = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.7, 0.09), lamM("#6d4a35"));
    dirBoard.position.y = 1.85; sign.add(dirBoard);
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.55, 4), lamM("#ffd166"));
    arrow.rotation.x = -Math.PI / 2; arrow.rotation.z = Math.PI / 4;
    arrow.position.set(0, 1.85, 0.12); sign.add(arrow);
    const plate = makeNameplate(nextZone ? nextZone.name : "TRAILHEAD", "#ffd166", false);
    plate.position.y = 2.65; plate.scale.set(2.4, 0.52, 1);
    sign.add(plate);
    sign.position.set(tx, heightAt(zone, tx, tz), tz);
    sign.rotation.y = Math.PI; // faces back up the incoming trail (southbound walkers)
    addHitProxy(sign, 0, 1.2, 0, 1.7);
    sign.traverse((o) => { o.userData.npc = { name: "TRAILHEAD SIGN", kind: "trailhead", to: nextZone ? nextZone.id : null, zone: zone.id }; });
    group.add(sign);
    interactables.push(sign);
    obstacles.push({ x: tx, z: tz, r: 0.45 });
  }

  // ----- stray dog (starter trails): friendly recruit (NOT a mob) -----
  // Clear cue: green plate/ring, wagging tail, dropped toy/ball, no aggression.
  let stray = null;
  if (zone.tier === "starter") {
    const pal = zone.id.startsWith("clover")
      ? { id: "lou", name: "LOU", class: "Guard", coat: "#cd8500", belly: "#deb887", accent: "#b5651d", eye: "#181a1f", ear: "perky", tail: "curl" }
      : { id: "lola", name: "LOLA", class: "Spirit", coat: "#1b1d23", belly: "#fbf6ea", accent: "#111318", eye: "#8b4513", ear: "flop", tail: "up" };
    const strayNode = new THREE.Group();
    strayNode.add(makeDog({ ...pal, scale: 1.25 }));
    if (strayNode.children[0]?.userData?.parts?.tail) idleDogTails.push(strayNode.children[0].userData.parts.tail);
    const h = heightAt(zone, -2.8, 10.4);
    strayNode.position.set(-2.8, h, 10.4);
    strayNode.rotation.y = 2.6;
    const strayPlate = makeNameplate("FRIENDLY STRAY", "#7ee081", false);
    strayPlate.position.y = 1.5;
    strayNode.add(strayPlate);
    const hintPlate = makeNameplate("TOSS BALL / GIVE TREAT", "#ffe08a", false);
    hintPlate.position.y = 1.85;
    hintPlate.scale.set(0.78, 0.78, 1);
    strayNode.add(hintPlate);
    const strayRing = new THREE.Mesh(
      new THREE.RingGeometry(0.75, 0.92, 32),
      new THREE.MeshBasicMaterial({ color: 0x7ee081, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false })
    );
    strayRing.rotation.x = -Math.PI / 2;
    strayRing.position.y = 0.08;
    strayNode.add(strayRing);
    const strayMark = makeQuestMark();
    strayMark.position.y = 2.25;
    strayNode.add(strayMark);
    // Environmental cue: a dropped toy/ball so it's obvious this is a friend.
    const toy = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), new THREE.MeshLambertMaterial({ color: zone.id.startsWith("clover") ? "#cde64a" : "#ff7a59", flatShading: false }));
    toy.position.set(0.55, 0.16, 0.45);
    strayNode.add(toy);
    addHitProxy(strayNode, 0, 0.8, 0, 1.6);
    strayNode.traverse((o) => { o.userData.stray = true; o.userData.friendlyStray = true; });
    group.add(strayNode);
    // zone-local "home" so the stray can wander a little but stay findable.
    stray = { node: strayNode, plate: strayPlate, ring: strayRing, mark: strayMark, hop: 0, home: new THREE.Vector2(-2.8, 10.4), hintPlate };
  }

  // ----- shrine + Kari, shop stall + Cassini/Luci (starter trails) -----
  const shopkeepers = { cassini: null, luci: null };
  const labNpcs = { oona: null, hunter: null };
  if (zone.tier === "starter") {
    const lam = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: false });
    const yAt = (x, z) => heightAt(zone, x, z);
    const box = (w, h, d, c, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lam(c)); m.position.set(x, y, z); return m; };
    const cyl = (r1, r2, h, c, x, y, z, seg = 7) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), lam(c)); m.position.set(x, y, z); return m; };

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
    const oonaNode = mkLabNpc("Oona", 6.2, 11, "#e3b356", "If you lose the thread, check the journal. Press J.", "#e63946");
    labNpcs.oona = oonaNode;
    // Hunter: big, sweet, mostly motivated by food and naps.
    const hunterNode = mkLabNpc("Hunter", 11, 10, "#e3b356", [
      "Ate a sandwich, a sock, and most of my lunch. Still could eat.",
      "Fish the creek and tide ponds with a rod and cheese. Cassini sells both at the stall.",
      "I was going to help. Then I sat down.",
      "If it smells like food, I'm in.",
    ], "#7ec8e3", 1.28);
    labNpcs.hunter = hunterNode;
    // Hunter starts asleep on his side by the spawn path (Oona watching).
    hunterNode.children[0].rotation.z = 1.35;
    hunterNode.children[0].position.y = 0.28;

    // Starter hub: path, houses, fences, lamps, beds, treeline backdrop.
    const dirtMat = new THREE.MeshLambertMaterial({ color: "#8a6f4d", flatShading: false });
    const discAt = (x, z, r, mat, yOff = 0.035) => {
      const d = new THREE.Mesh(new THREE.CircleGeometry(r, 18), mat);
      d.rotation.x = -Math.PI / 2;
      d.position.set(x, heightAt(zone, x, z) + yOff, z);
      group.add(d);
      return d;
    };
    discAt(0, 13, 4.4, dirtMat); // spawn clearing
    for (let z = 16; z >= -52; z -= 2.9) {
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
      smokeSources.push({ x: x + 1.2, z: z - 0.5, dy: 5.0 });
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
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: "#ffd166", transparent: true, opacity: 0.5, depthWrite: false }));
      halo.scale.set(1.9, 1.9, 1);
      halo.position.y = 2.42;
      g2.add(halo);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.22, 6), lam("#22252a"));
      cap.position.y = 2.62;
      g2.add(cap);
      g2.position.set(x, heightAt(zone, x, z), z);
      group.add(g2);
      obstacles.push({ x, z, r: 0.35 });
    };
    mkLamp(-5.4, 1);
    mkLamp(5.8, -17);
    mkLamp(-6.2, -24);
    mkLamp(7.4, 3);

    // --- town growth: two-storey houses, a shopfront, street furniture ---
    const mkHouse2 = (x, z, rotY, wallCol, roofCol) => {
      const h = new THREE.Group();
      h.add(box(3.2, 4.1, 2.8, wallCol, 0, 2.05, 0));
      const roof = new THREE.Mesh(new THREE.ConeGeometry(3.0, 1.7, 4), lam(roofCol));
      roof.position.y = 4.9; roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.85);
      h.add(roof);
      h.add(box(0.66, 1.25, 0.08, "#5c3a21", 0, 0.62, 1.42));
      for (const fy of [1.5, 3.1]) for (const s of [-1, 1]) h.add(box(0.55, 0.7, 0.08, fy > 2 ? "#ffd166" : "#bfe3f2", s * 0.95, fy, 1.42));
      h.add(box(0.42, 1.0, 0.42, "#8d99ae", 1.0, 5.2, -0.4)); // chimney
      // porch: deck, corner posts, lean-to roof
      h.add(box(3.4, 0.16, 1.3, "#7a5a3a", 0, 0.12, 2.05));
      for (const s of [-1.45, 1.45]) h.add(box(0.14, 2.1, 0.14, "#5c4630", s, 1.15, 2.6));
      h.add(box(3.6, 0.1, 1.6, roofCol, 0, 2.3, 2.1));
      h.position.set(x, heightAt(zone, x, z), z);
      h.rotation.y = rotY;
      group.add(h);
      smokeSources.push({ x: x + 1.0, z: z - 0.4, dy: 5.9 });
      obstacles.push({ x, z, r: 2.6 });
    };
    mkHouse2(-23, -14, 0.65, "#e3d3ae", "#6d4a35");
    mkHouse2(24, -19, -0.6, "#cfe0e8", "#46586b");
    mkHouse2(-21, 6, 1.15, "#d9c9a6", "#7a4a35");

    // shopfront with glass front, striped awning and hanging sign
    {
      const shop = new THREE.Group();
      shop.add(box(4.6, 3.0, 3.0, "#8a5f43", 0, 1.5, 0));
      shop.add(box(4.9, 0.9, 3.3, "#5d4a3a", 0, 3.35, 0));
      shop.add(box(3.4, 1.7, 0.1, "#9fd8e8", -0.3, 1.15, 1.52)); // glass front
      shop.add(box(3.6, 0.28, 0.12, "#5c3a21", -0.3, 2.1, 1.54));
      shop.add(box(0.85, 1.9, 0.1, "#4a3220", 1.75, 0.95, 1.52));
      const awn1 = box(3.8, 0.08, 1.5, "#b03a2e", -0.3, 2.35, 2.15); awn1.rotation.x = 0.35; shop.add(awn1);
      const awn2 = box(3.8, 0.09, 0.5, "#f1faee", -0.3, 2.12, 2.75); awn2.rotation.x = 0.35; shop.add(awn2);
      shop.add(box(0.12, 1.1, 0.12, "#22252a", 3.0, 2.6, 1.9));
      shop.add(box(1.1, 0.55, 0.08, "#ffd166", 3.0, 1.95, 1.55));
      const sPlate = makeNameplate("THE WANDERING PAW", "#ffd166", false);
      sPlate.position.set(-0.3, 2.85, 1.62); sPlate.scale.set(2.2, 0.5, 1);
      shop.add(sPlate);
      shop.position.set(21, heightAt(zone, 21, 6), 6);
      shop.rotation.y = -0.5;
      group.add(shop);
      obstacles.push({ x: 21, z: 6, r: 3.0 });
    }

    // street furniture: bench, hydrant, mailbox, crates by the stall, town sign
    {
      const bench = new THREE.Group();
      bench.add(box(2.0, 0.12, 0.55, "#7a5a3a", 0, 0.45, 0));
      bench.add(box(2.0, 0.5, 0.1, "#7a5a3a", 0, 0.85, -0.28));
      for (const s of [-0.8, 0.8]) bench.add(box(0.14, 0.45, 0.4, "#333a44", s, 0.22, 0));
      bench.position.set(4.6, heightAt(zone, 4.6, 9), 9); bench.rotation.y = -0.5;
      group.add(bench); obstacles.push({ x: 4.6, z: 9, r: 0.8 });
      const hyd = new THREE.Group();
      hyd.add(cyl(0.16, 0.2, 0.62, "#d64533", 0, 0.31, 0, 8));
      hyd.add(cyl(0.1, 0.14, 0.22, "#d64533", 0, 0.72, 0, 8));
      hyd.add(box(0.5, 0.12, 0.12, "#d64533", 0, 0.5, 0));
      hyd.position.set(-4.4, heightAt(zone, -4.4, -3), -3);
      group.add(hyd); obstacles.push({ x: -4.4, z: -3, r: 0.4 });
      const mail = new THREE.Group();
      mail.add(box(0.14, 1.0, 0.14, "#5c4630", 0, 0.5, 0));
      mail.add(box(0.85, 0.55, 0.5, "#2d4a7a", 0, 1.2, 0));
      mail.add(cyl(0.28, 0.28, 0.85, "#2d4a7a", 0, 1.45, 0, 8));
      mail.children[2].rotation.z = Math.PI / 2;
      mail.position.set(6.4, heightAt(zone, 6.4, -13), -13); mail.rotation.y = 0.8;
      group.add(mail); obstacles.push({ x: 6.4, z: -13, r: 0.5 });
      for (const [cx, cz, cs] of [[10.6, 9.4, 0.75], [11.5, 10.2, 0.6], [11.1, 9.2, 0.55]]) {
        const crate = box(cs, cs, cs, "#9a6a45", cx, heightAt(zone, cx, cz) + cs / 2 + (cs < 0.6 ? 0.72 : 0), cz);
        crate.rotation.y = R() * 1.2; group.add(crate); obstacles.push({ x: cx, z: cz, r: 0.65 });
      }
      const barrel = cyl(0.34, 0.38, 0.85, "#7a5a3a", 12.3, heightAt(zone, 12.3, 8.4) + 0.42, 8.4, 9);
      barrel.rotation.y = R(); group.add(barrel); obstacles.push({ x: 12.3, z: 8.4, r: 0.5 });
      const townSign = new THREE.Group();
      townSign.add(box(0.18, 2.6, 0.18, "#5c4630", 0, 1.3, 0));
      townSign.add(box(3.0, 0.85, 0.1, "#6d4a35", 0, 2.3, 0));
      const tPlate = makeNameplate(zone.name, "#ffd166", false);
      tPlate.position.set(0, 2.3, 0.12); tPlate.scale.set(2.6, 0.55, 1);
      townSign.add(tPlate);
      townSign.position.set(3.8, heightAt(zone, 3.8, 14), 14); townSign.rotation.y = 0.35;
      group.add(townSign); obstacles.push({ x: 3.8, z: 14, r: 0.4 });
    }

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

    // ambient townsfolk: walker+dog pairs strolling the town path
    for (let i = 0; i < 2; i++) {
      const pair = new THREE.Group();
      const human = makeHuman({ skin: "#d9a878", shirt: i ? "#7a4a8a" : "#2f6f8f", pants: "#3a3f4a", hair: i ? "#2b2b2b" : "#8a6a45", hat: i === 0 });
      const dog = makeDog({ coat: i ? "#8a6a4a" : "#c9a86a", belly: "#e8d9b8", accent: "#6b4a2a", eye: "#181a1f", ear: i ? "perky" : "flop", tail: "up", scale: 0.95 });
      dog.position.set(0.9, 0, 1.1);
      pair.add(human, dog);
      group.add(pair);
      townsfolk.push({ node: pair, human: human.userData.parts, dog: dog.userData.parts, dogNode: dog, s: i * 19 + 4, dir: i ? -1 : 1, pause: 0, side: i ? 1.7 : -1.7, gait: R() * 6 });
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

  // ----- chimney smoke (houses + lodge): sparse rising points -----
  let smoke = null, smokeData = [];
  if (smokeSources.length) {
    const per = 7, total = smokeSources.length * per;
    const sGeo = new THREE.BufferGeometry();
    const sPos = new Float32Array(total * 3);
    sGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
    smoke = new THREE.Points(sGeo, new THREE.PointsMaterial({ color: "#dfe9f2", size: 0.55, transparent: true, opacity: 0.32, depthWrite: false }));
    group.add(smoke);
    smokeSources.forEach((src, si) => { for (let i = 0; i < per; i++) smokeData.push({ src, off: (i / per) + R() * 0.1, drift: (R() - 0.5) * 1.6 }); });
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
          "The Winterkeeper isn't mad. He's old, huge, and the snow does what he says.",
          "You cannot out-bark a mountain. Feed the pack first, then climb.",
          "Small dog, big weather. Same good heart.",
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
      const lamR = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: false });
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
  const lamT = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: false });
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
    // A weathered U.S. Route 20 shield at its western terminus in Newport, OR.
    // Boston is 3,254 miles east — Kenmore Square, by the Citgo sign.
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
    const sPlate = makeNameplate("US 20", "#e63946", false);
    sPlate.position.set(0, 1.52, 0.12);
    sPlate.scale.set(1.1, 0.55, 1);
    sign.add(sPlate);
    const bPlate = makeNameplate("BOSTON 3,254 MI", "#ffd166", false);
    bPlate.position.set(0, 1.05, 0.12);
    bPlate.scale.set(1.7, 0.42, 1);
    sign.add(bPlate);
    sign.position.set(6, heightAt(zone, 6, -14), -14);
    sign.rotation.y = 0.5;
    addHitProxy(sign, 0, 1.1, 0, 1.3);
    sign.traverse((o) => { o.userData.npc = { name: "U.S. ROUTE 20 SIGN", kind: "route20", zone: zone.id }; });
    group.add(sign);
    interactables.push(sign);
    obstacles.push({ x: 6, z: -14, r: 0.45 });
  }

  // ----- new characters (2026-12-20): Paul, Rich, Daniel, Tess, Larry, Susan + dogs Hazel & Rita -----
  {
    const mkPerson = (name, x, z, opts, lines) => {
      const node = new THREE.Group();
      const human = makeHuman(opts);
      node.add(human);
      if (human.userData.parts) idleHumans.push({ parts: human.userData.parts, phase: R() * 6.28 });
      const plate = makeNameplate(name.toUpperCase(), "#ffd166", false);
      plate.position.y = 1.95;
      node.add(plate);
      node.position.set(x, heightAt(zone, x, z), z);
      node.rotation.y = Math.atan2(-x, 14 - z);
      addHitProxy(node, 0, 1, 0, 1.5);
      node.traverse((o) => { o.userData.npc = { name: name.toUpperCase(), kind: "person", line: lines, zone: zone.id }; });
      group.add(node);
      interactables.push(node);
      obstacles.push({ x, z, r: 0.45 });
    };
    const mkCharDog = (name, x, z, dogOpts, lines, swim = false) => {
      const node = new THREE.Group();
      const dog = makeDog(dogOpts);
      node.add(dog);
      if (dog.userData.parts?.tail) idleDogTails.push(dog.userData.parts.tail);
      const plate = makeNameplate(name.toUpperCase(), "#7ee081", false);
      plate.position.y = 1.5;
      node.add(plate);
      node.position.set(x, heightAt(zone, x, z) - (swim ? 0.16 : 0), z);
      node.rotation.y = R() * 6.28;
      addHitProxy(node, 0, 0.8, 0, 1.5);
      node.traverse((o) => { o.userData.npc = { name: name.toUpperCase(), kind: "dogfriend", line: lines, zone: zone.id }; });
      group.add(node);
      interactables.push(node);
      obstacles.push({ x, z, r: 0.42 });
      if (swim) swimmers.push({ node, baseY: node.position.y, phase: R() * 6.28 });
    };
    if (zone.id === "mossy_starter") {
      mkPerson("Paul", 10.6, 9.6, { skin: "#e8b98a", shirt: "#8a4a3a", pants: "#3a3f4a", hair: "#4a3524", hat: false, body: "masc" }, [
        "Cassini? Allergic to nonsense, that cat. Runs a tight stall.",
        "I brought her a crate of cheese from the old neighborhood. She acts like it's classified.",
        "Tell Cassini her dad says hi. She'll act like it slipped her mind in five minutes.",
      ]);
      mkPerson("Rich", -6.2, 10.5, { skin: "#c98a5a", shirt: "#33526b", pants: "#4a3a2a", hair: "#6b6f66", hairStyle: 3, body: "masc" }, [
        "Lola! There's my girl. She acts too dignified for me now.",
        "That black dog has been stealing my sandwiches since she was little.",
        "Luci gets her stubborn streak from me. Cassini came that way.",
      ]);
    } else if (zone.id === "clover_starter") {
      mkPerson("Daniel", 6.2, 14.5, { skin: "#d9a878", shirt: "#7a2e2e", pants: "#2f3a4a", hair: "#2b2b2b", body: "masc" }, [
        "Daniel, from New York. Lou's dad. That golden menace is mine, no matter what she tells you.",
        "Drove all the way out here for a dog walk. Worth it.",
        "Lou once carried a bagel nine blocks like it was her shift. Solid dog.",
      ]);
    } else if (zone.id === "hollow_leveling") {
      mkPerson("Tess", -19.5, 12.5, { skin: "#e8c39a", shirt: "#4a6b8a", pants: "#5a4a3a", hair: "#8a4a2a", hairStyle: 1, body: "fem" }, [
        "Mirror Lake at this hour is my kind of quiet.",
        "Hazel watches the creek like it's serious business. She's not wrong.",
        "Oona, Hunter, Lola, Kari, Mia — that whole crew ends up at my table eventually.",
      ]);
      mkCharDog("Hazel", -21, 14.3, { coat: "#8d99ae", belly: "#d9c9a6", accent: "#6b6f66", eye: "#181a1f", ear: "flop", tail: "curl", scale: 1.08 }, [
        "*Hazel sits proper, then spins once for her tail and pretends that was planned.*",
        "*She nudges a twig into place on the shore, then sits beside it like a job well done.*",
        "*Grey, tan, sweet, and somehow asleep with her eyes open.*",
      ]);
    } else if (zone.id === "tide_leveling") {
      mkPerson("Larry", 11.5, 19, { skin: "#b87a52", shirt: "#c9862e", pants: "#3a3f4a", hair: "#3a3a3a", hat: true, body: "masc" }, [
        "Nehalem tide waits for nobody. Rita definitely doesn't.",
        "Mia sends her regards through the grapevine. That dog hears everything.",
        "Susan says I talk to fish. Marlowe talks to fishermen. I end up talking to both.",
      ]);
      mkCharDog("Rita", 22.6, 20.6, { coat: "#1b1d23", belly: "#fbf6ea", accent: "#111318", eye: "#8b4513", ear: "perky", earScale: 1.9, headScale: 1.55, tail: "up", scale: 0.72, cowboyHat: "#b08d57" }, [
        "*Rita pops up upside-down, proud as hell.*",
        "*Radar ears up. She heard a treat bag from three zones away.*",
        "*Tail going like a metronome. Texas dog, Oregon pond.*",
      ], true);
    } else if (zone.id === "moon_raid") {
      mkPerson("Susan", 6.5, -5, { skin: "#e8b98a", shirt: "#6b4a8a", pants: "#3a3f4a", hair: "#7a7a7a", hairStyle: 1, body: "fem" }, [
        "Newport wind is great for the soul and terrible for a hat.",
        "Kari and I trade notes on old dogs who've seen some things.",
        "If Oona's crew rolls through, tell them I've got the kettle on.",
      ]);
    }
  }

  // ----- fishing spots (creek / tide zones) -----
  const fishSpots = [];
  // ----- home farm (starter base): Oregon crops + mini pond -----
  const farmPlots = [];
  if (zone.tier === "starter") {
    const lamF = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: false });
    // mini pond (fishable at base)
    const pond = new THREE.Group();
    const water = new THREE.Mesh(new THREE.CircleGeometry(5.2, 24), new THREE.MeshLambertMaterial({ color: "#2f6f8f", transparent: true, opacity: 0.9, flatShading: false }));
    water.rotation.x = -Math.PI / 2; water.position.y = 0.04; pond.add(water);
    const rim = new THREE.Mesh(new THREE.RingGeometry(5.1, 5.6, 28), lamF("#8a7a63"));
    rim.rotation.x = -Math.PI / 2; rim.position.y = 0.05; pond.add(rim);
    const px = -14, pz = 18;
    pond.position.set(px, heightAt(zone, px, pz), pz);
    addHitProxy(pond, 0, 0.5, 0, 3.2);
    pond.traverse((o) => { o.userData.fish = { id: 99, base: true }; });
    group.add(pond);
    fishSpots.push({ node: pond, ring: rim, id: 99, x: px, z: pz, base: true });

    // crop plots (4)
    const plotBaseX = 10, plotBaseZ = 16;
    for (let i = 0; i < 4; i++) {
      const row = Math.floor(i / 2), col = i % 2;
      const x = plotBaseX + col * 2.4;
      const z = plotBaseZ + row * 2.4;
      const g = new THREE.Group();
      const soil = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.18, 1.8), lamF("#6b4a2f"));
      soil.position.y = 0.09; g.add(soil);
      const wet = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.04, 1.5), lamF("#4a3322"));
      wet.position.y = 0.2; wet.visible = false; g.add(wet);
      const sprout = new THREE.Group();
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.5, 5), lamF("#4f8a44")); stem.position.y = 0.35; sprout.add(stem);
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.22, 7, 6), lamF("#6aa85c")); leaf.position.y = 0.62; sprout.add(leaf);
      sprout.visible = false; g.add(sprout);
      g.position.set(x, heightAt(zone, x, z), z);
      addHitProxy(g, 0, 0.5, 0, 1.2);
      const plot = { id: i, node: g, wet, sprout, x, z };
      g.traverse((o) => { o.userData.plot = { id: i }; });
      group.add(g);
      farmPlots.push(plot);
      obstacles.push({ x, z, r: 0.7 });
    }
    // little home sign
    const sign = new THREE.Group();
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.08,1.5,6), lamF("#6d4a35"));
    post.position.y = 0.75; sign.add(post);
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.8,0.7,0.1), lamF("#8a5a3a")); board.position.y=1.35; sign.add(board);
    const sp = makeNameplate("HOME PLOT", "#ffd166", false); sp.position.y=1.35; sp.scale.set(1.8,0.4,1); sign.add(sp);
    sign.position.set(8.5, heightAt(zone,8.5,14.5), 14.5);
    group.add(sign);
  }

  if (zone.id === "hollow_leveling" || zone.id === "tide_leveling") {
    const lam = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: false, transparent: c === "#2f6f8f", opacity: c === "#2f6f8f" ? 0.92 : 1 });
    const spots = zone.id === "hollow_leveling" ? [[20, -12], [-24, 16]] : [[0, -30], [24, 20], [18, 26]];
    spots.forEach(([x, z], i) => {
      const node = new THREE.Group();
      const disc = new THREE.Mesh(new THREE.CircleGeometry(4.4, 20), lam("#2f6f8f"));
      disc.rotation.x = -Math.PI / 2;
      disc.position.y = 0.04;
      node.add(disc);
      const ringMat = new THREE.MeshLambertMaterial({ color: "#ffd166", flatShading: false, transparent: true, opacity: 0.6 });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.07, 6, 18), ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.1;
      node.add(ring);
      node.position.set(x, heightAt(zone, x, z), z);
      addHitProxy(node, 0, 0.5, 0, 3);
      node.traverse((o) => { o.userData.fish = { id: i }; });
      group.add(node);
      fishSpots.push({ node, ring, id: i, x, z });

      // small reeds at the water's edge (flora, restrained)
      for (let r = 0; r < 5; r++) {
        const a = (r / 5) * Math.PI * 2 + i * 0.4;
        const rx = x + Math.cos(a) * (4.2 + (r % 2) * 0.4);
        const rz = z + Math.sin(a) * (4.2 + (r % 2) * 0.4);
        const reed = new THREE.Group();
        for (let s = 0; s < 3; s++) {
          const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.9 + s * 0.18, 4), new THREE.MeshLambertMaterial({ color: "#6a8a4a", flatShading: false }));
          stalk.position.set((s - 1) * 0.08, 0.45 + s * 0.09, (s - 1) * 0.04);
          stalk.rotation.z = (s - 1) * 0.12;
          reed.add(stalk);
          const tip = new THREE.Mesh(new THREE.SphereGeometry(0.05, 5, 4), new THREE.MeshLambertMaterial({ color: "#8a6a45", flatShading: false }));
          tip.position.set((s - 1) * 0.08, 0.95 + s * 0.18, (s - 1) * 0.04);
          tip.scale.y = 1.8;
          reed.add(tip);
        }
        reed.position.set(rx, heightAt(zone, rx, rz), rz);
        group.add(reed);
      }
    });
  }

  // ----- gather nodes (click to pick up; shrine regrows them) -----
  const nodes = [];
  {
    const lam = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: false });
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

  // ----- small wildflower clumps (extra flora, restrained) -----
  {
    const lam = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: false });
    for (let i = 0; i < 10; i++) {
      const cx = (R() - 0.5) * 120;
      const cz = (R() - 0.5) * 120;
      if (!groundedOk(cx, cz, 1.4) || Math.hypot(cx, cz - 18) < 10) continue;
      const col = zone.flowers[i % zone.flowers.length] || "#e9c46a";
      for (let j = 0; j < 3; j++) {
        const x = cx + (R() - 0.5) * 1.4;
        const z = cz + (R() - 0.5) * 1.4;
        const y = heightAt(zone, x, z);
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.2, 4), lam("#3e7a36"));
        stem.position.set(x, y + 0.1, z);
        group.add(stem);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 5), lam(col));
        head.position.set(x, y + 0.22, z);
        group.add(head);
      }
    }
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
      const hill = new THREE.Mesh(new THREE.SphereGeometry(15 + R() * 7, 10, 7), new THREE.MeshLambertMaterial({ color: zone.rock, flatShading: false }));
      hill.scale.y = 0.42;
      hill.position.set(Math.cos(a) * 108, -1.5, Math.sin(a) * 108);
      group.add(hill);
    }
  }

  // ----- distant landmarks: Hood grows as you climb; the ocean opens west -----
  {
    const peak = (x, z, r, h, snow) => {
      const g6 = new THREE.Group();
      const body = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), new THREE.MeshLambertMaterial({ color: "#5d6d7d", flatShading: false }));
      body.position.y = h / 2 - 2;
      g6.add(body);
      if (snow) {
        const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.38, h * 0.34, 8), new THREE.MeshLambertMaterial({ color: "#f2f6f8", flatShading: false }));
        cap.position.y = h - 2 - h * 0.17;
        g6.add(cap);
      }
      g6.position.set(x, 0, z);
      group.add(g6);
    };
    if (zone.trail === "mossy") {
      // Hood on the horizon, closer and bigger the higher the route goes.
      const d = zone.tier === "starter" ? 260 : zone.tier === "leveling" ? 240 : 220;
      const s = zone.tier === "starter" ? 0.75 : zone.tier === "leveling" ? 0.95 : 1.25;
      peak(38, -d, 24 * s, 30 * s, true);
      peak(-52, -d - 8, 17 * s, 20 * s, true);
    } else {
      // Ocean to the west + a low headland silhouette.
      const sea = new THREE.Mesh(new THREE.CircleGeometry(58, 24), new THREE.MeshLambertMaterial({ color: "#2f6f8f", flatShading: false, transparent: true, opacity: 0.95 }));
      sea.rotation.x = -Math.PI / 2;
      sea.position.set(-98, -0.5, -6);
      group.add(sea);
      peak(-88, -58, 20, 13, false);
    }
  }

  // Seagulls over the coast zones; smaller dark birds inland. Slow circles, wings flapping.
  const gulls = [];
  {
    const isGull = zone.trail === "clover" && zone.tier !== "starter";
    const gullMat = new THREE.MeshLambertMaterial({ color: isGull ? "#f1faee" : "#33404d", flatShading: false });
    const wingMat = new THREE.MeshLambertMaterial({ color: isGull ? "#cfd8dc" : "#232d36", flatShading: false });
    for (let i = 0; i < 3; i++) {
      const gu = new THREE.Group();
      const bd = new THREE.Mesh(new THREE.SphereGeometry(0.16, 7, 6), gullMat);
      bd.scale.set(1, 0.8, 1.6);
      gu.add(bd);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), gullMat);
      hd.position.set(0, 0.08, 0.24);
      gu.add(hd);
      const bk = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.14, 5), new THREE.MeshLambertMaterial({ color: "#e0912f", flatShading: false }));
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
      if (!isGull) gu.scale.setScalar(0.72);
      const centers = [[-6, -12], [8, -24], [0, 6]];
      gulls.push({ node: gu, wings, ang: R() * 6.28, rad: (isGull ? 11 : 8) + i * 4, h: (isGull ? 8 : 10) + i * 2.2, spd: 0.12 + i * 0.03, cx: isGull ? (zone.id === "tide_leveling" ? 16 : 6) : centers[i][0], cz: isGull ? (zone.id === "tide_leveling" ? 14 : -20) : centers[i][1] });
    }
  }

  // drifting clouds (soft sprite blobs crossing the sky dome)
  {
    const cc = document.createElement("canvas"); cc.width = 128; cc.height = 48;
    const g2 = cc.getContext("2d");
    g2.fillStyle = "rgba(255,255,255,.85)";
    for (const [cx, cy, r] of [[38, 28, 20], [64, 20, 24], [90, 28, 18], [52, 32, 16], [78, 33, 14]]) {
      g2.beginPath(); g2.ellipse(cx, cy, r, r * 0.55, 0, 0, 6.3); g2.fill();
    }
    const cloudTex = new THREE.CanvasTexture(cc);
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.5 + R() * 0.25, depthWrite: false, fog: false }));
      sp.position.set((R() - 0.5) * 220, 36 + R() * 18, (R() - 0.5) * 220);
      sp.scale.set(42 + R() * 30, 13 + R() * 7, 1);
      group.add(sp);
      clouds.push(sp);
    }
  }

  // ----- ambient fauna (butterflies / fireflies) -----
  {
    const isSnow = zone.weather === "snow";
    const isRain = zone.weather === "rain";
    const count = isSnow ? 10 : 14;
    const colA = isSnow ? "#d7f3ff" : (zone.flowers?.[0] || "#f4a6c0");
    const colB = isSnow ? "#fff6b0" : (zone.flowers?.[1] || "#ffd166");
    for (let i = 0; i < count; i++) {
      const c = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color: i % 2 ? colA : colB, transparent: true, opacity: isSnow ? 0.85 : 0.75, side: THREE.DoubleSide, depthWrite: false });
      if (isSnow) {
        // tiny firefly mote
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), mat);
        c.add(dot);
      } else {
        // simple butterfly: two wings
        const wGeo = new THREE.CircleGeometry(0.11, 6);
        const lw = new THREE.Mesh(wGeo, mat); lw.position.x = -0.07; lw.rotation.y = Math.PI / 2;
        const rw = new THREE.Mesh(wGeo, mat); rw.position.x = 0.07; rw.rotation.y = -Math.PI / 2;
        c.add(lw, rw);
        c.userData.wings = [lw, rw];
      }
      const x = (R() - 0.5) * 90;
      const z = (R() - 0.5) * 90;
      const y = 1.2 + R() * 2.8;
      c.position.set(x, Math.max(y, heightAt(zone, x, z) + 1.0), z);
      group.add(c);
      critters.push({ node: c, baseY: c.position.y, phase: R() * Math.PI * 2, spd: 0.4 + R() * 0.5, rad: 1.5 + R() * 2.5, cx: x, cz: z, snow: isSnow, rain: isRain });
    }
  }

  // ----- weather -----
  const wCount = zone.weather === "rain" ? 520 : 240;
  const wGeo = new THREE.BufferGeometry();
  const wPos = new Float32Array(wCount * 3);
  for (let i = 0; i < wCount; i++) {
    wPos[i * 3] = (R() - 0.5) * 220;
    wPos[i * 3 + 1] = R() * 22;
    wPos[i * 3 + 2] = (R() - 0.5) * 220;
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

  const debugPets = []; // debug-spawned friendly dogs that follow the player
  const debugSpawned = []; // debug-spawned prop groups (for /clearspawn)
  let faceTargetsCache = null; // NPC groups that turn to face the player (built lazily)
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
    farmPlots,
    nodes,
    shopkeepers,
    labNpcs,
    interactables,
    frozen: false, // battle staging freezes mob wandering in place
    heightAt: (x, z) => heightAt(zone, x, z),
    isOnTrail: (x, z) => Math.abs(x - Math.sin(z * (zone.tier === "starter" ? 0.16 : 0.15) + (zone.tier === "starter" ? 0 : seed)) * (zone.tier === "starter" ? 2.6 : 4.4)) < 2.4 && z < 40 && z > -180,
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
    // ----- debug spawner (alpha testing): real entities, dropped at coords -----
    spawnMobAt(name, x, z) {
      let q = String(name || "").toLowerCase();
      let fanOverride = null;
      if (/\b(yankees?|new ?york|ny)\b/.test(q)) { fanOverride = "newyork"; q = q.replace(/\b(yankees?|new ?york|ny)\b/g, "").trim(); }
      else if (/\b(red ?sox|boston)\b/.test(q)) { fanOverride = "boston"; q = q.replace(/\b(red ?sox|boston)\b/g, "").trim(); }
      const all = ZONES.flatMap((zz) => [...zz.mobs, ...(zz.boss ? [zz.boss] : [])]);
      let def = null, isBoss = false;
      if (q === "boss" || q === "") { def = zone.boss; isBoss = true; }
      if (!def) def = all.find((d) => d.name.toLowerCase().includes(q)) || all.find((d) => d.kind === q) || all.find((d) => d.kind === "rat") || null;
      if (!def) return null;
      if (zone.boss && def.name === zone.boss.name) isBoss = true;
      spawnMob(def, x, z, isBoss, fanOverride);
      return fanOverride ? `${def.name} (${fanOverride === "newyork" ? "NEW YORK FAN" : "BOSTON FAN"})` : def.name;
    },
    spawnPropAt(kind, x, z) {
      const lamS = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: false });
      const box = (w, h, d, c, bx, by, bz) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lamS(c)); m.position.set(bx, by, bz); return m; };
      const cyl = (r1, r2, h, c, bx, by, bz, seg = 7) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), lamS(c)); m.position.set(bx, by, bz); return m; };
      const g6 = new THREE.Group();
      let r = 0.8;
      if (kind === "tree" || kind === "pine") { g6.add(makeTree({ foliage: zone.leaf, foliage2: zone.leaf2, bark: zone.bark.base, pine: kind === "pine", scale: 1.1 })); r = 1.0; }
      else if (kind === "rock") { g6.add(makeRock({ color: zone.rock, scale: 1 })); r = 0.9; }
      else if (kind === "root") { g6.add(makeGiantRoot({ bark: zone.bark.base, moss: zone.leaf, scale: 1 })); r = 1.6; }
      else if (kind === "mushroom") { g6.add(cyl(0.22, 0.34, 0.9, "#f1e6d2", 0, 0.45, 0, 8)); const cap = new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.6, 10), lamS("#b03a2e")); cap.position.y = 1.05; g6.add(cap); }
      else if (kind === "log") { const lg = cyl(0.42, 0.5, 5.2, "#5c4630", 0, 0.45, 0, 8); lg.rotation.z = Math.PI / 2; g6.add(lg); r = 1.6; }
      else if (kind === "table") { g6.add(box(2.4, 0.12, 1.2, "#9a6a45", 0, 0.85, 0)); for (const s of [-1, 1]) { g6.add(box(2.4, 0.1, 0.4, "#9a6a45", 0, 0.5, s * 0.95)); g6.add(box(0.15, 0.85, 1.4, "#7a5433", s * 0.9, 0.42, 0)); } r = 1.4; }
      else if (kind === "snow") { const p = new THREE.Mesh(new THREE.CircleGeometry(2.4, 14), lamS("#eef3f6")); p.rotation.x = -Math.PI / 2; p.position.y = 0.04; g6.add(p); r = 2.2; }
      else if (kind === "driftwood") { const dr = cyl(0.22, 0.3, 3.4, "#9a8d7a", 0, 0.25, 0, 7); dr.rotation.z = Math.PI / 2; g6.add(dr); r = 1.2; }
      else return null;
      g6.position.set(x, heightAt(zone, x, z), z);
      g6.rotation.y = R() * Math.PI * 2;
      group.add(g6);
      debugSpawned.push(g6);
      obstacles.push({ x, z, r });
      return kind;
    },
    spawnNpcAt(who, x, z) {
      const q = String(who || "").toLowerCase();
      const node = new THREE.Group();
      node.position.set(x, heightAt(zone, x, z), z);
      node.rotation.y = Math.PI;
      let data = null;
      const plate = (t, c) => { const p = makeNameplate(t, c, false); p.position.y = 1.9; node.add(p); };
      if (q === "cassini" || q === "luci") {
        const isLuci = q === "luci";
        node.add(makeCat(isLuci ? { coat: "#181a1f", belly: "#f1faee", eye: "#ffd166" } : { coat: "#4b5563", belly: "#e5e7eb", eye: "#38bdf8" }));
        plate(q.toUpperCase(), isLuci ? "#ffd166" : "#bfe3f2");
        data = { name: q.toUpperCase(), kind: "shop", keeper: isLuci ? "Luci" : "Cassini", zone: zone.id };
      } else if (q === "kari") {
        node.add(makeDog({ coat: "#e8c476", belly: "#f4e9d8", accent: "#8a7a63", eye: "#181a1f", ear: "flop", tail: "up", scale: 0.95 }));
        plate("KARI", "#ffd166");
        data = { name: "KARI", kind: "sage", line: ["Small dogs. Big shadows. Same heart."], zone: zone.id };
      } else if (q === "oona" || q === "hunter") {
        const big = q === "hunter";
        node.add(makeDog({ coat: big ? "#dfa94e" : "#e3b356", belly: "#f4d58a", accent: "#b97f2e", eye: "#181a1f", ear: "flop", tail: "up", scale: big ? 1.28 : 1 }));
        plate(q.toUpperCase(), big ? "#7ec8e3" : "#e88ca0");
        data = { name: q.toUpperCase(), kind: "labpair", line: big ? "If it looks like food, I'm interested." : "Check the journal if you lose track of what you're doing. Press J.", zone: zone.id };
      } else if (q === "marlowe") {
        node.add(makeHuman({ skin: "#d9a878", shirt: "#d9b23a", pants: "#3a3f4a", hair: "#8a8f7a", hat: true }));
        plate("MARLOWE", "#ffd166");
        data = { name: "MARLOWE", kind: "fisher", zone: zone.id };
      } else if (q === "keeper") {
        node.add(makeHuman({ skin: "#d9a878", shirt: zone.trail === "clover" ? "#2f6f8f" : "#7a3a22", pants: "#3a3f4a", hair: "#4a3524", hat: true }));
        plate(zone.npc, "#ffd166");
        const mark = makeQuestMark(); mark.position.y = 2.55; node.add(mark);
        data = { name: zone.npc, kind: "info", line: KEEPER_LINES[zone.id] || ["Keep your dog close and your treats closer."], zone: zone.id };
      } else if (q === "pet" || q === "lola" || q === "lou" || q === "lab" || q === "stray") {
        const pal = q === "lou"
          ? { coat: "#cd8500", belly: "#deb887", accent: "#b5651d", eye: "#181a1f", ear: "perky", tail: "curl", name: "LOU" }
          : q === "lab"
            ? { coat: "#e3b356", belly: "#f4d58a", accent: "#b97f2e", eye: "#181a1f", ear: "flop", tail: "up", name: "LAB" }
            : { coat: "#1b1d23", belly: "#fbf6ea", accent: "#111318", eye: "#8b4513", ear: "flop", tail: "up", name: q === "lola" ? "LOLA" : "STRAY" };
        const dog = makeDog({ ...pal, scale: 1.1 });
        node.add(dog);
        plate(pal.name, "#7ee081");
        debugPets.push({ node, parts: dog.userData.parts, gait: 0, idx: debugPets.length });
        data = { name: pal.name, kind: "pet", line: ["*tail wagging furiously*"], zone: zone.id };
      } else return null;
      addHitProxy(node, 0, 1, 0, 1.5);
      node.traverse((o) => { o.userData.npc = data; });
      group.add(node);
      interactables.push(node);
      obstacles.push({ x, z, r: 0.5 });
      return data.name;
    },
    spawnNodeAt(kind, x, z) {
      const lamS = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: false });
      const node = new THREE.Group();
      if (kind === "flower") {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.34, 5), lamS("#3e7a36")); stem.position.y = 0.17; node.add(stem);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.1, 7, 6), lamS(zone.flowers[0])); head.position.y = 0.4; node.add(head);
      } else if (kind === "branch") {
        const br = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.85, 5), lamS("#7a5a3a")); br.rotation.z = 1.25; br.position.y = 0.16; node.add(br);
      } else if (kind === "stone") {
        const st = makeRock({ color: zone.rock, scale: 0.65 }); st.position.y = 0.22; node.add(st);
      } else if (kind === "apple") {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.5, 6), lamS("#6b4a2a")); trunk.position.y = 0.25; node.add(trunk);
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.26, 7, 6), lamS("#3e7a36")); leaf.position.y = 0.62; leaf.scale.y = 0.75; node.add(leaf);
        const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.08, 7, 6), lamS("#e63946")); fruit.position.set(0.18, 0.55, 0.1); node.add(fruit);
      } else return null;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.03, 5, 16), lamS("#ffd166"));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05; node.add(ring);
      const homeY = heightAt(zone, x, z);
      node.position.set(x, homeY, z);
      addHitProxy(node, 0, 0.55, 0, 1.15);
      node.traverse((o) => { o.userData.gather = { kind, node }; });
      group.add(node);
      nodes.push({ node, kind, homeY });
      return kind;
    },
    despawnPets() {
      for (const p of debugPets) if (p.node.parent) p.node.parent.remove(p.node);
      debugPets.length = 0;
    },
    despawnAll() {
      this.despawnPets();
      for (const n of debugSpawned) if (n.parent) n.parent.remove(n);
      debugSpawned.length = 0;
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

      // wind sway on trees, drifting clouds, chimney smoke
      {
        const nowT = performance.now() / 1000;
        for (const t of swayTrees) t.node.rotation.z = Math.sin(nowT * 0.9 + t.phase) * 0.018;
        for (const sp of clouds) { sp.position.x += dt * 1.1; if (sp.position.x > 140) sp.position.x = -140; }
        if (smoke) {
          const arr = smoke.geometry.attributes.position.array;
          smokeData.forEach((d, i) => {
            const ph = (nowT * 0.13 + d.off) % 1;
            arr[i * 3] = d.src.x + d.drift * ph + Math.sin(nowT * 0.7 + i * 1.3) * 0.18 * ph;
            arr[i * 3 + 1] = heightAt(zone, d.src.x, d.src.z) + d.src.dy + ph * 3.4;
            arr[i * 3 + 2] = d.src.z + ph * 0.9;
          });
          smoke.geometry.attributes.position.needsUpdate = true;
        }
      }

      // Rita paddles in place: bob + wobble, tail endless (idleDogTails)
      for (const s of swimmers) {
        const nowT2 = performance.now() / 1000;
        s.node.position.y = s.baseY + Math.sin(nowT2 * 1.9 + s.phase) * 0.06;
        s.node.rotation.x = Math.sin(nowT2 * 1.5 + s.phase) * 0.09;
        s.node.rotation.z = Math.sin(nowT2 * 1.2 + s.phase) * 0.06;
      }

      // ambient fauna: butterflies/fireflies drift in small loops (no collision, no grit)
      {
        const nowC = performance.now() / 1000;
        for (const c of critters) {
          const a = nowC * c.spd + c.phase;
          c.node.position.x = c.cx + Math.cos(a) * c.rad;
          c.node.position.z = c.cz + Math.sin(a * 0.8) * c.rad;
          c.node.position.y = c.baseY + Math.sin(a * 1.6) * 0.35;
          c.node.rotation.y = -a + Math.PI / 2;
          const wings = c.node.userData.wings;
          if (wings) {
            const flap = Math.sin(nowC * 10 + c.phase) * 0.55;
            wings[0].rotation.y = Math.PI / 2 + flap;
            wings[1].rotation.y = -Math.PI / 2 - flap;
          } else {
            // firefly pulse
            c.node.children[0].material.opacity = 0.35 + (Math.sin(nowC * 3 + c.phase) * 0.25 + 0.25);
          }
        }
      }

      // gentle fishing-spot water life (subtle ring pulse)
      if (fishSpots?.length) {
        const nowW = performance.now() / 1000;
        for (const s of fishSpots) {
          if (!s.ring) continue;
          const k = 1 + Math.sin(nowW * 1.4 + s.id) * 0.06;
          s.ring.scale.set(k, k, 1);
          s.ring.material.opacity = 0.55 + Math.sin(nowW * 1.1 + s.id) * 0.12;
        }
      }

      // debug-spawned pets trot after the player in a loose ring
      for (const p of debugPets) {
        if (!p.node.parent) continue;
        const a = p.idx * 2.1 + performance.now() / 4000;
        const tx = playerPos.x + Math.cos(a) * 1.7, tz = playerPos.z + Math.sin(a) * 1.7;
        const cur = p.node.position;
        const dx = tx - cur.x, dz = tz - cur.z, dist = Math.hypot(dx, dz);
        if (dist > 0.35) {
          cur.x += (dx / dist) * Math.min(dist, 7 * dt);
          cur.z += (dz / dist) * Math.min(dist, 7 * dt);
          p.node.rotation.y = Math.atan2(dx, dz);
          p.gait += dt * 12;
        }
        cur.y = heightAt(zone, cur.x, cur.z);
        if (p.parts?.legs) {
          const sw = dist > 0.35 ? Math.sin(p.gait) * 0.55 : 0;
          const tg = [sw, -sw, -sw, sw];
          p.parts.legs.forEach((leg, li) => { leg.rotation.x += ((tg[li] || 0) - leg.rotation.x) * Math.min(1, dt * 10); });
        }
        if (p.parts?.tail) p.parts.tail.rotation.y = Math.sin(performance.now() / 220) * 0.45;
      }

      // ambient townsfolk stroll the starter-town path, pausing at the ends
      for (const f of townsfolk) {
        if (f.pause > 0) f.pause -= dt;
        else {
          f.s += dt * 1.15 * f.dir;
          if (f.s >= 38) { f.s = 38; f.dir = -1; f.pause = 2.4; }
          if (f.s <= 0) { f.s = 0; f.dir = 1; f.pause = 2.4; }
        }
        const z = 12 - f.s;
        const x = Math.sin(z * 0.16) * 2.6 + f.side;
        f.node.position.set(x, heightAt(zone, x, z), z);
        const mvx = Math.cos(z * 0.16) * 0.42 * -f.dir, mvz = -f.dir;
        f.node.rotation.y = Math.atan2(mvx, mvz);
        f.gait += dt * (f.pause > 0 ? 0 : 7);
        const sw = f.pause > 0 ? 0 : Math.sin(f.gait) * 0.5;
        if (f.human?.legs) {
          f.human.legs[0].rotation.x += ((sw) - f.human.legs[0].rotation.x) * Math.min(1, dt * 10);
          if (f.human.legs[1]) f.human.legs[1].rotation.x += ((-sw) - f.human.legs[1].rotation.x) * Math.min(1, dt * 10);
        }
        if (f.human?.arms) {
          f.human.arms[0].rotation.x += ((-sw * 0.7) - f.human.arms[0].rotation.x) * Math.min(1, dt * 10);
          if (f.human.arms[1]) f.human.arms[1].rotation.x += ((sw * 0.7) - f.human.arms[1].rotation.x) * Math.min(1, dt * 10);
        }
        if (f.dog?.legs) {
          const dsw = f.pause > 0 ? 0 : Math.sin(f.gait * 1.6) * 0.55;
          const tg = [dsw, -dsw, -dsw, dsw];
          f.dog.legs.forEach((leg, li) => { leg.rotation.x += ((tg[li] || 0) - leg.rotation.x) * Math.min(1, dt * 10); });
        }
        if (f.dog?.tail) f.dog.tail.rotation.y = Math.sin(performance.now() / 260 + f.s) * 0.4;
      }

      // nearby NPCs turn to face the player (keepers, cats, labs, sage, fisher, signs)
      {
        if (!faceTargetsCache) {
          faceTargetsCache = interactables.filter((n) => {
            const d = n.userData.npc;
            return d && (d.name === zone.npc || ["shop", "sage", "fisher", "labpair", "trailhead", "person", "dogfriend"].includes(d.kind));
          });
        }
        for (const n of faceTargetsCache) {
          if (n.visible === false) continue;
          const dx = playerPos.x - n.position.x, dz = playerPos.z - n.position.z;
          if (Math.hypot(dx, dz) < 6.5) turnToward(n, Math.atan2(dx, dz), 4);
        }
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
          arr[i] = playerPos.x + (R() - 0.5) * 220;
          arr[i + 2] = playerPos.z + (R() - 0.5) * 220;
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


