// Shared save for the porch (index.html) and the 3D wilds (wild-pack).
// One key: lolasys_shared (v2). Migrates lolasys_rpg and lolasys_wildpack.
// Shared: name/look/spec, rupees, treats, inventory, party/lead, gear, balls.
// Porch-only: floor, activeTrio, badges. Wilds-only: zone, quests, trust, equip.

export const SHARED_KEY = "lolasys_shared";
export const SHARED_VERSION = 2;

const BASE_EQUIP = {
  leash: "leashSimple",
  ball: "ballTennis",
  pouch: "pouchCloth",
  bed: "bedStraw",
  bowl: "bowlClay",
  pack: "packCanvas",
};
const BASE_DOGEQUIP = {
  collar: "collarCloth",
  sweater: null,
  booties: null,
  charm: null,
};

export const SHARED_DEFAULTS = {
  // ---- player identity (shared) ----
  name: "WALKER",
  look: { skin: "#c98a5a", shirt: "#2d6a4f", pants: "#3a3f4a", hair: "#6b4423", hairStyle: 0, hat: false, body: "masc" },
  spec: "Trainer",

  // ---- currency & economy (shared; rupees is canonical) ----
  rupees: 15,
  treats: 5,
  cheese: 0,
  rod: false,
  tonic: 0,
  elixir: 0,

  // ---- inventory / bag (shared) ----
  inventory: [], // 2D style: [{id, qty}] finds + gear
  bag: [],       // 3D style: flat item ids

  // ---- dog roster (shared; one lead dog fights) ----
  party: ["LOLA"],
  lead: "LOLA",
  activeTrio: ["LOLA"],
  roster: ["LOLA"],
  petHp: { LOLA: 90 },
  petXp: {},
  petLevel: {},

  // ---- gear (shared; harmonized across both games) ----
  gear: {},        // 2D: { dogId: "flower_crown" }
  equip: { ...BASE_EQUIP },
  dogEquip: { ...BASE_DOGEQUIP },
  worn: { flower: false, flint: false, branch: false },

  // ---- Lou's Ball (shared) ----
  balls: 0,
  ballFound: false,

  // ---- progression (shared) ----
  lvl: 1,
  xp: 0,
  floor: 1,
  maxFloor: 1,
  badges: [],
  shopCat: "CASSINI",

  // ---- 3D-only mode state ----
  zoneId: "mossy_starter",
  questIndex: 0, // legacy linear index (migration source only)
  questsDone: {}, // per-quest completion by id
  questProgress: {}, // per-quest objective counters by id
  trust: 0,
  trustGoal: 3,
  zoneWins: 0,
  bossesDown: {},
  summitDone: false,
  visitedZones: [],
  winsByZone: {}, // persistent battle wins per zone — drives teleport clear-gates
  startZoneId: "", // starter trail chosen at run start ("" = unset)
  recruitedZoneId: "", // starter zone where the first dog was recruited
  oonaMet: false,
  labPairJoined: false,
  gatheredNodes: {}, // zoneId -> [node ids harvested]
};

function clone(o) { return JSON.parse(JSON.stringify(o)); }

function mergeDefaults(defaults, data) {
  const out = clone(defaults);
  for (const k of Object.keys(data)) {
    if (k in out && out[k] !== null && typeof out[k] === "object" && !Array.isArray(out[k]) && data[k] !== null && typeof data[k] === "object") {
      out[k] = mergeDefaults(out[k], data[k]);
    } else if (k in out) {
      out[k] = data[k];
    }
  }
  return out;
}

// Try to read an old save key, return null if missing/invalid.
function readOld(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const d = JSON.parse(raw);
    return d && typeof d === "object" ? d : null;
  } catch { return null; }
}

