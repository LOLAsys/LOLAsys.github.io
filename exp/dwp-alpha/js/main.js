// Dog Walker Pro 3D (Alpha) — entry point.
import * as THREE from "three";
import { ZONES, createZone } from "./world.js";
import { makeHuman, makeDog, makeNameplate } from "./models.js";
import { Battle, CLASS_STATS, ABILITIES, WALKER_SPECS, HANDLING_MOD } from "./combat.js";
import { QUESTS } from "./quests.js";
import { portraitURL, iconURL } from "./icons.js";
import {
  GEAR_SLOTS_WALKER, GEAR_SLOTS_DOG, BASE_EQUIP, BASE_DOGEQUIP, GEAR_ITEMS,
  WALKER_SLOT_LABEL, DOG_SLOT_LABEL, equippedItem, canAcquire,
  walkerHandlingBonus, walkerTrustBonus, walkerTreatStartBonus, walkerRevivePct,
  walkerRegenBonus, walkerGoldBonus, dogHpBonus, dogArmor, dogSpdBonus,
} from "./gear.js";
import { readShared, writeShared } from "./shared.js";
import * as UI from "./ui.js";

const $ = UI.$;
const canvas = $("scene");
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
} catch {
  const note = document.querySelector(".c-note");
  if (note) note.textContent = "This browser couldn't start WebGL, so the wilds can't load. Try a recent Chrome, Edge, Firefox, or Safari.";
  const btn = $("startBtn");
  if (btn) btn.disabled = true;
  throw new Error("WebGL unavailable");
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 320);
camera.position.set(0, 7, 16);

const hemi = new THREE.HemisphereLight(0xf2efe6, 0x44523f, 1.0);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff3d8, 1.25);
sun.position.set(14, 22, 10);
scene.add(sun);
const fill = new THREE.DirectionalLight(0xc9d8e8, 0.35);
fill.position.set(-12, 10, -8);
scene.add(fill);

// ---------------- state ----------------
const XP_LEVELS = [0, 40, 110, 220, 370, 560, 800, 1100];
const BASE_INV = { cheese: 0, rod: false, tonic: 0, elixir: 0, flower: 0, branch: 0, stone: 0, apple: 0, bluegill: 0, trout: 0, koi: 0, boot: 0, crown: 0, toy: 0, charm: 0 };
const BASE_WORN = { flower: false, branch: false, flint: false };
const state = {
  name: "WALKER",
  spec: "Trainer",
  look: { skin: "#c98a5a", shirt: "#2d6a4f", pants: "#3a3f4a", hair: "#6b4423", hairStyle: 0, hat: false, body: "masc" },
  lvl: 1,
  xp: 0,
  hp: 112,
  maxHp: 112,
  gold: 0,
  treats: 3,
  trust: 0,
  trustGoal: 3,
  zoneWins: 0,
  questIndex: 0,
  questWins: 0,
  questStartWins: 0,
  gatherCount: 0,
  questStartGather: 0,
  caughtCount: 0,
  questStartCaught: 0,
  talkCount: 0,
  questStartTalk: 0,
  questStartBosses: 0,
  bossDown: false,
  bossesDown: {},
  summitDone: false,
  visitedZones: {},
  oonaMet: false,
  labPairJoined: false,
  shopKeeperName: "Cassini",
  fishing: null,
  inv: { ...BASE_INV },
  worn: { ...BASE_WORN },
  equip: { ...BASE_EQUIP },
  dogEquip: { ...BASE_DOGEQUIP },
  bag: [],
  companion: null,
  zoneId: "mossy_starter",
};

let mode = "creator"; // creator | play | battle
let world = null;
let battle = null;
let battleCamYaw = null; // camera swings behind the walker toward the foe in battle
let battleMob = null;
let battleMobHome = null;
let battleMobPrevScale = 1;
let battleDogSpot = null;
let battleFaceYaw = 0; // yaw the pack faces the foe with during staging
let battleFx = [];
let player = null;
let compMesh = null;
let compPlate = null;
let pendingMob = null;
let targetMob = null;
let worldActions = [];
let started = false; // a run is in progress (creator dismissed)

// ---- save (shared with the porch, see shared.js) ----
let lastSaveAt = 0;

function saveGame() {
  if (!started) return;
  const shared = readShared(); // preserve existing shared fields, overwrite ours
  shared.name = state.name;
  shared.spec = state.spec;
  shared.look = { ...state.look };
  shared.rupees = state.gold; // rupees is canonical; gold is the 3D alias
  shared.treats = state.treats;
  shared.lvl = state.lvl;
  shared.xp = state.xp;
  shared.zoneId = state.zoneId;
  shared.questIndex = state.questIndex;
  shared.trust = state.trust;
  shared.trustGoal = state.trustGoal;
  shared.zoneWins = state.zoneWins;
  shared.bossesDown = state.bossesDown && typeof state.bossesDown === "object" ? { ...state.bossesDown } : {};
  shared.summitDone = !!state.summitDone;
  shared.visitedZones = Object.keys(state.visitedZones || {});
  shared.oonaMet = !!state.oonaMet;
  shared.labPairJoined = !!state.labPairJoined;
  shared.shopCat = state.shopKeeperName;
  shared.equip = { ...state.equip };
  shared.dogEquip = { ...state.dogEquip };
  shared.worn = { ...state.worn };
  shared.bag = state.bag ? state.bag.slice() : [];

  // inv: flat map → {cheese, rod, tonic, elixir} + [{id, qty}] finds/gear
  shared.cheese = state.inv ? state.inv.cheese : 0;
  shared.rod = !!state.inv?.rod;
  shared.tonic = typeof state.inv?.tonic === "number" ? state.inv.tonic : 0;
  shared.elixir = typeof state.inv?.elixir === "number" ? state.inv.elixir : 0;
  const inv = [];
  for (const [k, v] of Object.entries(state.inv || {})) {
    if (["cheese", "rod", "tonic", "elixir"].includes(k)) continue;
    if (typeof v === "number" && v > 0) inv.push({ id: k, qty: v });
  }
  shared.inventory = inv;

  // Companion → lead + petHp / petXp / roster / party
  if (state.companion) {
    shared.lead = state.companion.id;
    shared.petHp = shared.petHp || {};
    shared.petHp[state.companion.id] = state.companion.hp;
    shared.petXp = shared.petXp || {};
    shared.petXp[state.companion.id] = shared.petXp[state.companion.id] || 0;
    if (shared.roster && !shared.roster.includes(state.companion.id)) shared.roster.push(state.companion.id);
    if (shared.party && !shared.party.includes(state.companion.id)) shared.party.push(state.companion.id);
  }

  shared.savedAt = Date.now();
  writeShared(shared);
  lastSaveAt = Date.now();
}

function queueSave() {
  if (!started) return;
  if (Date.now() - lastSaveAt < 1500) return;
  saveGame();
}

function readSave() {
  return readShared();
}

function clearSave() {
  try {
    localStorage.removeItem("lolasys_shared");
    localStorage.removeItem("lolasys_wildpack");
  } catch { /* ignore */ }
}

function applySave(d) {
  // d is a shared profile (from readShared / readSave). Map shared → local 3D state.
  state.name = d.name;
  state.spec = d.spec;
  state.look = { ...state.look, ...(d.look || {}) };
  state.gold = typeof d.rupees === "number" ? d.rupees : 0;
  state.treats = typeof d.treats === "number" ? d.treats : 3;
  state.lvl = typeof d.lvl === "number" ? d.lvl : 1;
  state.xp = typeof d.xp === "number" ? d.xp : 0;
  state.zoneId = typeof d.zoneId === "string" ? d.zoneId : "mossy_starter";
  state.questIndex = typeof d.questIndex === "number" ? d.questIndex : 0;
  state.trust = typeof d.trust === "number" ? d.trust : 0;
  state.trustGoal = typeof d.trustGoal === "number" ? d.trustGoal : 3;
  state.zoneWins = typeof d.zoneWins === "number" ? d.zoneWins : 0;
  state.bossesDown = d.bossesDown && typeof d.bossesDown === "object" ? { ...d.bossesDown } : {};
  state.summitDone = !!d.summitDone;
  state.visitedZones = {};
  if (Array.isArray(d.visitedZones)) for (const id of d.visitedZones) state.visitedZones[id] = true;
  state.oonaMet = !!d.oonaMet;
  state.labPairJoined = !!d.labPairJoined;
  state.shopKeeperName = typeof d.shopCat === "string" ? d.shopCat : "Cassini";
  state.equip = { ...BASE_EQUIP, ...(d.equip || {}) };
  state.dogEquip = { ...BASE_DOGEQUIP, ...(d.dogEquip || {}) };
  state.worn = { ...BASE_WORN, ...(d.worn || {}) };
  state.bag = Array.isArray(d.bag) ? d.bag : [];

  // inv: shared.inventory [{id,qty}] → flat map + cheese/rod/tonic/elixir
  state.inv = { ...BASE_INV };
  state.inv.cheese = typeof d.cheese === "number" ? d.cheese : 0;
  state.inv.rod = !!d.rod;
  state.inv.tonic = typeof d.tonic === "number" ? d.tonic : 0;
  state.inv.elixir = typeof d.elixir === "number" ? d.elixir : 0;
  if (Array.isArray(d.inventory)) {
    for (const it of d.inventory) {
      if (["cheese", "rod", "tonic", "elixir"].includes(it.id)) continue;
      state.inv[it.id] = it.qty;
    }
  }

  // Companion from shared lead id (only Lola/Lou modeled in 3D so far)
  state.companion = null;
  if (d.lead) {
    const pal = dogPalette(d.lead);
    const hp = d.petHp && typeof d.petHp[d.lead] === "number" ? d.petHp[d.lead] : pal.hp ?? CLASS_STATS[pal.class].hp;
    state.companion = {
      id: pal.id, name: pal.name, class: pal.class, breed: "",
      hp: hp, maxHp: hp,
      coat: pal.coat, belly: pal.belly, accent: pal.accent, eye: pal.eye, ear: pal.ear, tail: pal.tail, hop: 0,
    };
  }

  if (!WALKER_SPECS[state.spec]) state.spec = "Trainer";
}

function continueGame(d) {
  applySave(d);
  if (compMesh) { scene.remove(compMesh); compMesh = null; compPlate = null; }
  started = true;
  buildPlayer();
  $("creator").hidden = true;
  $("hud").hidden = false;
  mode = "play";
  loadZone(state.zoneId || "mossy_starter");
  refreshHud();
  UI.toast(`Welcome back, ${state.name}.`, 2800);
}

function isFullClear() {
  return Object.keys(state.bossesDown || {}).length >= 2;
}

function panelOpen() {
  return !!document.querySelector(".overlay.panel-ov:not([hidden])");
}

// ---------------- player / companion ----------------
function addContactShadow(group, r) {
  const sh = new THREE.Mesh(
    new THREE.CircleGeometry(r, 14),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false })
  );
  sh.rotation.x = -Math.PI / 2;
  sh.position.y = 0.03;
  group.add(sh);
  return sh;
}

