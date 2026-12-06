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
    .vine-node{position:fixed;pointer-events:auto;cursor:pointer;transition:transform .15s steps(2),filter .15s steps(2);z-index:111}
    .vine-node:hover{filter:brightness(1.3);transform:scale(1.08)}
    .vine-node.is-tip{animation:vPulse 1.4s steps(2) infinite}
    @keyframes vPulse{0%,100%{filter:brightness(1)}50%{filter:brightness(1.35) drop-shadow(0 0 4px #52b788)}}
    .quest-toast{position:fixed;top:64px;left:50%;transform:translateX(-50%);background:#0a0e0d;color:#ffd166;border:2px solid #52b788;padding:4px 12px;font-family:'Courier New',monospace;font-size:.74rem;font-weight:bold;box-shadow:4px 4px 0 #000;z-index:130;pointer-events:none;white-space:nowrap}
    .float-win{position:fixed;background:#070a09;border:3px solid #2d6a4f;box-shadow:5px 5px 0 #000;z-index:115;pointer-events:auto;font-family:'Courier New',monospace;color:#f1faee;user-select:none;resize:both;overflow:hidden;min-width:220px;min-height:150px}
    .win-bar{display:flex;justify-content:space-between;align-items:center;background:#111816;border-bottom:2px solid #2d6a4f;padding:3px 7px;font-size:.68rem;font-weight:bold;cursor:grab}
    .win-bar:active{cursor:grabbing}
    .win-btn{background:#2d6a4f;color:#fff;border:1px solid #52b788;padding:1px 5px;font-family:inherit;font-size:.62rem;font-weight:bold;cursor:pointer}
    .win-btn.is-on{background:#e63946;border-color:#ff8fa3}
    .meadow-win{width:310px;height:215px;display:flex;flex-direction:column}
    .meadow-stage{position:relative;flex:1;overflow:hidden;background:#0d1b22;cursor:crosshair}
    .meadow-top-hud{position:absolute;top:3px;left:5px;right:5px;display:flex;justify-content:space-between;align-items:center;font-size:.6rem;color:#ffd166;text-shadow:1px 1px 0 #000;pointer-events:none;z-index:6}
    .meadow-goal{background:rgba(10,14,13,.82);border:1px solid #2d6a4f;padding:1px 5px;color:#95d5b2}
    .meadow-hud{position:absolute;bottom:2px;left:5px;right:5px;font-size:.6rem;color:#f1faee;text-shadow:1px 1px 0 #000;display:flex;justify-content:space-between;pointer-events:none;z-index:6}
    .iso-ent{position:absolute;width:24px;height:24px;margin-left:-12px;margin-top:-20px;cursor:pointer}
    .iso-ent.is-hopping{animation:pHop .35s steps(3)}
    @keyframes pHop{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
    .iso-item{position:absolute;width:16px;height:16px;margin-left:-8px;margin-top:-12px;pointer-events:none;animation:iBob 1.1s steps(2) infinite}
    @keyframes iBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
    .pet-quip{position:absolute;bottom:25px;left:50%;transform:translateX(-50%);background:#0a0e0d;color:#ffd166;border:1px solid #52b788;padding:1px 5px;font-size:.58rem;white-space:nowrap;pointer-events:none;z-index:20}
    .minidv-win{width:224px;height:156px;display:flex;flex-direction:column;min-width:190px;min-height:130px}
    .minidv-body{flex:1;padding:5px;display:flex;flex-direction:column;justify-content:space-between;font-size:.66rem;overflow:hidden}
    .minidv-screen{flex:1;border:1px dashed #263832;display:flex;align-items:center;justify-content:center;text-align:center;color:#8fa39c;overflow:hidden;background:#000}
    .yt-bar{display:flex;gap:3px;margin-top:4px}
    .yt-in{flex:1;background:#111816;border:1px solid #2d6a4f;color:#f1faee;font-family:inherit;font-size:.62rem;padding:2px 4px;min-width:0}
  `;
  document.head.appendChild(s);

  const root = document.createElement("div");
  root.className = "overlay-layer";
  document.body.appendChild(root);

  let spL = +localStorage.getItem("lolasys_v_spL") || 0;
  let spR = +localStorage.getItem("lolasys_v_spR") || 0;
  let vClicks = +localStorage.getItem("lolasys_v_clicks") || 0;
  let meadowUnlocked = localStorage.getItem("lolasys_m_unlock") === "1";

  function toast(msg) {
    const old = root.querySelector(".quest-toast"); if (old) old.remove();
    const t = document.createElement("div"); t.className = "quest-toast"; t.textContent = msg;
    root.appendChild(t); setTimeout(() => t.remove(), 2200);
  }

  const segSVG = (type, rot, flipX) => {
    const tf = `rotate(${rot} 16 16)${flipX ? " translate(32 0) scale(-1 1)" : ""}`;
    const b = type === "seed" ? '<path fill="#1b4332" d="M2 2h8v6H6v4H2zM10 4h4v4h-4z"/><path fill="#52b788" d="M4 4h3v2H4zM11 5h2v2h-2z"/>'
      : type === "tip" ? '<path fill="#1b4332" d="M0 1h20v4H14v3H8V5H0z"/><path fill="#52b788" d="M3 2h5v1H3zm9 1h4v1h-4zM20 2h4v2h-4z"/>'
      : type === "corner" ? '<path fill="#1b4332" d="M0 0h32v5H10v3H8v2H5v22H0z"/><path fill="#52b788" d="M6 6h6v5H8v2H6z"/><path fill="#e63946" d="M11 11h3v3h-3z"/>'
      : `<path fill="#1b4332" d="M0 1h32v4H24v2h-6V5H10v2H4V5H0z"/><path fill="#52b788" d="M7 6h3v2H7zM21 6h3v2h-3z"/>${type === "bloom" ? '<path fill="#ffd166" d="M14 7h3v3h-3z"/>' : '<path fill="#e63946" d="M14 6h3v3h-3z"/>'}`;
    return `<svg viewBox="0 0 32 32" width="100%" height="100%" shape-rendering="crispEdges"><g transform="${tf}">${b}</g></svg>`;
  };

  function renderVines() {
    root.querySelectorAll(".vine-node").forEach(n => n.remove());
    const topY = 52, w = window.innerWidth, h = window.innerHeight, S = 48;
    const cols = Math.max(4, Math.floor(w / S)), rows = Math.max(3, Math.floor((h - topY) / S));
    const dx = w / cols, dy = (h - topY) / rows, slots = new Array();
    for (let c = 0; c < cols; c++) slots.push({ x: c * dx, y: topY, w: dx, h: S, rot: 0, corner: c === 0 || c === cols - 1 });
    for (let r = 1; r < rows; r++) slots.push({ x: w - S, y: topY + r * dy, w: S, h: dy, rot: 90, corner: r === rows - 1 });
    for (let c = cols - 2; c >= 0; c--) slots.push({ x: c * dx, y: h - S, w: dx, h: S, rot: 180, corner: c === 0 });
    for (let r = rows - 2; r >= 1; r--) slots.push({ x: 0, y: topY + r * dy, w: S, h: dy, rot: 270, corner: false });

    const total = slots.length;
    spL = Math.min(spL, Math.floor(total / 2)); spR = Math.min(spR, total - 1 - spL);
    const active = new Map(new Array(new Array(0, { dir: "seed", tip: !spL && !spR })));
    for (let i = 1; i <= spL; i++) active.set(i, { dir: "cw", tip: i === spL });
    for (let j = 1; j <= spR; j++) active.set((total - j) % total, { dir: "ccw", tip: j === spR });

    active.forEach((info, idx) => {
      const sl = slots[idx], el = document.createElement("div");
      el.className = `vine-node${info.tip ? " is-tip" : ""}`;
      Object.assign(el.style, { left: `${Math.round(sl.x)}px`, top: `${Math.round(sl.y)}px`, width: `${Math.ceil(sl.w)}px`, height: `${Math.ceil(sl.h)}px` });
      const kind = info.dir === "seed" && !spL && !spR ? "seed" : sl.corner ? "corner" : info.tip ? "tip" : idx % 3 === 0 ? "bloom" : "run";
      el.innerHTML = segSVG(kind, sl.rot, info.dir === "ccw");
      el.onclick = () => {
        if (info.dir === "seed" && !spL && !spR) { spL = 1; spR = 1; }
        else if (spL + spR >= total - 1) { spL = 0; spR = 0; }
        else if (info.dir === "cw" || (info.dir === "seed" && spL <= spR)) spL++;
        else spR++;
        vClicks++;
        localStorage.setItem("lolasys_v_spL", spL); localStorage.setItem("lolasys_v_spR", spR); localStorage.setItem("lolasys_v_clicks", vClicks);
        renderVines();
        if (!meadowUnlocked && vClicks >= 4) {
          meadowUnlocked = true; localStorage.setItem("lolasys_m_unlock", "1");
          toast("✨ SECRET UNLOCKED: PDX MEADOW!");
          if (window.spawnMeadow) window.spawnMeadow();
        } else if (!meadowUnlocked) toast(`🌱 Vine spreading: ${vClicks}/4`);
      };
      root.appendChild(el);
    });
  }
  const dvWin = document.createElement("aside");
  dvWin.className = "float-win minidv-win";
  dvWin.innerHTML = `<div class="win-bar" id="dvBar"><span style="color:#ff3b30">● LOLA_DV</span><button class="win-btn" id="ytTab">▶ YT</button></div><div class="minidv-body" id="dvBody"></div>`;
  const dvBody = dvWin.querySelector("#dvBody"), ytTab = dvWin.querySelector("#ytTab");
  let ytMode = localStorage.getItem("lolasys_yt_mode") === "1", ytId = localStorage.getItem("lolasys_yt") || "jfKfPfyJRdk";

  function renderDV() {
    ytTab.textContent = ytMode ? "◀ DV" : "▶ YT";
    ytTab.classList.toggle("is-on", ytMode);
    if (!ytMode) {
      dvBody.innerHTML = `<div class="minidv-screen">[MINIDV SLOT]<br>assets/lola.mp4</div><div style="text-align:right;color:#8fa39c;margin-top:3px">TRUST ANCHOR</div>`;
    } else {
      dvBody.innerHTML = `<div class="minidv-screen"><iframe width="100%" height="100%" src="https://youtube.com{ytId}?autoplay=1&rel=0" frameborder="0" allow="autoplay;encrypted-media" allowfullscreen></iframe></div><div class="yt-bar"><input class="yt-in" id="ytIn" placeholder="YT URL/ID"><button class="win-btn" id="ytGo">GO</button></div>`;
      dvBody.querySelector("#ytGo").onclick = () => {
        const val = dvBody.querySelector("#ytIn").value.trim();
        const m = val.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
        ytId = m ? m[1] : (val.length === 11 ? val : ytId);
        localStorage.setItem("lolasys_yt", ytId); renderDV();
      };
    }
  }
  ytTab.onclick = () => { ytMode = !ytMode; localStorage.setItem("lolasys_yt_mode", ytMode ? "1" : "0"); renderDV(); };
  renderDV();
  root.appendChild(dvWin);

  const pDv = JSON.parse(localStorage.getItem("lolasys_pos_dv") || "null") || { x: Math.max(14, window.innerWidth - 238), y: Math.max(80, window.innerHeight - 170) };
  Object.assign(dvWin.style, { left: `${pDv.x}px`, top: `${pDv.y}px` });
  const dvBar = dvWin.querySelector("#dvBar");
  let drag = false, ox = 0, oy = 0;
  dvBar.onpointerdown = e => { if (e.target.tagName !== "BUTTON") { drag = true; ox = e.clientX - dvWin.offsetLeft; oy = e.clientY - dvWin.offsetTop; dvBar.setPointerCapture(e.pointerId); } };
  dvBar.onpointermove = e => { if (drag) { dvWin.style.left = `${e.clientX - ox}px`; dvWin.style.top = `${e.clientY - oy}px`; } };
  dvBar.onpointerup = e => { if (drag) { drag = false; dvBar.releasePointerCapture(e.pointerId); localStorage.setItem("lolasys_pos_dv", JSON.stringify({ x: dvWin.offsetLeft, y: dvWin.offsetTop })); } };

  function bindPageSecrets() {
    const RPG = window.LolaRPG;
    if (!RPG) return;
    RPG.syncNavLocks();
    const vhs = document.querySelector("[data-secret-ld]");
    if (vhs) {
      vhs.onclick = () => {
        if (!RPG.recruitPet("LD", "🐕 You found Forest Ranger <b>LD</b> hiding behind the MiniDV tracking head! (+25 XP)")) {
          RPG.openModal({ tag: "MINIDV DECK", title: "TAPE TRACKING OK", body: "📼 LD is already scouting in your party!" });
        }
      };
    }
  }

  document.addEventListener("click", async (e) => {
    const link = e.target.closest("a[href]");
    if (!link || link.classList.contains("is-locked")) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:")) return;
    const curMain = document.querySelector("main.page-wrap");
    if (!curMain) return;
    e.preventDefault();
    try {
      const res = await fetch(href);
      if (!res.ok) { window.location.href = href; return; }
      const doc = new DOMParser().parseFromString(await res.text(), "text/html");
      const nextMain = doc.querySelector("main.page-wrap");
      if (!nextMain) { window.location.href = href; return; }
      curMain.replaceWith(nextMain);
      document.title = doc.title;
      history.pushState(null, "", href);
      document.querySelectorAll(".nav__link").forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === href));
      doc.querySelectorAll("script:not([src])").forEach(sc => { const ns = document.createElement("script"); ns.textContent = sc.textContent; document.body.appendChild(ns); });
      bindPageSecrets();
      window.scrollTo(0, 0);
    } catch { window.location.href = href; }
  });

  Promise.all(new Array(loadScript("js/rpg-core.js"), loadScript("js/meadow.js"))).then(() => {
    renderVines();
    window.addEventListener("resize", renderVines);
    bindPageSecrets();
    if (meadowUnlocked && window.spawnMeadow) window.spawnMeadow();
  });
})();