// Migrate the live 2D save (lolasys_rpg) into the shared shape.
function migrateFrom2D(d) {
  const s = clone(SHARED_DEFAULTS);
  if (!d) return s;

  // Identity
  if (d.player && typeof d.player === "object") {
    s.name = d.player.name || s.name;
    s.spec = typeof d.player.spec === "string" ? d.player.spec : (["Trainer", "Runner", "Keeper"][d.player.spec] || s.spec);
    const bodyMap = ["masc", "fem", "neutral"];
    s.look.body = bodyMap[d.player.body ?? 2] || "masc";
    s.look.skin = ["#f7d7b5", "#eabb90", "#c98a5a", "#9a5f38", "#6f4127"][d.player.skin ?? 2] || s.look.skin;
    s.look.hair = ["#2b2b2b", "#6b4423", "#c98a3d", "#d9d9d9", "#b03a2e", "#3d6db5"][d.player.hair ?? 1] || s.look.hair;
    s.look.shirt = ["#2d6a4f", "#b03a2e", "#2f4fa3", "#e0a100", "#6d597a", "#22252a"][d.player.outfit ?? 0] || s.look.shirt;
    s.look.hairStyle = typeof d.player.style === "number" ? d.player.style : 0;
    s.look.hat = d.player.hat === true;
  }

  // Economy
  s.rupees = typeof d.rupees === "number" ? d.rupees : s.rupees;
  s.treats = typeof d.treats === "number" ? d.treats : s.treats;
  s.cheese = typeof d.cheese === "number" ? d.cheese : s.cheese;
  s.rod = !!d.rod;
  s.tonic = typeof d.tonic === "number" ? d.tonic : s.tonic;
  s.elixir = typeof d.elixir === "number" ? d.elixir : s.elixir;

  // Inventory (2D: [{id, qty}])
  if (Array.isArray(d.inventory)) {
    s.inventory = d.inventory.map((i) => ({ id: i.id, qty: i.qty || 1 }));
  }

  // Roster / dogs
  if (Array.isArray(d.party)) s.party = d.party.slice();
  if (typeof d.lead === "string") s.lead = d.lead;
  if (Array.isArray(d.activeTrio)) s.activeTrio = d.activeTrio.slice();
  if (d.petHp && typeof d.petHp === "object") s.petHp = { ...d.petHp };
  if (d.petXp && typeof d.petXp === "object") s.petXp = { ...d.petXp };
  if (d.gear && typeof d.gear === "object") s.gear = { ...d.gear };
  if (Array.isArray(d.roster)) s.roster = d.roster.slice();
  else if (Array.isArray(d.party)) s.roster = d.party.slice();

  // Lou's Ball
  s.balls = typeof d.balls === "number" ? d.balls : s.balls;
  s.ballFound = !!d.ballFound;

  // Progression
  s.lvl = typeof d.lvl === "number" ? d.lvl : s.lvl;
  s.xp = typeof d.xp === "number" ? d.xp : s.xp;
  s.floor = typeof d.floor === "number" ? d.floor : s.floor;
  s.maxFloor = typeof d.maxFloor === "number" ? d.maxFloor : s.maxFloor;
  if (Array.isArray(d.badges)) s.badges = d.badges.slice();
  if (typeof d.shopCat === "string") s.shopCat = d.shopCat;

  // Worn gear
  if (d.worn && typeof d.worn === "object") {
    s.worn = { ...s.worn, ...d.worn };
  }

  return s;
}

