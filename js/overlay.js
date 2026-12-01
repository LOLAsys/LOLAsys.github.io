(function () {
  const s = document.createElement("style");
  s.textContent = `
    .overlay-layer{position:fixed;inset:0;pointer-events:none;z-index:110}
    .vine{position:absolute;width:144px;height:144px;pointer-events:auto;cursor:pointer;transition:filter .15s steps(2)}
    .vine:hover{filter:brightness(1.3)}
    .vine--tl{top:52px;left:0}.vine--tr{top:52px;right:0;transform:scaleX(-1)}
    .vine--bl{bottom:0;left:0;transform:scaleY(-1)}.vine--br{bottom:0;right:0;transform:scale(-1,-1)}
    .float-win{position:fixed;background:#070a09;border:3px solid #2d6a4f;box-shadow:5px 5px 0 #000;z-index:115;pointer-events:auto;font-family:'Courier New',monospace;color:#f1faee;user-select:none;resize:both;overflow:hidden;min-width:190px;min-height:130px}
    .win-bar{display:flex;justify-content:space-between;align-items:center;background:#111816;border-bottom:2px solid #2d6a4f;padding:3px 7px;font-size:.68rem;font-weight:bold;cursor:grab}
    .win-bar:active{cursor:grabbing}
    .win-btn{background:#2d6a4f;color:#fff;border:1px solid #52b788;padding:1px 5px;font-family:inherit;font-size:.62rem;font-weight:bold;cursor:pointer}
    .win-btn.is-on{background:#e63946;border-color:#ff8fa3}
    .meadow-win{width:250px;height:150px;display:flex;flex-direction:column}
    .meadow-stage{position:relative;flex:1;overflow:hidden;background:#102027;cursor:pointer}
    .meadow-hud{position:absolute;bottom:2px;left:5px;right:5px;font-size:.62rem;color:#f1faee;text-shadow:1px 1px 0 #000;display:flex;justify-content:space-between;pointer-events:none;z-index:4}
    .pet-sprite{position:absolute;width:26px;height:26px;cursor:pointer;z-index:3}
    .pet-sprite.is-hopping{animation:pHop .35s steps(3)}
    @keyframes pHop{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
    .pet-quip{position:absolute;bottom:28px;left:50%;transform:translateX(-50%);background:#0a0e0d;color:#f4a261;border:1px solid #52b788;padding:1px 5px;font-size:.6rem;white-space:nowrap;pointer-events:none}
    .minidv-win{width:224px;height:156px;display:flex;flex-direction:column}
    .minidv-body{flex:1;padding:5px;display:flex;flex-direction:column;justify-content:space-between;font-size:.66rem;overflow:hidden}
    .minidv-screen{flex:1;border:1px dashed #263832;display:flex;align-items:center;justify-content:center;text-align:center;color:#8fa39c;overflow:hidden;background:#000}
    .yt-bar{display:flex;gap:3px;margin-top:4px}
    .yt-in{flex:1;background:#111816;border:1px solid #2d6a4f;color:#f1faee;font-family:inherit;font-size:.62rem;padding:2px 4px;min-width:0}
  `;
  document.head.appendChild(s);

  const root = document.createElement("div");
  root.className = "overlay-layer";

  let vSt = parseInt(localStorage.getItem("lolasys_vines") || "0", 10);
  const vEls = [];
  const vSVG = (st) => `<svg viewBox="0 0 16 16" width="100%" height="100%" shape-rendering="crispEdges"><path fill="#1b4332" d="M0 0h12v2H8v2H5v3H3v4H2v4H0z"/><path fill="#2d6a4f" d="M0 0h9v1H6v2H4v3H2v3H1v4H0z"/><path fill="#52b788" d="M2 1h2v1H2zm4 1h2v1H6zM4 4h2v2H4zM1 7h2v2H1z"/>${st>=1?'<path fill="#2d6a4f" d="M11 0h5v2h-5zM0 11h2v5H0z"/><path fill="#52b788" d="M13 1h2v1h-2zM1 13h1v2H1z"/>':''}${st>=2?'<path fill="#e63946" d="M8 2h2v2H8zM2 9h2v2H2zM11 3h1v1h-1z"/>':''}${st>=3?'<path fill="#f4a261" d="M14 1h2v2h-2zM1 14h2v2H1zM5 6h2v2H5z"/><path fill="#52b788" d="M9 5h2v1H9zM6 9h1v2H6z"/>':''}</svg>`;

  function growVines() {
    vSt = (vSt + 1) % 4;
    localStorage.setItem("lolasys_vines", String(vSt));
    vEls.forEach(e => e.innerHTML = vSVG(vSt));
  }

  ["vine--tl", "vine--tr", "vine--bl", "vine--br"].forEach(c => {
    const e = document.createElement("div");
    e.className = `vine ${c}`;
    e.innerHTML = vSVG(vSt);
    e.onclick = growVines;
    vEls.push(e);
    root.appendChild(e);
  });
  function makeDrag(win, bar, key, def) {
    const p = JSON.parse(localStorage.getItem(key) || "null") || def;
    win.style.left = `${Math.max(4, Math.min(window.innerWidth - 230, p.x))}px`;
    win.style.top = `${Math.max(4, Math.min(window.innerHeight - 160, p.y))}px`;
    if (p.w) win.style.width = `${p.w}px`;
    if (p.h) win.style.height = `${p.h}px`;
    const save = () => localStorage.setItem(key, JSON.stringify({ x: win.offsetLeft, y: win.offsetTop, w: win.offsetWidth, h: win.offsetHeight }));
    let drag = false, ox = 0, oy = 0;
    bar.onpointerdown = (e) => {
      if (e.target.tagName === "BUTTON") return;
      drag = true; ox = e.clientX - win.offsetLeft; oy = e.clientY - win.offsetTop;
      bar.setPointerCapture(e.pointerId);
    };
    bar.onpointermove = (e) => {
      if (!drag) return;
      win.style.left = `${Math.max(4, Math.min(window.innerWidth - win.offsetWidth - 4, e.clientX - ox))}px`;
      win.style.top = `${Math.max(4, Math.min(window.innerHeight - win.offsetHeight - 4, e.clientY - oy))}px`;
    };
    bar.onpointerup = (e) => {
      if (!drag) return;
      drag = false; bar.releasePointerCapture(e.pointerId);
      save();
    };
    win.onpointerup = save;
  }

  const mWin = document.createElement("aside");
  mWin.className = "float-win meadow-win";
  mWin.innerHTML = `<div class="win-bar" id="mBar"><span style="color:#52b788">✥ PDX MEADOW</span><button class="win-btn" id="wBtn">▶ WALK</button></div><div class="meadow-stage" id="mStg"><svg viewBox="0 0 60 32" width="100%" height="100%" preserveAspectRatio="none" shape-rendering="crispEdges"><rect width="60" height="24" fill="#102027"/><rect x="46" y="4" width="6" height="6" fill="#ffd166"/><rect x="11" y="15" width="3" height="9" fill="#6f4e37"/><rect x="7" y="10" width="11" height="5" fill="#1b4332"/><rect x="8" y="6" width="9" height="4" fill="#2d6a4f"/><rect x="10" y="3" width="5" height="3" fill="#52b788"/><rect y="24" width="60" height="8" fill="#1b4332"/><rect y="24" width="60" height="2" fill="#40916c"/></svg><div class="meadow-hud"><span id="mMsg">Click pets or drag bar</span><span id="mMod">AUTO</span></div></div>`;

  const stg = mWin.querySelector("#mStg"), wBtn = mWin.querySelector("#wBtn"), mMsg = mWin.querySelector("#mMsg"), mMod = mWin.querySelector("#mMod");
  let walk = false, lead = 0;
  const pets = [
    { n: "LOLA", q: "🐾 Woof!", x: 36, y: 74, d: 1, sp: .45, svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#181a1f" d="M2 2h2v3H2zm6 0h2v3h-2zM3 3h6v6H3zM2 6h8v3H2z"/><path fill="#e63946" d="M3 8h6v1H3z"/><path fill="#f1faee" d="M4 5h1v1H4zm3 0h1v1H7zM3 10h2v2H3zm4 0h2v2H7z"/></svg>' },
    { n: "SHARK", q: "🐶 Bork!", x: 112, y: 78, d: -1, sp: .35, svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#b07d48" d="M2 3h2v3H2zm6 0h2v3h-2z"/><path fill="#f4a261" d="M3 2h6v7H3zM3 9h2v3H3zm4 0h2v3H7z"/><path fill="#0a0e0d" d="M4 5h1v1H4zm3 0h1v1H7z"/></svg>' },
    { n: "KITTY", q: "🐱 Mrrp!", x: 176, y: 72, d: 1, sp: .5, svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#e76f51" d="M2 1h2v3H2zm6 0h2v3h-2zM3 3h6v6H3zM3 9h2v3H3zm4 0h2v3H7zM10 6h2v3h-2z"/><path fill="#ffd166" d="M4 5h1v1H4zm3 0h1v1H7z"/></svg>' }
  ];

  pets.forEach((p, i) => {
    const el = document.createElement("div");
    el.className = "pet-sprite"; el.innerHTML = p.svg;
    el.onclick = (e) => {
      e.stopPropagation(); lead = i;
      el.classList.remove("is-hopping"); void el.offsetWidth; el.classList.add("is-hopping");
      growVines(); mMsg.textContent = walk ? `Lead: ${p.n}` : `${p.n} says hi!`;
      const old = el.querySelector(".pet-quip"); if (old) old.remove();
      const q = document.createElement("div"); q.className = "pet-quip"; q.textContent = p.q;
      el.appendChild(q); setTimeout(() => q.remove(), 1400);
    };
    stg.appendChild(el); p.el = el;
  });

  wBtn.onclick = () => {
    walk = !walk; wBtn.textContent = walk ? "■ AUTO" : "▶ WALK"; wBtn.classList.toggle("is-on", walk);
    mMod.textContent = walk ? "WASD" : "AUTO"; mMsg.textContent = walk ? `Walking ${pets[lead].n}` : "Click pets or drag bar";
  };

  window.addEventListener("keydown", (e) => {
    if (!walk || !["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","a","s","d","W","A","S","D"].includes(e.key)) return;
    e.preventDefault();
    const L = pets[lead], px = L.x, py = L.y;
    if (["ArrowLeft","a","A"].includes(e.key)) { L.x -= 10; L.d = -1; }
    if (["ArrowRight","d","D"].includes(e.key)) { L.x += 10; L.d = 1; }
    if (["ArrowUp","w","W"].includes(e.key)) L.y -= 10;
    if (["ArrowDown","s","S"].includes(e.key)) L.y += 10;
    L.x = Math.max(4, Math.min(216, L.x)); L.y = Math.max(48, Math.min(86, L.y));
    const f1 = pets[(lead+1)%3], f2 = pets[(lead+2)%3];
    f2.x = f1.x; f2.y = f1.y; f1.x = px; f1.y = py;
  });

  stg.onclick = (e) => {
    if (!walk) { growVines(); return; }
    const r = stg.getBoundingClientRect(), L = pets[lead], f1 = pets[(lead+1)%3], f2 = pets[(lead+2)%3];
    f2.x = f1.x; f2.y = f1.y; f1.x = L.x; f1.y = L.y;
    const tx = Math.max(4, Math.min(216, e.clientX - r.left - 13));
    L.d = tx >= L.x ? 1 : -1; L.x = tx; L.y = Math.max(48, Math.min(86, e.clientY - r.top - 13));
  };

  (function loop() {
    pets.forEach(p => {
      if (!walk) {
        if (Math.random() < .01) p.d *= -1;
        p.x += p.d * p.sp;
        if (p.x <= 6) { p.x = 6; p.d = 1; }
        if (p.x >= 214) { p.x = 214; p.d = -1; }
      }
      p.el.style.left = `${p.x}px`; p.el.style.top = `${p.y}px`; p.el.style.transform = `scaleX(${p.d})`;
    });
    requestAnimationFrame(loop);
  })();
  const dvWin = document.createElement("aside");
  dvWin.className = "float-win minidv-win";
  dvWin.innerHTML = `<div class="win-bar" id="dvBar"><span style="color:#ff3b30">● LOLA_DV</span><button class="win-btn" id="ytTab">▶ YT</button></div><div class="minidv-body" id="dvBody"></div>`;

  const dvBody = dvWin.querySelector("#dvBody"), ytTab = dvWin.querySelector("#ytTab");
  let ytMode = false, ytId = localStorage.getItem("lolasys_yt") || "jfKfPfyJRdk";

   function parseYT(val) {
    const m = val.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    return m ? m[1] : (val.trim().length === 11 ? val.trim() : ytId);
  }

  function renderDV() {
    ytTab.textContent = ytMode ? "◀ DV" : "▶ YT";
    ytTab.classList.toggle("is-on", ytMode);
    if (!ytMode) {
      dvBody.innerHTML = `<div class="minidv-screen">[MINIDV SLOT]<br>assets/lola.mp4</div><div style="text-align:right;color:#8fa39c;margin-top:3px">TRUST ANCHOR</div>`;
    } else {
      const ytUrl = ["https:", "", "www.youtube.com", "embed", ytId].join("/") + "?rel=0";
      dvBody.innerHTML = `<div class="minidv-screen"><iframe width="100%" height="100%" src="${ytUrl}" frameborder="0" allow="autoplay;encrypted-media;picture-in-picture" allowfullscreen></iframe></div><div class="yt-bar"><input class="yt-in" id="ytIn" placeholder="Paste YT URL/ID"><button class="win-btn" id="ytGo">GO</button></div>`;
      dvBody.querySelector("#ytGo").onclick = () => {
        ytId = parseYT(dvBody.querySelector("#ytIn").value);
        localStorage.setItem("lolasys_yt", ytId);
        renderDV();
      };
    }
  }

  ytTab.onclick = () => { ytMode = !ytMode; renderDV(); };
  renderDV();

  root.append(mWin, dvWin);
  document.body.appendChild(root);

  makeDrag(mWin, mWin.querySelector("#mBar"), "lolasys_pos_m", { x: 14, y: Math.max(80, window.innerHeight - 164) });
  makeDrag(dvWin, dvWin.querySelector("#dvBar"), "lolasys_pos_dv", { x: Math.max(14, window.innerWidth - 238), y: Math.max(80, window.innerHeight - 170) });
})();