function buildPlayer() {
  if (player) scene.remove(player);
  player = makeHuman(state.look);
  addContactShadow(player, 0.42);
  player.position.set(0, 0, 18);
  player.rotation.y = Math.PI;
  scene.add(player);
}

function dogPalette(id) {
  // Colors from the live site's DEX sprites (js/rpg-core.js): Lola black
  // with white muzzle/chest and brown eyes; Lou golden with tan belly.
  if (id === "LOU" || id === "lou") {
    return { id: "lou", name: "LOU", class: "Guard", coat: "#cd8500", belly: "#deb887", accent: "#b5651d", eye: "#181a1f", ear: "perky", tail: "curl" };
  }
  return { id: "lola", name: "LOLA", class: "Spirit", coat: "#1b1d23", belly: "#fbf6ea", accent: "#111318", eye: "#8b4513", ear: "flop", tail: "up" };
}

function companionPalette() {
  // First dog depends on which starter trail you are walking, not on any
  // allegiance: Mossy trail -> Lola the Spirit, Clover trail -> Lou the Guard.
  if (state.zoneId.startsWith("clover")) return dogPalette("lou");
  return dogPalette("lola");
}

function refreshPlate(sprite, hp, maxHp, showBar = false) {
  if (!sprite?.userData.refreshPlate || !maxHp) return;
  const k = Math.round(hp) + (showBar ? 1000000 : 0);
  if (sprite.userData._hpShown === k) return;
  sprite.userData._hpShown = k;
  sprite.userData.refreshPlate(hp, maxHp, showBar);
}

function buildCompanionModel() {
  if (compMesh) { scene.remove(compMesh); compMesh = null; compPlate = null; }
  if (!state.companion) return;
  const c = state.companion;
  compMesh = makeDog({ coat: c.coat, belly: c.belly, accent: c.accent, eye: c.eye, ear: c.ear, tail: c.tail, scale: 1.05 });
  addContactShadow(compMesh, 0.55);
  const plate = makeNameplate(c.name, "#7ee081", false, { hp: c.hp, maxHp: c.maxHp, numbers: true, bar: false });
  plate.position.y = 1.45;
  compMesh.add(plate);
  compPlate = plate;
  compMesh.position.copy(player.position).add(new THREE.Vector3(1.4, 0, 1.4));
  scene.add(compMesh);
}

// ---------------- zone ----------------
function loadZone(id) {
  if (world) world.dispose();
  const zone = ZONES.find((z) => z.id === id) || ZONES[0];
  state.zoneId = zone.id;
  state.visitedZones[zone.id] = true;
  state.zoneWins = 0;
  state.fishing = null;
  world = createZone(scene, zone);
  if (state.companion && world.stray) world.stray.node.visible = false;
  if (world.setShopkeeper) state.shopKeeperName = world.setShopkeeper(isFullClear() ? "luci" : "cassini");
  if (state.labPairJoined && world.setHunterAsleep) world.setHunterAsleep(false);

  scene.background = new THREE.Color(zone.sky);
  scene.fog = new THREE.Fog(zone.fog, 28, 140);
  hemi.color.set(zone.sky);
  hemi.groundColor.set(zone.ground?.base || "#44523f");
  sun.intensity = zone.weather === "rain" ? 1.05 : 1.25;
  fill.intensity = zone.weather === "snow" ? 0.45 : 0.35;
  hemi.groundColor.set(zone.ground.base);
  hemi.intensity = zone.tier === "raid" ? 1.45 : 1.15;
  sun.intensity = zone.tier === "raid" ? 0.8 : 1.0;

  if (player) {
    player.position.copy(world.spawn);
    player.rotation.y = Math.PI;
  }
  camYaw = 0;
  camPitch = 0.36;
  moveTarget = null;
  pendingMob = null;
  targetMob = null;
  UI.hideTarget();
  buildCompanionModel();

  UI.setZoneHeader(zone.name, zone.sub);
  UI.banner(zone.name, zone.sub);
  UI.renderQuestTracker(zone, state);
}

// ---------------- creator ----------------
function initCreator() {
  // Start from any saved walker (porch or wilds) so the creator shows your
  // actual character: same palettes and hair styles as the porch creator.
  const saved = readSave();
  const hasSave = !!(localStorage.getItem("lolasys_shared") || localStorage.getItem("lolasys_rpg") || localStorage.getItem("lolasys_wildpack"));
  const firstMigration = hasSave && !localStorage.getItem("lolasys_shared");
  if (hasSave && saved.look) state.look = { ...state.look, ...saved.look };
  if (hasSave && WALKER_SPECS[saved.spec]) state.spec = saved.spec;

  const shirtCols = ["#2d6a4f", "#b03a2e", "#2f4fa3", "#e0a100", "#6d597a", "#22252a"];
  const skinCols = ["#f7d7b5", "#eabb90", "#c98a5a", "#9a5f38", "#6f4127"];
  const hairCols = ["#2b2b2b", "#6b4423", "#c98a3d", "#d9d9d9", "#b03a2e", "#3d6db5"];
  const fill = (id, cols, key) => {
    const box = $(id);
    box.innerHTML = cols.map((c, i) => `<button class="sw ${c === state.look[key] || (i === 0 && !cols.includes(state.look[key])) ? "on" : ""}" data-c="${c}" style="--c:${c}" aria-label="${key} ${i + 1}"></button>`).join("");
    box.querySelectorAll(".sw").forEach((b) => {
      b.onclick = () => {
        box.querySelectorAll(".sw").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        state.look[key] = b.dataset.c;
        updateCreatorPreview();
      };
    });
  };
  const fillText = (id, opts, key, initial) => {
    const box = $(id);
    if (!box) return;
    box.innerHTML = opts.map((o) => `<button class="sw sw-text ${String(o.value) === String(initial) ? "on" : ""}" data-v="${o.value}">${o.label}</button>`).join("");
    box.querySelectorAll(".sw").forEach((b) => {
      b.onclick = () => {
        box.querySelectorAll(".sw").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        const raw = b.dataset.v;
        state.look[key] = raw === "true" ? true : raw === "false" ? false : /^\d+$/.test(raw) ? Number(raw) : raw;
        updateCreatorPreview();
      };
    });
  };
  fill("shirtSwatches", shirtCols, "shirt");
  fill("skinSwatches", skinCols, "skin");
  fill("hairSwatches", hairCols, "hair");
  fillText("bodySwatches", [{ value: "masc", label: "M" }, { value: "fem", label: "F" }, { value: "neutral", label: "N" }], "body", state.look.body || "masc");
  fillText("styleSwatches", [{ value: 0, label: "SHORT" }, { value: 1, label: "BUN" }, { value: 2, label: "SPIKY" }, { value: 3, label: "BALD" }], "hairStyle", state.look.hairStyle ?? 0);
  fillText("hatSwatches", [{ value: "false", label: "OFF" }, { value: "true", label: "ON" }], "hat", String(state.look.hat === true));

  document.querySelectorAll(".spec").forEach((b) => {
    b.onclick = () => selectSpec(b.dataset.spec);
  });
  selectSpec(state.spec);

  $("startBtn").onclick = startGame;
  $("nameInput").addEventListener("input", updateCreatorPreview);
  $("nameInput").addEventListener("keydown", (e) => { if (e.key === "Enter") startGame(); });

  // CONTINUE resumes the saved run; starting fresh clears it.
  const contBtn = $("continueBtn");
  if (hasSave && contBtn) {
    contBtn.hidden = false;
    $("continueName").textContent = saved.name || "";
    $("nameInput").value = saved.name || "";
    contBtn.onclick = () => continueGame(saved);
  }
  if (firstMigration) UI.toast("Carried your walker over from the 2D site.", 3000);
  updateCreatorPreview();

  // Easter egg: click the title 5 times for a secret golden ball.
  const title = document.querySelector("#creator h1");
  if (title) {
    title.style.cursor = "pointer";
    title.addEventListener("click", () => {
      _titleClicks++;
      if (_titleClicks >= 5) {
        _titleClicks = 0;
        state.bag.push("ballRubber");
        state.treats += 2;
        UI.toast("You found the GOLDEN BALL. Lou loses her mind.", 3500);
        refreshHud();
      }
    });
  }
}

window.addEventListener("pagehide", saveGame);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") saveGame();
});

// Gentle portrait hint (dismissible). Portrait still works; landscape is roomier.
(() => {
  const hint = document.getElementById("rotateHint");
  const btn = document.getElementById("rotateDismiss");
  if (!hint) return;
  const key = "lolasys_rotate_hint_dismissed";
  const sync = () => {
    const small = window.innerWidth < 900;
    const portrait = window.matchMedia("(orientation: portrait)").matches;
    const dismissed = localStorage.getItem(key) === "1";
    hint.classList.toggle("show", small && portrait && !dismissed);
  };
  btn?.addEventListener("click", () => { localStorage.setItem(key, "1"); sync(); });
  window.addEventListener("resize", sync);
  window.addEventListener("orientationchange", sync);
  sync();
})();

function selectSpec(s) {
  state.spec = s;
  document.querySelectorAll(".spec").forEach((b) => b.classList.toggle("sel", b.dataset.spec === s));
  updateCreatorPreview();
}

function updateCreatorPreview() {
  const el = $("creatorPreview");
  if (!el) return;
  el.style.backgroundImage = `url("${portraitURL("bust", state.look)}")`;
  const nm = ($("nameInput")?.value.trim().toUpperCase() || "YOUR NAME");
  $("creatorPreviewLabel").textContent = `${nm} · ${state.spec.toUpperCase()}`;
}

function startGame() {
  const nm = $("nameInput").value.trim().toUpperCase();
  state.name = nm || "WALKER";
  clearSave(); // a new run replaces any previous one
  started = true;
  state.hp = state.maxHp = WALKER_SPECS[state.spec].hp;
  state.lvl = 1;
  state.xp = 0;
  state.gold = 0;
  state.treats = 3 + (state.spec === "Keeper" ? 2 : 0);
  state.trust = 0;
  state.zoneWins = 0;
  state.questIndex = 0;
  state.questWins = 0;
  state.questStartWins = 0;
  state.gatherCount = 0;
  state.questStartGather = 0;
  state.caughtCount = 0;
  state.questStartCaught = 0;
  state.talkCount = 0;
  state.questStartTalk = 0;
  state.questStartBosses = 0;
  state.bossDown = false;
  state.bossesDown = {};
  state.visitedZones = {};
  state.summitDone = false;
  state.oonaMet = false;
  state.labPairJoined = false;
  state.shopKeeperName = "Cassini";
  state.fishing = null;
  state.inv = { ...BASE_INV };
  state.worn = { ...BASE_WORN };
  state.equip = { ...BASE_EQUIP };
  state.dogEquip = { ...BASE_DOGEQUIP };
  state.bag = [];
  state.treats += walkerTreatStartBonus(state.equip);
  state.companion = null;
  if (compMesh) { scene.remove(compMesh); compMesh = null; }

  buildPlayer();
  $("creator").hidden = true;
  $("hud").hidden = false;
  mode = "play";
  // Trailheads on the porch launch with ?trail=hood or ?trail=coast.
  // Hood route starts on Sandy Foothills; Coast route starts on Clover Park.
  const trailParam = new URLSearchParams(location.search).get("trail");
  const startZone = trailParam === "coast" ? "clover_starter" : "mossy_starter";
  loadZone(startZone);
  refreshHud();
  saveGame();
  UI.toast(`Welcome, ${state.name}. The pack is waiting.`, 3000);
}

