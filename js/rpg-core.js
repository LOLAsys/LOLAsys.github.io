window.LolaRPG = (() => {
  const DEX = {
    LOLA: {
      name: "LOLA", move: "BORK WAVE", dmg: 8,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#181a1f" d="M2 2h3v4H2zm9 0h3v4h-3zM4 3h8v7H4zM3 8h10v3H3z"/><path fill="#f1faee" d="M7 8h2v3H7zM4 11h3v4H4zm5 0h3v4h-3z"/><path fill="#181a1f" d="M7 8h2v1H7z"/><path fill="#8b4513" d="M5 6h2v2H5zM9 6h2v2H9z"/></svg>'
    },
    CASSINI: {
      name: "CASSINI", move: "SKOOMA SLASH", dmg: 11,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#4b5563" d="M2 1h3v4H2zm9 0h3v4h-3zM4 3h8v6H4z"/><path fill="#e5e7eb" d="M7 8h2v2H7z"/><path fill="#d1d5db" d="M4 9h8v2H4zM4 11h3v4H4zm5 0h3v4h-3z"/><path fill="#38bdf8" d="M5 5h2v2H5zM9 5h2v2H9z"/><path fill="#f9a8d4" d="M7 8h2v1H7z"/></svg>'
    },
    SHARK: {
      name: "SHARK", move: "TIDAL BITE", dmg: 12,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#8b5a2b" d="M2 3h3v3H2zm9 0h3v3h-3z"/><path fill="#2f4f4f" d="M7 0h2l-1 3H7z"/><path fill="#b07d48" d="M4 3h8v6H4z"/><path fill="#deb887" d="M4 9h8v2H4zM4 11h3v4H4zm5 0h3v4h-3z"/><path fill="#181a1f" d="M5 6h2v2H5zM9 6h2v2H9zM7 8h2v1H7z"/></svg>'
    },
    LD: {
      name: "LD", move: "ZOOMIE DASH", dmg: 13,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#3b2314" d="M2 2h3v4H2zm9 0h3v4h-3z"/><path fill="#a9714b" d="M4 3h8v6H4zM4 9h8v2H4zM4 11h3v4H4zm5 0h3v4h-3z"/><path fill="#3b2314" d="M5 7h1v3H5zM10 7h1v3H10zM7 10h2v1H7z"/><path fill="#181a1f" d="M7 8h2v1H7z"/><path fill="#ffd166" d="M5 5h2v2H5zM9 5h2v2H9z"/></svg>'
    },
    MIA: {
      name: "MIA", move: "HAWKSLAYER", dmg: 28,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#b07d48" d="M2 2h3v4H2zm9 0h3v4h-3zM4 3h3v4H4z"/><path fill="#f1faee" d="M5 3h7v6H5zM4 9h8v2H4zM4 11h3v4H4zm5 0h3v4h-3z"/><path fill="#b07d48" d="M9 8h3v3H9z"/><path fill="#181a1f" d="M6 6h2v2H6zM9 6h2v2H9zM7 8h2v1H7z"/></svg>'
    },
    LOU: {
      name: "LOU", move: "FETCH!", dmg: 9,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#b5651d" d="M2 0h3l-1 4H2zM11 0h3v4h-2L11 0z"/><path fill="#cd8500" d="M4 4h8v5H4z"/><path fill="#deb887" d="M5 9h6v2H5zM5 11h2v4H5zm4 0h2v4H9z"/><path fill="#181a1f" d="M7 8h2v1H7z"/><path fill="#181a1f" d="M5 6h2v2H5zM9 6h2v2H9z"/></svg>'
    },
    TRUDIE: {
      name: "TRUDIE", move: "SNUFFLE", dmg: 7,
      svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#3b2f2f" d="M2 1h3v6H2zm9 0h3v6h-3z"/><path fill="#d9c7a7" d="M4 2h8v7H4zM4 9h8v2H4z"/><path fill="#f4e9d8" d="M7 6h2v3H7zM4 11h3v4H4zm5 0h3v4h-3z"/><path fill="#181a1f" d="M5 5h2v2H5zM9 5h2v2H9zM7 7h2v1H7z"/></svg>'
    }
  };

  const DEFAULT_STATE = {
    xp: 0, lvl: 1, rupees: 15, treats: 5, balls: 0, ballFound: false, floor: 1, maxFloor: 1,
    lead: "LOLA", party: new Array("LOLA"), badges: new Array(), recruiterMode: false
  };

  const state = Object.assign({}, DEFAULT_STATE, JSON.parse(localStorage.getItem("lolasys_rpg") || "null"));
  state.recruiterMode = true; // every page is open to everyone; the game only adds bonuses
  state.lvl = 1 + Math.floor(state.xp / 40); // recompute on load so older saves level correctly
  state.balls = Math.max(0, state.balls || 0); // ball inventory (older saves have none)
  state.ballFound = !!state.ballFound; // Lou's Ball is unique: once found it never spawns again

  function save() {
    state.lvl = 1 + Math.floor(state.xp / 40);
    localStorage.setItem("lolasys_rpg", JSON.stringify(state));
    syncNavLocks();
    window.dispatchEvent(new CustomEvent("lolasys:rpg-update", { detail: state }));
  }

  const isFullClear = () => state.badges.length >= 2 && state.party.includes("CASSINI");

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
      const open = state.recruiterMode || state.badges.includes(key);
      link.classList.toggle("is-locked", !open);
      link.onclick = open ? null : (e) => {
        e.preventDefault();
        openModal({
          tag: "SEALED TAB", title: `${key.toUpperCase()} LOCKED`,
          body: `Find the tiny <b>vine</b> in the bottom-left corner, or run the <b>Meadow</b> to the scroll (or use Recruiter Skip).`,
          actions: new Array({ label: "⚡ RECRUITER UNLOCK ALL", fn: () => { state.recruiterMode = true; save(); } })
        });
      };
    });
  }

  function openModal({ tag = "HUB", title, body, actions = new Array() }) {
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

    const box = win.querySelector(".rpg-acts");
    actions.forEach(a => {
      const b = document.createElement("button");
      b.className = "win-btn"; b.textContent = a.label;
      b.onclick = () => { a.fn(); if (!a.keepOpen) win.remove(); };
      box.appendChild(b);
    });
    const closeBtn = document.createElement("button");
    closeBtn.className = "win-btn"; closeBtn.textContent = "CLOSE";
    closeBtn.onclick = () => win.remove();
    box.appendChild(closeBtn);
    win.querySelector("[data-x]").onclick = () => win.remove();
    layer.appendChild(win);
  }
  const NPCS = {
    CASSINI: () => {
      if (isFullClear()) {
        return openModal({
          tag: "EASTER EGG KEEPER", title: "LUCI (LUCIFER) ON DUTY",
          body: `🐈‍⬛ <em>"Mrrp! Cassini joined your party, so Luci minds the stall now. Pure black &amp; white—no red!"</em><br>Rupees: <b>${state.rupees}</b> | Treats: <b>${state.treats}</b>`,
          actions: new Array({ label: "🎁 FREE LUCI TREAT", fn: () => { state.treats++; save(); } })
        });
      }
      const acts = new Array({
        label: "🍖 BUY TREAT (10R)", keepOpen: true,
        fn: () => { if (state.rupees >= 10) { state.rupees -= 10; state.treats++; save(); talkNPC("CASSINI"); } }
      });
      if (!state.party.includes("CASSINI")) {
        acts.unshift({
          label: "🐟 RECRUIT CASSINI (3 TREATS)",
          fn: () => { if (state.treats >= 3) { state.treats -= 3; recruitPet("CASSINI"); } }
        });
      }
      openModal({
        tag: "KHAJIIT CARAVAN", title: "CASSINI HAS WARES",
        body: `🐱 <em>"Bring Rupees from the Wilds for Treats—or offer 3 Treats so Cassini walks beside Lola!"</em><br>Rupees: <b>${state.rupees}</b> | Treats: <b>${state.treats}</b>`,
        actions: acts
      });
    },
    KARI: () => {
      const done = state.badges.includes("resume");
      openModal({
        tag: "ARCHIVIST NPC", title: "KARI // SCROLL KEEPER",
        body: done ? `📜 <em>"The Resume tab is unsealed! Inspect the Lorem Ipsum Codex anytime."</em>`
          : `📜 <em>"Reach <b>LV.2</b> (40 XP) in the Meadow, and I will unseal the <b>RESUME</b> tab!"</em><br>Current: <b>LV.${state.lvl} (${state.xp} XP)</b>`,
        actions: !done && state.lvl >= 2 ? new Array({ label: "🔓 UNSEAL RESUME TAB", fn: () => unlockBadge("resume") }) : new Array()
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
              if (isFloorBoss) { state.floor++; state.maxFloor = Math.max(state.maxFloor, state.floor); }
              save();
              if (isFloorBoss && onVictory) onVictory();
              render(`✨ Victory! +${xpGain} XP & +${rGain} Rupees${isFloorBoss ? ` • Unlocked Floor ${state.floor}!` : "!"}`);
            } else {
              render(`${lead.name} used ${lead.move} for ${dmg} DMG!`);
            }
          }
        });
        if (catchPet && !state.party.includes(catchPet)) {
          acts.push({
            label: `🐟 THROW TREAT (${state.treats})`, keepOpen: true,
            fn: () => {
              if (state.treats <= 0) return render("Out of Treats! Buy more from Cassini in Town.");
              state.treats--;
              if (Math.random() < (hp <= maxHp * 0.65 ? 0.85 : 0.45)) {
                if (isFloorBoss) { state.floor++; state.maxFloor = Math.max(state.maxFloor, state.floor); state.xp += Math.round(18 * scale); state.rupees += Math.round(8 * scale); }
                recruitPet(catchPet); hp = 0;
                if (isFloorBoss && onVictory) onVictory();
                render(`🎉 GOTCHA! ${catchPet} joined your pack!${isFloorBoss ? ` • Unlocked Floor ${state.floor}!` : ""}`);
              } else {
                save(); render(`💨 ${catchPet} broke free! Weaken it first!`);
              }
            }
          });
        }
        acts.push({
          label: "🔄 SWAP PET", keepOpen: true,
          fn: () => {
            state.lead = state.party[(state.party.indexOf(state.lead) + 1) % state.party.length];
            save(); render(`Go, ${state.lead}!`);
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
          <div style="color:#95d5b2;margin:4px 0">Lead: <b>${lead.name}</b> (LV.${state.lvl}) • Treats: <b>${state.treats}</b></div>
          <div style="background:#000;border:1px solid #2d6a4f;padding:6px;color:#f1faee">${log}</div>`,
        actions: acts
      });
    };
    render(`A wild ${foeName} (F${state.floor}) attacks!`);
  }

  document.addEventListener("DOMContentLoaded", syncNavLocks);
  return { state, DEX, save, isFullClear, unlockBadge, recruitPet, syncNavLocks, openModal, talkNPC, startBattle };
})();