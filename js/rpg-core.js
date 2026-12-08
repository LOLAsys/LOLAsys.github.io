window.LolaRPG = (() => {
  const DEX = {
    LOLA: {
      name: "LOLA", species: "Paladin Pup", move: "BORK WAVE", dmg: 8,
      svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#181a1f" d="M2 2h2v3H2zm6 0h2v3h-2zM3 3h6v6H3zM2 6h8v3H2z"/><path fill="#f1faee" d="M5 6h2v3H5zM3 10h2v2H3zm4 0h2v2H7z"/><path fill="#e63946" d="M3 8h6v1H3z"/><path fill="#8b4513" d="M4 5h1v1H4zm3 0h1v1H7z"/><circle cx="6" cy="9.5" r="1" fill="#ffd166"/></svg>'
    },
    CASSINI: {
      name: "CASSINI", species: "Khajiit Rogue", move: "SKOOMA SLASH", dmg: 11,
      svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#4b5563" d="M2 1h2v3H2zm6 0h2v3h-2zM3 3h6v5H3z"/><path fill="#e5e7eb" d="M5 6h2v2H5z"/><path fill="#d1d5db" d="M3 8h6v2H3zM3 10h2v2H3zm4 0h2v2H7z"/><path fill="#38bdf8" d="M4 4h1v1H4zm3 0h1v1H7z"/><path fill="#f9a8d4" d="M6 6h1v1H6z"/></svg>'
    },
    SHARK: {
      name: "SHARK", species: "Chomp Hound", move: "TIDAL BITE", dmg: 12,
      svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#8b5a2b" d="M2 3h2v2H2zm6 0h2v2h-2z"/><path fill="#2f4f4f" d="M5 0h2l-1 2H5z"/><path fill="#b07d48" d="M3 3h6v5H3z"/><path fill="#deb887" d="M3 8h6v1H3zM3 9h2v3H3zm4 0h2v3H7z"/><path fill="#219ebc" d="M3 7h6v1H3z"/><path fill="#181a1f" d="M4 5h1v1H4zm3 0h1v1H7zM5 6h2v1H5z"/></svg>'
    },
    LD: {
      name: "LD", species: "Forest Ranger", move: "ZOOMIE DASH", dmg: 13,
      svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#3b2314" d="M2 2h2v3H2zm6 0h2v3h-2z"/><path fill="#a9714b" d="M3 3h6v5H3zM3 9h2v3H3zm4 0h2v3H7z"/><path fill="#3b2314" d="M4 3h1v5H4zM7 3h1v5H7zM5 4h2v1H5z"/><path fill="#2d6a4f" d="M3 8h6v1H3z"/><path fill="#f1faee" d="M5 6h2v2H5z"/><path fill="#ffd166" d="M4 4h1v1H4zm3 0h1v1H7z"/></svg>'
    },
    MIA: {
      name: "MIA", species: "21-Yr Swamp Alpha (JRT)", move: "HAWKSLAYER", dmg: 28,
      svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#b07d48" d="M2 2h2v3H2zm6 0h2v3h-2zM3 3h2v3H3z"/><path fill="#f1faee" d="M5 3h4v6H5zM3 6h6v3H3zM3 9h2v3H3zm4 0h2v3H7z"/><path fill="#b07d48" d="M6 6h3v2H6z"/><path fill="#181a1f" d="M4 5h1v1H4zm3 0h1v1H7zm-1 2h1v1H6z"/></svg>'
    },
    LOU: {
      name: "LOU", species: "Tan Mut", move: "FETCH!", dmg: 9,
      svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#b5651d" d="M2 1h2l-1 3H2zM8 1h2v3H9L8 1z"/><path fill="#cd8500" d="M3 3h6v4H3z"/><path fill="#deb887" d="M4 7h4v2H4zM4 9h1v3H4zm2 0h1v3H6zm2 0h1v3H8z"/><path fill="#8b4513" d="M5 6h2v1H5z"/><path fill="#181a1f" d="M4 4h1v1H4zm3 0h1v1H7z"/><circle cx="10" cy="10" r="1.5" fill="#e63946"/><path fill="#f1faee" d="M9 9h2v1H9z"/></svg>'
    },
    TRUDIE: {
      name: "TRUDIE", species: "Truffle Doodle", move: "SNUFFLE", dmg: 7,
      svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#3b2f2f" d="M2 1h2v4H2zm6 0h2v4h-2z"/><path fill="#d9c7a7" d="M3 2h6v6H3z"/><path fill="#f4e9d8" d="M5 5h2v3H5zM3 9h2v2H3zm4 0h2v2H7z"/><path fill="#2a9d8f" d="M3 8h6v1H3z"/><path fill="#181a1f" d="M4 4h1v1H4zm3 0h1v1H7zM5 6h2v1H5z"/><circle cx="6" cy="11" r="1" fill="#5c3a21"/></svg>'
    }
  };

  const DEFAULT_STATE = {
    xp: 0, lvl: 1, rupees: 15, treats: 5, floor: 1, maxFloor: 1,
    lead: "LOLA", party: new Array("LOLA"), badges: new Array(), recruiterMode: false
  };

  const state = Object.assign({}, DEFAULT_STATE, JSON.parse(localStorage.getItem("lolasys_rpg") || "null"));
  state.recruiterMode = true; // every page is open to everyone; the game only adds bonuses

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

  function startBattle({ foeName, baseHp = 24, catchPet = null, isFloorBoss = false }) {
    const scale = 1 + (state.floor - 1) * 0.35;
    const maxHp = Math.round(baseHp * scale);
    let hp = maxHp;

    const render = (log) => {
      const lead = DEX[state.lead] || DEX.LOLA;
      const foeSvg = catchPet && DEX[catchPet] ? DEX[catchPet].svg : '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><rect x="2" y="3" width="8" height="7" fill="#e63946"/><rect x="4" y="5" width="1" height="2" fill="#ffd166"/><rect x="7" y="5" width="1" height="2" fill="#ffd166"/></svg>';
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
                recruitPet(catchPet); hp = 0;
                render(`🎉 GOTCHA! ${catchPet} (${DEX[catchPet].species}) joined your pack!`);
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