// ---------------- HUD ----------------
function refreshHud() {
  queueSave(); // throttled; catches most mutations
  refreshPlate(compPlate, state.companion?.hp, state.companion?.maxHp);
  UI.renderPartyFrames({
    name: state.name,
    hp: state.hp,
    maxHp: state.maxHp,
    spec: state.spec,
    lvl: state.lvl,
    companion: state.companion,
    look: state.look,
  });
  const prev = XP_LEVELS[state.lvl - 1] || 0;
  const next = XP_LEVELS[state.lvl] || prev + 100;
  const pct = Math.max(0, Math.min(100, ((state.xp - prev) / (next - prev)) * 100));
  $("xpFill").style.width = pct + "%";
  $("lvlText").textContent = `LV.${state.lvl}`;
  $("xpText").textContent = `${state.xp} / ${next}`;
  $("goldText").textContent = `${state.gold} RUPEES`;
  $("treatText").textContent = `${state.treats} TREATS`;
  if (world) UI.renderQuestTracker(world.zone, state);
  // Deliberately no renderWorldBar here: refreshHud runs every regen tick,
  // and rebuilding the action-bar DOM that often can eat a click mid-press.
  // The bar is built once in buildWorldBar() and its labels never change.
}

function buildWorldBar() {
  worldActions = [
    { icon: "treat", label: "TREAT", hint: "Heal your dog", run: () => useTreat() },
    { icon: "ball", label: "BALL", hint: "Play fetch", run: () => tossBall() },
    { icon: "recall", label: "RECALL", hint: "Call your dog to you", run: () => recallDog() },
    { icon: "map", label: "MAP", hint: "Travel between zones", run: () => openZones() },
    { icon: "paw", label: "GEAR", hint: "Paper doll & bag", run: () => openGear() },
  ];
  UI.renderWorldBar(worldActions);
}

function useTreat() {
  if (mode !== "play") return;
  if (state.treats <= 0) return UI.toast("No treats left — win fights to find more.");
  if (state.companion) {
    if (state.companion.hp >= state.companion.maxHp) return UI.toast(`${state.companion.name} is already full.`);
    state.treats--;
    state.companion.hp = Math.min(state.companion.maxHp, state.companion.hp + 24);
    UI.toast(`${state.companion.name} +24 HP`);
    refreshHud();
    return;
  }
  // No dog yet: sharing a treat with the stray always builds trust (it costs
  // a treat, unlike the free-but-rolled ball toss).
  if (world?.stray && world.stray.node.visible) {
    state.treats--;
    world.stray.hop = 1.2;
    UI.toast(`You share a treat with the stray.`);
    gainTrust(1);
    return;
  }
  UI.toast("Find the stray dog on a starter trail first.");
}

function tossBall() {
  if (mode !== "play") return;
  if (state.companion) {
    state.companion.hop = 1.2;
    UI.toast(`You toss the ball — ${state.companion.name} bolts after it!`);
    return;
  }
  if (world?.stray && world.stray.node.visible) {
    const now = performance.now();
    if (now - (tossBall._t || 0) < 1600) return;
    tossBall._t = now;
    world.stray.hop = 1.2;
    const p = companionPalette();
    const mod = (HANDLING_MOD[state.spec] ?? 2) + walkerHandlingBonus(state.equip);
    const roll = 1 + Math.floor(Math.random() * 20);
    if (roll + mod >= 10) {
      UI.toast(`${p.name} pounces on the ball! (Handling ${roll}+${mod} vs DC 10)`);
      gainTrust(1 + walkerTrustBonus(state.equip));
    } else {
      UI.toast(`${p.name} watches the ball... wary of you. (Handling ${roll}+${mod} vs DC 10)`);
    }
    return;
  }
  UI.toast("No dog to play with here.");
}

function recallDog() {
  if (mode !== "play" || !state.companion || !compMesh) return UI.toast("No dog to recall.");
  const p = player.position;
  compMesh.position.set(p.x + 1.2, world.heightAt(p.x + 1.2, p.z + 1.2), p.z + 1.2);
  UI.toast(`${state.companion.name} comes running.`);
}

// ---------------- panels ----------------
function zoneGate(z) {
  if (z.tier === "starter") return null;
  if (!state.companion) return "NEED A DOG FIRST";
  if (z.tier === "leveling") return null;
  const pre = z.trail === "mossy" ? "hollow_leveling" : "tide_leveling";
  return state.visitedZones?.[pre] ? null : "WALK THE TRAIL FIRST";
}

function openZones() {
  if (mode !== "play") return;
  const list = ZONES.map((z) => {
    const cur = z.id === state.zoneId;
    const locked = zoneGate(z);
    return `<button class="zone-row ${cur ? "cur" : ""} ${locked ? "locked" : ""}" data-zone="${z.id}" ${locked ? "disabled" : ""}>
      <span class="z-tier">${z.tier.toUpperCase()}</span>
      <span class="z-name">${z.name}</span>
      ${cur ? '<span class="z-cur">YOU ARE HERE</span>' : locked ? `<span class="z-cur">${locked}</span>` : ""}
    </button>`;
  }).join("");
  $("zonesList").innerHTML = list;
  $("zonesList").querySelectorAll(".zone-row").forEach((btn) => {
    btn.onclick = () => {
      UI.closePanel("zonesPanel");
      if (btn.dataset.zone !== state.zoneId) loadZone(btn.dataset.zone);
      refreshHud();
    };
  });
  UI.openPanel("zonesPanel");
}

// ---------- overworld systems: shop, shrine, fishing, gathering ----------
// Ported from the live site (Wandering Paw prices/sell values), adapted to
// the fork's gold/treats economy. Cassini/Luci are CAT shopkeepers (not
// party, not dogs); Kari/Oona/Hunter are yellow-lab NPC dogs.
const SHOP_ITEMS = [
  { id: "treat", name: "Treat", price: 10, desc: "+1 treat (heal your dog, in or out of battle)", can: () => true, grant: () => state.treats++ },
  { id: "cheese", name: "Cheese (bait)", price: 20, desc: "Fishing bait, 1 per cast", can: () => true, grant: () => state.inv.cheese++ },
  { id: "rod", name: "Fishing Rod", price: 30, desc: "Unlock fishing at the creek & tide ponds", can: () => !state.inv.rod, grant: () => (state.inv.rod = true) },
  { id: "tonic", name: "Healing Tonic", price: 15, desc: "Heal your dog +40 (use from GEAR)", can: () => true, grant: () => state.inv.tonic++ },
  { id: "elixir", name: "Elixir", price: 40, desc: "Fully heal your dog (use from GEAR)", can: () => true, grant: () => state.inv.elixir++ },
];
const SELL_VALUES = { bluegill: 8, trout: 20, koi: 75, boot: 1, flower: 3, branch: 2, stone: 2, apple: 5 };

function sellTotal() {
  return Object.entries(SELL_VALUES).reduce((s, [k, v]) => s + (state.inv[k] || 0) * v, 0);
}

function openShop(keeper = state.shopKeeperName) {
  if (mode !== "play") return;
  state.shopKeeperName = keeper;
  renderShop();
  UI.openPanel("shopPanel");
}

function renderShop() {
  $("shopTitle").textContent = `THE WANDERING PAW — ${state.shopKeeperName.toUpperCase()}`;
  const rows = SHOP_ITEMS.map((it, i) => {
    const owned = !it.can();
    const afford = state.gold >= it.price;
    return `<div class="pack-row shop-row"><div class="pr-name">${it.name}<span>${it.price}R</span></div><div class="pr-note">${it.desc}</div><button type="button" class="buy-btn" data-buy="${i}" ${owned || !afford ? "disabled" : ""}>${owned ? "OWNED" : "BUY"}</button></div>`;
  }).join("");
  const gearRows = `<div class="pack-sec">GEAR — equip from the GEAR button</div>` + Object.entries(GEAR_ITEMS)
    .filter(([, it]) => it.price > 0)
    .map(([id, it]) => {
      const owned = Object.values(state.equip).includes(id) || Object.values(state.dogEquip).includes(id) || state.bag.includes(id);
      const locked = it.locked && !(it.req ? it.req(state) : false);
      const label = owned ? "OWNED" : locked ? "TRUST 3" : "BUY";
      return `<div class="pack-row shop-row"><div class="pr-name">${it.name}<span>${it.price}R</span></div><div class="pr-note">${it.desc}</div><button type="button" class="buy-btn" data-gear="${id}" ${owned || locked || state.gold < it.price ? "disabled" : ""}>${label}</button></div>`;
    }).join("");
  const total = sellTotal();
  const sellRow = total > 0
    ? `<div class="pack-row shop-row"><div class="pr-name">Sell finds<span>+${total}R</span></div><div class="pr-note">Bluegill 8 · Trout 20 · Golden Koi 75 · Boot 1 · Flower 3 · Branch 2 · Stone 2 · Apple 5</div><button type="button" class="buy-btn" data-sell="1">SELL ALL</button></div>`
    : "";
  $("shopBody").innerHTML =
    `<div class="shop-gold">You have <b>${state.gold} Rupees</b> · Treats ${state.treats} · Cheese ${state.inv.cheese} · Tonics ${state.inv.tonic} · Elixirs ${state.inv.elixir}</div>` + rows + gearRows + sellRow;
  $("shopBody").querySelectorAll("[data-buy]").forEach((b) => (b.onclick = () => buyItem(+b.dataset.buy)));
  $("shopBody").querySelectorAll("[data-gear]").forEach((b) => (b.onclick = () => buyGear(b.dataset.gear)));
  $("shopBody").querySelector("[data-sell]")?.addEventListener("click", sellAllFinds);
}

function buyItem(i) {
  const it = SHOP_ITEMS[i];
  if (!it || !it.can() || state.gold < it.price) return;
  state.gold -= it.price;
  it.grant();
  UI.toast(`${it.name} bought.`);
  renderShop();
  refreshHud();
}

function buyGear(id) {
  const it = GEAR_ITEMS[id];
  if (!it || !canAcquire(it, state)) return;
  state.gold -= it.price;
  state.bag.push(id);
  UI.toast(`${it.name} bought — equip it from GEAR.`);
  renderShop();
  refreshHud();
}

function sellAllFinds() {
  const total = sellTotal();
  if (!total) return;
  for (const k of Object.keys(SELL_VALUES)) state.inv[k] = 0;
  state.gold += total;
  UI.toast(`Sold finds (+${total}R).`);
  renderShop();
  refreshHud();
}