// Migrate the 3D alpha save (lolasys_wildpack) into the shared shape.
function migrateFrom3D(d) {
  const s = clone(SHARED_DEFAULTS);
  if (!d) return s;

  s.name = typeof d.name === "string" ? d.name : s.name;
  s.spec = typeof d.spec === "string" ? d.spec : s.spec;
  if (d.look && typeof d.look === "object") s.look = { ...s.look, ...d.look };

  s.rupees = typeof d.gold === "number" ? d.gold : (typeof d.rupees === "number" ? d.rupees : s.rupees);
  s.treats = typeof d.treats === "number" ? d.treats : s.treats;
  s.cheese = typeof d.inv?.cheese === "number" ? d.inv.cheese : s.cheese;
  s.rod = !!d.inv?.rod;
  s.tonic = typeof d.inv?.tonic === "number" ? d.inv.tonic : s.tonic;
  s.elixir = typeof d.inv?.elixir === "number" ? d.inv.elixir : s.elixir;

  // 3D inv -> shared inventory (flat qty map)
  if (d.inv && typeof d.inv === "object") {
    const inv = [];
    for (const [k, v] of Object.entries(d.inv)) {
      if (typeof v === "number" && v > 0) inv.push({ id: k, qty: v });
    }
    s.inventory = inv;
  }
  if (Array.isArray(d.bag)) s.bag = d.bag.slice();

  // Companion -> lead + roster
  if (d.companion && typeof d.companion === "object") {
    s.lead = d.companion.id || s.lead;
    if (d.companion.id && !s.roster.includes(d.companion.id)) s.roster.push(d.companion.id);
    s.petHp[d.companion.id] = d.companion.hp;
    s.petXp[d.companion.id] = 0;
  }
  if (Array.isArray(d.party)) s.party = d.party.slice();

  s.lvl = typeof d.lvl === "number" ? d.lvl : s.lvl;
  s.xp = typeof d.xp === "number" ? d.xp : s.xp;
  s.trust = typeof d.trust === "number" ? d.trust : s.trust;
  s.trustGoal = typeof d.trustGoal === "number" ? d.trustGoal : s.trustGoal;
  s.zoneId = typeof d.zoneId === "string" ? d.zoneId : s.zoneId;
  s.questIndex = typeof d.questIndex === "number" ? d.questIndex : s.questIndex;
  s.zoneWins = typeof d.zoneWins === "number" ? d.zoneWins : s.zoneWins;
  if (d.bossesDown && typeof d.bossesDown === "object") s.bossesDown = { ...d.bossesDown };
  s.oonaMet = !!d.oonaMet;
  s.labPairJoined = !!d.labPairJoined;
  if (typeof d.shopKeeperName === "string") s.shopCat = d.shopKeeperName.toUpperCase();

  if (d.equip && typeof d.equip === "object") s.equip = { ...BASE_EQUIP, ...d.equip };
  if (d.dogEquip && typeof d.dogEquip === "object") s.dogEquip = { ...BASE_DOGEQUIP, ...d.dogEquip };
  if (d.worn && typeof d.worn === "object") s.worn = { ...s.worn, ...d.worn };

  // Lou's Ball from bag
  if (Array.isArray(d.bag)) {
    s.ballFound = d.bag.includes("ballRubber") || d.bag.includes("ballTennis");
  }

  return s;
}

export function readShared() {
  const shared = readOld(SHARED_KEY);
  if (shared && shared.v === SHARED_VERSION && shared.name) {
    // Already on the shared contract — fill any new default keys.
    return mergeDefaults(SHARED_DEFAULTS, shared);
  }

  // First run: migrate from whichever old save exists (2D preferred, then 3D).
  const from2d = readOld("lolasys_rpg");
  const from3d = readOld("lolasys_wildpack");

  let migrated;
  if (from2d) {
    migrated = migrateFrom2D(from2d);
    migrated._migratedFrom = "lolasys_rpg";
  } else if (from3d) {
    migrated = migrateFrom3D(from3d);
    migrated._migratedFrom = "lolasys_wildpack";
  } else {
    migrated = clone(SHARED_DEFAULTS);
  }
  migrated.v = SHARED_VERSION;
  migrated.savedAt = Date.now();
  return migrated;
}

export function writeShared(profile) {
  const out = { v: SHARED_VERSION, savedAt: Date.now(), ...profile };
  delete out._migratedFrom;
  try {
    localStorage.setItem(SHARED_KEY, JSON.stringify(out));
  } catch { /* storage full/blocked */ }
  return out;
}
