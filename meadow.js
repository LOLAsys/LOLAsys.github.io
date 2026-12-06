window.spawnMeadow = function () {
  const root = document.querySelector(".overlay-layer");
  if (!root || root.querySelector(".meadow-win") || !window.LolaRPG) return;

  const RPG = window.LolaRPG;
  const st = RPG.state;

  const mWin = document.createElement("aside");
  mWin.className = "float-win meadow-win";
  mWin.innerHTML = `
    <div class="win-bar" id="mBar">
      <span style="color:#52b788">✥ PDX MEADOW [ISO]</span>
      <div style="display:flex;gap:3px">
        <button class="win-btn" id="shopBtn" title="Cassini / Luci Stall">🐱</button>
        <button class="win-btn is-on" id="wBtn">■ PLAY</button>
      </div>
    </div>
    <div class="meadow-stage" id="mStg">
      <svg viewBox="0 0 120 84" width="100%" height="100%" preserveAspectRatio="none" shape-rendering="crispEdges">
        <rect width="120" height="84" fill="#0d1b22"/>
        <polygon points="60,8 40,26 80,26" fill="#1d3557"/>
        <polygon points="60,8 52,15 57,17 60,14 64,17 68,15" fill="#f1faee"/>
        <polygon points="60,23 108,48 60,73 12,48" fill="#2d6a4f"/>
        <polygon points="60,25 104,48 60,71 16,48" fill="#40916c"/>
        <polygon points="34,36 86,60 82,62 30,38" fill="#219ebc"/>
        <polygon points="55,44 65,49 61,52 51,47" fill="#b07d48"/>
        <rect x="28" y="34" width="3" height="6" fill="#6f4e37"/>
        <polygon points="29,24 23,34 35,34" fill="#1b4332"/>
        <polygon points="29,19 25,27 33,27" fill="#2d6a4f"/>
        <rect x="76" y="34" width="8" height="3" fill="#b07d48"/>
      </svg>
      <div class="meadow-top-hud">
        <span class="meadow-goal" id="mGoal">★ Find: Tennis Ball</span>
        <span id="mScore">XP: ${st.xp}</span>
      </div>
      <div class="meadow-hud">
        <span id="mMsg">Lead: ${st.lead} (Click pet to swap)</span>
        <span id="mMod">PLAY</span>
      </div>
    </div>`;

  const stg = mWin.querySelector("#mStg");
  const wBtn = mWin.querySelector("#wBtn");
  const mMsg = mWin.querySelector("#mMsg");
  const mMod = mWin.querySelector("#mMod");
  const mGoal = mWin.querySelector("#mGoal");
  const mScore = mWin.querySelector("#mScore");

  mWin.querySelector("#shopBtn").onclick = () => RPG.talkNPC("CASSINI");

  let playMode = true, bridgeCd = 0, curObj = 0;
  let actors = new Array();
  const trail = Array.from({ length: 80 }, () => ({ u: 0.45, v: 0.55 }));

  const isoToPct = (u, v) => ({ x: ((60 + (u - v) * 48) / 120) * 100, y: ((23 + (u + v) * 25) / 84) * 100, z: Math.round((u + v) * 100) });
  const pctToIso = (xp, yp) => {
    const a = ((xp / 100) * 120 - 60) / 48, b = ((yp / 100) * 84 - 23) / 25;
    return { u: Math.max(0.06, Math.min(0.94, (a + b) / 2)), v: Math.max(0.06, Math.min(0.94, (b - a) / 2)) };
  };

  const popQuip = (el, txt) => {
    el.classList.remove("is-hopping"); void el.offsetWidth; el.classList.add("is-hopping");
    const old = el.querySelector(".pet-quip"); if (old) old.remove();
    const q = document.createElement("div"); q.className = "pet-quip"; q.textContent = txt;
    el.appendChild(q); setTimeout(() => q.remove(), 1400);
  };

  function syncParty() {
    stg.querySelectorAll(".iso-ent").forEach(e => e.remove());
    actors = st.party.map((id, idx) => {
      const def = RPG.DEX[id] || RPG.DEX.LOLA;
      const u = 0.45 - idx * 0.06, v = 0.55 - idx * 0.04;
      const el = document.createElement("div");
      el.className = "iso-ent";
      el.innerHTML = def.svg;
      el.onclick = (e) => {
        e.stopPropagation();
        st.lead = id;
        RPG.save();
        popQuip(el, `${id}: ${def.move}!`);
        mMsg.textContent = `Lead: ${id} (${def.species})`;
      };
      stg.appendChild(el);
      return { id, def, u, v, tu: u, tv: v, d: 1, el };
    });
    mScore.textContent = `XP: ${st.xp}`;
  }

  syncParty();
  window.addEventListener("lolasys:rpg-update", syncParty);

  const objs = new Array(
    { label: "Tennis Ball", quip: "🎾 +5 XP!", pts: 5, svg: '<svg viewBox="0 0 8 8" shape-rendering="crispEdges"><rect x="2" y="1" width="4" height="6" fill="#ffd166"/><rect x="1" y="2" width="6" height="4" fill="#ffd166"/></svg>' },
    { label: "Catnip Mouse", quip: "🐭 +5 XP!", pts: 5, svg: '<svg viewBox="0 0 8 8" shape-rendering="crispEdges"><rect x="2" y="3" width="4" height="3" fill="#adb5bd"/><rect x="1" y="2" width="2" height="2" fill="#f1faee"/></svg>' },
    { label: "Suspicious Bush", quip: "⚔️ AMBUSH!", pts: 0, battle: true, svg: '<svg viewBox="0 0 8 8" shape-rendering="crispEdges"><rect x="1" y="2" width="6" height="5" fill="#2d6a4f"/><rect x="2" y="3" width="2" height="1" fill="#e63946"/><rect x="5" y="3" width="2" height="1" fill="#e63946"/></svg>' },
    { label: "PDX Pinecone", quip: "🌲 +10 XP!", pts: 10, svg: '<svg viewBox="0 0 8 8" shape-rendering="crispEdges"><rect x="3" y="1" width="2" height="6" fill="#6f4e37"/><rect x="2" y="2" width="4" height="4" fill="#b07d48"/></svg>' }
  );

  const itemEl = document.createElement("div");
  itemEl.className = "iso-item"; stg.appendChild(itemEl);
  let itemPos = { u: 0.72, v: 0.34 };

  function nextObj() {
    const o = objs[curObj % objs.length];
    itemPos = { u: +(0.15 + Math.random() * 0.7).toFixed(2), v: +(0.15 + Math.random() * 0.7).toFixed(2) };
    const pt = isoToPct(itemPos.u, itemPos.v);
    Object.assign(itemEl.style, { left: `${pt.x}%`, top: `${pt.y}%`, zIndex: pt.z });
    itemEl.innerHTML = o.svg;
    mGoal.textContent = `★ ${o.label}`;
  }
  nextObj();

  const keys = {};
  window.addEventListener("keydown", e => { keys[e.key.toLowerCase()] = true; });
  window.addEventListener("keyup", e => { keys[e.key.toLowerCase()] = false; });

  wBtn.onclick = () => {
    playMode = !playMode;
    wBtn.textContent = playMode ? "■ PLAY" : "▶ AUTO";
    wBtn.classList.toggle("is-on", playMode);
    mMod.textContent = playMode ? "PLAY" : "AUTO";
  };

  stg.onclick = (e) => {
    if (!playMode) return;
    const r = stg.getBoundingClientRect();
    const iso = pctToIso(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
    const L = actors.find(a => a.id === st.lead) || actors[0];
    if (L) { L.tu = iso.u; L.tv = iso.v; }
  };

  (function loop() {
    if (!actors.length) return requestAnimationFrame(loop);
    const leadIdx = Math.max(0, actors.findIndex(a => a.id === st.lead));
    const L = actors[leadIdx];

    if (playMode) {
      let moved = false; const spd = 0.012;
      if (keys["w"] || keys["arrowup"]) { L.u -= spd; L.v -= spd; moved = true; }
      if (keys["s"] || keys["arrowdown"]) { L.u += spd; L.v += spd; moved = true; }
      if (keys["a"] || keys["arrowleft"]) { L.u -= spd; L.v += spd; L.d = -1; moved = true; }
      if (keys["d"] || keys["arrowright"]) { L.u += spd; L.v -= spd; L.d = 1; moved = true; }
      if (moved) {
        L.u = Math.max(0.06, Math.min(0.94, L.u)); L.v = Math.max(0.06, Math.min(0.94, L.v));
        L.tu = L.u; L.tv = L.v;
      } else {
        const du = L.tu - L.u, dv = L.tv - L.v, dist = Math.hypot(du, dv);
        if (dist > 0.01) { L.u += (du / dist) * Math.min(spd, dist); L.v += (dv / dist) * Math.min(spd, dist); L.d = (du - dv) >= 0 ? 1 : -1; moved = true; }
      }
      if (moved) { trail.unshift({ u: L.u, v: L.v }); if (trail.length > 80) trail.pop(); }

      let rank = 1;
      actors.forEach((pet, idx) => {
        if (idx === leadIdx) return;
        const t = trail[Math.min(trail.length - 1, rank * 11)];
        const du = t.u - pet.u, dv = t.v - pet.v;
        if (Math.hypot(du, dv) > 0.015) { pet.u += du * 0.12; pet.v += dv * 0.12; pet.d = (du - dv) >= 0 ? 1 : -1; }
        rank++;
      });
    } else {
      actors.forEach(a => {
        if (Math.random() < 0.015) { a.tu = 0.12 + Math.random() * 0.76; a.tv = 0.12 + Math.random() * 0.76; }
        const du = a.tu - a.u, dv = a.tv - a.v, dist = Math.hypot(du, dv);
        if (dist > 0.01) { a.u += (du / dist) * 0.004; a.v += (dv / dist) * 0.004; a.d = (du - dv) >= 0 ? 1 : -1; }
      });
    }

    if (Math.hypot(L.u - itemPos.u, L.v - itemPos.v) < 0.08) {
      const o = objs[curObj % objs.length];
      if (o.battle) {
        const rewardPet = !st.party.includes("SHARK") ? "SHARK" : null;
        RPG.startBattle({ foeName: rewardPet ? "WILD SHARK" : "MEADOW SLIME", baseHp: 22, catchPet: rewardPet });
      } else {
        st.xp += o.pts; RPG.save();
        mScore.textContent = `XP: ${st.xp}`;
      }
      mMsg.textContent = o.quip; popQuip(L.el, o.quip);
      curObj++; nextObj();
    }

    if (bridgeCd > 0) bridgeCd--;
    if (!bridgeCd && Math.abs(L.u - 0.5) < 0.07 && Math.abs(L.v - 0.5) < 0.07) {
      bridgeCd = 360; mMsg.textContent = "🌉 Crossed PDX Creek Bridge!"; popQuip(L.el, "🌉 Nice breeze!");
    }

    actors.forEach(a => {
      const pt = isoToPct(a.u, a.v);
      Object.assign(a.el.style, { left: `${pt.x}%`, top: `${pt.y}%`, zIndex: 10 + pt.z, transform: `scaleX(${a.d})` });
    });
    requestAnimationFrame(loop);
  })();

  root.appendChild(mWin);
  const p = JSON.parse(localStorage.getItem("lolasys_pos_m") || "null") || { x: 14, y: Math.max(80, window.innerHeight - 230) };
  Object.assign(mWin.style, { left: `${p.x}px`, top: `${p.y}px` });
  const bar = mWin.querySelector("#mBar");
  let drag = false, ox = 0, oy = 0;
  bar.onpointerdown = e => { if (e.target.tagName !== "BUTTON") { drag = true; ox = e.clientX - mWin.offsetLeft; oy = e.clientY - mWin.offsetTop; bar.setPointerCapture(e.pointerId); } };
  bar.onpointermove = e => { if (drag) { mWin.style.left = `${e.clientX - ox}px`; mWin.style.top = `${e.clientY - oy}px`; } };
  bar.onpointerup = e => { if (drag) { drag = false; bar.releasePointerCapture(e.pointerId); localStorage.setItem("lolasys_pos_m", JSON.stringify({ x: mWin.offsetLeft, y: mWin.offsetTop })); } };
};