// Oona & Hunter join as a pair the way dogs actually do it: Oona (awake,
// friendly) licks your face hello; Hunter (asleep) resurrects instantly at
// the smell of a treat. They become camp followers, not battle party.
function labPairInteract(name) {
  if (state.labPairJoined) {
    UI.toast(
      name === "OONA"
        ? "Oona licks your face hello."
        : "Hunter sniffs your pockets for snacks, then settles in to watch you work.",
      3000
    );
    return;
  }
  if (!state.companion) {
    // Before your first dog, the pair just lives by the shop — friendly,
    // but not yours to take yet.
    UI.toast(
      name === "OONA"
        ? "Oona licks your face hello, then trots back to Hunter by the shop."
        : "Zzz... Hunter is asleep by the shop. He sniffs the air, just in case.",
      3200
    );
    return;
  }
  if (name === "OONA") {
    state.oonaMet = true;
    UI.toast("Oona bounds over and licks your face. Hunter is asleep by the path and has not noticed you exist.", 3400);
    return;
  }
  if (state.treats <= 0) {
    state.oonaMet = true;
    UI.toast("Zzz... Hunter is asleep. Oona licks your face hello. He'd wake up for a treat.", 3400);
    return;
  }
  state.treats--;
  state.labPairJoined = true;
  world?.setHunterAsleep?.(false);
  UI.banner("OONA & HUNTER JOIN THE CAMP", "A WHOLE PACK");
  UI.toast("Oona licks your face. Hunter wakes instantly at the smell of the treat.", 3400);
  refreshHud();
}

function healAtShrine() {
  state.hp = state.maxHp;
  if (state.companion) state.companion.hp = state.companion.maxHp;
  if (world?.resetNodes) world.resetNodes();
  UI.toast("Cold spring water. The pack is patched up and the grove regrows.", 3000);
  refreshHud();
}

// Summit register at Timberline: sign after the Winterkeeper for the reward.
function signSummit() {
  if (state.summitDone) {
    UI.toast("Your names are already in the book, under the wind-blown ones.", 3000);
    return;
  }
  if (!state.bossesDown?.ember_raid) {
    UI.toast("The register waits until you've met the Winterkeeper above.", 3200);
    return;
  }
  state.summitDone = true;
  state.gold += 50;
  state.treats += 3;
  UI.banner("SUMMIT REGISTER", "NAMES IN THE BOOK");
  UI.toast("You sign the book. +50 Rupees, +3 treats, and the whole peak to yourselves.", 3800);
  refreshHud();
  saveGame();
}

// Nehalem fish trader: pays half again over Paw prices for your catch.
const FISHER_TIPS = [
  "Nehalem runs silver this time of year. Rod, cheese, patience — in that order.",
  "The Paw pays Paw prices. I pay fisher prices. Bring me what you catch.",
  "Hook gold out there and bring it straight to me. Don't let Cassini see it first.",
];
let _fisherTip = 0;
function fisherInteract() {
  const fish = ["bluegill", "trout", "koi"].filter((k) => state.inv[k] > 0);
  if (!fish.length) {
    UI.toast(`Marlowe: "${FISHER_TIPS[_fisherTip++ % FISHER_TIPS.length]}"`, 3600);
    return;
  }
  let total = 0;
  for (const k of fish) {
    total += Math.round((SELL_VALUES[k] || 0) * 1.5) * state.inv[k];
    state.inv[k] = 0;
  }
  state.gold += total;
  UI.toast(`Marlowe buys your catch (+${total}R). Best prices on the bay.`, 3600);
  refreshHud();
}

// Newport easter egg: a homesick I-90 shield from Massachusetts.
const I90_LINES = [
  "A weathered I-90 shield, bolted to a Newport fence post. Three thousand miles from home, and it still points east.",
  "Someone from Massachusetts drove this sign clear across the country. Or missed it terribly.",
  "I-90. Out here it mostly means: you are very far from where you started.",
];
let _i90Idx = 0;
function i90Interact() {
  UI.toast(I90_LINES[_i90Idx++ % I90_LINES.length], 4200);
}

function gatherNode(g) {
  if (!g?.node?.visible) return;
  state.inv[g.kind] = (state.inv[g.kind] || 0) + 1;
  state.gatherCount++;
  g.node.visible = false;
  UI.toast(`Gathered ${g.kind} ×1. (Sell at the Paw; the spring regrows nodes.)`);
  checkQuest();
  refreshHud();
}

function tapFish(spot) {
  if (mode !== "play" || !spot) return;
  if (state.fishing) {
    if (state.fishing.spot === spot && state.fishing.phase === "bite") resolveReel();
    else if (state.fishing.spot === spot) {
      state.inv.cheese++;
      state.fishing = null;
      UI.toast("Reeled in early. Your cheese is saved.");
    }
    return;
  }
  if (!state.inv.rod) return UI.toast("You need a fishing rod. Cassini sells them at the stall.");
  if (state.inv.cheese <= 0) return UI.toast("You need bait. Cheese works.");
  state.inv.cheese--;
  state.fishing = { spot, phase: "wait", biteAt: performance.now() + 1400 + Math.random() * 1800, biteStart: 0 };
  UI.toast("Cast out. Wait for it...", 1600);
}

function updateFishing() {
  const f = state.fishing;
  if (!f) return;
  const now = performance.now();
  if (f.phase === "wait" && now >= f.biteAt) {
    f.phase = "bite";
    f.biteStart = now;
    UI.toast("! Now — click the golden-ringed spot!", 1400);
  } else if (f.phase === "bite" && now - f.biteStart > 900) {
    state.fishing = null;
    UI.toast("It got away...", 1800);
  }
}

function resolveReel() {
  state.fishing = null;
  const roll = Math.random();
  if (roll < 0.15) { state.inv.boot++; UI.toast("You caught an old boot. (Sell at the Paw: 1R)"); }
  else if (roll < 0.55) { state.inv.bluegill++; state.caughtCount++; UI.toast("Bluegill caught! (Sell at the Paw: 8R)"); }
  else if (roll < 0.9) { state.inv.trout++; state.caughtCount++; UI.toast("Trout caught! (Sell at the Paw: 20R)"); }
  else { state.inv.koi++; state.caughtCount++; state.xp += 5; checkLevelUp(); UI.toast("Golden Koi! (Sell at the Paw: 75R, +5 XP)"); }
  checkQuest();
  refreshHud();
}

function useConsumable(kind) {
  if (!state.companion) return UI.toast("No dog to heal yet.");
  if (state.inv[kind] <= 0) return;
  if (state.companion.hp >= state.companion.maxHp) return UI.toast(`${state.companion.name} is already full.`);
  state.inv[kind]--;
  state.companion.hp = kind === "elixir" ? state.companion.maxHp : Math.min(state.companion.maxHp, state.companion.hp + 40);
  UI.toast(`${state.companion.name} ${kind === "elixir" ? "fully healed" : "+40 HP"}.`);
  openGear();
  refreshHud();
}

// Gear crafting (live-site recipes): 3 flowers, 2 branches, 2 stones.
// Effects here: crown = armor 1, flint = crits on 16+, branch toy = Lou +2 ATK.
function craftGear(id) {
  const recipes = {
    crown: ["flower", 3, "Flower Crown"],
    toy: ["branch", 2, "Branch Toy"],
    charm: ["stone", 2, "Flint Charm"],
  };
  const [mat, n, name] = recipes[id];
  if (!mat || state.inv[mat] < n) return;
  state.inv[mat] -= n;
  state.inv[id]++;
  UI.toast(`Crafted: ${name}!`);
  openGear();
  refreshHud();
}

function toggleWear(slot) {
  state.worn[slot] = !state.worn[slot];
  openGear();
}

function checkLevelUp() {
  let leveled = false;
  while (state.lvl < XP_LEVELS.length - 1 && state.xp >= XP_LEVELS[state.lvl]) {
    state.lvl++;
    state.maxHp += 12;
    state.hp = state.maxHp;
    leveled = true;
  }
  if (leveled) {
    UI.banner(`LEVEL ${state.lvl}`, "The pack grows stronger");
    UI.toast(`Level ${state.lvl}. Fully healed.`, 2800);
  }
}

function openJournal() {
  if (mode !== "play") return;
  $("journalBody").innerHTML = QUESTS.map((q, i) => {
    const done = i < state.questIndex;
    const cur = i === state.questIndex;
    const status = done ? "COMPLETE" : cur ? "IN PROGRESS" : "NOT YET";
    return `<div class="pack-row journal-q ${done ? "done" : cur ? "cur" : "locked"}">
      <div class="pr-name">${q.title}<span>${status}</span></div>
      <div class="pr-stats">${q.giver}</div>
      <div class="pr-note">${q.text || ""}</div>
      ${cur ? `<div class="pr-stats">${UI.questProgressText(q, state)}</div>` : ""}
    </div>`;
  }).join("") || `<div class="pack-row empty">No quests yet.</div>`;
  UI.openPanel("journalPanel");
}

function gearIconUrl(itemId) {
  const it = GEAR_ITEMS[itemId];
  return it ? iconURL(it.icon) : "";
}

function equipItem(itemId) {
  const it = GEAR_ITEMS[itemId];
  if (!it) return;
  if (!canAcquire(it, state)) return;
  const who = it.who;
  if (who === "walker") {
    const old = state.equip[it.slot];
    if (old && old !== itemId) state.bag.push(old);
    state.equip[it.slot] = itemId;
  } else if (who === "dog") {
    if (!state.companion) return UI.toast("No dog to equip yet.");
    const old = state.dogEquip[it.slot];
    if (old && old !== itemId) state.bag.push(old);
    state.dogEquip[it.slot] = itemId;
  }
  // Move the equipped copy out of the bag (one physical item).
  const bi = state.bag.indexOf(itemId);
  if (bi >= 0) state.bag.splice(bi, 1);
  refreshHud();
  openGear();
}

function unequipItem(who, slot) {
  const equip = who === "walker" ? state.equip : state.dogEquip;
  const id = equip[slot];
  if (!id) return;
  equip[slot] = null;
  state.bag.push(id);
  refreshHud();
  openGear();
}

