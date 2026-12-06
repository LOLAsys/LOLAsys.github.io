(function () {
  const STUDIO_HASH = "2e4b9cc2428beb7bff6a56c14d7304e472a23e890e91ef0a6b0b0380e89f9734"; // SHA-256 of the passcode (default: "friends")

  const s = document.createElement("style");
  s.textContent = `
    .overlay-layer{position:fixed;inset:0;pointer-events:none;z-index:110}
    .float-win{position:fixed;background:#070a09;border:3px solid #2d6a4f;box-shadow:5px 5px 0 #000;z-index:115;pointer-events:auto;font-family:'Courier New',monospace;color:#f1faee;user-select:none;resize:both;overflow:hidden;min-width:220px;min-height:150px}
    .win-bar{display:flex;justify-content:space-between;align-items:center;background:#111816;border-bottom:2px solid #2d6a4f;padding:3px 7px;font-size:.68rem;font-weight:bold;cursor:grab}
    .win-bar:active{cursor:grabbing}
    .win-btn{background:#2d6a4f;color:#fff;border:1px solid #52b788;padding:1px 6px;font-family:'Courier New',monospace;font-size:.66rem;font-weight:bold;cursor:pointer}
    .win-btn.is-on{background:#e63946;border-color:#ff8fa3}
    .minidv-win{width:224px;height:170px;display:flex;flex-direction:column;min-width:190px;min-height:130px}
    .minidv-body{position:relative;flex:1;padding:5px;display:flex;flex-direction:column;justify-content:space-between;font-size:.66rem;overflow:hidden}
    .minidv-screen{flex:1;border:1px dashed #263832;display:flex;align-items:center;justify-content:center;text-align:center;color:#8fa39c;overflow:hidden;background:#000}
    .minidv-screen.is-off{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;flex:none;border:0}
    .yt-bar{display:flex;gap:3px;margin-top:4px}
    .yt-in{flex:1;background:#111816;border:1px solid #2d6a4f;color:#f1faee;font-family:inherit;font-size:.62rem;padding:2px 4px;min-width:0}
    .win-bar{touch-action:none}
    .quest-toast{position:fixed;top:84px;left:50%;transform:translateX(-50%);background:#0a0e0d;color:#ffd166;border:2px solid #52b788;padding:4px 12px;font-family:'Courier New',monospace;font-size:.74rem;font-weight:bold;box-shadow:4px 4px 0 #000;z-index:130;pointer-events:none;white-space:nowrap}
    .vn{position:fixed;margin:1px;z-index:111;pointer-events:auto;border:1px solid #1b4332;background:linear-gradient(#40916c,#2d6a4f);border-radius:2px;transition:transform .12s}
    .vn--leaf{background:#74c69d;border-radius:0 8px 0 8px}
    .vn--bloom{background:#b7e4c7;border-color:#95d5b2;border-radius:50%;transform:scale(.55)}
    .vn--seed,.vn--tip,.vn--bud,.vn--gate{cursor:pointer;animation:vPulse 1.7s ease-in-out infinite}
    .vn--seed,.vn--tip{background:#52b788;border-color:#b7e4c7;border-radius:50%}
    .vn--bud{background:#e9c46a;border-color:#fff1c1;border-radius:50% 50% 50% 0;--glow:233,196,106}
    .vn--gate{background:#f4a261;border-color:#ffd8a8;border-radius:3px;--glow:244,162,97}
    .vn--seed:hover,.vn--tip:hover,.vn--bud:hover,.vn--gate:hover{transform:scale(1.25)}
    body.in-game .vn{display:none}
    @keyframes vPulse{0%,100%{box-shadow:0 0 0 rgba(var(--glow,82,183,136),0)}50%{box-shadow:0 0 7px 2px rgba(var(--glow,82,183,136),.7)}}
  `;
  document.head.appendChild(s);

  const root = document.createElement("div");
  root.className = "overlay-layer";
  document.body.appendChild(root);

  // ---------- Hub (pause menu) ----------
  const hub = document.getElementById("hub"), tabs = ["about", "cv", "videos", "studio"];
  const world = () => window.LolaWorld;
  const body = document.body;
  let full = localStorage.getItem("lolasys_full") === "1";
  const syncFull = () => body.classList.toggle("is-full", full);
  const inGame = () => body.classList.contains("in-game");
  syncFull();

  function openHub(tab) {
    if (!tabs.includes(tab)) tab = "about";
    hub.hidden = false;
    tabs.forEach(t => { document.getElementById("pane-" + t).hidden = t !== tab; });
    hub.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("is-active", b.dataset.tab === tab));
    hub.querySelector("[data-act=play]").textContent = inGame() ? "▶ CONTINUE" : "▶ PLAY FULL GAME";
    hub.querySelector(".hub__body").scrollTop = 0;
    history.replaceState(null, "", "#" + tab);
    if (world()) world().setPaused(true);
  }
  function resumeGame() {
    if (!full) return;
    body.classList.add("in-game"); hub.hidden = true;
    history.replaceState(null, "", location.pathname + location.search);
    if (world()) world().play();
  }
  window.LolaHub = { open: openHub, close: () => { if (inGame()) resumeGame(); } };
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]"); if (o) { openHub(o.dataset.open); return; }
    const t = e.target.closest("[data-tab]"); if (t) { openHub(t.dataset.tab); return; }
    if (e.target.closest("[data-act=play]")) { resumeGame(); return; }
    if (e.target.closest("[data-act=close]")) { e.preventDefault(); if (inGame()) resumeGame(); }
  });
  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (hub.hidden) openHub("about"); else if (inGame()) resumeGame();
  });
  const h0 = location.hash.slice(1);
  openHub(tabs.includes(h0) ? h0 : "about");

  // ---------- Vines: the secret path to the full game ----------
  const CELL = matchMedia("(pointer: coarse)").matches ? 24 : 14, MAXC = 22;
  let vine = JSON.parse(localStorage.getItem("lolasys_vine2") || "null") || { clicks: 0, cells: [{ c: 0, r: 0, k: "seed" }] };
  const saveVine = () => localStorage.setItem("lolasys_vine2", JSON.stringify(vine));
  function toast(msg) {
    const old = root.querySelector(".quest-toast"); if (old) old.remove();
    const t = document.createElement("div"); t.className = "quest-toast"; t.textContent = msg;
    root.appendChild(t); setTimeout(() => t.remove(), 2200);
  }
  const free = (c, r) => c >= 0 && c < 7 && r >= 0 && r < 8 && !vine.cells.some(x => x.c === c && x.r === r);
  const live = (x) => ["tip", "bud", "gate", "seed"].includes(x.k);

  function grow(cell) {
    vine.clicks++;
    const hadGate = vine.cells.some(x => x.k === "gate");
    const dirs = [[0, 1], [1, 0], [-1, 0]].filter(([dc, dr]) => free(cell.c + dc, cell.r + dr)).sort(() => Math.random() - 0.5);
    const picks = dirs.slice(0, vine.cells.length < MAXC ? (Math.random() < 0.35 ? 2 : 1) : 0);
    picks.forEach(([dc, dr], i) => {
      let k = "tip";
      if (!hadGate && vine.clicks >= 3 && i === 0) k = "gate";
      else if (Math.random() < 0.25) k = "bud";
      vine.cells.push({ c: cell.c + dc, r: cell.r + dr, k });
    });
    cell.k = !picks.length ? "bloom" : Math.random() < 0.35 ? "leaf" : "stem";
    if (!picks.length && !vine.cells.some(x => x !== cell && live(x)) && !vine.cells.some(x => x.k === "gate")) cell.k = "gate";
    if (!hadGate && vine.cells.some(x => x.k === "gate")) toast("Something is glowing…");
    else if (vine.clicks === 1) toast("Something is growing…");
  }

  function onVine(cell) {
    if (cell.k === "gate") {
      cell.k = "bloom"; full = true; localStorage.setItem("lolasys_full", "1"); syncFull();
      toast("FULL GAME UNLOCKED. Hit ▶ PLAY.");
    } else if (cell.k === "bud") {
      cell.k = "bloom"; toast("+5 XP");
      if (window.LolaRPG) { window.LolaRPG.state.xp += 5; window.LolaRPG.save(); }
    } else grow(cell);
    saveVine(); renderVines();
  }

  function renderVines() {
    root.querySelectorAll(".vn").forEach(n => n.remove());
    const baseY = window.innerHeight - CELL - 10;
    vine.cells.forEach(cell => {
      const el = document.createElement("div");
      el.className = `vn vn--${cell.k}`;
      Object.assign(el.style, { left: `${10 + cell.c * CELL}px`, top: `${baseY - cell.r * CELL}px`, width: `${CELL - 2}px`, height: `${CELL - 2}px` });
      if (["seed", "tip", "bud", "gate"].includes(cell.k)) { el.title = cell.k === "gate" ? "…" : "a tiny sprout"; el.onclick = () => onVine(cell); }
      else el.style.pointerEvents = "none";
      root.appendChild(el);
    });
  }
  renderVines();
  window.addEventListener("resize", renderVines);

  // ---------- Studio soft gate (client-side only: hides it, does not secure it) ----------
  const showStudio = () => { document.getElementById("studioGate").hidden = true; document.getElementById("studioInner").hidden = false; };
  if (localStorage.getItem("lolasys_studio") === "1") showStudio();
  document.getElementById("studioGo").onclick = async () => {
    const v = document.getElementById("studioCode").value.trim(), msg = document.getElementById("studioMsg");
    if (!window.crypto || !crypto.subtle) { msg.textContent = "Needs https or localhost."; return; }
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v));
    const hex = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
    if (hex === STUDIO_HASH) { localStorage.setItem("lolasys_studio", "1"); showStudio(); } else msg.textContent = "Nope. Ask me.";
  };

  // ---------- LOLA_DV mini window + persistent YouTube player ----------
  const dvWin = document.createElement("aside");
  dvWin.className = "float-win minidv-win";
  dvWin.innerHTML = `<div class="win-bar" id="dvBar"><span style="color:#ff3b30">● LOLA_DV</span><button class="win-btn" id="ytTab">▶ YT</button></div>
    <div class="minidv-body">
      <div class="minidv-screen" id="dvScreen">[MINIDV SLOT]<br>assets/lola.mp4</div>
      <div class="minidv-screen is-off" id="ytScreen"></div>
      <div class="yt-bar" id="ytBar" hidden><input class="yt-in" id="ytIn" placeholder="YT URL/ID"><button class="win-btn" id="ytGo">GO</button></div>
      <div id="dvFoot" style="text-align:right;color:#8fa39c;margin-top:3px">TRUST ANCHOR</div>
    </div>`;
  const $ = (id) => dvWin.querySelector("#" + id);
  let ytMode = localStorage.getItem("lolasys_yt_mode") === "1", ytId = localStorage.getItem("lolasys_yt") || "jfKfPfyJRdk", frame = null;

  function loadYT(autoplay) { // the iframe is created once and never destroyed, so music survives view switches and pausing
    if (!frame) { frame = document.createElement("iframe"); Object.assign(frame, { width: "100%", height: "100%", frameBorder: "0", allowFullscreen: true }); frame.allow = "autoplay;encrypted-media"; $("ytScreen").appendChild(frame); }
    frame.src = `https://www.youtube.com/embed/${ytId}?autoplay=${autoplay ? 1 : 0}&rel=0`;
  }
  function renderDV() {
    $("ytTab").textContent = ytMode ? "◀ DV" : "▶ YT";
    $("ytTab").classList.toggle("is-on", ytMode);
    $("dvScreen").hidden = ytMode;
    $("ytScreen").classList.toggle("is-off", !ytMode);
    $("ytBar").hidden = !ytMode;
    $("dvFoot").textContent = ytMode ? "NOW PLAYING" : "TRUST ANCHOR";
  }
  $("ytTab").onclick = () => { ytMode = !ytMode; localStorage.setItem("lolasys_yt_mode", ytMode ? "1" : "0"); if (ytMode && !frame) loadYT(true); renderDV(); };
  $("ytGo").onclick = () => {
    const val = $("ytIn").value.trim(), m = val.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    ytId = m ? m[1] : (val.length === 11 ? val : ytId);
    localStorage.setItem("lolasys_yt", ytId); loadYT(true);
  };
  if (ytMode) loadYT(false);
  renderDV();
  root.appendChild(dvWin);

  let pDv = JSON.parse(localStorage.getItem("lolasys_pos_dv") || "null") || { x: window.innerWidth - 238, y: window.innerWidth < 700 ? 112 : window.innerHeight - 190 };
  pDv = { x: Math.max(4, Math.min(pDv.x, window.innerWidth - 230)), y: Math.max(60, Math.min(pDv.y, window.innerHeight - 100)) };
  Object.assign(dvWin.style, { left: `${pDv.x}px`, top: `${pDv.y}px` });
  const dvBar = $("dvBar");
  let drag = false, ox = 0, oy = 0;
  dvBar.onpointerdown = e => { if (e.target.tagName !== "BUTTON") { drag = true; ox = e.clientX - dvWin.offsetLeft; oy = e.clientY - dvWin.offsetTop; dvBar.setPointerCapture(e.pointerId); } };
  dvBar.onpointermove = e => { if (drag) { dvWin.style.left = `${e.clientX - ox}px`; dvWin.style.top = `${e.clientY - oy}px`; } };
  dvBar.onpointerup = e => { if (drag) { drag = false; dvBar.releasePointerCapture(e.pointerId); localStorage.setItem("lolasys_pos_dv", JSON.stringify({ x: dvWin.offsetLeft, y: dvWin.offsetTop })); } };

  // ---------- page secrets ----------
  window.addEventListener("load", () => {
    const RPG = window.LolaRPG, vhs = document.querySelector("[data-secret-ld]");
    if (RPG && vhs) vhs.onclick = () => {
      if (!RPG.recruitPet("LD", "🐕 You found Forest Ranger <b>LD</b> hiding behind the MiniDV tracking head! (+25 XP)"))
        RPG.openModal({ tag: "MINIDV DECK", title: "TAPE TRACKING OK", body: "📼 LD is already scouting in your party!" });
    };
  });
})();