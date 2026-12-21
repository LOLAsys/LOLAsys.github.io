window.LolaRPG = (() => {
  const LOOKS = {
    skinCols: ["#f7d7b5", "#eabb90", "#c98a5a", "#9a5f38", "#6f4127"],
    hairCols: ["#2b2b2b", "#6b4423", "#c98a3d", "#d9d9d9", "#b03a2e", "#3d6db5"],
    outfitCols: ["#2d6a4f", "#b03a2e", "#2f4fa3", "#e0a100", "#6d597a", "#22252a"]
  };
  const DEX = {
    LOLA: {
      name: "LOLA", move: "BORK WAVE", dmg: 8, hp: 90,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#181a1f" d="M2 2h3v4H2zm9 0h3v4h-3zM4 3h8v7H4zM3 8h10v3H3z"/><path fill="#f1faee" d="M6 8h4v3H6zM4 11h3v4H4zm5 0h3v4h-3z"/><path fill="#181a1f" d="M7 9h2v1H7z"/><path fill="#8b4513" d="M5 6h2v2H5zM9 6h2v2H9z"/></svg>'
    },
    CASSINI: {
      name: "CASSINI", move: "TONIC TOSS", dmg: 11, hp: 65, size: 0.85,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#4b5563" d="M2 1h3l-1 3H2zM11 1h3v3h-2L11 1zM4 4h8v5H4z"/><path fill="#e5e7eb" d="M7 8h2v2H7z"/><path fill="#d1d5db" d="M5 9h6v2H5zM5 11h2v4H5zm4 0h2v4H9z"/><path fill="#4b5563" d="M12 9h2v4h-2zM10 8h3v2h-3z"/><path fill="#f4e9d8" d="M2 8h2v1H2zM12 8h2v1h-2z"/><path fill="#38bdf8" d="M5 5h2v2H5zM9 5h2v2H9z"/><path fill="#f9a8d4" d="M7 8h2v1H7z"/></svg>'
    },
    LUCI: {
      name: "LUCI", move: "VOID POUND", dmg: 14, hp: 60, size: 0.85,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#181a1f" d="M2 1h3l-1 3H2zM11 1h3v3h-2L11 1zM4 4h8v5H4zM5 9h6v2H5z"/><path fill="#f1faee" d="M7 8h2v2H7zM5 11h2v4H5zm4 0h2v4H9zM12 12h2v1h-2z"/><path fill="#181a1f" d="M12 9h2v4h-2zM10 8h3v2h-3z"/><path fill="#f1faee" d="M2 8h2v1H2zM12 8h2v1h-2z"/><path fill="#ffd166" d="M5 5h2v2H5zM9 5h2v2H9z"/><path fill="#f9a8d4" d="M7 8h2v1H7z"/></svg>'
    },
    SHARK: {
      name: "SHARK", move: "TIDAL BITE", dmg: 12, hp: 95,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#8b5a2b" d="M2 3h3v3H2zm9 0h3v3h-3z"/><path fill="#2f4f4f" d="M7 0h2l-1 3H7z"/><path fill="#b07d48" d="M4 3h8v6H4z"/><path fill="#deb887" d="M4 9h8v2H4zM4 11h3v4H4zm5 0h3v4h-3z"/><path fill="#181a1f" d="M5 6h2v2H5zM9 6h2v2H9zM7 8h2v1H7z"/></svg>'
    },
    LD: {
      name: "LD", move: "ZOOMIE DASH", dmg: 13, hp: 85,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#3b2314" d="M2 2h3v4H2zm9 0h3v4h-3z"/><path fill="#a9714b" d="M4 3h8v6H4zM4 9h8v2H4zM4 11h3v4H4zm5 0h3v4h-3z"/><path fill="#3b2314" d="M5 3h1v1H5zM8 2h1v2H8zM11 3h1v1H11zM4 7h1v2H4zM11 7h1v2H11zM7 10h2v1H7z"/><path fill="#181a1f" d="M7 8h2v1H7z"/><path fill="#ffd166" d="M5 5h2v2H5zM9 5h2v2H9z"/></svg>'
    },
    MIA: {
      name: "MIA", move: "VANISH", dmg: 28, hp: 130,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#b07d48" d="M2 2h3v4H2zm9 0h3v4h-3zM4 3h3v4H4z"/><path fill="#f1faee" d="M5 3h7v6H5zM4 9h8v2H4zM4 11h3v4H4zm5 0h3v4h-3z"/><path fill="#b07d48" d="M9 8h3v3H9z"/><path fill="#181a1f" d="M6 6h2v2H6zM9 6h2v2H9zM7 8h2v1H7z"/></svg>'
    },
    LOU: {
      name: "LOU", move: "FETCH!", dmg: 9, hp: 75,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#b5651d" d="M2 0h3l-1 4H2zM11 0h3v4h-2L11 0z"/><path fill="#cd8500" d="M4 4h8v5H4z"/><path fill="#deb887" d="M5 9h6v2H5zM5 11h2v4H5zm4 0h2v4H9z"/><path fill="#181a1f" d="M7 8h2v1H7z"/><path fill="#181a1f" d="M5 6h2v2H5zM9 6h2v2H9z"/></svg>'
    },
    TRUDIE: {
      name: "TRUDIE", move: "SNUFFLE", dmg: 7, hp: 80,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#3b2f2f" d="M2 1h3v6H2zm9 0h3v6h-3z"/><path fill="#d9c7a7" d="M4 2h8v7H4zM4 9h8v2H4z"/><path fill="#f4e9d8" d="M7 6h2v3H7zM4 11h3v4H4zm5 0h3v4h-3z"/><path fill="#181a1f" d="M5 5h2v2H5zM9 5h2v2H9zM7 7h2v1H7z"/></svg>'
    }
  };

  // Party depth: roles, defenses, and one signature special per dog (used once per battle).
  const ABILITIES = {
    LOLA: { role: "Pack Leader", def: 1, spd: 2, luck: 2, special: { name: "RALLY", kind: "rally" } },
    CASSINI: { role: "Healer", def: 0, spd: 2, luck: 3, special: { name: "TONIC TOSS", kind: "healLowest", power: 35 } },
    LUCI: { role: "Void Striker", def: 0, spd: 4, luck: 2, special: { name: "VOID POUND", kind: "heavy" } },
    SHARK: { role: "Tank", def: 3, spd: 1, luck: 0, special: { name: "TAUNT", kind: "taunt" } },
    LD: { role: "Sniffer", def: 1, spd: 3, luck: 4, special: { name: "SNIFF OUT", kind: "snuff" } },
    MIA: { role: "Dart", def: 1, spd: 4, luck: 2, special: { name: "VANISH", kind: "vanish" } },
    LOU: { role: "Speedster", def: 0, spd: 5, luck: 2, special: { name: "ZOOMIES", kind: "multi" } },
    TRUDIE: { role: "Forager", def: 1, spd: 2, luck: 3, special: { name: "FORAGE", kind: "forage", power: 8 } }
  };
  const GEAR = {
    flower_crown: { label: "Flower Crown", def: 1, luck: 1 },
    branch_toy: { label: "Branch Toy", dmg: 3 },
    flint_charm: { label: "Flint Charm", luck: 2, crit: 0.12 }
  };

  const DEFAULT_STATE = {
    xp: 0, lvl: 1, rupees: 15, treats: 5, balls: 0, ballFound: false, cheese: 0, inventory: [], petHp: {}, petXp: {}, gear: {}, harvested: {}, activeTrio: [], shopCat: "CASSINI", player: null, floor: 1, maxFloor: 1,
    lead: "LOLA", party: new Array("LOLA"), badges: new Array(), recruiterMode: false,
    dogNames: {},
    firstDogFound: false
  };

  const state = Object.assign({}, DEFAULT_STATE, JSON.parse(localStorage.getItem("lolasys_rpg") || "null"));
  function dogName(id){ return (state.dogNames && state.dogNames[id]) || (DEX[id]?.name) || id; }

  // Fresh 2D start: sleeper "find your dog" moment (no Lola handed to you).
  // The starter slot (LOLA key) becomes YOUR named first dog when found.
  if (!localStorage.getItem("lolasys_rpg")) {
    try {
      const sh = JSON.parse(localStorage.getItem("lolasys_shared") || "null");
      if (sh && sh.v === 2 && sh.name) {
        state.name = sh.name;
        state.player = state.player || {};
        state.player.name = sh.name;
        state.player.body = sh.look?.body === "fem" ? 1 : (sh.look?.body === "masc" ? 0 : 2);
        state.player.skin = sh.look?.skin ? LOOKS.skinCols.indexOf(sh.look.skin) : 2;
        state.player.hair = sh.look?.hair ? LOOKS.hairCols.indexOf(sh.look.hair) : 1;
        state.player.outfit = sh.look?.shirt ? LOOKS.outfitCols.indexOf(sh.look.shirt) : 0;
        state.player.style = typeof sh.look?.hairStyle === "number" ? sh.look.hairStyle : 0;
        state.player.spec = ["Trainer", "Runner", "Keeper"].indexOf(sh.spec); if (state.player.spec < 0) state.player.spec = 0;
        state.player.hat = sh.look?.hat === true;
        state.rupees = typeof sh.rupees === "number" ? sh.rupees : state.rupees;
        state.treats = typeof sh.treats === "number" ? sh.treats : state.treats;
        state.cheese = typeof sh.cheese === "number" ? sh.cheese : state.cheese;
      }
      if (sh && sh.dogNames && typeof sh.dogNames === "object") state.dogNames = { ...sh.dogNames };
      const alreadyNamed = !!(state.dogNames && (state.dogNames.LOLA || state.dogNames.first));
      const from3dCompanion = sh && sh.companion && sh.companion.name;
      if (from3dCompanion && !state.dogNames.first) { state.dogNames = state.dogNames || {}; state.dogNames.first = sh.companion.name; }
      // First dog is personal: you find/name it (not pre-owned "Lola").
      // Mechanically uses starter slot so 2D systems stay stable.
      const nm = (state.dogNames && (state.dogNames.first || state.dogNames.LOLA)) || "Buddy";
      state.dogNames = state.dogNames || {};
      state.dogNames.LOLA = String(nm).toUpperCase().slice(0,16);
      state.dogNames.first = String(nm).toUpperCase().slice(0,16);
      state.party = ["LOLA"];
      state.lead = "LOLA";
      state.activeTrio = ["LOLA"];
      state.firstDogFound = true;
      localStorage.setItem("lolasys_firstdog_named", "1");
    } catch {
      state.party = ["LOLA"];
      state.lead = "LOLA";
      state.activeTrio = ["LOLA"];
      state.firstDogFound = true;
    }
  }
  state.recruiterMode = true; // every page is open to everyone; the game only adds bonuses
  state.lvl = 1 + Math.floor(state.xp / 40); // recompute on load so older saves level correctly
  state.balls = Math.max(0, state.balls || 0); // ball inventory (older saves have none)
  state.ballFound = !!state.ballFound; // Lou's Ball is unique: once found it never spawns again
  state.cheese = Math.max(0, state.cheese || 0); // fishing bait bought from Cassini
  state.player = (state.player && typeof state.player === "object") ? state.player : null; // created character (null = show intro creator)
  state.inventory = Array.isArray(state.inventory) ? state.inventory.filter(it => it && it.id && it.qty > 0) : [];
  state.petHp = (state.petHp && typeof state.petHp === "object") ? state.petHp : {};
  Object.keys(DEX).forEach(id => { const max = DEX[id].hp; const cur = state.petHp[id]; state.petHp[id] = (typeof cur === "number") ? Math.max(0, Math.min(max, cur)) : max; });
  state.petXp = (state.petXp && typeof state.petXp === "object") ? state.petXp : {}; // per-dog XP (battle depth)
  state.gear = (state.gear && typeof state.gear === "object") ? state.gear : {}; // one accessory per dog id
  state.harvested = (state.harvested && typeof state.harvested === "object") ? state.harvested : {}; // gathered home nodes (shrine drink regrows them)
  Object.keys(DEX).forEach(id => { if (!(typeof state.petXp[id] === "number") || state.petXp[id] < 0) state.petXp[id] = 0; if (typeof state.gear[id] !== "string" || !GEAR[state.gear[id]]) state.gear[id] = null; });
  state.activeTrio = Array.isArray(state.activeTrio) ? [...new Set(state.activeTrio.filter(id => DEX[id] && state.party.includes(id)))].slice(0, 3) : [];
  if (!state.activeTrio.length) state.activeTrio = state.party.filter(id => (state.petHp[id] ?? DEX[id].hp) > 0).slice(0, 4);
  state.shopCat = state.shopCat === "LUCI" ? "LUCI" : "CASSINI";
  { const fc = state.party.length >= 3 && (state.party.includes("CASSINI") || state.party.includes("LUCI") || state.shopCat === "LUCI");
    if (state.shopCat === "LUCI" && !fc) state.shopCat = "CASSINI";
    if (state.party.includes(state.shopCat) && fc && state.shopCat === "CASSINI") state.shopCat = "LUCI"; }

  let lastSavedFlash = 0;
  function flashSaved() {
    const now = performance.now();
    if (now - lastSavedFlash < 900) return;
    lastSavedFlash = now;
    let el = document.getElementById("saveTip");
    if (!el) {
      el = document.createElement("div");
      el.id = "saveTip";
      el.textContent = "ðŸ¾ SAVED";
      Object.assign(el.style, { position: "fixed", right: "12px", bottom: "12px", zIndex: "160", padding: "5px 10px", background: "rgba(9,8,5,.92)", color: "#ffd166", border: "1px solid #8a7a63", fontFamily: "'Courier New',monospace", fontSize: "11px", letterSpacing: ".12em", opacity: "0", transition: "opacity .25s", pointerEvents: "none" });
      document.body.appendChild(el);
    }
    el.style.opacity = "1";
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.style.opacity = "0"; }, 1100);
  }
  function save() {
    state.lvl = 1 + Math.floor(state.xp / 40);
    localStorage.setItem("lolasys_rpg", JSON.stringify(state));
    syncNavLocks();
    window.dispatchEvent(new CustomEvent("lolasys:rpg-update", { detail: state }));
    saveShared();
    flashSaved();
  }

  // Keep the 2D porch and the 3D wilds on one shared profile (lolasys_shared).
  // Called at the end of every 2D save so rupees, treats, inventory, the lead
  // dog, gear, Lou's Ball and badges carry over to /wild-pack/ and back.
  function saveShared() {
    try {
      const pl = state.player && typeof state.player === "object" ? state.player : {};
      const skinCols = ["#f7d7b5", "#eabb90", "#c98a5a", "#9a5f38", "#6f4127"];
      const hairCols = ["#2b2b2b", "#6b4423", "#c98a3d", "#d9d9d9", "#b03a2e", "#3d6db5"];
      const bodyMap = ["masc", "fem", "neutral"];
      let prevShared = {};
      try { prevShared = JSON.parse(localStorage.getItem("lolasys_shared") || "{}"); } catch { prevShared = {}; }
      const shared = {
        v: 2,
        savedAt: Date.now(),
        name: pl.name || "WALKER",
        spec: typeof pl.spec === "string" ? pl.spec : (["Trainer", "Runner", "Keeper"][pl.spec] || "Trainer"),
        look: {
          skin: skinCols[pl.skin ?? 2] || "#c98a5a",
          shirt: LOOKS.outfitCols[pl.outfit ?? 0] || "#2d6a4f",
          pants: "#3a3f4a",
          hair: hairCols[pl.hair ?? 1] || "#6b4423",
          hairStyle: typeof pl.style === "number" ? pl.style : 0,
          hat: pl.hat === true,
          body: bodyMap[pl.body ?? 2] || "masc",
        },
        rupees: typeof state.rupees === "number" ? state.rupees : 15,
        treats: typeof state.treats === "number" ? state.treats : 5,
        cheese: typeof state.cheese === "number" ? state.cheese : 0,
        rod: state.inventory.some(i => i.id === "rod"),
        tonic: countItem("tonic"),
        elixir: countItem("elixir"),
        inventory: Array.isArray(state.inventory) ? state.inventory.slice() : [],
        bag: Array.isArray(prevShared.bag) ? prevShared.bag : [],
        party: Array.isArray(state.party) ? state.party.slice() : [],
        lead: typeof state.lead === "string" ? state.lead : "",
        activeTrio: Array.isArray(state.activeTrio) ? state.activeTrio.slice() : [],
        roster: Array.isArray(state.party) ? state.party.slice() : [],
        petHp: state.petHp && typeof state.petHp === "object" ? { ...state.petHp } : {},
        petXp: state.petXp && typeof state.petXp === "object" ? { ...state.petXp } : {},
        gear: state.gear && typeof state.gear === "object" ? { ...state.gear } : {},
        equip: prevShared.equip && typeof prevShared.equip === "object" ? prevShared.equip : { leash: "leashSimple", ball: "ballTennis", pouch: "pouchCloth", bed: "bedStraw", bowl: "bowlClay", pack: "packCanvas" },
        dogEquip: prevShared.dogEquip && typeof prevShared.dogEquip === "object" ? prevShared.dogEquip : { collar: "collarCloth", sweater: null, booties: null, charm: null },
        worn: { flower: false, flint: false, branch: false },
        balls: typeof state.balls === "number" ? state.balls : 0,
        ballFound: !!state.ballFound,
        lvl: typeof state.lvl === "number" ? state.lvl : 1,
        xp: typeof state.xp === "number" ? state.xp : 0,
        floor: typeof state.floor === "number" ? state.floor : 1,
        maxFloor: typeof state.maxFloor === "number" ? state.maxFloor : 1,
        badges: Array.isArray(state.badges) ? state.badges.slice() : [],
        shopCat: typeof state.shopCat === "string" ? state.shopCat : "CASSINI",
        playStyle: state.playStyle || prevShared.playStyle || "wilds",
        farm: (state.farm && typeof state.farm === "object") ? state.farm : ((prevShared.farm && typeof prevShared.farm === "object") ? prevShared.farm : {plots:{}}),
        // 3D-only progress: preserve whatever the wilds last wrote.
        zoneId: typeof prevShared.zoneId === "string" ? prevShared.zoneId : "mossy_starter",
        questIndex: typeof prevShared.questIndex === "number" ? prevShared.questIndex : 0,
        questsDone: prevShared.questsDone && typeof prevShared.questsDone === "object" ? prevShared.questsDone : {},
        questProgress: prevShared.questProgress && typeof prevShared.questProgress === "object" ? prevShared.questProgress : {},
        trust: typeof prevShared.trust === "number" ? prevShared.trust : 0,
        trustGoal: typeof prevShared.trustGoal === "number" ? prevShared.trustGoal : 3,
        zoneWins: typeof prevShared.zoneWins === "number" ? prevShared.zoneWins : 0,
        bossesDown: prevShared.bossesDown && typeof prevShared.bossesDown === "object" ? prevShared.bossesDown : {},
        summitDone: !!prevShared.summitDone,
        visitedZones: Array.isArray(prevShared.visitedZones) ? prevShared.visitedZones : [],
        winsByZone: prevShared.winsByZone && typeof prevShared.winsByZone === "object" ? prevShared.winsByZone : {},
        startZoneId: typeof prevShared.startZoneId === "string" ? prevShared.startZoneId : "",
        recruitedZoneId: typeof prevShared.recruitedZoneId === "string" ? prevShared.recruitedZoneId : "",
        oonaMet: !!prevShared.oonaMet,
        labPairJoined: !!prevShared.labPairJoined,
        dogNames: (state.dogNames && typeof state.dogNames === "object") ? { ...state.dogNames } : ((prevShared.dogNames && typeof prevShared.dogNames === "object") ? { ...prevShared.dogNames } : {}),
      };
      localStorage.setItem("lolasys_shared", JSON.stringify(shared));
    } catch { /* storage full/blocked */ }
  }

  const SELL_VALUES = { bluegill: 8, trout: 20, golden_koi: 75, boot: 1, truffle: 25, flower: 3, branch: 2, stone: 2, apple: 5 };
  function addItem(id, n = 1) { const e = state.inventory.find(i => i.id === id); if (e) e.qty += n; else state.inventory.push({ id, qty: n }); save(); }
  function removeItem(id, n = 1) { const e = state.inventory.find(i => i.id === id); if (!e) return 0; const took = Math.min(n, e.qty); e.qty -= took; if (e.qty <= 0) state.inventory = state.inventory.filter(i => i.id !== id); save(); return took; }
  function countItem(id) { const e = state.inventory.find(i => i.id === id); return e ? e.qty : 0; }
  function sellAll() { let total = 0; state.inventory.forEach(i => { total += (SELL_VALUES[i.id] || 0) * i.qty; }); if (total > 0) { state.rupees += total; state.inventory = state.inventory.filter(i => !SELL_VALUES[i.id]); save(); } return total; }
  function petLevel(id) { return 1 + Math.floor(Math.max(0, state.petXp[id] || 0) / 30); }
  function gearMods(id) { return GEAR[state.gear && state.gear[id]] || {}; }
  function sellTotal() { return state.inventory.reduce((s, i) => s + ((SELL_VALUES[i.id] || 0) * i.qty), 0); }
  function waresHtml() {
    const hasRod = state.inventory.some(i => i.id === "rod");
    const cell = (icon, name, price, rar) => `<div class="inv-cell ${rar}"><span class="ic">${icon}</span>${name}<br><b>${price}R</b></div>`;
    return `<div class="inv-grid">${cell("ðŸ–", "Treat", "10", "rar-common")}${cell("ðŸ§€", "Cheese", "20", "rar-common")}${cell("ðŸŽ£", hasRod ? "Rod (owned)" : "Rod", "30", "rar-rare")}${cell("ðŸ§ª", "Tonic", "15", "rar-magic")}${cell("ðŸ’Š", "Revive Tonic", "30", "rar-magic")}${cell("âœ¨", "Elixir", "40", "rar-rare")}</div>`;
  }
  function syncTrio(fill) {
    state.activeTrio = [...new Set((state.activeTrio || []).filter(id => DEX[id] && state.party.includes(id)) )].slice(0, 4);
    if (fill) for (const id of state.party) { if (state.activeTrio.length >= 3) break; if (!state.activeTrio.includes(id)) state.activeTrio.push(id); }
    if (!state.activeTrio.length && state.party.length) state.activeTrio = [state.party.find(id => (state.petHp[id] ?? DEX[id].hp) > 0) || state.party[0]];
  }

  // Per-mob battle portraits (keyword-matched pixel art, no external assets)
  function foeArt(name) {
    const n = String(name || "").toLowerCase();
    const W = inner => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges">${inner}</svg>`;
    if (n.includes("roomba")) return W('<rect x="2" y="7" width="12" height="5" fill="#2b2f36"/><rect x="4" y="5" width="8" height="3" fill="#454e59"/><rect x="7" y="6" width="2" height="1" fill="#ff5964"/><rect x="3" y="12" width="3" height="2" fill="#181a1f"/><rect x="10" y="12" width="3" height="2" fill="#181a1f"/><rect x="5" y="3" width="6" height="1" fill="#ffd166"/>');
    if (n.includes("squirrel")) return W('<path fill="#6b3d20" d="M12 2h2l-1 6h-2zM13 8h2v5h-2z"/><rect x="4" y="5" width="8" height="7" fill="#8a5a2b"/><rect x="6" y="9" width="4" height="3" fill="#deb887"/><rect x="5" y="3" width="2" height="3" fill="#8a5a2b"/><rect x="9" y="3" width="2" height="3" fill="#8a5a2b"/><rect x="6" y="6" width="2" height="1" fill="#181a1f"/><rect x="7" y="8" width="2" height="1" fill="#181a1f"/>');
    if (n.includes("raccoon") || n.includes("panda")) return W('<rect x="3" y="3" width="3" height="3" fill="#4b5563"/><rect x="10" y="3" width="3" height="3" fill="#4b5563"/><rect x="4" y="5" width="8" height="6" fill="#9aa3ab"/><rect x="4" y="7" width="8" height="2" fill="#181a1f"/><rect x="5" y="7" width="1" height="1" fill="#f1faee"/><rect x="10" y="7" width="1" height="1" fill="#f1faee"/><rect x="6" y="11" width="4" height="2" fill="#d1d5db"/><rect x="11" y="12" width="4" height="2" fill="#4b5563"/>');
    if (n.includes("goose") || n.includes("hawk")) return W('<rect x="4" y="8" width="8" height="6" fill="#dfe5ea"/><rect x="7" y="3" width="3" height="6" fill="#9aa3ab"/><rect x="6" y="2" width="5" height="3" fill="#dfe5ea"/><path fill="#e67e22" d="M8 5h4l-1 2H8z"/><rect x="7" y="3" width="1" height="1" fill="#181a1f"/><rect x="3" y="11" width="10" height="2" fill="#9aa3ab"/>');
    if (n.includes("slime") || n.includes("blob")) return W('<rect x="3" y="7" width="10" height="6" fill="#52b788"/><rect x="5" y="5" width="6" height="3" fill="#52b788"/><rect x="5" y="9" width="2" height="2" fill="#181a1f"/><rect x="9" y="9" width="2" height="2" fill="#181a1f"/><rect x="6" y="7" width="4" height="1" fill="#d8f3dc"/>');
    if (n.includes("turtle")) return W('<rect x="2" y="8" width="10" height="6" fill="#5b8a3c"/><rect x="4" y="6" width="7" height="3" fill="#7a4a21"/><rect x="5" y="7" width="2" height="1" fill="#3d2c14"/><rect x="12" y="9" width="3" height="3" fill="#8fae5f"/><rect x="13" y="10" width="1" height="1" fill="#181a1f"/>');
    if (n.includes("frog") || n.includes("leech") || n.includes("mudskipper")) return W('<rect x="3" y="8" width="10" height="5" fill="#40916c"/><rect x="4" y="5" width="3" height="3" fill="#2d6a4f"/><rect x="10" y="5" width="3" height="3" fill="#2d6a4f"/><rect x="5" y="6" width="1" height="1" fill="#ffd166"/><rect x="11" y="6" width="1" height="1" fill="#ffd166"/><rect x="5" y="11" width="6" height="1" fill="#1b4332"/>');
    if (n.includes("hare") || n.includes("bunny") || n.includes("rabbit")) return W('<rect x="5" y="0" width="2" height="6" fill="#9aa3ab"/><rect x="9" y="0" width="2" height="6" fill="#9aa3ab"/><rect x="4" y="6" width="8" height="6" fill="#c3ccd4"/><rect x="6" y="8" width="1" height="1" fill="#181a1f"/><rect x="9" y="8" width="1" height="1" fill="#181a1f"/><rect x="7" y="10" width="2" height="1" fill="#f1faee"/>');
    if (n.includes("coyote") || n.includes("wolf")) return W('<path fill="#a9714b" d="M3 2h3v4H3zM10 2h3v4h-3z"/><rect x="4" y="5" width="8" height="6" fill="#c98a5a"/><rect x="6" y="10" width="4" height="3" fill="#e8dcc3"/><rect x="5" y="7" width="2" height="1" fill="#181a1f"/><rect x="9" y="7" width="2" height="1" fill="#181a1f"/><rect x="7" y="10" width="2" height="1" fill="#181a1f"/>');
    if (n.includes("rat") || n.includes("mouse")) return W('<rect x="4" y="7" width="8" height="5" fill="#8d99ae"/><rect x="4" y="5" width="3" height="3" fill="#f2b8c6"/><rect x="5" y="8" width="1" height="1" fill="#181a1f"/><rect x="9" y="8" width="1" height="1" fill="#181a1f"/><path fill="#f2b8c6" d="M12 11h3v1h-3z"/><rect x="7" y="11" width="3" height="1" fill="#f1faee"/>');
    return W('<rect x="3" y="4" width="10" height="9" fill="#e63946"/><rect x="5" y="7" width="2" height="3" fill="#ffd166"/><rect x="9" y="7" width="2" height="3" fill="#ffd166"/>');
  }
  // Tiny synth SFX (no audio assets; created on first user gesture)
  let _ac = null;
  function sfx(kind) {
    try {
      _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
      if (_ac.state === "suspended") _ac.resume();
      const t = _ac.currentTime, o = _ac.createOscillator(), gn = _ac.createGain();
      let f = 440, type = "sine", dur = 0.09, vol = 0.1;
      if (kind === "hit") { f = 220; type = "square"; dur = 0.08; vol = 0.12; }
      else if (kind === "hurt") { f = 120; type = "sawtooth"; dur = 0.16; vol = 0.14; }
      else if (kind === "win") { f = 660; type = "triangle"; dur = 0.22; vol = 0.12; }
      else if (kind === "pickup") { f = 880; dur = 0.09; }
      o.type = type;
      o.frequency.setValueAtTime(f, t);
      if (kind === "win") o.frequency.exponentialRampToValueAtTime(990, t + dur);
      if (kind === "hit") o.frequency.exponentialRampToValueAtTime(70, t + dur);
      gn.gain.setValueAtTime(vol, t);
      gn.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(gn); gn.connect(_ac.destination);
      o.start(t); o.stop(t + dur + 0.02);
      return true;
    } catch (e) { return false; }
  }
  function shopSister() { return state.shopCat === "LUCI" ? "LUCI" : "CASSINI"; }
  function swapSisters() {
    const atShop = shopSister();
    const other = atShop === "CASSINI" ? "LUCI" : "CASSINI";
    if (other === "LUCI" && !isFullClear()) return false;
    if (!state.party.includes(atShop)) state.party.push(atShop);
    if (state.party.includes(other)) state.party = state.party.filter(id => id !== other);
    if (state.lead === other) state.lead = atShop;
    state.shopCat = other;
    syncTrio(true);
    save();
    return true;
  }

  const isFullClear = () => state.party.length >= 3 && (state.party.includes("CASSINI") || state.party.includes("LUCI") || state.shopCat === "LUCI");

  function unlockBadge(key) {
    if (!key || state.badges.includes(key)) return;
    state.badges.push(key);
    save();
    const link = document.querySelector(`.nav__link[href*="${key}"]`);
    if (link) link.classList.add("just-unlocked");
  }

  function recruitPet(id, customMsg) {
    if (!DEX[id] || state.party.includes(id)) return false;
    state.party.push(id);
    state.xp += 25;
    syncTrio(true);
    save();
    if (customMsg) openModal({ tag: "NEW COMPANION", title: `${id} JOINED!`, body: customMsg });
    return true;
  }

  function ensureFirstDog() {
    if (state.firstDogFound && state.party.length) return true;
    if (state.party.length) { state.firstDogFound = true; return true; }
    const nm = "Buddy";
    state.dogNames = state.dogNames || {};
    state.dogNames.LOLA = nm.toUpperCase();
    state.party = ["LOLA"];
    state.lead = "LOLA";
    state.activeTrio = ["LOLA"];
    state.firstDogFound = true;
    localStorage.setItem("lolasys_firstdog_named", "1");
    save();
    openModal({ tag: "FOUND DOG", title: dogName("LOLA") + " JOINS YOU", body: "<em>Didn't show up with a dog. Found one.</em><br><br>" + dogName("LOLA") + " decides you're good enough. Take care of each other.", actions: [{ label: "LET'S GO" }] });
    return true;
  }
  function syncNavLocks() {
    document.querySelectorAll(".nav__link").forEach(link => {
      const href = link.getAttribute("href") || "";
      // résumé page is plain content (not a game unlock)
      if (href.includes("resume")) { /* no game gating */ }
    });
  }

  let activeModalClose = null;
  function closeModal() { if (activeModalClose) activeModalClose(); }
  function openModal({ tag = "HUB", title, body, actions = new Array(), onClose = null, wide = false, cls = "" }) {
    const layer = document.querySelector(".overlay-layer") || document.body;
    const old = layer.querySelector(".rpg-modal");
    if (old) old.remove();

    const win = document.createElement("aside");
    win.className = "float-win rpg-modal" + (cls ? " " + cls : "");
    Object.assign(win.style, {
      left: `${Math.max(12, Math.round(window.innerWidth / 2 - (wide ? 270 : 165)))}px`,
      top: "86px", width: wide ? "min(540px,94vw)" : "330px", minHeight: "150px", zIndex: "140"
    });
    win.innerHTML = `
      <div class="win-bar"><span style="color:#ffd166">${tag} // ${title}</span><button class="win-btn" data-x>âœ•</button></div>
      <div style="padding:10px;font-size:.73rem;line-height:1.45;display:flex;flex-direction:column;gap:8px">
        <div>${body}</div>
        <div class="rpg-acts" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"></div>
      </div>`;

    let modalClosed = false;
    const doClose = () => { if (modalClosed) return; modalClosed = true; win.remove(); if (activeModalClose === doClose) activeModalClose = null; if (onClose) onClose(); };
    activeModalClose = doClose;
    const box = win.querySelector(".rpg-acts");
    actions.forEach(a => {
      const b = document.createElement("button");
      b.className = "win-btn"; b.textContent = a.label;
      b.onclick = () => { a.fn(); if (!a.keepOpen) doClose(); };
      box.appendChild(b);
    });
    const closeBtn = document.createElement("button");
    closeBtn.className = "win-btn"; closeBtn.textContent = "CLOSE";
    closeBtn.onclick = () => doClose();
    box.appendChild(closeBtn);
    win.querySelector("[data-x]").onclick = () => doClose();
    layer.appendChild(win);
  }
  function walkCrewMax() {
    // Natural progression: start with 2 dogs, unlock more as walker levels up.
    const lvl = state.lvl || 1;
    if (lvl >= 7) return 4;
    if (lvl >= 3) return 3;
    return 2;
  }
  function lineupActs(reopen) {
    const trioNow = () => [...new Set((state.activeTrio || []).filter(x => state.party.includes(x)))];
    const acts = [];
    const trio = trioNow();
    // Walk crew controls: reorder / send to camp
    trio.forEach((id, idx) => {
      if (idx > 0) acts.push({ label: `MOVE UP: ${id}`, keepOpen: true, fn: () => {
        const t = trioNow(); [t[idx-1], t[idx]] = [t[idx], t[idx-1]]; state.activeTrio = t; save(); reopen();
      }});
      if (idx < trio.length - 1) acts.push({ label: `MOVE BACK: ${id}`, keepOpen: true, fn: () => {
        const t = trioNow(); [t[idx], t[idx+1]] = [t[idx+1], t[idx]]; state.activeTrio = t; save(); reopen();
      }});
      acts.push({ label: `SEND TO CAMP: ${id}`, keepOpen: true, fn: () => {
        const t = trioNow().filter(x => x !== id); state.activeTrio = t.length ? t : [state.lead].filter(x=>state.party.includes(x)); save(); reopen();
      }});
    });
    // Camp controls: bring along
    state.party.filter(id => !trioNow().includes(id)).forEach(id => {
      acts.push({ label: `BRING ALONG: ${id}`, keepOpen: true, fn: () => {
        const t = trioNow();
        const max = walkCrewMax();
        if (t.length < max) t.push(id); else t[t.length-1] = id; // fill open leash, else swap last spot
        state.activeTrio = t; save(); reopen();
      }});
    });
    return acts;
  }
  function openLineup() {
    const card = (id, slot) => {
      const d = DEX[id], ab = ABILITIES[id] || {}, gm = gearMods(id);
      const cur = state.petHp[id] ?? d.hp, pct = Math.max(0, Math.round(cur / d.hp * 100));
      const col = pct > 50 ? "#40916c" : pct > 25 ? "#e9c46a" : "#e63946";
      const gearName = state.gear && state.gear[id] ? ((GEAR[state.gear[id]] || {}).label || state.gear[id]) : "No gear";
      const role = slot === 1 ? "POINT DOG (leads the walk)" : slot ? `ON LEASH ${slot}` : "AT CAMP";
      return `<div class="pack-card ${slot ? "active" : ""}"><span class="sprite">${d.svg}</span><span class="nm">${slot ? "#" + slot + " " : ""}${dogName(id)}</span> <span style="color:#95a5a6">LV.${petLevel(id)} - ${ab.role || ""}</span><div style="color:${slot ? "#ffd166" : "#95a5a6"};font-size:11px;margin:2px 0 4px">${role}</div><span class="pack-hpbar"><span class="hp-fill" style="display:block;height:100%;width:${pct}%;background:${col}"></span></span>HP <b>${cur}/${d.hp}</b><br>ATK ${d.dmg + (gm.dmg || 0)} Â· DEF ${(ab.def || 0) + (gm.def || 0)} Â· SPD ${ab.spd || 0} Â· LUCK ${(ab.luck || 0) + (gm.luck || 0)}<br>Special: ${ab.special ? ab.special.name : "-"}<br><span style="color:#95a5a6">Gear: ${gearName}</span></div>`;
    };
    const maxCrew = walkCrewMax();
    const trio = [...new Set((state.activeTrio || []).filter(id => state.party.includes(id)))].slice(0, maxCrew);
    if (!trio.length && state.party.length) { trio.push(state.party[0]); state.activeTrio = trio; save(); }
    const reserves = state.party.filter(id => !trio.includes(id));
    const activeHtml = trio.length ? `<div class="pack-sec">ON THE WALK (up to ${maxCrew}) â€” these dogs come with you. #1 is Point Dog and steps in first when trouble starts. (Walk crew grows as your walker levels up.)</div><div class="pack-grid">${trio.map((id, i) => card(id, i + 1)).join("")}</div>` : "";
    const reserveHtml = reserves.length ? `<div class="pack-sec">AT CAMP â€” resting up. If a walking dog gets worn out, one of these jumps in.</div><div class="pack-grid">${reserves.map(id => card(id, 0)).join("")}</div>` : `<div class="pack-sec">AT CAMP</div>None yet â€” friends join from the Wilds, the Paw, and beyond.`;
    openModal({
      tag: "PACK VIEW", title: "YOUR PACK", wide: true, cls: "shop",
      body: `<em>Pick up to <b>${maxCrew} dogs</b> to bring on the walk right now.</em> <b>#1 = Point Dog</b> (leads the way). The rest hang back at camp until needed. Your walk crew gets bigger as you level up (Lv 3 = 3 dogs, Lv 7 = 4). Use the buttons below to bring a dog along, send one to camp, or change the walking order.${activeHtml}${reserveHtml}`,
      actions: lineupActs(() => openLineup())
    });
  }
  function questJournalHtml() {
    const hasGear = Object.values(state.gear || {}).some(Boolean);
    const q = (title, isDone, body) => `<div style="border-left:3px solid ${isDone ? "#52b788" : "#e9c46a"};background:#0d0f0c;padding:5px 8px;margin:6px 0"><b>${title}</b> <span style="color:${isDone ? "#52b788" : "#e9c46a"}">${isDone ? "âœ“ COMPLETE" : "â€¢ ACTIVE"}</span><br>${body}</div>`;
    let html = "";
    const trio = state.activeTrio || [];
    html += q("Walking Crew", trio.length >= 3, trio.length >= 3 ? `On the walk: <b>${trio.join(", ")}</b>. Dogs at camp jump in if someone gets worn out.` : `Pick up to 3 dogs for the walk in <b>YOUR PACK</b> (ask Kari). Current: ${trio.join(", ") || "none"}. In the 3D wilds you take one point dog.`);
    html += q("The Open Archive", !!state.badges.includes("archive"), state.badges.includes("archive") ? "Kari's archive is open. Lorem ipsum dolor sit amet." : `Reach Walker LV2 (<b>${state.xp}/40 XP</b>) from Wilds battles, the Golden Koi, and recruiting friends.`);
    html += q("Pack Board", !!state.boardRead, state.boardRead ? "You've checked Oona's board in the south-west of town." : "Read the <b>Pack Board</b> in the south-west of town, by Oona's corner.");
    if (!state.party.includes("CASSINI") && !isFullClear()) html += q("A Sister's Shift", false, `Trade <b>Cassini 3 Treats</b> at The Wandering Paw (you have ${state.treats}). One sister always minds the shop; the other walks with you.`);
    else html += q("A Sister's Shift", true, "Shift covered â€” exactly one of Cassini/Luci is on duty at the Paw, the other walks with you.");
    if (state.party.includes("LOU")) html += q("Lou's Ball", state.ballFound, state.ballFound ? "Found â€” it's yours, forever. Throw it on the home screen." : "It's out in the Wilds â€” follow the red ball marker on the minimap. There's only one; it never respawns.");
    html += q("First Accessory", hasGear, hasGear ? "Gear worn â€” check the Bag's worn-gear line for bonuses." : "Gather grove nodes (flowers, branches, stones), then craft and wear an accessory in the <b>Bag</b>.");
    html += q(`Floor ${state.floor} Guardian`, false, `Follow the red portal on the Wilds minimap (NE corner) and clear the Floor ${state.floor} boss.`);
    return html;
  }
  function openQuestJournal() {
    openModal({
      tag: "QUEST JOURNAL", title: "WALKER'S JOURNAL", wide: true, cls: "shop",
      body: `ðŸ“‹ <em>Current walks and odd jobs, in the order they came up.</em>${questJournalHtml()}`,
      actions: [{ label: "ðŸ• YOUR PACK", fn: () => openLineup() }, { label: "â–¶ DOG WALKER PRO 3D", fn: () => { window.location.href = "/wild-pack/"; } }]
    });
  }
  const walkerNotesHtml = questJournalHtml;
  const openWalkerNotes = openQuestJournal;
  const NPCS = {
    CASSINI: () => {
      if (state.party.includes("CASSINI") && !isFullClear()) {
        return openModal({
          tag: "THE WANDERING PAW", title: "STALL'S CLOSED",
          body: `ðŸ± <em>"I'm out walking with you. The stall stays closed until Luci can cover it. Get the pack walking three strong â€” then she'll take over."</em><br>Pack: <b>${state.party.length}/3 dogs</b>`,
          actions: new Array()
        });
      }
      if (shopSister() === "LUCI" && isFullClear()) {
        return openModal({
          tag: "THE WANDERING PAW", title: "LUCI ON DUTY", wide: true, cls: "shop",
          body: `ðŸˆâ€â¬› <em>"Cassini's out with you, so I'm watching the stall."</em><br>${waresHtml()}<br>ðŸ’° Your finds sell back for <b>${sellTotal()}R</b> here.<br>Rupees: <b>${state.rupees}</b> | Treats: <b>${state.treats}</b> | Cheese: <b>${state.cheese || 0}</b>`,
          actions: new Array({ label: "ðŸŽ FREE LUCI TREAT", fn: () => { state.treats++; save(); } }, { label: "ðŸ§€ BUY CHEESE (20R)", keepOpen: true, fn: () => { if (state.rupees >= 20) { state.rupees -= 20; state.cheese = (state.cheese || 0) + 1; save(); talkNPC("CASSINI"); } } }, { label: "ðŸ§ª BUY TONIC (15R)", keepOpen: true, fn: () => { if (state.rupees >= 15) { state.rupees -= 15; addItem("tonic", 1); talkNPC("CASSINI"); } } }, { label: "âœ¨ BUY ELIXIR (40R)", keepOpen: true, fn: () => { if (state.rupees >= 40) { state.rupees -= 40; addItem("elixir", 1); talkNPC("CASSINI"); } } }, { label: "ðŸ’Š BUY REVIVE TONIC (30R)", keepOpen: true, fn: () => { if (state.rupees >= 30) { state.rupees -= 30; addItem("revive_tonic", 1); talkNPC("CASSINI"); } } }, { label: "ðŸŽ£ BUY FISHING ROD (30R)", keepOpen: true, fn: () => { if (state.rupees >= 30 && !state.inventory.some(i => i.id === "rod")) { state.rupees -= 30; addItem("rod", 1); talkNPC("CASSINI"); } } }, { label: "ðŸ’° SELL FISH & FINDS", keepOpen: true, fn: () => { sellAll(); talkNPC("CASSINI"); } }, { label: "ðŸ”„ SWAP SHIFTS (LUCI WALKS WITH YOU)", keepOpen: true, fn: () => { if (swapSisters()) talkNPC("CASSINI"); } })
        });
      }
      const acts = new Array({
        label: "ðŸ– BUY TREAT (10R)", keepOpen: true,
        fn: () => { if (state.rupees >= 10) { state.rupees -= 10; state.treats++; save(); talkNPC("CASSINI"); } }
      });
      acts.push({
        label: "ðŸ§€ BUY CHEESE (20R)", keepOpen: true,
        fn: () => { if (state.rupees >= 20) { state.rupees -= 20; state.cheese = (state.cheese || 0) + 1; save(); talkNPC("CASSINI"); } }
      });
      acts.push({
        label: "ðŸŽ£ BUY FISHING ROD (30R)", keepOpen: true,
        fn: () => { if (state.rupees >= 30 && !state.inventory.some(i => i.id === "rod")) { state.rupees -= 30; addItem("rod", 1); talkNPC("CASSINI"); } }
      });
      acts.push({
        label: "ðŸ§ª BUY TONIC (15R)", keepOpen: true,
        fn: () => { if (state.rupees >= 15) { state.rupees -= 15; addItem("tonic", 1); talkNPC("CASSINI"); } }
      });
      acts.push({
        label: "âœ¨ BUY ELIXIR (40R)", keepOpen: true,
        fn: () => { if (state.rupees >= 40) { state.rupees -= 40; addItem("elixir", 1); talkNPC("CASSINI"); } }
      });
      acts.push({
        label: "ðŸ’Š BUY REVIVE TONIC (30R)", keepOpen: true,
        fn: () => { if (state.rupees >= 30) { state.rupees -= 30; addItem("revive_tonic", 1); talkNPC("CASSINI"); } }
      });
      acts.push({
        label: "ðŸ’° SELL FISH & FINDS", keepOpen: true,
        fn: () => { sellAll(); talkNPC("CASSINI"); }
      });
      if (isFullClear()) acts.push({ label: "ðŸ”„ SWAP SHIFTS (CASSINI WALKS WITH YOU)", keepOpen: true, fn: () => { if (swapSisters()) talkNPC("CASSINI"); } });
      if (!state.party.includes("CASSINI") && !isFullClear()) {
        acts.unshift({
          label: "ðŸŸ RECRUIT CASSINI (3 TREATS)",
          fn: () => { if (state.treats >= 3) { state.treats -= 3; recruitPet("CASSINI"); } }
        });
      }
      openModal({
        tag: "THE WANDERING PAW", title: "CASSINI'S STALL", wide: true, cls: "shop",
        body: `ðŸ± <em>"Rupees from the Wilds buy treats and cheese. Trade me 3 treats and I'll walk with you. Cheese works for bait, too."</em><br>${waresHtml()}<br>ðŸ’° Your finds sell back for <b>${sellTotal()}R</b> here.<br>Rupees: <b>${state.rupees}</b> | Treats: <b>${state.treats}</b> | Cheese: <b>${state.cheese || 0}</b>`,
        actions: acts
      });
    },
    KARI: () => {
      const done = false;
      const hpLines = state.party.map(id => { const cur = state.petHp[id] ?? DEX[id].hp; return `${id}: <b>${cur}/${DEX[id].hp}</b>`; }).join("<br>");
      const hurt = state.party.some(id => (state.petHp[id] ?? DEX[id].hp) < DEX[id].hp);
      const acts = new Array();
      if (hurt) acts.push({ label: "ðŸ¥ REST & RECOVER (FREE)", keepOpen: true, fn: () => { state.party.forEach(id => { state.petHp[id] = DEX[id].hp; }); save(); talkNPC("KARI"); } });

      acts.push({ label: "ðŸ• YOUR PACK", fn: () => openLineup() });
      acts.push({ label: "ðŸ“‹ QUEST JOURNAL", fn: () => openQuestJournal() });
      openModal({
        tag: "THE SHRINE", title: "KARI // ARCHIVIST", wide: true, cls: "shop",
        body: `ðŸ“œ <em>"${hurt ? "You and the pack look beat up. Sit a minute. I'll patch everyone up." : "Rest here. The spring keeps the pack moving."}"</em><br>${hpLines}<br>âš” Walking crew: <b>${(state.activeTrio || []).join(", ") || "â€”"}</b> (change it in YOUR PACK; camp dogs jump in if needed)`,
        actions: acts
      });
    },
    OONA: () => openModal({
      tag: "PACK DOG", title: "OONA // TRAIL NOTES",
      body: `ðŸ“¼ <em>"I keep the Pack Board by my corner â€” lost balls, trail conditions, the occasional free treat. Two trails out of Portland: Hood east, Coast west. Check the journal when you're turned around."</em>`,
      actions: new Array({ label: "ðŸ“‹ QUEST JOURNAL", fn: () => openQuestJournal() })
    }),
    HUNTER: () => openModal({
      tag: "TRAIL DOG", title: "HUNTER // TRAIL BOARD",
      body: `ðŸ—¡ï¸ <em>"Two trailheads out of Portland: Hood to the east, Coast to the west. Keep your lead dog fed, watch the markers, and come back in one piece."</em>`,
      actions: new Array({ label: "â–¶ DOG WALKER PRO 3D", fn: () => { window.location.href = "/wild-pack/"; } })
    })
  };

  const talkNPC = (id) => NPCS[id]?.();

  function startBattle({ foeName, baseHp = 24, catchPet = null, isFloorBoss = false, onVictory = null }) {
    if (!state.party.length) { if (!ensureFirstDog()) return; }
    const scale = 1 + (state.floor - 1) * 0.35;
    const healthyCount = state.party.filter(id => (state.petHp[id] ?? DEX[id].hp) > 0).length || 1;
    const partyScale = 1 + (Math.min(3, healthyCount) - 1) * 0.6; // fuller packs face beefier foes
    const maxHp = Math.round(baseHp * scale * partyScale);
    let hp = maxHp;
    let pendingBoss = false, pendingBossFromCatch = false;
    // ---- true-party battle state: 3 active dogs act each round, then the foe acts ----
    let active = [...(state.activeTrio || []), state.lead, ...state.party]
      .filter((id, idx, arr) => id && arr.indexOf(id) === idx && DEX[id] && (state.petHp[id] ?? DEX[id].hp) > 0).slice(0, 4);
    if (!active.length) active = state.party.filter(id => DEX[id] && (state.petHp[id] ?? DEX[id].hp) > 0).slice(0, 1);
    if (!active.length) { closeModal(); openModal({ tag: "NO DOG", title: "NO DOG YET", body: "No dog, no trouble. Find one first." , actions:[{label:"OK"}] }); return; }
    const acted = new Set(), specialsUsed = new Set(), guardSet = new Set();
    let bond = 0, tauntId = null, round = 1, enemyGuarded = false;
    function aliveActive() { return active.filter(id => (state.petHp[id] ?? DEX[id].hp) > 0); }
    function refillActive() {
      const joined = [];
      for (let i = 0; i < active.length; i++) {
        if ((state.petHp[active[i]] ?? DEX[active[i]].hp) > 0) continue;
        const res = state.party.find(id => !active.includes(id) && (state.petHp[id] ?? DEX[id].hp) > 0);
        if (res) { active[i] = res; joined.push(res); }
      }
      active = active.filter(id => (state.petHp[id] ?? DEX[id].hp) > 0);
      return joined;
    }
    function damageActive(id, raw) {
      const ab = ABILITIES[id] || {}, gm = gearMods(id);
      let dmg = Math.max(1, Math.round(raw - ((ab.def || 0) + (gm.def || 0))));
      if (guardSet.has(id)) dmg = Math.max(1, Math.round(dmg * 0.45));
      state.petHp[id] = Math.max(0, (state.petHp[id] ?? DEX[id].hp) - dmg);
      let msg = `${foeName} hits ${id} for ${dmg}!`;
      if (state.petHp[id] <= 0) {
        bond = Math.min(3, bond + 1);
        msg += ` ${id} is down!`;
        const joined = refillActive();
        if (joined.length) msg += ` ${joined.join(", ")} joins the fight!`;
        if (state.lead === id) { const first = aliveActive()[0]; if (first) state.lead = first; }
      }
      return msg;
    }
    function rollIntent() {
      const r = Math.random();
      if (foeName.includes("ROOMBA") && r < 0.25) return { kind: "shield", label: `${foeName} hums and braces itself!` };
      if (r < 0.22) return { kind: "heavy", label: `${foeName} winds up a heavy blow!` };
      if (r < 0.36 && hp < maxHp * 0.75) return { kind: "weaken", label: `${foeName} looks shaky â€” its next hit will be weaker.` };
      return { kind: "attack", label: `${foeName} is about to lunge!` };
    }
    let intent = rollIntent();
    function playerDamage(id, power) {
      const gm = gearMods(id), ab = ABILITIES[id] || {};
      let dmg = power + (petLevel(id) - 1) + (gm.dmg || 0) + Math.floor(Math.random() * 5);
      const crit = Math.random() < 0.08 + (ab.luck || 0) * 0.01 + (gm.crit || 0);
      if (crit) dmg = Math.round(dmg * 1.5);
      if (enemyGuarded) dmg = Math.max(1, Math.round(dmg * 0.55));
      return { dmg: Math.max(1, dmg), crit };
    }
    function gainPartyXp() {
      const ups = [];
      state.party.forEach(id => {
        const amt = active.includes(id) ? ((state.petHp[id] ?? DEX[id].hp) > 0 ? 12 : 8) : 4;
        const before = petLevel(id);
        state.petXp[id] = (state.petXp[id] || 0) + amt;
        const after = petLevel(id);
        if (after > before) ups.push(`${id} reached LV.${after}!`);
      });
      return ups;
    }
    function doVictory(log) {
      const xpGain = Math.round(18 * scale), rGain = Math.round(8 * scale);
      const ups = gainPartyXp();
      state.xp += xpGain; state.rupees += rGain;
      if (isFloorBoss) pendingBoss = true;
      sfx("win");
      save();
      render(`âœ¨ Victory! ${log} +${xpGain} XP & +${rGain} Rupees.${ups.length ? ` ${ups.join(" ")}` : ""}${isFloorBoss ? ` â€¢ Unlocked Floor ${state.floor + 1}!` : ""}`);
    }
    function doCalm(log) {
      const xpGain = Math.max(1, Math.round(9 * scale)), rGain = Math.max(1, Math.round(4 * scale));
      const ups = gainPartyXp();
      state.xp += xpGain; state.rupees += rGain;
      sfx("win");
      save();
      render(`ðŸ•Š Calmed! ${log} +${xpGain} XP & +${rGain} Rupees.${ups.length ? ` ${ups.join(" ")}` : ""}`);
    }
    function enemyPhase(prefix) {
      const aliveNow = aliveActive();
      if (!aliveNow.length) { save(); renderDefeat(); return; }
      if (intent.kind === "shield") {
        guardSet.clear(); tauntId = null; acted.clear(); round++; intent = rollIntent();
        enemyGuarded = true;
        save();
        render(`${prefix} ${foeName} hums and braces â€” your next hits will glance off! Next: ${intent.label}`);
        return;
      }
      const weakest = aliveNow.slice().sort((a, b) => (state.petHp[a] ?? DEX[a].hp) - (state.petHp[b] ?? DEX[b].hp))[0];
      const isHawk = foeName.includes("HAWK");
      const target = (tauntId && aliveNow.includes(tauntId)) ? tauntId : (intent.kind === "heavy" || isHawk ? weakest : aliveNow[Math.floor(Math.random() * aliveNow.length)]);
      let raw = (isFloorBoss ? 11 : 7) + (state.floor - 1) * 2 + Math.random() * 4;
      if (intent.kind === "heavy") raw *= 1.45;
      if (intent.kind === "weaken") raw *= 0.65;
      if (isHawk) raw *= 1.2;
      const hitMsg = damageActive(target, raw); sfx("hurt");
      let extra = "";
      if (foeName.includes("COYOTE") && intent.kind === "attack") {
        const alive2 = aliveActive();
        if (alive2.length) extra += ` ${damageActive(alive2[Math.floor(Math.random() * alive2.length)], raw * 0.7)}`;
      }
      if (foeName.includes("PANDA") && intent.kind === "heavy") {
        const stolen = Math.min(3, state.treats);
        if (stolen > 0) { state.treats -= stolen; extra += ` It swipes ${stolen} treat${stolen > 1 ? "s" : ""} from your pack!`; }
      }
      const allDown = state.party.every(id => (state.petHp[id] ?? DEX[id].hp) <= 0);
      guardSet.clear(); tauntId = null; acted.clear(); round++; intent = rollIntent();
      enemyGuarded = false;
      if (allDown) { save(); renderDefeat(); return; }
      save();
      render(`${prefix} ${hitMsg}${extra} Next: ${intent.label}`);
    }
    function finishAction(log) {
      save();
      if (hp <= 0) { doVictory(log); return; }
      const aliveNow = aliveActive();
      if (aliveNow.length && aliveNow.every(id => acted.has(id))) enemyPhase(log);
      else render(log);
    }
    function useSpecial(id) {
      const d = DEX[id], ab = ABILITIES[id];
      specialsUsed.add(id); acted.add(id);
      if (!ab) { finishAction(`${id} has no special move.`); return; }
      const sp = ab.special;
      if (sp.kind === "heavy" || sp.kind === "multi" || sp.kind === "snuff") sfx("hit");
      let log = "";
      if (sp.kind === "rally") {
        aliveActive().forEach(x => guardSet.add(x));
        bond = Math.min(3, bond + 1);
        log = `${id} used ${sp.name}! The whole pack guards up.`;
      } else if (sp.kind === "healLowest") {
        const t = aliveActive().sort((a, b) => (state.petHp[a] ?? DEX[a].hp) - (state.petHp[b] ?? DEX[b].hp))[0];
        const before = state.petHp[t] ?? DEX[t].hp;
        state.petHp[t] = Math.min(DEX[t].hp, before + (sp.power || 30));
        const healed = state.petHp[t] - before;
        if (healed > 0) bond = Math.min(3, bond + 1);
        log = `${id} used ${sp.name}! ${t} recovered ${healed} HP.`;
      } else if (sp.kind === "taunt") {
        tauntId = id; guardSet.add(id);
        bond = Math.min(3, bond + 1);
        log = `${id} used ${sp.name}! All eyes on Shark now.`;
      } else if (sp.kind === "heavy") {
        const r = playerDamage(id, Math.round(d.dmg * 1.5 + 6));
        hp -= r.dmg;
        log = `${id} used ${sp.name} for ${r.dmg} DMG!${r.crit ? " Critical hit!" : ""}`;
        if (r.crit) bond = Math.min(3, bond + 1);
      } else if (sp.kind === "multi") {
        let total = 0, hits = 0, critAny = false;
        while (hits < 3 && hp > 0) {
          const r = playerDamage(id, Math.round(d.dmg * 0.7));
          hp -= r.dmg; total += r.dmg; hits++; if (r.crit) critAny = true;
        }
        log = `${id} used ${sp.name} â€” ${hits} hits for ${total} DMG total!${critAny ? " One glittered!" : ""}`;
        if (critAny) bond = Math.min(3, bond + 1);
      } else if (sp.kind === "vanish") {
        guardSet.add(id);
        bond = Math.min(3, bond + 1);
        log = `${id} used ${sp.name}! The next hit will mostly miss.`;
      } else if (sp.kind === "snuff") {
        const r = playerDamage(id, Math.round(d.dmg * 0.6));
        hp -= r.dmg;
        bond = Math.min(3, bond + 2);
        log = `${id} used ${sp.name} for ${r.dmg} DMG! Partner found an opening.`;
        if (Math.random() < 0.35) { addItem("truffle", 1); log += " LD also sniffed out a truffle!"; }
      } else if (sp.kind === "forage") {
        aliveActive().forEach(x => { state.petHp[x] = Math.min(DEX[x].hp, (state.petHp[x] ?? DEX[x].hp) + (sp.power || 8)); });
        bond = Math.min(3, bond + 1);
        log = `${id} used ${sp.name}! The pack feels refreshed (+${sp.power || 8} HP each).`;
        if (Math.random() < 0.4) { addItem("truffle", 1); log += " Trudie found a truffle, too!"; }
      } else {
        finishAction(`${id} used ${sp.name}, but nothing happened.`);
        return;
      }
      finishAction(log);
    }
    function renderDefeat() {
      openModal({
        tag: "WIPED OUT", title: `${foeName} WINS`,
        body: `ðŸ’¥ <em>"Your whole pack is downâ€¦"</em><br>Kari patched everyone up to a quarter health and sent you home. Rest up, heal up, and come back stronger.`,
        actions: new Array(),
        onClose: () => {
          state.party.forEach(id => { state.petHp[id] = Math.max(1, Math.round(DEX[id].hp * 0.25)); });
          save();
          document.querySelector('.nav__link[href*="index"]')?.click();
        }
      });
    }
    const applyBossClear = () => {
      if (!pendingBoss) return;
      pendingBoss = false;
      state.floor++; state.maxFloor = Math.max(state.maxFloor, state.floor);
      if (pendingBossFromCatch) { state.xp += Math.round(18 * scale); state.rupees += Math.round(8 * scale); }
      pendingBossFromCatch = false;
      save();
      if (onVictory) onVictory();
    };

    const render = (log) => {
      const lead = DEX[state.lead] || DEX[state.party[0]] || DEX.LOLA;
      const foeSvg = catchPet && DEX[catchPet] ? DEX[catchPet].svg : foeArt(foeName);
      const gearIcon = { flower_crown: "ðŸŒ¸", branch_toy: "ðŸªµ", flint_charm: "ðŸ”¶" };
      const activeCards = active.map(id => {
        const cur = state.petHp[id] ?? DEX[id].hp, pct = Math.max(0, Math.round(cur / DEX[id].hp * 100));
        const col = pct > 50 ? "#40916c" : pct > 25 ? "#e9c46a" : "#e63946";
        return `<span style="display:inline-block;border:1px solid #2d6a4f;background:#0d1512;padding:3px 6px;margin:1px"><b>${id}</b> <span style="color:#95a5a6">LV.${petLevel(id)} ${ABILITIES[id] ? ABILITIES[id].role : ""}</span>${state.gear && state.gear[id] ? " " + (gearIcon[state.gear[id]] || "") : ""} ${acted.has(id) ? "âœ“" : ""}${guardSet.has(id) ? " ðŸ›¡" : ""}<br><span style="display:inline-block;width:52px;height:6px;background:#263238;border:1px solid #000;vertical-align:middle"><span class="hp-fill" style="display:block;height:100%;width:${pct}%;background:${col}"></span></span> ${cur}/${DEX[id].hp}</span>`;
      }).join(" ");
      const reserveLine = state.party.filter(id => !active.includes(id)).map(id => `${id} ${state.petHp[id] ?? DEX[id].hp}/${DEX[id].hp}`).join(" â€¢ ");
      const acts = new Array();

      if (hp > 0) {
        const aliveNow = aliveActive();
        aliveNow.forEach(id => {
          if (acted.has(id)) return;
          const d = DEX[id], ab = ABILITIES[id];
          acts.push({
            label: `âš” ${id}: ${d.move}`, keepOpen: true,
            fn: () => {
              acted.add(id);
              const r = playerDamage(id, d.dmg);
              hp -= r.dmg; sfx("hit");
              if (r.crit) bond = Math.min(3, bond + 1);
              finishAction(`${id} used ${d.move} for ${r.dmg} DMG!${r.crit ? " Critical hit!" : ""}`);
            }
          });
          if (ab && !specialsUsed.has(id)) acts.push({
            label: `âœ¨ ${id}: ${ab.special.name}`, keepOpen: true,
            fn: () => useSpecial(id)
          });
        });
        // treat throw uses an unacted dog's action for the round
        if (catchPet && !state.party.includes(catchPet) && aliveNow.some(id => !acted.has(id))) {
          acts.push({
            label: `ðŸŸ THROW TREAT (${state.treats})`, keepOpen: true,
            fn: () => {
              if (state.treats <= 0) { render("Out of Treats! Buy more from Cassini in Town."); return; }
              const thrower = aliveNow.find(id => !acted.has(id));
              state.treats--; acted.add(thrower);
              const catchChance = Math.min(0.95, (hp <= maxHp * 0.65 ? 0.85 : 0.45) + (catchPet === "TRUDIE" ? 0.15 : 0));
              if (Math.random() < catchChance) {
                if (isFloorBoss) { pendingBoss = true; pendingBossFromCatch = true; }
                recruitPet(catchPet); hp = 0;
                doVictory(`ðŸŽ‰ GOTCHA! ${catchPet} joined your pack!`);
              } else {
                finishAction(`ðŸ’¨ ${catchPet} broke free!`);
              }
            }
          });
        }
        // CALM: pacify a weakened non-boss foe instead of finishing it
        if (!isFloorBoss && hp > 0 && hp <= maxHp * 0.4 && aliveNow.some(id => !acted.has(id))) {
          const calmChanceNow = Math.min(0.95, 0.35 + (1 - hp / maxHp) * 0.5 + bond * 0.08);
          acts.push({
            label: `ðŸ•Š CALM (${Math.round(calmChanceNow * 100)}%)`, keepOpen: true,
            fn: () => {
              const actor = aliveNow.find(id => !acted.has(id));
              acted.add(actor);
              const chance = Math.min(0.95, 0.35 + (1 - hp / maxHp) * 0.5 + bond * 0.08);
              if (Math.random() < chance) {
                hp = 0;
                const wasCatch = catchPet && !state.party.includes(catchPet);
                if (wasCatch) recruitPet(catchPet);
                doCalm(`${actor} calmed ${foeName}! ${wasCatch ? catchPet + " joined your pack!" : "It settles down and wanders off."}`);
              } else {
                finishAction(`ðŸ•Š ${actor} tried to calm ${foeName}, but it lunged anyway!`);
              }
            }
          });
        }
        // tonic heals the lowest-HP active dog, using an unacted dog's turn
        if (countItem("tonic") > 0) {
          const tonicUser = aliveNow.find(id => !acted.has(id));
          if (tonicUser) acts.push({
            label: "ðŸ§ª TONIC (+40 LOWEST)", keepOpen: true,
            fn: () => {
              const t = aliveActive().sort((a, b) => (state.petHp[a] ?? DEX[a].hp) - (state.petHp[b] ?? DEX[b].hp))[0];
              if (!t || !removeItem("tonic", 1)) { render("No tonic to use."); return; }
              acted.add(tonicUser);
              state.petHp[t] = Math.min(DEX[t].hp, (state.petHp[t] ?? DEX[t].hp) + 40);
              bond = Math.min(3, bond + 1);
              finishAction(`ðŸ§ª ${tonicUser} gave a tonic to ${t} (+40 HP).`);
            }
          });
        }
        // Pack Bond combo (3 â—†) â€” pair-aware finisher, spends one dog's action
        if (bond >= 3 && aliveNow.some(id => !acted.has(id))) acts.push({
          label: "ðŸ’  PACK COMBO (3â—†)", keepOpen: true,
          fn: () => {
            const actor = aliveNow.find(id => !acted.has(id));
            acted.add(actor); bond = 0;
            const has = id => aliveNow.includes(id);
            let log = "";
            if (has("LOLA") && has("LOU")) { const r = playerDamage("LOU", DEX.LOLA.dmg + DEX.LOU.dmg); hp -= r.dmg; log = `ðŸ’  FETCH FINALE! Lola launches, Lou retrieves it at terminal velocity â€” ${r.dmg} DMG!`; }
            else if (has("LD") && has("TRUDIE")) { const r = playerDamage("LD", DEX.LD.dmg + 4); hp -= r.dmg; log = `ðŸ’  SNIFF SQUAD! LD finds the soft spot, Trudie calls it â€” ${r.dmg} DMG!`; if (Math.random() < 0.5) { addItem("truffle", 1); log += " A truffle turns up, too!"; } }
            else if (has("MIA") && has("SHARK")) { const r = playerDamage("SHARK", DEX.MIA.dmg + DEX.SHARK.dmg); hp -= r.dmg; log = `ðŸ’  DOUBLE TROUBLE! Shark holds it down, Mia finishes it â€” ${r.dmg} DMG!`; }
            else { const sum = aliveNow.reduce((s, id) => s + DEX[id].dmg, 0); const r = playerDamage(actor, Math.round(sum * 0.7)); hp -= r.dmg; log = `ðŸ’  PACK RUSH! The whole pack piles in â€” ${r.dmg} DMG!`; }
            finishAction(log);
          }
        });
      }

      openModal({
        tag: `FLOOR ${state.floor} BATTLE`, title: foeName,
        body: `
          <div style="display:flex;justify-content:space-between;align-items:center;background:#111816;border:1px solid #263832;padding:6px">
            <div><div style="color:#ff8fa3;font-weight:bold">${foeName}</div><div>HP: ${Math.max(0, hp)} / ${maxHp}</div></div>
            <div style="width:34px;height:34px">${foeSvg}</div>
          </div>
          <div style="color:#95d5b2;margin:4px 0;font-size:.68rem;line-height:1.55">${activeCards}<br>ðŸ‘€ ${intent.label} â€¢ ðŸ’  Pack Bond: ${"â—†".repeat(bond)}${"â—‡".repeat(3 - bond)} â€¢ ðŸŽ– Walker LV.${state.lvl} â€¢ Treats: <b>${state.treats}</b>${reserveLine ? `<br><span style="color:#95a5a6">Reserves: ${reserveLine}</span>` : ""}</div>
          <div style="background:#000;border:1px solid #2d6a4f;padding:6px;color:#f1faee">${log}</div>`,
        actions: acts, wide: true, cls: "battle",
        onClose: (hp <= 0 && pendingBoss) ? applyBossClear : null
      });
    };
    if (state.lead && DEX[state.lead] && (state.petHp[state.lead] ?? DEX[state.lead].hp) <= 0) {
      const healthy = state.party.find(id => (state.petHp[id] ?? DEX[id].hp) > 0);
      if (healthy) state.lead = healthy;
      else { renderDefeat(); return; }
    }
    if (isFloorBoss) {
      const foeDmg = Math.round(11 + (state.floor - 1) * 2 + Math.random() * 4);
      const hitId = active[0] || state.lead || state.party[0];
      const hitMsg = damageActive(hitId, foeDmg); sfx("hurt");
      if (state.party.every(id => (state.petHp[id] ?? DEX[id].hp) <= 0)) { save(); renderDefeat(); return; }
      save();
      render(`ðŸ’¥ ${foeName} strikes first! ${hitMsg}\n${intent.label}`);
      return;
    }
    render(`A wild ${foeName} (F${state.floor}) attacks!`);
  }

  document.addEventListener("DOMContentLoaded", syncNavLocks);
  return { state, DEX, ABILITIES, GEAR, LOOKS, SELL_VALUES, addItem, removeItem, countItem, sellAll, save, isFullClear, unlockBadge, recruitPet, syncNavLocks, openModal, closeModal, talkNPC, startBattle, petLevel, gearMods, foeArt, sfx, openLineup, openWalkerNotes, walkerNotesHtml, openQuestJournal, questJournalHtml, ensureFirstDog, dogName };
})();