function openGear() {
  if (mode !== "play") return;
  const c = state.companion;
  const spec = WALKER_SPECS[state.spec];
  const handling = (HANDLING_MOD[state.spec] ?? 2) + walkerHandlingBonus(state.equip);
  const revivePct = Math.round(walkerRevivePct(state.equip) * 100);
  const regen = 2 + walkerRegenBonus(state.equip);
  const goldB = Math.round(walkerGoldBonus(state.equip) * 100);

  const walkerSlots = GEAR_SLOTS_WALKER.map((s) => {
    const id = state.equip[s];
    const it = id ? GEAR_ITEMS[id] : null;
    const filled = !!id;
    return `
      <div class="gear-slot">
        <div class="gear-slot-top">${WALKER_SLOT_LABEL[s]}</div>
        <div class="gear-slot-art">${it ? `<img src="${gearIconUrl(id)}" class="gear-item">` : `<div class="gear-empty">—</div>`}</div>
        ${filled ? `<button type="button" class="unequip" data-w="walker" data-s="${s}" title="Unequip ${it.name}">✕</button>` : `<button type="button" class="equip-btn" data-w="walker" data-s="${s}" ${canAcquire(it, state) ? "" : "disabled"} title="${it ? it.desc : "Empty slot"}" style="display:none">EQUIP</button>`}
      </div>`;
  }).join("");

  const dogSlots = c ? GEAR_SLOTS_DOG.map((s) => {
    const id = state.dogEquip[s];
    const it = id ? GEAR_ITEMS[id] : null;
    const filled = !!id;
    let locked = "";
    if (it && it.locked && !(it.req ? it.req(state) : false)) locked = ' <span class="gear-lock">LOCKED</span>';
    return `
      <div class="gear-slot">
        <div class="gear-slot-top">${DOG_SLOT_LABEL[s]}${locked}</div>
        <div class="gear-slot-art">${it ? `<img src="${gearIconUrl(id)}" class="gear-item">` : `<div class="gear-empty">—</div>`}</div>
        ${filled ? `<button type="button" class="unequip" data-w="dog" data-s="${s}" title="Unequip ${it.name}">✕</button>` : `<button type="button" class="equip-btn" data-w="dog" data-s="${s}" ${canAcquire(it, state) ? "" : "disabled"} title="${it ? it.desc : "Empty slot"}" style="display:none">EQUIP</button>`}
      </div>`;
  }).join("") : `<div class="pack-row empty">No dog yet. Dog gear slots unlock when your first dog joins.</div>`;

  // Bag: anything that isn't equipped.
  const bagParts = state.bag.map((id, i) => {
    const it = GEAR_ITEMS[id];
    const qty = state.bag.filter((x) => x === id).length;
    return `
      <div class="bag-cell">
        <div class="bag-art">${it ? `<img src="${gearIconUrl(id)}" class="gear-item">` : `<div class="gear-empty">?</div>`}</div>
        <div class="bag-name">${it ? it.name : id}<span>${qty > 1 ? "×" + qty : ""}</span></div>
        <button type="button" class="bag-eq" data-i="${i}" ${it && it.who === "dog" && !state.companion ? "disabled" : ""}>EQUIP</button>
      </div>`;
  }).join("");

  const invParts = [];
  if (state.inv.cheese) invParts.push(`Cheese ×${state.inv.cheese}`);
  if (state.inv.rod) invParts.push("Fishing Rod");
  if (state.inv.tonic) invParts.push(`Tonic ×${state.inv.tonic}`);
  if (state.inv.elixir) invParts.push(`Elixir ×${state.inv.elixir}`);
  for (const k of ["flower", "branch", "stone", "apple", "bluegill", "trout", "koi", "boot"]) {
    if (state.inv[k]) invParts.push(`${k} ×${state.inv[k]}`);
  }
  if (state.inv.crown) invParts.push(`Flower Crown ×${state.inv.crown}${state.worn.flower ? " (worn)" : ""}`);
  if (state.inv.charm) invParts.push(`Flint Charm ×${state.inv.charm}${state.worn.flint ? " (worn)" : ""}`);
  if (state.inv.toy) invParts.push(`Branch Toy ×${state.inv.toy}${state.worn.branch ? " (worn)" : ""}`);
  const invLine = invParts.join(" · ");

  $("gearBody").innerHTML = `
    <div class="gear-head">
      <div class="gear-side">
        <div class="gear-pane"><div class="gear-pane-title">YOU — ${state.name.toUpperCase()}</div>
          <div class="gear-doll">${walkerSlots}</div>
          <div class="gear-stats"><div class="gear-line">Handling +${handling} · regen +${regen}/4s</div>
            <div class="gear-line">Revive at ${revivePct}% HP · gold +${goldB}%</div></div>
        </div>
        ${c ? `<div class="gear-pane"><div class="gear-pane-title">${c.name.toUpperCase()} — ${c.class.toUpperCase()}</div>
          <div class="gear-doll">${dogSlots}</div>
          <div class="gear-stats"><div class="gear-line">HP ${Math.round(c.hp)}/${c.maxHp} · ATK ${CLASS_STATS[c.class].atk} · SPD ${CLASS_STATS[c.class].spd}</div>
            <div class="gear-line">${ABILITIES[c.class] ? ABILITIES[c.class].name + " — " + ABILITIES[c.class].desc : ""}</div></div>
        </div>` : ""}
      </div>
      <div class="gear-bag">
        <div class="gear-pane-title">BAG</div>
        <div class="gear-bag-grid">${bagParts || `<div class="gear-empty">Your bag is empty.</div>`}</div>
        ${invLine ? `<div class="gear-note">Consumables: ${invLine}</div>` : ""}
        ${state.inv.tonic > 0 ? '<button type="button" class="gear-btn" id="useTonic">USE TONIC (+40)</button>' : ""}
        ${state.inv.elixir > 0 ? '<button type="button" class="gear-btn" id="useElixir">USE ELIXIR (FULL)</button>' : ""}
        ${state.inv.flower >= 3 ? '<button type="button" class="gear-btn" id="craftCrown">WEAVE FLOWER CROWN (3 FLOWERS)</button>' : ""}
        ${state.inv.branch >= 2 ? '<button type="button" class="gear-btn" id="craftToy">CRAFT BRANCH TOY (2 BRANCHES)</button>' : ""}
        ${state.inv.stone >= 2 ? '<button type="button" class="gear-btn" id="craftCharm">CRAFT FLINT CHARM (2 STONES)</button>' : ""}
        ${state.inv.crown > 0 ? `<button type="button" class="gear-btn" id="wearFlower">${state.worn.flower ? "REMOVE" : "WEAR"} FLOWER CROWN</button>` : ""}
        ${state.inv.charm > 0 ? `<button type="button" class="gear-btn" id="wearFlint">${state.worn.flint ? "REMOVE" : "WEAR"} FLINT CHARM</button>` : ""}
        ${state.inv.toy > 0 ? (c && c.id === "lou" ? `<button type="button" class="gear-btn" id="wearBranch">${state.worn.branch ? "REMOVE" : "WEAR"} BRANCH TOY</button>` : `<span class="gear-note">Branch Toy: Lou only.</span>`) : ""}
        <div class="gear-foot">Walkers carry leashes, balls, pouches, beds, bowls, packs. Dogs wear collars, sweaters, booties (trust-earned), and charms. No weapons — you don't fight, your dogs do.</div>
      </div>
    </div>`;

  // Wire equip from bag.
  $("gearBody").querySelectorAll(".bag-eq").forEach((b) => {
    b.onclick = () => equipItem(state.bag[+b.dataset.i]);
  });
  // Wire unequip.
  $("gearBody").querySelectorAll(".unequip").forEach((b) => {
    b.onclick = () => unequipItem(b.dataset.w, b.dataset.s);
  });
  $("useTonic")?.addEventListener("click", () => useConsumable("tonic"));
  $("useElixir")?.addEventListener("click", () => useConsumable("elixir"));
  $("craftCrown")?.addEventListener("click", () => craftGear("crown"));
  $("craftToy")?.addEventListener("click", () => craftGear("toy"));
  $("craftCharm")?.addEventListener("click", () => craftGear("charm"));
  $("wearFlower")?.addEventListener("click", () => toggleWear("flower"));
  $("wearFlint")?.addEventListener("click", () => toggleWear("flint"));
  $("wearBranch")?.addEventListener("click", () => toggleWear("branch"));
  UI.openPanel("gearPanel");
}

// ---------------- battle ----------------
// 3D staging FX: lunges, knockback+flash, heal hops on the actual models,
// plus damage numbers projected over the target in the scene.
function meshForCombatant(c) {
  if (!c) return null;
  if (c.id === "foe") return battleMob?.node || null;
  if (state.companion && c.id === state.companion.id) return compMesh;
  return null;
}

function resetFx(f) {
  f.mesh.position.copy(f.base);
  f.mats?.forEach(({ m, hex }) => m.emissive.setHex(hex));
}

