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
      name: "CASSINI", move: "SKOOMA SLASH", dmg: 11, hp: 65, size: 0.85,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#4b5563" d="M2 1h3l-1 3H2zM11 1h3v3h-2L11 1zM4 4h8v5H4z"/><path fill="#e5e7eb" d="M7 8h2v2H7z"/><path fill="#d1d5db" d="M5 9h6v2H5zM5 11h2v4H5zm4 0h2v4H9z"/><path fill="#4b5563" d="M12 9h2v4h-2zM10 8h3v2h-3z"/><path fill="#f4e9d8" d="M2 8h2v1H2zM12 8h2v1h-2z"/><path fill="#38bdf8" d="M5 5h2v2H5zM9 5h2v2H9z"/><path fill="#f9a8d4" d="M7 8h2v1H7z"/></svg>'
    },
    LUCI: {
      name: "LUCI", move: "VOID POUNCE", dmg: 14, hp: 60, size: 0.85,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#181a1f" d="M2 1h3l-1 3H2zM11 1h3v3h-2L11 1zM4 4h8v5H4zM5 9h6v2H5z"/><path fill="#f1faee" d="M7 8h2v2H7zM5 11h2v4H5zm4 0h2v4H9zM12 12h2v1h-2z"/><path fill="#181a1f" d="M12 9h2v4h-2zM10 8h3v2h-3z"/><path fill="#f1faee" d="M2 8h2v1H2zM12 8h2v1h-2z"/><path fill="#ffd166" d="M5 5h2v2H5zM9 5h2v2H9z"/><path fill="#f9a8d4" d="M7 8h2v1H7z"/></svg>'
    },
    SHARK: {
      name: "SHARK", move: "TIDAL BITE", dmg: 12, hp: 95,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#8b5a2b" d="M2 3h3v3H2zm9 0h3v3h-3z"/><path fill="#2f4f4f" d="M7 0h2l-1 3H7z"/><path fill="#b07d48" d="M4 3h8v6H4z"/><path fill="#deb887" d="M4 9h8v2H4zM4 11h3v4H4zm5 0h3v4h-3z"/><path fill="#181a1f" d="M5 6h2v2H5zM9 6h2v2H9zM7 8h2v1H7z"/></svg>'
    },
    LD: {
      name: "LD", move: "ZOOMIE DASH", dmg: 13, hp: 85,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#3b2314" d="M2 2h3v4H2zm9 0h3v4h-3z"/><path fill="#a9714b" d="M4 3h8v6H4zM4 9h8v2H4zM4 11h3v4H4zm5 0h3v4h-3z"/><path fill="#3b2314" d="M5 7h1v2H5zM5 10h1v2H5zM10 7h1v2H10zM10 10h1v2H10zM7 10h2v1H7z"/><path fill="#181a1f" d="M7 8h2v1H7z"/><path fill="#ffd166" d="M5 5h2v2H5zM9 5h2v2H9z"/></svg>'
    },
    MIA: {
      name: "MIA", move: "HAWKSLAYER", dmg: 28, hp: 130,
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

  const DEFAULT_STATE = {
    xp: 0, lvl: 1, rupees: 15, treats: 5, balls: 0, ballFound: false, cheese: 0, inventory: [], petHp: {}, shopCat: "CASSINI", player: null, floor: 1, maxFloor: 1,
    lead: "LOLA", party: new Array("LOLA"), badges: new Array(), recruiterMode: false
  };

  const state = Object.assign({}, DEFAULT_STATE, JSON.parse(localStorage.getItem("lolasys_rpg") || "null"));
  state.recruiterMode = true; // every page is open to everyone; the game only adds bonuses
  state.lvl = 1 + Math.floor(state.xp / 40); // recompute on load so older saves level correctly
  state.balls = Math.max(0, state.balls || 0); // ball inventory (older saves have none)
  state.ballFound = !!state.ballFound; // Lou's Ball is unique: once found it never spawns again
  state.cheese = Math.max(0, state.cheese || 0); // fishing bait bought from Cassini
  state.player = (state.player && typeof state.player === "object") ? state.player : null; // created character (null = show intro creator)
  state.inventory = Array.isArray(state.inventory) ? state.inventory.filter(it => it && it.id && it.qty > 0) : [];
  state.petHp = (state.petHp && typeof state.petHp === "object") ? state.petHp : {};
  Object.keys(DEX).forEach(id => { const max = DEX[id].hp; const cur = state.petHp[id]; state.petHp[id] = (typeof cur === "number") ? Math.max(0, Math.min(max, cur)) : max; });
  state.shopCat = state.shopCat === "LUCI" ? "LUCI" : "CASSINI";
  { const fc = state.badges.length >= 2 && (state.party.includes("CASSINI") || state.party.includes("LUCI") || state.shopCat === "LUCI");
    if (state.shopCat === "LUCI" && !fc) state.shopCat = "CASSINI";
    if (state.party.includes(state.shopCat) && fc && state.shopCat === "CASSINI") state.shopCat = "LUCI"; }

  function save() {
    state.lvl = 1 + Math.floor(state.xp / 40);
    localStorage.setItem("lolasys_rpg", JSON.stringify(state));
    syncNavLocks();
    window.dispatchEvent(new CustomEvent("lolasys:rpg-update", { detail: state }));
  }

  const SELL_VALUES = { bluegill: 8, trout: 20, golden_koi: 75, boot: 1, truffle: 25 };
  function addItem(id, n = 1) { const e = state.inventory.find(i => i.id === id); if (e) e.qty += n; else state.inventory.push({ id, qty: n }); save(); }
  function removeItem(id, n = 1) { const e = state.inventory.find(i => i.id === id); if (!e) return 0; const took = Math.min(n, e.qty); e.qty -= took; if (e.qty <= 0) state.inventory = state.inventory.filter(i => i.id !== id); save(); return took; }
  function countItem(id) { const e = state.inventory.find(i => i.id === id); return e ? e.qty : 0; }
  function sellAll() { let total = 0; state.inventory.forEach(i => { total += (SELL_VALUES[i.id] || 0) * i.qty; }); if (total > 0) { state.rupees += total; state.inventory = state.inventory.filter(i => !SELL_VALUES[i.id]); save(); } return total; }

  function shopSister() { return state.shopCat === "LUCI" ? "LUCI" : "CASSINI"; }
  function swapSisters() {
    const atShop = shopSister();
    const other = atShop === "CASSINI" ? "LUCI" : "CASSINI";
    if (other === "LUCI" && !isFullClear()) return false;
    if (!state.party.includes(atShop)) state.party.push(atShop);
    if (state.party.includes(other)) state.party = state.party.filter(id => id !== other);
    if (state.lead === other) state.lead = atShop;
    state.shopCat = other;
    save();
    return true;
  }

  const isFullClear = () => state.badges.length >= 2 && (state.party.includes("CASSINI") || state.party.includes("LUCI") || state.shopCat === "LUCI");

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
    save();
    if (customMsg) openModal({ tag: "NEW COMPANION", title: `${id} JOINED!`, body: customMsg });
    return true;
  }

  function syncNavLocks() {
    document.querySelectorAll(".nav__link").forEach(link => {
      const href = link.getAttribute("href") || "";
      const key = href.includes("resume") ? "resume" : href.includes("videos") ? "videos" : null;
      if (!key) return;
      const open = key === "videos" ? state.badges.includes("videos") : (state.recruiterMode || state.badges.includes(key));
      link.classList.toggle("is-locked", !open);
      link.onclick = open ? null : (e) => {
        e.preventDefault();
        openModal({
          tag: "SEALED TAB", title: `${key.toUpperCase()} LOCKED`,
          body: `🎬 Oona guards the Videos vault. Talk to her by the Videos building. Reach Floor 2 or pay her 25 Rupees to get in.`,
          actions: new Array({ label: "💰 PAY OONA (25R)", fn: () => { if (state.rupees >= 25 && !state.badges.includes("videos")) { state.rupees -= 25; unlockBadge("videos"); } } })
        });
      };
    });
  }

  function openModal({ tag = "HUB", title, body, actions = new Array(), onClose = null }) {
    const layer = document.querySelector(".overlay-layer") || document.body;
    const old = layer.querySelector(".rpg-modal");
    if (old) old.remove();

    const win = document.createElement("aside");
    win.className = "float-win rpg-modal";
    Object.assign(win.style, {
      left: `${Math.max(12, Math.round(window.innerWidth / 2 - 165))}px`,
      top: "86px", width: "330px", minHeight: "150px", zIndex: "140"
    });
    win.innerHTML = `
      <div class="win-bar"><span style="color:#ffd166">${tag} // ${title}</span><button class="win-btn" data-x>✕</button></div>
      <div style="padding:10px;font-size:.73rem;line-height:1.45;display:flex;flex-direction:column;gap:8px">
        <div>${body}</div>
        <div class="rpg-acts" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"></div>
      </div>`;

    let modalClosed = false;
    const doClose = () => { if (modalClosed) return; modalClosed = true; win.remove(); if (onClose) onClose(); };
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
  const NPCS = {
    CASSINI: () => {
      if (state.party.includes("CASSINI") && !isFullClear()) {
        return openModal({
          tag: "THE WANDERING PAW", title: "STALL'S CLOSED",
          body: `🐱 <em>"I'm walking with you now, remember? The stall stays closed until Luci minds it. Earn both badges — the Resume stamp and the Videos vault — and she'll take over."</em><br>Badges: <b>${state.badges.length}/2</b>`,
          actions: new Array()
        });
      }
      if (shopSister() === "LUCI" && isFullClear()) {
        return openModal({
          tag: "THE WANDERING PAW", title: "LUCI ON DUTY",
          body: `🐈‍⬛ <em>"Mrrp. Cassini's out with you, so I'm minding the stall. Black and white, no red."</em><br>Rupees: <b>${state.rupees}</b> | Treats: <b>${state.treats}</b> | Cheese: <b>${state.cheese || 0}</b>`,
          actions: new Array({ label: "🎁 FREE LUCI TREAT", fn: () => { state.treats++; save(); } }, { label: "🧀 BUY CHEESE (20R)", keepOpen: true, fn: () => { if (state.rupees >= 20) { state.rupees -= 20; state.cheese = (state.cheese || 0) + 1; save(); talkNPC("CASSINI"); } } }, { label: "🧪 BUY TONIC (15R)", keepOpen: true, fn: () => { if (state.rupees >= 15) { state.rupees -= 15; addItem("tonic", 1); talkNPC("CASSINI"); } } }, { label: "✨ BUY ELIXIR (40R)", keepOpen: true, fn: () => { if (state.rupees >= 40) { state.rupees -= 40; addItem("elixir", 1); talkNPC("CASSINI"); } } }, { label: "💊 BUY REVIVE TONIC (30R)", keepOpen: true, fn: () => { if (state.rupees >= 30) { state.rupees -= 30; addItem("revive_tonic", 1); talkNPC("CASSINI"); } } }, { label: "🎣 BUY FISHING ROD (30R)", keepOpen: true, fn: () => { if (state.rupees >= 30 && !state.inventory.some(i => i.id === "rod")) { state.rupees -= 30; addItem("rod", 1); talkNPC("CASSINI"); } } }, { label: "💰 SELL FISH & FINDS", keepOpen: true, fn: () => { sellAll(); talkNPC("CASSINI"); } }, { label: "🔄 SWAP SHIFTS (LUCI WALKS WITH YOU)", keepOpen: true, fn: () => { if (swapSisters()) talkNPC("CASSINI"); } })
        });
      }
      const acts = new Array({
        label: "🍖 BUY TREAT (10R)", keepOpen: true,
        fn: () => { if (state.rupees >= 10) { state.rupees -= 10; state.treats++; save(); talkNPC("CASSINI"); } }
      });
      acts.push({
        label: "🧀 BUY CHEESE (20R)", keepOpen: true,
        fn: () => { if (state.rupees >= 20) { state.rupees -= 20; state.cheese = (state.cheese || 0) + 1; save(); talkNPC("CASSINI"); } }
      });
      acts.push({
        label: "🎣 BUY FISHING ROD (30R)", keepOpen: true,
        fn: () => { if (state.rupees >= 30 && !state.inventory.some(i => i.id === "rod")) { state.rupees -= 30; addItem("rod", 1); talkNPC("CASSINI"); } }
      });
      acts.push({
        label: "🧪 BUY TONIC (15R)", keepOpen: true,
        fn: () => { if (state.rupees >= 15) { state.rupees -= 15; addItem("tonic", 1); talkNPC("CASSINI"); } }
      });
      acts.push({
        label: "✨ BUY ELIXIR (40R)", keepOpen: true,
        fn: () => { if (state.rupees >= 40) { state.rupees -= 40; addItem("elixir", 1); talkNPC("CASSINI"); } }
      });
      acts.push({
        label: "💊 BUY REVIVE TONIC (30R)", keepOpen: true,
        fn: () => { if (state.rupees >= 30) { state.rupees -= 30; addItem("revive_tonic", 1); talkNPC("CASSINI"); } }
      });
      acts.push({
        label: "💰 SELL FISH & FINDS", keepOpen: true,
        fn: () => { sellAll(); talkNPC("CASSINI"); }
      });
      if (isFullClear()) acts.push({ label: "🔄 SWAP SHIFTS (CASSINI WALKS WITH YOU)", keepOpen: true, fn: () => { if (swapSisters()) talkNPC("CASSINI"); } });
      if (!state.party.includes("CASSINI") && !isFullClear()) {
        acts.unshift({
          label: "🐟 RECRUIT CASSINI (3 TREATS)",
          fn: () => { if (state.treats >= 3) { state.treats -= 3; recruitPet("CASSINI"); } }
        });
      }
      openModal({
        tag: "KHAJIIT CARAVAN", title: "THE WANDERING PAW",
        body: `🐱 <em>"Rupees from the Wilds buy treats and cheese. Or trade me 3 Treats and I'll walk beside you. Cheese also works well as pond bait."</em><br>Rupees: <b>${state.rupees}</b> | Treats: <b>${state.treats}</b> | Cheese: <b>${state.cheese || 0}</b>`,
        actions: acts
      });
    },
    KARI: () => {
      const done = state.badges.includes("resume");
      const hpLines = state.party.map(id => { const cur = state.petHp[id] ?? DEX[id].hp; return `${id}: <b>${cur}/${DEX[id].hp}</b>`; }).join("<br>");
      const hurt = state.party.some(id => (state.petHp[id] ?? DEX[id].hp) < DEX[id].hp);
      const acts = new Array();
      if (hurt) acts.push({ label: "🏥 REST & RECOVER (FREE)", keepOpen: true, fn: () => { state.party.forEach(id => { state.petHp[id] = DEX[id].hp; }); save(); talkNPC("KARI"); } });
      if (!done && state.lvl >= 2) acts.push({ label: "🔓 STAMP RESUME TAB", fn: () => unlockBadge("resume") });
      openModal({
        tag: "ARCHIVIST NPC", title: "KARI // SCROLL KEEPER",
        body: `📜 <em>"${hurt ? "You look like you've been rolling in the wrong grass. Lie down and I'll patch the pack up." : "The Resume archive is always open to visitors. Jobs come first."}"</em><br>${hpLines}${!done && state.lvl < 2 ? `<br>Reach <b>Level 2</b> (40 XP) and I'll stamp your Codex officially. Current: <b>LV.${state.lvl} (${state.xp} XP)</b>` : ""}`,
        actions: acts
      });
    },
    OONA: () => {
      const done = state.badges.includes("videos");
      openModal({
        tag: "TAPE MASTER NPC", title: "OONA // MINIDV KEEPER",
        body: done ? `📼 <em>"The Footage Vault is unsealed! Check out Dame Time &amp; Lola's MiniDV archive."</em>`
          : `📼 <em>"Finish a <b>Meadow run</b> (or pay 25 Rupees) to unseal the <b>VIDEOS</b> tab!"</em><br>Max Floor: <b>F${state.maxFloor}</b> | Rupees: <b>${state.rupees}</b>`,
        actions: !done && (state.maxFloor >= 2 || state.rupees >= 25) ? new Array({
          label: "🔓 UNSEAL VIDEOS TAB",
          fn: () => { if (state.maxFloor < 2) state.rupees -= 25; unlockBadge("videos"); }
        }) : new Array()
      });
    },
    HUNTER: () => openModal({
      tag: "RIFT WARDEN", title: "HUNTER // BOUNTY BOARD",
      body: `🗡️ <em>"Step onto the blue portal to enter the Wilds, grind monsters, catch wild pets (Mia spawns on F3+), and warp home!"</em>`,
      actions: new Array({ label: "🌀 ENTER WILDS", fn: () => document.querySelector('.nav__link[href*="game"]')?.click() })
    })
  };

  const talkNPC = (id) => NPCS[id]?.();

  function startBattle({ foeName, baseHp = 24, catchPet = null, isFloorBoss = false, onVictory = null }) {
    const scale = 1 + (state.floor - 1) * 0.35;
    const maxHp = Math.round(baseHp * scale);
    let hp = maxHp;
    let pendingBoss = false, pendingBossFromCatch = false;
    function enemyHit(prefix) {
      const foeDmg = Math.round((isFloorBoss ? 11 : 7) + (state.floor - 1) * 2 + Math.random() * 4);
      const hitId = state.lead;
      state.petHp[hitId] = Math.max(0, (state.petHp[hitId] ?? DEX[hitId].hp) - foeDmg);
      let msg = `${prefix} ${foeName} hits back for ${foeDmg}!`;
      if (state.petHp[hitId] <= 0) {
        const next = state.party.find(id => id !== hitId && (state.petHp[id] ?? DEX[id].hp) > 0);
        if (next) { state.lead = next; msg += ` ${hitId} is down! Go, ${next}!`; }
        else { save(); renderDefeat(); return; }
      }
      save(); render(msg);
    }
    function renderDefeat() {
      openModal({
        tag: "WIPED OUT", title: `${foeName} WINS`,
        body: `💥 <em>"Your whole pack is down…"</em><br>Kari patched everyone up to a quarter health and sent you home. Rest up, heal up, and come back stronger.`,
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
      const lead = DEX[state.lead] || DEX.LOLA;
      const foeSvg = catchPet && DEX[catchPet] ? DEX[catchPet].svg : '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="3" y="4" width="10" height="9" fill="#e63946"/><rect x="5" y="7" width="2" height="3" fill="#ffd166"/><rect x="9" y="7" width="2" height="3" fill="#ffd166"/></svg>';
      const acts = new Array();

      if (hp > 0) {
        acts.push({
          label: `⚔ ${lead.move}`, keepOpen: true,
          fn: () => {
            const dmg = lead.dmg + state.lvl * 2 + Math.floor(Math.random() * 5);
            hp -= dmg;
            if (hp <= 0) {
              const xpGain = Math.round(18 * scale), rGain = Math.round(8 * scale);
              state.xp += xpGain; state.rupees += rGain;
              if (isFloorBoss) pendingBoss = true;
              save();
              render(`✨ Victory! +${xpGain} XP & +${rGain} Rupees${isFloorBoss ? ` • Unlocked Floor ${state.floor + 1}!` : "!"}`);
            } else {
              enemyHit(`${lead.name} used ${lead.move} for ${dmg} DMG!`);
            }
          }
        });
        if (catchPet && !state.party.includes(catchPet)) {
          acts.push({
            label: `🐟 THROW TREAT (${state.treats})`, keepOpen: true,
            fn: () => {
              if (state.treats <= 0) return render("Out of Treats! Buy more from Cassini in Town.");
              state.treats--;
              const catchChance = Math.min(0.95, (hp <= maxHp * 0.65 ? 0.85 : 0.45) + (catchPet === "TRUDIE" ? 0.15 : 0));
              if (Math.random() < catchChance) {
                if (isFloorBoss) { pendingBoss = true; pendingBossFromCatch = true; }
                recruitPet(catchPet); hp = 0;
                render(`🎉 GOTCHA! ${catchPet} joined your pack!${isFloorBoss ? ` • Unlocked Floor ${state.floor + 1}!` : ""}`);
              } else {
                enemyHit(`💨 ${catchPet} broke free!`);
              }
            }
          });
        }
        acts.push({
          label: "🔄 SWAP PET", keepOpen: true,
          fn: () => {
            if (state.party.length < 2) { render("No one to swap to!"); return; }
            for (let i = 0; i < state.party.length; i++) {
              state.lead = state.party[(state.party.indexOf(state.lead) + 1) % state.party.length];
              if ((state.petHp[state.lead] ?? DEX[state.lead].hp) > 0) break;
            }
            enemyHit(`Go, ${state.lead}!`);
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
          <div style="color:#95d5b2;margin:4px 0">Lead: <b>${lead.name}</b> (LV.${state.lvl}) • HP: <b>${state.petHp[state.lead] ?? lead.hp}/${lead.hp}</b> • Treats: <b>${state.treats}</b></div>
          <div style="background:#000;border:1px solid #2d6a4f;padding:6px;color:#f1faee">${log}</div>`,
        actions: acts,
        onClose: (hp <= 0 && pendingBoss) ? applyBossClear : null
      });
    };
    if ((state.petHp[state.lead] ?? DEX[state.lead].hp) <= 0) {
      const healthy = state.party.find(id => (state.petHp[id] ?? DEX[id].hp) > 0);
      if (healthy) state.lead = healthy;
      else { renderDefeat(); return; }
    }
    if (isFloorBoss) {
      const foeDmg = Math.round(11 + (state.floor - 1) * 2 + Math.random() * 4);
      const hitId = state.lead;
      state.petHp[hitId] = Math.max(0, (state.petHp[hitId] ?? DEX[hitId].hp) - foeDmg);
      let openMsg = `💥 ${foeName} strikes first for ${foeDmg}!`;
      if (state.petHp[hitId] <= 0) {
        const next = state.party.find(id => id !== hitId && (state.petHp[id] ?? DEX[id].hp) > 0);
        if (next) { state.lead = next; openMsg += ` ${hitId} is down! Go, ${next}!`; }
        else { save(); renderDefeat(); return; }
      }
      save();
      render(`${openMsg}\nA wild ${foeName} (F${state.floor}) attacks!`);
      return;
    }
    render(`A wild ${foeName} (F${state.floor}) attacks!`);
  }

  document.addEventListener("DOMContentLoaded", syncNavLocks);
  return { state, DEX, LOOKS, SELL_VALUES, addItem, removeItem, countItem, sellAll, save, isFullClear, unlockBadge, recruitPet, syncNavLocks, openModal, talkNPC, startBattle };
})();