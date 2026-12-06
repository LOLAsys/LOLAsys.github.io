(function () {
  const loadScript = (src) => new Promise((res) => {
    if (document.querySelector(`script[src="${src}"]`)) return res();
    const sc = document.createElement("script");
    sc.src = src; sc.onload = res; sc.onerror = res;
    document.head.appendChild(sc);
  });

  const s = document.createElement("style");
  s.textContent = `
    .overlay-layer{position:fixed;inset:0;pointer-events:none;z-index:110}
    .quest-toast{position:fixed;top:72px;left:50%;transform:translateX(-50%);background:#0a0e0d;color:#ffd166;border:2px solid #52b788;padding:4px 12px;font-family:'Courier New',monospace;font-size:.74rem;font-weight:bold;box-shadow:4px 4px 0 #000;z-index:130;pointer-events:none;max-width:92vw;text-align:center}
    .float-win{position:fixed;background:#070a09;border:3px solid #2d6a4f;box-shadow:5px 5px 0 #000;z-index:115;pointer-events:auto;font-family:'Courier New',monospace;color:#f1faee;user-select:none;resize:both;overflow:hidden;min-width:220px;min-height:150px;max-width:96vw}
    .win-bar{display:flex;justify-content:space-between;align-items:center;background:#111816;border-bottom:2px solid #2d6a4f;padding:3px 7px;font-size:.68rem;font-weight:bold;cursor:grab;touch-action:none}
    .win-bar:active{cursor:grabbing}
    .win-btn{background:#2d6a4f;color:#fff;border:1px solid #52b788;padding:1px 6px;font-family:inherit;font-size:.66rem;font-weight:bold;cursor:pointer}
    .win-btn.is-on{background:#e63946;border-color:#ff8fa3}
    .minidv-win{width:224px;height:170px;display:flex;flex-direction:column;min-width:190px;min-height:130px}
    .minidv-body{position:relative;flex:1;padding:5px;display:flex;flex-direction:column;justify-content:space-between;font-size:.66rem;overflow:hidden}
    .minidv-screen{flex:1;border:1px dashed #263832;display:flex;align-items:center;justify-content:center;text-align:center;color:#8fa39c;overflow:hidden;background:#000}
    .minidv-screen.is-off{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;flex:none;border:0}
    .yt-bar{display:flex;gap:3px;margin-top:4px}
    .yt-in{flex:1;background:#111816;border:1px solid #2d6a4f;color:#f1faee;font-family:inherit;font-size:.62rem;padding:2px 4px;min-width:0}
    .vn{position:fixed;margin:1px;z-index:111;pointer-events:auto;border:1px solid #1b4332;background:linear-gradient(#40916c,#2d6a4f);border-radius:2px;transition:transform .12s}
    .vn--leaf{background:#74c69d;border-radius:0 8px 0 8px}
    .vn--bloom{background:#b7e4c7;border-color:#95d5b2;border-radius:50%;transform:scale(.55)}
    .vn--seed,.vn--tip,.vn--bud,.vn--gate{cursor:pointer;animation:vPulse 1.7s ease-in-out infinite}
    .vn--seed,.vn--tip{background:#52b788;border-color:#b7e4c7;border-radius:50%}
    .vn--bud{background:#e9c46a;border-color:#fff1c1;border-radius:50% 50% 50% 0;--glow:233,196,106}
    .vn--gate{background:#f4a261;border-color:#ffd8a8;border-radius:3px;--glow:244,162,97}
    .vn--seed:hover,.vn--tip:hover,.vn--bud:hover,.vn--gate:hover{transform:scale(1.25)}
    @keyframes vPulse{0%,100%{box-shadow:0 0 0 rgba(var(--glow,82,183,136),0)}50%{box-shadow:0 0 7px 2px rgba(var(--glow,82,183,136),.7)}}
  `;
  document.head.appendChild(s);

  const root = document.createElement("div");
  root.className = "overlay-layer";
  document.body.appendChild(root);

  function toast(msg) {
    const old = root.querySelector(".quest-toast"); if (old) old.remove();
    const t = document.createElement("div"); t.className = "quest-toast"; t.textContent = msg;
    root.appendChild(t); setTimeout(() => t.remove(), 2400);
  }

  // ---------- Vines: a tiny branching secret (the gate recruits Cassini) ----------
  const narrow = () => window.innerWidth < 700;
  const CELL = matchMedia("(pointer: coarse)").matches ? 24 : 14, MAXC = 22;
  let vine = JSON.parse(localStorage.getItem("lolasys_vine3") || "null") || { clicks: 0, cells: [{ c: 0, r: 0, k: "seed" }] };
  const saveVine = () => localStorage.setItem("lolasys_vine3", JSON.stringify(vine));
  const free = (c, r) => c >= 0 && c < (narrow() ? 3 : 7) && r >= 0 && r < 8 && !vine.cells.some(x => x.c === c && x.r === r);
  const live = (x) => ["tip", "bud", "gate", "seed"].includes(x.k);

  function grow(cell) {
    vine.clicks++;
    const hadGate = vine.cells.some(x => x.k === "gate");
    const dirs = [[0, 1], [1, 0], [-1, 0]].filter(([dc, dr]) => free(cell.c + dc, cell.r + dr)).sort(() => Math.random() - 0.5);
    const picks = dirs.slice(0, vine.cells.length < MAXC ? (Math.random() < 0.35 ? 2 : 1) : 0);
    picks.forEach(([dc, dr], i) => {
      let k = "tip";
      if (!hadGate && vine.clicks >= 3 && i === 0) k = "gate"; else if (Math.random() < 0.25) k = "bud";
      vine.cells.push({ c: cell.c + dc, r: cell.r + dr, k });
    });
    cell.k = !picks.length ? "bloom" : Math.random() < 0.35 ? "leaf" : "stem";
    if (!picks.length && !vine.cells.some(x => x !== cell && live(x)) && !vine.cells.some(x => x.k === "gate")) cell.k = "gate";
    if (!hadGate && vine.cells.some(x => x.k === "gate")) toast("Something is glowing…");
    else if (vine.clicks === 1) toast("Something is growing…");
  }

  function onVine(cell) {
    const R = window.LolaRPG;
    if (cell.k === "gate") {
      if (!R) { toast("One moment…"); return; }
      cell.k = "bloom";
      if (!R.recruitPet("CASSINI", "🐱 Something purrs inside the vine. Khajiit rogue <b>CASSINI</b> joined your party! (+25 XP)")) { R.state.xp += 10; R.save(); toast("The vine rustles. +10 XP"); }
    } else if (cell.k === "bud") {
      cell.k = "bloom"; toast("+5 XP");
      if (R) { R.state.xp += 5; R.save(); }
    } else grow(cell);
    saveVine(); renderVines();
  }

  function renderVines() {
    root.querySelectorAll(".vn").forEach(n => n.remove());
    const baseY = window.innerHeight - CELL - 10 - (parseInt(getComputedStyle(document.documentElement).getPropertyValue("--sab")) || 0);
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

  // ---------- LOLA_DV mini window + persistent YouTube player ----------
  // The overlay is never reloaded on page changes, so the iframe (and the music) keeps playing across pages.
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

  function loadYT(autoplay) {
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

  if (narrow()) Object.assign(dvWin.style, { width: "190px", height: "138px", minWidth: "170px", minHeight: "120px" });
  let pDv = JSON.parse(localStorage.getItem("lolasys_pos_dv") || "null") || (narrow() ? { x: window.innerWidth - 198, y: window.innerHeight - 262 } : { x: window.innerWidth - 238, y: window.innerHeight - 190 });
  pDv = { x: Math.max(4, Math.min(pDv.x, window.innerWidth - (narrow() ? 194 : 230))), y: Math.max(50, Math.min(pDv.y, window.innerHeight - 100)) };
  Object.assign(dvWin.style, { left: `${pDv.x}px`, top: `${pDv.y}px` });
  const dvBar = $("dvBar");
  let drag = false, ox = 0, oy = 0;
  dvBar.onpointerdown = e => { if (e.target.tagName !== "BUTTON") { drag = true; ox = e.clientX - dvWin.offsetLeft; oy = e.clientY - dvWin.offsetTop; dvBar.setPointerCapture(e.pointerId); } };
  dvBar.onpointermove = e => { if (drag) { dvWin.style.left = `${e.clientX - ox}px`; dvWin.style.top = `${e.clientY - oy}px`; } };
  dvBar.onpointerup = e => { if (drag) { drag = false; dvBar.releasePointerCapture(e.pointerId); localStorage.setItem("lolasys_pos_dv", JSON.stringify({ x: dvWin.offsetLeft, y: dvWin.offsetTop })); } };

  // ---------- page secrets (LD hides behind the tape on the videos page) ----------
  function bindPageSecrets() {
    const RPG = window.LolaRPG; if (!RPG) return;
    RPG.syncNavLocks();
    const vhs = document.querySelector("[data-secret-ld]");
    if (vhs) vhs.onclick = () => {
      if (!RPG.recruitPet("LD", "🐕 You found Forest Ranger <b>LD</b> hiding behind the MiniDV tracking head! (+25 XP)"))
        RPG.openModal({ tag: "MINIDV DECK", title: "TAPE TRACKING OK", body: "📼 LD is already scouting in your party!" });
    };
  }

  // ---------- page-to-page navigation without reloading (keeps the music playing) ----------
  async function go(href, push = true) {
    const curMain = document.querySelector("main.page-wrap");
    if (!curMain) { location.href = href; return; }
    try {
      const res = await fetch(href);
      if (!res.ok) throw new Error("bad response");
      const doc = new DOMParser().parseFromString(await res.text(), "text/html");
      const nextMain = doc.querySelector("main.page-wrap");
      if (!nextMain) throw new Error("no main");
      curMain.replaceWith(nextMain);
      document.title = doc.title;
      document.body.className = doc.body.className;
      if (push) history.pushState(null, "", href);
      document.querySelectorAll(".nav__link").forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === href));
      doc.querySelectorAll("script:not([src])").forEach(sc => { const ns = document.createElement("script"); ns.textContent = sc.textContent; document.body.appendChild(ns); });
      bindPageSecrets();
      window.scrollTo(0, 0);
    } catch (err) { location.href = href; }
  }
  window.LolaGo = go;
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link || link.classList.contains("is-locked")) return;
    const href = link.getAttribute("href");
    if (!href || /^(https?:|#|mailto:)/.test(href)) return;
    e.preventDefault(); go(href);
  });
  window.addEventListener("popstate", () => go(location.pathname.split("/").pop() || "index.html", false));

  loadScript("js/rpg-core.js").then(bindPageSecrets);
})();