function spawnFloat3d(mesh, amount, crit) {
  const layer = $("floatLayer");
  if (!layer || !mesh) return;
  const v = mesh.position.clone();
  v.y += 1.7;
  v.project(camera);
  if (v.z > 1) return;
  const el = document.createElement("span");
  el.className = "float3d" + (crit ? " crit" : "");
  el.textContent = "-" + amount;
  el.style.left = ((v.x * 0.5 + 0.5) * window.innerWidth).toFixed(0) + "px";
  el.style.top = ((-v.y * 0.5 + 0.5) * window.innerHeight).toFixed(0) + "px";
  layer.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

function battleActionFx(actor, target, kind, amount, crit) {
  const mesh = meshForCombatant(actor);
  if (!mesh) return;
  battleFx = battleFx.filter((f) => {
    if (f.mesh === mesh) { resetFx(f); return false; }
    return true;
  });
  const targetMesh = target ? meshForCombatant(target) : null;
  const base = mesh.position.clone();
  const dir = new THREE.Vector3();
  let amp = 0, yAmp = 0, dur = 0.4, mats = null;
  if (kind === "lunge" || kind === "special") {
    if (!targetMesh) return;
    dir.subVectors(targetMesh.position, base);
    dir.y = 0;
    const len = dir.length() || 1;
    dir.multiplyScalar(1 / len);
    amp = kind === "special" ? 1.7 : 1.05;
    dur = 0.42;
  } else if (kind === "hit") {
    if (!targetMesh) return;
    dir.subVectors(base, targetMesh.position);
    dir.y = 0;
    const len = dir.length() || 1;
    dir.multiplyScalar(1 / len);
    amp = 0.3;
    dur = 0.3;
    mats = [];
    mesh.traverse((o) => {
      if (o.isMesh && o.material?.emissive) {
        mats.push({ m: o.material, hex: o.material.emissive.getHex() });
        o.material.emissive.setHex(0x7a2410);
      }
    });
    spawnFloat3d(mesh, amount, crit);
  } else if (kind === "heal") {
    yAmp = 0.32;
    dur = 0.45;
  } else {
    yAmp = 0.18;
    dur = 0.35;
  }
  battleFx.push({ mesh, base, dir, amp, yAmp, t: 0, dur, mats });
}

function updateBattleFx(dt) {
  for (let i = battleFx.length - 1; i >= 0; i--) {
    const f = battleFx[i];
    f.t += dt;
    const p = Math.min(1, f.t / f.dur);
    const s = Math.sin(p * Math.PI);
    f.mesh.position.copy(f.base).addScaledVector(f.dir, s * f.amp);
    f.mesh.position.y = f.base.y + s * f.yAmp;
    if (p >= 1) {
      resetFx(f);
      battleFx.splice(i, 1);
    }
  }
}

function resetBattleFx() {
  battleFx.forEach(resetFx);
  battleFx = [];
}

function startBattle(mob) {
  if (mode !== "play" || panelOpen()) return;
  if (!state.companion) return; // trainer doesn't fight; battles need a dog
  mode = "battle";
  moveTarget = null;
  pendingMob = null;
  state.fishing = null;
  $("hud").hidden = true;
  $("toast").hidden = true;
  $("toast").classList.remove("in");
  if (world) world.frozen = true;
  battleMob = mob;
  // Pan the camera in behind the pack, facing the foe. The frame loop eases
  // yaw/distance toward these; models turn to face each other below.
  const bdx = mob.node.position.x - player.position.x;
  const bdz = mob.node.position.z - player.position.z;
  // Diagonal battle angle (~40° off the facing axis): pack in one foreground
  // corner, foe in the other — reads as a staged scene, not over-the-shoulder.
  battleCamYaw = Math.atan2(-bdx, -bdz) + 0.7;
  const blen = Math.hypot(bdx, bdz) || 1;
  const dir = new THREE.Vector3(bdx / blen, 0, bdz / blen);
  const perp = new THREE.Vector3(-dir.z, 0, dir.x);
  battleFaceYaw = Math.atan2(dir.x, dir.z);
  mob.node.rotation.y = Math.atan2(-bdx, -bdz);
  // Pull the foe into formation in front of the pack (under the flash), so
  // framing never depends on where the encounter triggered. Restored after.
  battleMobHome = mob.node.position.clone();
  const foeSpot = player.position.clone().addScaledVector(dir, 4.4);
  mob.node.position.set(foeSpot.x, world.heightAt(foeSpot.x, foeSpot.z), foeSpot.z);
  battleMobPrevScale = mob.node.scale.x || 1;
  const foeScale = mob.boss ? 1.35 : ({ rat: 1.9, squirrel: 1.7, turtle: 1.8, goose: 1.4, dog: 1.3 })[mob.kind] || 1.4;
  mob.node.scale.setScalar(battleMobPrevScale * foeScale);
  battleDogSpot = player.position.clone().addScaledVector(perp, 1.45).addScaledVector(dir, 0.7);

  // Dogs are the only combatants — the walker issues orders/treats/flee.
  const dogMaxHp = state.companion.maxHp + dogHpBonus(state.dogEquip);
  const party = [{
    id: state.companion.id,
    name: state.companion.name,
    class: state.companion.class,
    hp: Math.min(state.companion.hp, dogMaxHp),
    maxHp: dogMaxHp,
    atkBonus: state.worn.branch && state.companion.id === "lou" ? 2 : 0,
    critBonus: state.worn.flint ? 2 : 0,
    armor: Math.max(state.worn.flower ? 1 : 0, dogArmor(state.dogEquip)),
    spdBonus: dogSpdBonus(state.dogEquip),
  }];

  battle = new Battle({
    party,
    enemy: {
      name: mob.name,
      kind: mob.kind,
      hp: mob.hp,
      maxHp: mob.maxHp,
      atk: mob.atk,
      spd: mob.spd,
      xp: mob.xp,
      gold: mob.gold,
      boss: mob.boss,
    },
    onEnd: (result, snap) => endBattle(result, snap, mob),
    treats: state.treats,
    trainerSpec: state.spec,
    trainerName: state.name,
    trainerHandlingBonus: walkerHandlingBonus(state.equip),
    fx: (a, t, k, amt, crit) => battleActionFx(a, t, k, amt, crit),
  });
  battle.begin();
}

function endBattle(result, snap, mob) {
  mode = "play";
  battle = null;
  battleCamYaw = null;
  camPitch = 0.36;
  if (battleMob && battleMobHome) {
    battleMob.node.position.copy(battleMobHome);
    battleMob.node.scale.setScalar(battleMobPrevScale);
  }
  battleMob = null;
  battleMobHome = null;
  battleDogSpot = null;
  resetBattleFx();
  $("hud").hidden = false;
  if (world) world.frozen = false;
  if (typeof snap.treats === "number") state.treats = snap.treats;

  // The walker is not a combatant: only the dog's battle HP carries back.
  if (state.companion) {
    const c = snap.allies.find((a) => a.id === state.companion.id);
    if (c) state.companion.hp = Math.max(1, Math.min(state.companion.maxHp, Math.round(c.hp)));
  }

  if (result === "win") {
    mob.dead = true;
    if (mob.node.parent) mob.node.parent.remove(mob.node);
    state.xp += snap.reward.xp;
    state.gold += Math.round(snap.reward.gold * (1 + walkerGoldBonus(state.equip)));
    state.zoneWins++;
    state.questWins++;
    if (mob.boss) {
      state.bossDown = true;
      state.bossesDown[state.zoneId] = true;
      if (isFullClear()) UI.toast("Full clear! Luci takes over the Wandering Paw.", 3400);
    }
    // Baseline treat finds, plus the Trainer's guaranteed extra (see spec).
    if (Math.random() < 0.35) state.treats++;
    if (state.spec === "Trainer") state.treats++;

    if (!state.companion && state.trust >= state.trustGoal) recruitCompanion();

    checkLevelUp();
  } else if (result === "lose") {
    if (state.companion) state.companion.hp = Math.max(1, Math.round(state.companion.maxHp * walkerRevivePct(state.equip)));
    player.position.copy(world.spawn);
    UI.toast("You wake up back at the trailhead. No harm done.", 3000);
  } else if (result === "flee") {
    mob.cooldown = 12;
    const dx = player.position.x - mob.node.position.x;
    const dz = player.position.z - mob.node.position.z;
    const len = Math.hypot(dx, dz) || 1;
    player.position.x += (dx / len) * 3;
    player.position.z += (dz / len) * 3;
  }
  checkQuest();
  refreshHud();
  if (targetMob) {
    if (targetMob.dead) { targetMob = null; UI.hideTarget(); }
    else UI.renderTarget(targetMob);
  }
}

// Quest chain (js/quests.js). Returns true if a quest completed and advanced.
function checkQuest() {
  const q = QUESTS[state.questIndex];
  if (!q) return false;
  const bossCount = Object.keys(state.bossesDown || {}).length;
  const done =
    q.objective === "trust" ? state.trust >= state.trustGoal :
    q.objective === "wins" ? state.questWins - (state.questStartWins || 0) >= q.goal :
    q.objective === "gather" ? state.gatherCount - (state.questStartGather || 0) >= q.goal :
    q.objective === "fish" ? state.caughtCount - (state.questStartCaught || 0) >= q.goal :
    q.objective === "talk" ? state.talkCount - (state.questStartTalk || 0) >= q.goal :
    q.objective === "boss" ? bossCount - (state.questStartBosses || 0) >= 1 :
    false;
  if (!done) return false;
  state.questIndex++;
  state.questStartWins = state.questWins;
  state.questStartGather = state.gatherCount;
  state.questStartCaught = state.caughtCount;
  state.questStartTalk = state.talkCount;
  state.questStartBosses = bossCount;
  UI.toast(`Quest complete: ${q.title}`, 3200);
  refreshHud();
  return true;
}

function gainTrust(n = 1) {
  if (state.companion) return;
  state.trust = Math.min(state.trustGoal, state.trust + n);
  if (state.trust >= state.trustGoal) recruitCompanion();
  if (!checkQuest()) refreshHud();
}

function recruitCompanion() {
  const p = companionPalette();
  state.companion = {
    id: p.id, name: p.name, class: p.class, breed: "",
    hp: CLASS_STATS[p.class].hp, maxHp: CLASS_STATS[p.class].hp,
    coat: p.coat, belly: p.belly, accent: p.accent, eye: p.eye, ear: p.ear, tail: p.tail, hop: 0,
  };
  buildCompanionModel();
  if (world?.stray) world.stray.node.visible = false;
  UI.banner(`${p.name} JOINS THE PACK`, p.class);
  UI.toast(`${p.name} trusts you — ${p.class} added to your pack. Paw east sells gear, spring west heals.`, 4200);
  state.trust = state.trustGoal;
  refreshHud();
}

function konamiFire() {
  UI.banner("KONAMI CODE", "SECRET TREAT FOUND");
  for (const id of ["charmToy", "charmFish", "charmFlower"]) state.bag.push(id);
  state.gold += 100;
  UI.toast("Secret charms + 100 gold. Don't tell the strays.", 4000);
  refreshHud();
}

// ---------------- input ----------------
const keys = new Set();
let moveTarget = null;
let camYaw = 0, camPitch = 0.36, camDist = 9;
let dragging = false, dragMoved = 0, lastX = 0, lastY = 0;
let downX = 0, downY = 0, pressType = "mouse", pressSteered = false;
let orbiting = false, pressButton = 0, wasPinching = false, pinchDist = 0;
const activePointers = new Map();
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const coarsePointer = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;

window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});

window.addEventListener("keydown", (e) => {
  if (mode === "creator") {
    if (e.key === "Enter") startGame();
    return;
  }
  if (mode === "battle") {
    if (/^[1-5]$/.test(e.key)) UI.battleKey(e.key);
    return;
  }
  if (e.key === "Escape") {
    UI.closePanel("zonesPanel");
    UI.closePanel("gearPanel");
    UI.closePanel("journalPanel");
    UI.closePanel("shopPanel");
    return;
  }
  if (e.key === "j" || e.key === "J") {
    if (panelOpen()) UI.closePanel("journalPanel");
    else openJournal();
    return;
  }
  if (panelOpen()) return;
  if (/^[1-5]$/.test(e.key)) {
    const act = worldActions[+e.key - 1];
    if (act) act.run?.();
    return;
  }
  if (["w", "a", "s", "d", "W", "A", "S", "D", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
    keys.add(e.key);
    moveTarget = null;
    pendingMob = null;
    e.preventDefault();
  }
});

window.addEventListener("keyup", (e) => keys.delete(e.key));
window.addEventListener("blur", () => keys.clear());

// Konami code easter egg — works on any screen.
window.addEventListener("keydown", (e) => {
  if (_konamiUsed) return;
  if (e.key === konami[konamiIdx]) {
    konamiIdx++;
    if (konamiIdx === konami.length) { konamiFire(); _konamiUsed = true; }
  } else {
    konamiIdx = (e.key === konami[0]) ? 1 : 0;
  }
});

canvas.addEventListener("contextmenu", (e) => e.preventDefault());

canvas.addEventListener("pointerdown", (e) => {
  if (mode !== "play") return;
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  dragging = true;
  orbiting = false;
  dragMoved = 0;
  lastX = e.clientX;
  lastY = e.clientY;
  downX = e.clientX;
  downY = e.clientY;
  pressType = e.pointerType || "mouse";
  pressButton = e.button || 0;
  pressSteered = false;
  try { canvas.setPointerCapture?.(e.pointerId); } catch { /* synthetic/idle pointers have no capture */ }
  if (activePointers.size === 2) {
    const pts = [...activePointers.values()];
    pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    wasPinching = true;
    moveTarget = null;
    pendingMob = null;
    pressSteered = false;
    return;
  }
  // Right/middle-drag orbits. Left-click acts on press; touch acts on release.
  if (e.button === 2 || e.button === 1) {
    orbiting = true;
    return;
  }
  if (pressType === "mouse" && e.button === 0) {
    tapAt(e.clientX, e.clientY);
    pressSteered = true;
  }
});

canvas.addEventListener("pointermove", (e) => {
  if (activePointers.has(e.pointerId)) activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (activePointers.size === 2) {
    wasPinching = true;
    const pts = [...activePointers.values()];
    const nd = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    if (pinchDist) camDist = Math.max(3, Math.min(18, camDist - (nd - pinchDist) * 0.03));
    pinchDist = nd;
    return;
  }
  if (!dragging || mode !== "play") return;
  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  lastX = e.clientX;
  lastY = e.clientY;
  // Displacement from the press point, not accumulated jitter: a click with
  // a slightly unsteady hand is still a click.
  dragMoved = Math.hypot(e.clientX - downX, e.clientY - downY);
  if (dragMoved > 10 && pressSteered) {
    moveTarget = null;
    pendingMob = null;
    pressSteered = false;
  }
  if ((orbiting || pressType !== "mouse") && dragMoved > 4) {
    camYaw -= dx * 0.005;
    camPitch = Math.max(0.02, Math.min(1.25, camPitch + dy * 0.004));
  }
});

canvas.addEventListener("pointercancel", (e) => {
  activePointers.delete(e.pointerId);
  if (activePointers.size < 2) pinchDist = 0;
  dragging = false;
  orbiting = false;
});

canvas.addEventListener("pointerup", (e) => {
  activePointers.delete(e.pointerId);
  if (activePointers.size < 2) pinchDist = 0;
  if (!dragging) return;
  dragging = false;
  const wasOrbit = orbiting;
  orbiting = false;
  if (mode !== "play") return;
  if (wasPinching) { wasPinching = false; return; }
  if (wasOrbit || pressButton === 2 || pressButton === 1) return;
  if (dragMoved > 10) return; // it was a camera drag, not a tap
  if (pressType !== "mouse") tapAt(e.clientX, e.clientY);
});

canvas.addEventListener("wheel", (e) => {
  if (mode !== "play") return;
  camDist = Math.max(3, Math.min(18, camDist + Math.sign(e.deltaY) * 1.0));
  e.preventDefault();
}, { passive: false });

function tapAt(cx, cy) {
  const rect = canvas.getBoundingClientRect();
  ndc.x = ((cx - rect.left) / rect.width) * 2 - 1;
  ndc.y = -((cy - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(ndc, camera);
  // Only terrain, mobs and the NPC are clickable. Raycasting the whole zone
  // (every foliage blob + instanced grass) made clicks visibly laggy.
  const targets = [world.terrain, ...world.mobs.map((m) => m.node), ...(world.interactables || []), ...(world.stray ? [world.stray.node] : []), ...(world.fishSpots || []).map((s) => s.node), ...(world.nodes || []).map((n) => n.node)].filter(Boolean);
  const hits = raycaster.intersectObjects(targets, true);
  for (const h of hits) {
    if (h.object.isSprite || h.object.isPoints || !h.object.isMesh) continue;
    const mob = h.object.userData.mob;
    if (mob) {
      if (mob.dead) return;
      pendingMob = mob;
      targetMob = mob;
      UI.renderTarget(mob);
      moveTarget = new THREE.Vector3(mob.node.position.x, 0, mob.node.position.z);
      return;
    }
    if (h.object.userData.stray && !state.companion) {
      tossBall();
      return;
    }
    const fish = h.object.userData.fish;
    if (fish) {
      const spot = (world.fishSpots || [])[fish.id];
      if (spot) tapFish(spot);
      return;
    }
    const gathered = h.object.userData.gather;
    if (gathered) {
      gatherNode(gathered);
      return;
    }
    const npc = h.object.userData.npc;
    if (npc) {
      state.talkCount++;
      checkQuest();
      if (npc.kind === "labpair") labPairInteract(npc.name);
      else if (npc.kind === "heal") healAtShrine();
      else if (npc.kind === "summit") signSummit();
      else if (npc.kind === "fisher") fisherInteract();
      else if (npc.kind === "i90") i90Interact();
      else if (npc.kind === "shop") openShop(npc.keeper);
      else {
        const line = Array.isArray(npc.line) ? npc.line[(Math.random() * npc.line.length) | 0] : npc.line;
        UI.toast(`${npc.name}: "${line || "Keep your dog close and your treats closer."}"`, 3600);
      }
      return;
    }
    if (h.point) {
      moveTarget = new THREE.Vector3(h.point.x, 0, h.point.z);
      pendingMob = null;
      targetMob = null;
      UI.hideTarget();
      return;
    }
  }
}

// ---------------- loop ----------------
const clock = new THREE.Clock();
let playerYaw = Math.PI;
let regen = 0;
let walkPhase = 0, compWalkPhase = 0;
let _lastHint = null;

// Easter egg: Konami code state.
const konami = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
let konamiIdx = 0;
let _konamiUsed = false;

// Easter egg: click the title 5 times for a secret golden ball.
let _titleClicks = 0;

function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, clock.getDelta());
  const t = performance.now() / 1000;

  if (mode === "creator") {
    camYaw += dt * 0.12;
    const cx = Math.sin(camYaw) * 12;
    const cz = Math.cos(camYaw) * 12;
    camera.position.set(cx, 6.5, cz);
    camera.lookAt(0, 2.2, 0);
    renderer.render(scene, camera);
    return;
  }

  if (!world || !player) return;

  if (mode === "play") {
    // Panels pause the world: no walking, wandering, regen or encounters
    // behind the MAP / PACK overlays.
    if (!panelOpen()) {
      updatePlayer(dt);
      updateCompanion(dt, t);
      updateLabPair(dt);
      world.update(dt, player.position);

      // Out-of-combat regen: deliberately slow (+2 per 4s) so treats still
      // mean something; it used to erase a fight's damage in under a minute.
      regen += dt;
      if (regen > 4) {
        regen = 0;
        const tick = 2 + walkerRegenBonus(state.equip);
        if (state.hp < state.maxHp) state.hp = Math.min(state.maxHp, state.hp + tick);
        if (state.companion && state.companion.hp < state.companion.maxHp) {
          state.companion.hp = Math.min(state.companion.maxHp, state.companion.hp + tick);
        }
        refreshHud();
      }

      checkEncounter();
      updateFishing();
    }
  } else if (mode === "battle") {
    world.update(dt, player.position);
    if (battleCamYaw !== null) {
      // Battle pan: swing to a low diagonal behind the pack, under the flash.
      // Low pitch keeps the horizon in frame — it reads as a scene, not a map.
      camYaw = dampAngle(camYaw, battleCamYaw, 5, dt);
      camPitch += (0.32 - camPitch) * Math.min(1, dt * 4);
      camDist += (9.4 - camDist) * Math.min(1, dt * 5);
    }
    // Formation: pack turns to face the foe, dog steps in beside the walker.
    player.rotation.y = dampAngle(player.rotation.y, battleFaceYaw, 8, dt);
    playerYaw = player.rotation.y;
    // Battle idle: limbs settle to neutral, walker breathes, dog wags + bounces.
    {
      const pp = player.userData.parts;
      if (pp) {
        const ek = Math.min(1, dt * 6);
        pp.legs?.forEach((l) => { l.rotation.x += (0 - l.rotation.x) * ek; });
        pp.arms?.forEach((a2) => { a2.rotation.x += (0 - a2.rotation.x) * ek; });
        if (pp.torso) pp.torso.scale.y = 1 + Math.sin(t * 1.6) * 0.02;
      }
      player.rotation.x += (0 - player.rotation.x) * Math.min(1, dt * 6);
      const cp2 = compMesh?.userData?.parts;
      if (cp2) {
        cp2.legs?.forEach((l) => { l.rotation.x += (0 - l.rotation.x) * Math.min(1, dt * 6); });
        if (cp2.tail) cp2.tail.rotation.y = Math.sin(t * 5) * 0.4;
      }
    }
    if (compMesh && battleDogSpot) {
      const k = Math.min(1, dt * 4);
      compMesh.position.x += (battleDogSpot.x - compMesh.position.x) * k;
      compMesh.position.z += (battleDogSpot.z - compMesh.position.z) * k;
      compMesh.position.y = world.heightAt(compMesh.position.x, compMesh.position.z) + Math.abs(Math.sin(t * 2.2)) * 0.015;
      compMesh.rotation.y = dampAngle(compMesh.rotation.y, battleFaceYaw, 8, dt);
    }
    updateBattleFx(dt);
    const battleDog = battle?.allies.find((a) => a.id === state.companion?.id);
    refreshPlate(compPlate, battleDog ? battleDog.hp : state.companion?.hp, battleDog ? battleDog.maxHp : state.companion?.maxHp, true);
    if (battle) refreshPlate(battleMob?.plate, battle.enemy.hp, battle.enemy.maxHp, true);
  }

  // camera
  const targetY = player.position.y + 1.2;
  const cp = Math.cos(camPitch);
  let camX = player.position.x + Math.sin(camYaw) * camDist * cp;
  let camZ = player.position.z + Math.cos(camYaw) * camDist * cp;
  let camY = targetY + Math.sin(camPitch) * camDist + 1.2;
  const groundY = world.heightAt(camX, camZ);
  if (camY < groundY + 0.8) camY = groundY + 0.8;
  const desiredCamX = camX, desiredCamY = camY, desiredCamZ = camZ;
  const camK = 1 - Math.exp(-dt * 7);
  camera.position.x += (desiredCamX - camera.position.x) * camK;
  camera.position.y += (desiredCamY - camera.position.y) * camK;
  camera.position.z += (desiredCamZ - camera.position.z) * camK;
  camera.lookAt(player.position.x, targetY, player.position.z);

  // minimap + counters
  UI.drawMinimap(world, player.position, playerYaw, state.companion && compMesh ? { pos: compMesh.position } : null);
  const TIPS = [
    coarsePointer
      ? "tap to move · drag to look · pinch zoom · tap a mob to fight"
      : "WASD / click to move · right-drag to look · wheel zoom · click a mob to fight",
    "the spring west of spawn heals you + your dog and regrows the grove",
    "the Paw east of spawn buys finds and sells gear — equip it from GEAR",
    "win rupees in battles · sell fish at the Paw (Marlowe on Nehalem Bay pays more)",
    "Oona & Hunter nap by the Paw — wake Hunter with a treat to grow your camp",
    "MAP opens trails as your pack grows: a dog first, then each route in order",
  ];
  const hint = mode === "play"
    ? !state.companion
      ? "toss the BALL or share a TREAT with the stray (gold !) to earn trust"
      : TIPS[Math.floor(t / 6) % TIPS.length]
    : "Battle in progress";
  if (hint !== _lastHint) { $("hintLine").textContent = hint; _lastHint = hint; }

  renderer.render(scene, camera);
}

function updatePlayer(dt) {
  let dx = 0, dz = 0;
  const f = camYaw;
  const forward = new THREE.Vector3(-Math.sin(f), 0, -Math.cos(f));
  const right = new THREE.Vector3(Math.cos(f), 0, -Math.sin(f));

  if (keys.has("w") || keys.has("W") || keys.has("ArrowUp")) dz -= 1;
  if (keys.has("s") || keys.has("S") || keys.has("ArrowDown")) dz += 1;
  if (keys.has("a") || keys.has("A") || keys.has("ArrowLeft")) dx -= 1;
  if (keys.has("d") || keys.has("D") || keys.has("ArrowRight")) dx += 1;

  let moving = false;
  if (dx || dz) {
    const dir = forward.clone().multiplyScalar(-dz).add(right.clone().multiplyScalar(dx));
    if (dir.lengthSq() > 0) {
      dir.normalize();
      moveBy(dir, dt);
      moving = true;
    }
  } else if (moveTarget) {
    const to = new THREE.Vector3(moveTarget.x - player.position.x, 0, moveTarget.z - player.position.z);
    const dist = to.length();
    if (dist < 0.35) {
      moveTarget = null;
    } else {
      to.normalize();
      moveBy(steerAround(to), dt);
      moving = true;
    }
  }

  const p = player.position;
  const r = Math.hypot(p.x, p.z);
  if (r > 76) {
    p.x *= 76 / r;
    p.z *= 76 / r;
  }
  p.y = world.heightAt(p.x, p.z);
  if (moving) {
    walkPhase += dt * 11;
    p.y += Math.abs(Math.sin(walkPhase)) * 0.028;
  }
  // Walk cycle: legs swing opposite each other, arms counter-swing.
  // Targets ease to 0 when idle so stops don't snap mid-stride.
  const parts = player.userData.parts;
  if (parts) {
    const swing = moving ? Math.sin(walkPhase) * 0.55 : 0;
    const k = Math.min(1, dt * 12);
    parts.legs[0].rotation.x += (swing - parts.legs[0].rotation.x) * k;
    parts.legs[1].rotation.x += (-swing - parts.legs[1].rotation.x) * k;
    parts.arms[0].rotation.x += (-swing * 0.7 - parts.arms[0].rotation.x) * k;
    parts.arms[1].rotation.x += (swing * 0.7 - parts.arms[1].rotation.x) * k;
    // Idle breathing settles the torso; walking keeps it steady.
    if (parts.torso) parts.torso.scale.y = moving ? 1 : 1 + Math.sin(performance.now() / 900) * 0.02;
  }
  player.rotation.z += ((moving ? Math.sin(walkPhase) * 0.025 : 0) - player.rotation.z) * Math.min(1, dt * 8);
  // Slight forward lean while moving, upright when still.
  player.rotation.x += ((moving ? 0.07 : 0) - player.rotation.x) * Math.min(1, dt * 6);
}

function moveBy(dir, dt) {
  const speed = 6.2;
  player.position.x += dir.x * speed * dt;
  player.position.z += dir.z * speed * dt;
  resolveCollisions(player.position);
  const targetRot = Math.atan2(dir.x, dir.z);
  let diff = targetRot - player.rotation.y;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  player.rotation.y += diff * Math.min(1, dt * 10);
  playerYaw = player.rotation.y;
}

function dampAngle(a, b, lambda, dt) {
  let diff = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return a + diff * (1 - Math.exp(-lambda * dt));
}

// Click-to-move steering: if the straight line to the destination is
// blocked, bend around the obstacle (toward the destination side) instead
// of grinding into it. Keyboard movement is deliberately not steered.
function steerAround(dir) {
  if (!world || !moveTarget) return dir;
  const px = player.position.x + dir.x * 1.5;
  const pz = player.position.z + dir.z * 1.5;
  for (const o of world.obstacles) {
    if (Math.hypot(px - o.x, pz - o.z) < o.r + 0.55) {
      const toTarget = new THREE.Vector3(moveTarget.x - player.position.x, 0, moveTarget.z - player.position.z);
      const perp = new THREE.Vector3(-dir.z, 0, dir.x);
      if (perp.dot(toTarget) < 0) perp.multiplyScalar(-1);
      return dir.clone().multiplyScalar(0.35).add(perp.multiplyScalar(0.9)).normalize();
    }
  }
  return dir;
}

// Keep the walker out of tree trunks and boulders.
function resolveCollisions(pos) {
  if (!world) return;
  for (const o of world.obstacles) {
    const dx = pos.x - o.x;
    const dz = pos.z - o.z;
    const min = o.r + 0.35;
    const d2 = dx * dx + dz * dz;
    if (d2 < min * min && d2 > 1e-6) {
      const d = Math.sqrt(d2);
      const push = (min - d) / d;
      pos.x += dx * push;
      pos.z += dz * push;
    }
  }
}

function updateLabPair(dt) {
  if (!state.labPairJoined || !world?.labNpcs) return;
  const f = camYaw;
  const spots = [
    { node: world.labNpcs.oona, side: -2.6, back: 2.4 },
    { node: world.labNpcs.hunter, side: 3.0, back: 2.8 },
  ];
  for (const s of spots) {
    if (!s.node) continue;
    const behind = new THREE.Vector3(Math.cos(f) * s.back, 0, -Math.sin(f) * s.back);
    const sideVec = new THREE.Vector3(-Math.sin(f) * s.side, 0, -Math.cos(f) * s.side);
    const target = player.position.clone().add(behind).add(sideVec);
    const cur = s.node.position;
    const dist = cur.distanceTo(target);
    const parts = s.node.children[0]?.userData?.parts;
    let movingLab = false;
    if (dist > 16) cur.copy(target);
    else if (dist > 0.7) {
      const dir = target.clone().sub(cur).setY(0).normalize();
      cur.addScaledVector(dir, Math.min(dist, 7 * dt));
      s.node.rotation.y = dampAngle(s.node.rotation.y, Math.atan2(dir.x, dir.z), 8, dt);
      movingLab = true;
      s.node.userData._gait = (s.node.userData._gait || 0) + dt * 12;
    }
    // Labs trot like the companion dog instead of sliding.
    if (parts?.legs) {
      const sw = movingLab ? Math.sin(s.node.userData._gait || 0) * 0.55 : 0;
      const targets = [sw, -sw, -sw, sw];
      parts.legs.forEach((leg, i) => { leg.rotation.x += ((targets[i] || 0) - leg.rotation.x) * Math.min(1, dt * 10); });
    }
    if (parts?.tail) parts.tail.rotation.y = Math.sin(performance.now() / 220) * 0.45;
    cur.y = world.heightAt(cur.x, cur.z) + (movingLab ? Math.abs(Math.sin(s.node.userData._gait || 0)) * 0.03 : 0);
  }
}

function updateCompanion(dt, t) {
  if (!state.companion || !compMesh) return;
  const p = player.position;
  const f = camYaw;
  const behind = new THREE.Vector3(Math.cos(f) * 1.4, 0, -Math.sin(f) * 1.4);
  const side = new THREE.Vector3(-Math.sin(f) * 1.1, 0, -Math.cos(f) * 1.1);
  const target = p.clone().add(behind).add(side);

  const cur = compMesh.position;
  const dist = cur.distanceTo(target);
  if (dist > 16) {
    cur.copy(target);
  } else if (dist > 0.6) {
    const dir = target.clone().sub(cur).setY(0).normalize();
    cur.addScaledVector(dir, Math.min(dist, 6.4 * dt));
    const targetRot = Math.atan2(dir.x, dir.z);
    let diff = targetRot - compMesh.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    compMesh.rotation.y += diff * Math.min(1, dt * 8);
  }
  resolveCollisions(cur); // dogs shouldn't ghost through trees either
  // Grounded when idle — bob only while actually following.
  cur.y = world.heightAt(cur.x, cur.z) + (dist > 0.6 ? Math.abs(Math.sin(t * 6 + 1)) * 0.012 : 0);
  // Trot: diagonal leg pairs (FL+BR, FR+BL) swing together; tail wags always.
  const cparts = compMesh.userData.parts;
  if (cparts) {
    const following = dist > 0.6;
    if (following) {
      compWalkPhase += dt * 13;
      cur.y += Math.abs(Math.sin(compWalkPhase)) * 0.04;
    }
    const s = following ? Math.sin(compWalkPhase) * 0.6 : 0;
    const k = Math.min(1, dt * 12);
    const targets = [s, -s, -s, s];
    cparts.legs.forEach((leg, i) => {
      leg.rotation.x += (targets[i] - leg.rotation.x) * k;
    });
    if (cparts.tail) cparts.tail.rotation.y = Math.sin(t * 7) * 0.4;
  }

  if (state.companion.hop > 0) {
    state.companion.hop -= dt;
    cur.y += Math.abs(Math.sin(state.companion.hop * 12)) * 0.35;
    compMesh.rotation.y += dt * 18;
  }
}

function checkEncounter() {
  if (panelOpen()) return;
  if (!state.companion) return; // trainer can't fight alone; earn a dog first
  if (pendingMob) {
    if (pendingMob.dead) { pendingMob = null; return; }
    const d = Math.hypot(player.position.x - pendingMob.node.position.x, player.position.z - pendingMob.node.position.z);
    if (d < 2.6) { startBattle(pendingMob); return; }
  }
  for (const m of world.mobs) {
    if (m.dead || m.cooldown > 0) continue;
    const d = Math.hypot(player.position.x - m.node.position.x, player.position.z - m.node.position.z);
    if (d < 2.2) { startBattle(m); return; }
  }
}

// ---------------- dev hook (prototype only) ----------------
if (new URLSearchParams(location.search).has("debug")) {
  window.__dwp = {
    state,
    loadZone,
    startBattle,
    recruitCompanion,
    refreshHud,
    get world() { return world; },
    get player() { return player; },
    get mode() { return mode; },
    get camYaw() { return camYaw; },
    get camPitch() { return camPitch; },
    get camDist() { return camDist; },
    get camera() { return camera; },
    teleport(x, z) {
      player.position.set(x, world.heightAt(x, z), z);
    },
    boss() {
      return world.mobs.find((m) => m.boss && !m.dead) || null;
    },
    target(mob) {
      targetMob = mob || world.mobs[0];
      UI.renderTarget(targetMob);
      return targetMob.name;
    },
    shop: (k) => openShop(k),
    cast: () => { const s = world.fishSpots[0]; if (s) tapFish(s); return !!s; },
    reel: () => { const s = world.fishSpots[0]; if (s) tapFish(s); },
    gather: () => { const n = world.nodes.find((x) => x.node.visible); if (n) gatherNode({ kind: n.kind, node: n.node }); return !!n; },
    heal: () => healAtShrine(),
    lab: (name) => labPairInteract(name),
  };
}

// ---------------- boot ----------------
initCreator();
buildWorldBar();
buildPlayer();
player.visible = false;
world = createZone(scene, ZONES[0]);
scene.background = new THREE.Color(ZONES[0].sky);
scene.fog = new THREE.Fog(ZONES[0].fog, 28, 140);
extraPanels();
frame();

// close buttons + backdrop clicks for panels
function extraPanels() {
  document.querySelectorAll("[data-close]").forEach((b) => {
    b.onclick = () => {
      const ov = b.closest(".overlay");
      if (ov) { ov.hidden = true; }
    };
  });
  document.querySelectorAll(".overlay").forEach((ov) => {
    ov.addEventListener("pointerdown", (e) => {
      if (e.target === ov && ov.id !== "creator" && ov.id !== "battle") ov.hidden = true;
    });
  });
  // MAP / PACK live on the action bar (slots 4-5, keys 4-5). There used to
  // be a duplicate pair of panel buttons bottom-right doing the same thing.
  $("questTracker").onclick = openJournal;
  $("questTracker").title = "Open quest journal (J)";
}
